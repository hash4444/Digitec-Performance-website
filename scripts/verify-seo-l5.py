#!/usr/bin/env python3
"""Validate the 848 existing brand-service owners against the rebuilt L4 baseline."""

import argparse
import gzip
import importlib.util
import json
import re
from collections import Counter
from hashlib import sha256
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

spec = importlib.util.spec_from_file_location('seo_l3', Path(__file__).with_name('verify-seo-l3.py'))
l3 = importlib.util.module_from_spec(spec)
spec.loader.exec_module(l3)
ORIGIN = l3.ORIGIN
CONTACT = re.compile(r'^(?:tel:|mailto:|https://(?:wa\.me|api\.whatsapp\.com|maps\.google\.com)/)')
PROTECTED = {'mercedes-benz', 'rox:soft-close-door-installation'}
ENTITY_IDS = {f'{ORIGIN}/#{name}' for name in ('organization', 'business', 'website')}


class Page(l3.Page):
    def __init__(self, markup):
        self.dir = ''
        self.contacts, self.robots_entries, self.main_text = [], [], []
        self.main, self.in_intro, self.intro_ready = False, False, False
        self.intro_parts = []
        self.guards = set()
        super().__init__(markup)

    def handle_starttag(self, tag, values):
        attrs = dict(values)
        if tag == 'main':
            self.main = True
        if tag == 'html':
            self.dir = attrs.get('dir', '')
        if tag == 'meta' and attrs.get('name') == 'robots':
            self.robots_entries.append(attrs.get('content', ''))
        if tag == 'a' and CONTACT.match(attrs.get('href') or ''):
            self.contacts.append((attrs['href'], attrs.get('data-cta-placement', '')))
        for name in ('preliminary', 'fitment', 'electrified'):
            if attrs.get(f'data-l5-{name}') == 'true':
                self.guards.add(name)
        attrs.pop('data-service-optimization', None)
        if attrs.pop('data-brand-service-optimization', None) == 'true':
            attrs['data-service-optimization'] = 'true'
        if tag == 'p' and self.main and self.intro_ready:
            self.in_intro = True
            self.intro_ready = False
        super().handle_starttag(tag, attrs.items())

    def handle_data(self, data):
        super().handle_data(data)
        if self.main:
            self.main_text.append(data)
        if self.in_intro:
            self.intro_parts.append(data)

    def handle_endtag(self, tag):
        super().handle_endtag(tag)
        if tag == 'h1' and self.main:
            self.intro_ready = True
        if tag == 'p':
            self.in_intro = False
        if tag == 'main':
            self.main = False


def normalized(markup):
    return l3.ENTRY_HASH.sub(r'\1\2', markup)


def assets(root):
    files = sorted(item for item in (root / 'assets').iterdir() if item.suffix in ('.js', '.css'))

    def size(selected):
        values = [file.read_bytes() for file in selected]
        return dict(count=len(values), bytes=sum(map(len, values)), gzip_bytes=sum(len(gzip.compress(data)) for data in values))

    matches = lambda expression: [file for file in files if re.fullmatch(expression, file.name)]
    return {
        'shared_entry_js': size(matches(r'index-[-\w]{8}\.js')),
        'shared_entry_css': size(matches(r'index-[-\w]{8}\.css')),
        'brand_service_js': size(matches(r'BrandServicePage-[-\w]{8}\.js')),
        'all_js_css': size(files),
    }


