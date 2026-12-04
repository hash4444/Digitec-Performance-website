#!/usr/bin/env python3
"""Check L3 localized editorial output and compare every rendered route to L2."""

import argparse
import gzip
import json
import re
from collections import Counter, defaultdict
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree


ORIGIN = 'https://digitecme.com'
ENTRY_HASH = re.compile(r'(/assets/index)-[A-Za-z0-9_-]{8}(\.(?:js|css))')
ENQUIRY_PREFIXES = ('tel:', 'mailto:', 'https://wa.me/', 'https://api.whatsapp.com/')


def clean(value):
    return ' '.join(value.split())


class Page(HTMLParser):
    def __init__(self, markup):
        super().__init__()
        self.fields = dict(title='', description='', canonical='', robots='', language='', h1=[], h2=[], h3=[], hreflang=[], schema=[])
        self.links, self.editorial_links, self.enquiries, self.forms, self.ids = [], [], [], [], set()
        self.editorial_text, self.capture, self.parts = [], None, []
        self.editorial_count, self.div_depth, self.editorial_depth = 0, 0, None
        self.feed(markup)

    def handle_starttag(self, tag, values):
        attrs = dict(values)
        if attrs.get('id'):
            self.ids.add(attrs['id'])
        if tag == 'div':
            self.div_depth += 1
            if attrs.get('data-service-optimization') == 'true':
                self.editorial_depth = self.div_depth
                self.editorial_count += 1
        if tag == 'html':
            self.fields['language'] = attrs.get('lang', '')
        if tag in ('title', 'h1', 'h2', 'h3') or tag == 'script' and attrs.get('type') == 'application/ld+json':
            self.capture, self.parts = tag, []
        if tag == 'meta' and attrs.get('name') in ('description', 'robots'):
            self.fields[attrs['name']] = attrs.get('content', '')
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.fields['canonical'] = attrs.get('href', '')
        if tag == 'link' and attrs.get('rel') == 'alternate' and attrs.get('hreflang'):
            self.fields['hreflang'].append([attrs['hreflang'], attrs.get('href', '')])
        if tag == 'a':
            href = attrs.get('href') or ''
            if href.startswith(('/', '#', ORIGIN)):
                self.links.append(href)
                if self.editorial_depth is not None:
                    self.editorial_links.append(href)
            if href.startswith(ENQUIRY_PREFIXES):
                self.enquiries.append([href, attrs.get('data-cta-placement', '')])
        if tag == 'form':
            self.forms.append([attrs.get('action'), attrs.get('method')])

    def handle_data(self, data):
        if self.capture:
            self.parts.append(data)
        if self.editorial_depth is not None:
            self.editorial_text.append(data)

    def handle_endtag(self, tag):
        if tag == self.capture:
            text = ''.join(self.parts)
            if tag == 'title':
                self.fields['title'] = clean(text)
            elif tag == 'script':
                self.fields['schema'].append(json.loads(text))
            else:
                self.fields[tag].append(clean(text))
            self.capture = None
        if tag == 'div':
            if self.div_depth == self.editorial_depth:
                self.editorial_depth = None
            self.div_depth -= 1


def schema_rows(page):
    return [entity for graph in page.fields['schema'] for entity in graph.get('@graph', [graph])]


def schema_types(page):
    return sorted({kind for entity in schema_rows(page)
                   for kind in ([entity['@type']] if isinstance(entity['@type'], str) else entity['@type'])})


def identity(entity):
    return (entity.get('@id'), str(entity['@type']), entity.get('url'), entity.get('provider'))


def get_markup(root, path):
    return (root / path.lstrip('/') / 'index.html').read_text(encoding='utf-8')


def run(args):
    selection = json.loads(args.inventory.read_bytes())
    before_routes = json.loads(args.baseline_routes.read_bytes())
    after_routes = json.loads(args.candidate_routes.read_bytes())
    authored = {row['path']: row for row in selection['records']}
    errors, service_pages, protected_changes, known_fragments = [], [], [], {}
    batches = defaultdict(Counter)

    def check(condition, message):
        if not condition:
            errors.append(message)

    check(before_routes == after_routes == selection['routes'], 'Route manifest, family, lastmod or indexability changed')
    check(len(after_routes) == 1256 and len({row['path'] for row in after_routes}) == 1256, 'Route count or uniqueness changed')
    expected_sitemap = {f'{ORIGIN}{row["path"]}' for row in after_routes if row['indexable']}
    old_sitemap = (args.baseline / 'sitemap.xml').read_bytes()
    new_sitemap = (args.candidate / 'sitemap.xml').read_bytes()
    sitemap_nodes = ElementTree.fromstring(new_sitemap).findall('{*}url/{*}loc')
    check(old_sitemap == new_sitemap, 'Sitemap bytes changed')
    check(len(sitemap_nodes) == 1005 and {item.text for item in sitemap_nodes} == expected_sitemap, 'Sitemap membership drift')
    check((args.baseline / 'robots.txt').read_bytes() == (args.candidate / 'robots.txt').read_bytes(), 'robots.txt differs')
    global_owners = {'#organization', '#business', '#website'}
    for row in after_routes:
        path = row['path']
        old = get_markup(args.baseline, path)
        new = get_markup(args.candidate, path)
        before, after = Page(old), Page(new)
        known_fragments[path] = after.ids
        for field in ('canonical', 'robots', 'language', 'hreflang'):
            check(before.fields[field] == after.fields[field], f'{path}: {field} changed')
        for field in ('enquiries', 'forms'):
            check(Counter(map(tuple, getattr(before, field))) == Counter(map(tuple, getattr(after, field))), f'{path}: {field} changed')
        if path not in authored:
            check(not after.editorial_count, f'{path}: L3 copy escaped the service scope')
            normalize = lambda markup: ENTRY_HASH.sub(r'\1\2', markup)
            if normalize(old) != normalize(new):
                protected_changes.append(path)
            continue

        item = authored[path]
        copy = item['copy']
        check(after.editorial_count == 1, f'{path}: expected exactly one visible L3 content block')
        check(len(after.fields['h1']) == 1, f'{path}: expected one primary H1')
        if copy.get('heading'):
            check(after.fields['h1'] == [copy['heading']], f'{path}: authored H1 was not rendered')
        for field in ('title', 'description'):
            if copy.get(field):
                check(after.fields[field] == copy[field], f'{path}: authored {field} was not rendered')
            check(bool(after.fields[field]), f'{path}: missing {field}')
        check(after.fields['language'] == item['language'], f'{path}: document locale diverges from approved data')
        editorial_text = clean(' '.join(after.editorial_text))
        for section in copy['sections']:
            check(section['heading'] in after.fields['h2'], f'{path}: missing visible section {section["heading"]}')
            for paragraph in section['paragraphs']:
                check(clean(paragraph) in editorial_text, f'{path}: missing authored paragraph under {section["heading"]}')
        for field in ('intro', 'enquiry'):
            if copy.get(field):
                check(clean(copy[field]) in editorial_text, f'{path}: missing authored {field}')
        targets = [link['path'] for section in copy['sections'] for link in section.get('links', [])]
        check(after.editorial_links == targets, f'{path}: rendered contextual links differ from authored links')

        old_entities, new_entities = schema_rows(before), schema_rows(after)
        check(list(map(identity, old_entities)) == list(map(identity, new_entities)), f'{path}: schema type, ID, URL or provider changed')
        for old_entity, new_entity in zip(old_entities, new_entities):
            kind = new_entity['@type']
            if isinstance(kind, list) or kind not in ('Service', 'WebPage', 'BreadcrumbList'):
                check(old_entity == new_entity, f'{path}: changed non-service schema {kind}')
            for field in ('offers', 'hasOfferCatalog', 'aggregateRating', 'review', 'areaServed'):
                check(old_entity.get(field) == new_entity.get(field), f'{path}: changed commercial claim field {field}')
        ids = {entity.get('@id') for entity in new_entities}
        check(all(f'{ORIGIN}/{identity_key}' in ids for identity_key in global_owners), f'{path}: missing business identifiers')

        summary = batches[item['batch']]
        summary[item['language']] += 1
        changes = [key for key in ('title', 'description', 'h1') if before.fields[key] != after.fields[key]]
        summary['metadata_fields'] += len(changes)
        added = sorted(set(after.editorial_links) - set(before.links))
        summary['new_contextual_pairs'] += len(added)
        summary['reviewed_contextual_placements'] += len(after.editorial_links)
        service_pages.append({**item, 'before': before.fields, 'after': after.fields, 'changed_fields': changes,
                              'new_contextual': added, 'before_links': sorted(set(before.links)), 'after_links': sorted(set(after.links)), 'schema_types_before': schema_types(before),
                              'schema_types_after': schema_types(after)})

    check(not protected_changes, f'Unintended HTML differences outside L3 scope: {protected_changes[:12]} ({len(protected_changes)} total)')
    for record in service_pages:
        for section in record['copy']['sections']:
            for link in section.get('links', []):
                parts = urlsplit(link['path'])
                if parts.fragment:
                    check(parts.fragment in known_fragments.get(parts.path, []), f'{record["path"]}: broken fragment {link["path"]}')

    for field in ('title', 'description', 'h1'):
        keys = [str(page['after'][field]).casefold() for page in service_pages]
        duplicates = [item for item, count in Counter(keys).items() if count > 1]
        check(not duplicates, f'Duplicate service {field} after optimization: {duplicates[:8]}')

    def bundle_size(directory):
        assets = [file.read_bytes() for file in (directory / 'assets').iterdir() if file.suffix in ('.js', '.css')]
        return {'assets': len(assets), 'bytes': sum(map(len, assets)), 'gzip_bytes': sum(len(gzip.compress(item)) for item in assets)}

    summary = {'routes': len(after_routes), 'sitemap_urls': len(sitemap_nodes), 'noindex': len(after_routes) - len(sitemap_nodes),
               'protected_routes_compared': len(after_routes) - len(authored), 'protected_html_differences': protected_changes,
               'english': sum(row['language'] == 'en' for row in service_pages), 'arabic': sum(row['language'] == 'ar' for row in service_pages),
               'batches': {key: dict(value) for key, value in sorted(batches.items())},
               'bundle_before': bundle_size(args.baseline), 'bundle_after': bundle_size(args.candidate), 'failures': errors}
    args.output.write_text(json.dumps({'summary': summary, 'pages': service_pages}, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    if errors:
        raise SystemExit(1)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for option in ('baseline', 'candidate', 'baseline-routes', 'candidate-routes', 'inventory', 'output'):
        parser.add_argument(f'--{option}', type=Path, required=True)
    run(parser.parse_args())