def main(args):
    inventory = json.loads(args.inventory.read_text())
    before_routes = json.loads(args.baseline_routes.read_text())
    after_routes = json.loads(args.candidate_routes.read_text())
    manifest = {row['path']: row for row in inventory['records']}
    routing = {row['path']: row for row in inventory['routes']}
    pages, fragments, protected_changes, failures = [], {}, [], []

    def check(result, note):
        if not result:
            failures.append(note)

    check(before_routes == after_routes == inventory['routes'], 'Route inventory or its policy changed')
    check(len(routing) == 1256 and len(after_routes) == 1256, '1,256 routes must remain reconciled')
    check(len(manifest) == 848, 'Expected 848 localized brand-service paths')
    sitemap = (args.candidate / 'sitemap.xml').read_bytes()
    sitemap_locs = [node.text for node in ElementTree.fromstring(sitemap).findall('{*}url/{*}loc')]
    check(sitemap == (args.baseline / 'sitemap.xml').read_bytes(), 'Sitemap bytes changed')
    check(len(sitemap_locs) == 1005 and set(sitemap_locs) == {ORIGIN + row['path'] for row in after_routes if row['indexable']},
          'Sitemap membership changed')
    check((args.baseline / 'robots.txt').read_bytes() == (args.candidate / 'robots.txt').read_bytes(), 'robots.txt changed')

    for route in after_routes:
        path = route['path']
        old_html = l3.get_markup(args.baseline, path)
        new_html = l3.get_markup(args.candidate, path)
        before, after = Page(old_html), Page(new_html)
        fragments[path] = after.ids
        changed = normalized(old_html) != normalized(new_html)
        item = manifest.get(path)
        if not item:
            if changed:
                protected_changes.append(path)
            check(not after.editorial_count and not after.guards, f'{path}: scope escaped L5 owners')
            continue

        copy = item.get('copy')
        for field in ('canonical', 'robots', 'language', 'hreflang'):
            check(before.fields[field] == after.fields[field], f'{path}: changed {field}')
        check(after.fields['canonical'] == ORIGIN + path, f'{path}: canonical does not resolve to owner')
        check(('noindex' not in after.fields['robots']) == item['indexable'], f'{path}: invalid robots for indexability')
        check(before.robots_entries == after.robots_entries, f'{path}: duplicate or altered robots entries')
        check(before.dir == after.dir and item['language'] == after.fields['language'], f'{path}: wrong locale or direction')
        check(Counter(before.contacts) == Counter(after.contacts), f'{path}: contact destination or placement changed')
        check(Counter(map(tuple, before.forms)) == Counter(map(tuple, after.forms)), f'{path}: form attributes changed')
        check(len(after.fields['h1']) == 1 and after.fields['title'] and after.fields['description'], f'{path}: H1 or metadata missing')
        check(after.editorial_count == bool(copy), f'{path}: unexpected SSR editorial block count')
        check(changed == bool(copy or after.guards), f'{path}: changed output without a recorded reason')
        if item['brandId'] in PROTECTED or item['id'] in PROTECTED:
            check(not changed, f'{path}: protected Mercedes or ROX installation changed')

        after_main = l3.clean(' '.join(after.main_text))
        if copy:
            targets = [link['path'] for section in copy['sections'] for link in section.get('links', [])]
            check(after.editorial_links == targets, f'{path}: contextual links differ from manuscript')
            for key in ('title', 'description', 'heading'):
                if copy.get(key):
                    expected = [copy[key]] if key == 'heading' else copy[key]
                    actual = after.fields['h1' if key == 'heading' else key]
                    check(expected == actual, f'{path}: incorrect authored {key}')
            if copy.get('intro'):
                check(l3.clean(''.join(after.intro_parts)) == l3.clean(copy['intro']), f'{path}: incorrect hero intro')
            block = l3.clean(' '.join(after.editorial_text))
            for section in copy['sections']:
                check(section['heading'] in after.fields['h2'], f'{path}: missing section heading')
                for paragraph in section['paragraphs']:
                    check(l3.clean(paragraph) in block, f'{path}: missing authored paragraph')
            if copy.get('enquiry'):
                check(l3.clean(copy['enquiry']) in block, f'{path}: missing enquiry text')

        old_nodes, new_nodes = l3.schema_rows(before), l3.schema_rows(after)
        check(list(map(l3.identity, old_nodes)) == list(map(l3.identity, new_nodes)), f'{path}: schema identity, type or provider changed')
        check(ENTITY_IDS <= {node.get('@id') for node in new_nodes}, f'{path}: business IDs missing')
        for old_node, new_node in zip(old_nodes, new_nodes):
            kind = new_node['@type']
            for field in ('offers', 'hasOfferCatalog', 'aggregateRating', 'review', 'areaServed'):
                check(old_node.get(field) == new_node.get(field), f'{path}: changed commercial declaration {field}')
            if kind not in ('WebPage', 'Service', 'FAQPage', 'BreadcrumbList'):
                check(old_node == new_node, f'{path}: protected JSON-LD node changed')
            if kind == 'FAQPage':
                for question in new_node.get('mainEntity', []):
                    check(l3.clean(question['name']) in after_main and l3.clean(question['acceptedAnswer']['text']) in after_main,
                          f'{path}: visible FAQ differs from FAQ schema')
        if item['brandId'] in ('bugatti', 'koenigsegg', 'pagani'):
            check('preliminary' in after.guards, f'{path}: rare brand lacks preliminary-only review')
            check(not any(node.get('hasOfferCatalog') or node.get('offers') for node in new_nodes if node.get('@type') == 'Service'),
                  f'{path}: unverified offer on rare brand')
        if item['brandId'] == 'tesla':
            check(not item['requiresCombustionEngine'] and item['serviceKey'] not in ('engine-diagnostics', 'transmission-repair'),
                  f'{path}: incompatible combustion service exists for Tesla')
        changes = [key for key in ('title', 'description', 'h1') if before.fields[key] != after.fields[key]]
        before_links = sorted(set(before.links))
        pages.append({
            **item, 'changed': changed, 'guards': sorted(after.guards), 'before': before.fields, 'after': after.fields,
            'changed_fields': changes, 'before_intro': l3.clean(''.join(before.intro_parts)),
            'after_intro': l3.clean(''.join(after.intro_parts)), 'before_sha256': sha256(normalized(old_html).encode()).hexdigest(),
            'after_sha256': sha256(normalized(new_html).encode()).hexdigest(),
            'before_size': len(old_html.encode()), 'after_size': len(new_html.encode()),
            'before_links': before_links, 'after_links': sorted(set(after.links)),
            'new_contextual': sorted(set(after.editorial_links) - set(before_links)),
            'contact_destinations': sorted(set(link for link, _ in after.contacts)),
            'schema_types_after': l3.schema_types(after),
        })

    check(not protected_changes, f'Unexpected changes on {len(protected_changes)} protected URLs: {protected_changes[:12]}')
    for row in pages:
        for section in row.get('copy', {}).get('sections', []):
            for link in section.get('links', []):
                target = urlsplit(link['path'])
                check(not target.fragment or target.fragment in fragments.get(target.path, set()),
                      f'{row["path"]}: target fragment missing for {link["path"]}')
    chunks = {}
    for row in pages:
        if row['language'] != 'en' or not row.get('copy'):
            continue
        stem = row['id'].replace(':', '--')
        paths = [file for file in (args.candidate / 'assets').glob(f'{stem}-*.js')
                 if re.fullmatch(re.escape(stem) + r'-[-\w]{8}\.js', file.name)]
        check(len(paths) == 1, f'{stem}: expected one independently loaded content chunk')
        if len(paths) == 1:
            file = paths[0]
            data = file.read_bytes()
            for token in (b'commercialRelevance', b'manufacturer-system-register.csv', b'capabilityPrerequisite', b'componentIds', b'eligibleForNewClaims'):
                check(token not in data, f'{file.name}: offline evidence leaked to browser')
            chunks[row['id']] = {'name': file.name, 'bytes': len(data), 'gzip_bytes': len(gzip.compress(data))}
    summary = {
        'routes': len(after_routes), 'indexable': len(sitemap_locs), 'noindex': len(after_routes) - len(sitemap_locs),
        'protected_outside_scope': len(after_routes) - len(manifest), 'modified': sum(row['changed'] for row in pages),
        'unchanged': sum(not row['changed'] for row in pages), 'authored': sum(bool(row.get('copy')) for row in pages),
        'content_guards': dict(Counter(guard for row in pages for guard in row['guards'])),
        'protected_changes': protected_changes, 'assets_before': assets(args.baseline), 'assets_after': assets(args.candidate),
        'content_chunks': chunks, 'failures': failures,
    }
    args.output.write_text(json.dumps({'summary': summary, 'pages': pages}, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({key: value for key, value in summary.items() if key != 'content_chunks'}, ensure_ascii=False, indent=2))
    if failures:
        raise SystemExit(1)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for flag in ('baseline', 'candidate', 'baseline-routes', 'candidate-routes', 'inventory', 'output'):
        parser.add_argument('--' + flag, type=Path, required=True)
    main(parser.parse_args())
