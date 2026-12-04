#!/usr/bin/env python3
"""Compare the 78 localized brand pages and protected L3 output using local builds."""

import argparse
import gzip
import importlib.util
import json
import re
from collections import Counter, defaultdict
from html import unescape
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

spec = importlib.util.spec_from_file_location('seo_l3', Path(__file__).with_name('verify-seo-l3.py'))
l3 = importlib.util.module_from_spec(spec)
spec.loader.exec_module(l3)

ORIGIN = l3.ORIGIN
ENTITY_IDS = {f'{ORIGIN}/#{name}' for name in ('organization', 'business', 'website')}
PRELIMINARY_ONLY = {'bugatti', 'koenigsegg', 'pagani'}
CONTACT_URL = re.compile(r'^(?:tel:|mailto:|https://(?:wa\.me|api\.whatsapp\.com|maps\.google\.com)/)')


class BrandPage(l3.Page):
    def __init__(self, markup):
        self.contact = []
        self.directives = []
        self.direction = ''
        super().__init__(markup)

    def handle_starttag(self, tag, values):
        attrs = dict(values)
        if tag == 'html':
            self.direction = attrs.get('dir', '')
        if tag == 'meta' and attrs.get('name') == 'robots':
            self.directives.append(attrs.get('content', ''))
        if tag == 'a' and CONTACT_URL.match(attrs.get('href') or ''):
            self.contact.append((attrs['href'], attrs.get('data-cta-placement', '')))
        attrs.pop('data-service-optimization', None)
        if 'data-brand-optimization' in attrs:
            attrs['data-service-optimization'] = attrs.pop('data-brand-optimization')
        super().handle_starttag(tag, attrs.items())


def bundle_sizes(root):
    files = sorted(file for file in (root / 'assets').iterdir() if file.suffix in ('.js', '.css'))

    def measure(selected):
        data = [file.read_bytes() for file in selected]
        return dict(files=len(data), bytes=sum(map(len, data)), gzip_bytes=sum(len(gzip.compress(value)) for value in data))

    return {'all': measure(files), 'entry': measure([file for file in files if re.fullmatch(r'index-[-\w]{8}\.(js|css)', file.name)]),
            'brand_page': measure([file for file in files if re.fullmatch(r'BrandPage-[-\w]{8}\.js', file.name)])}


def offer_fields(entity):
    return {key: entity.get(key) for key in ('hasOfferCatalog', 'offers', 'review', 'aggregateRating', 'areaServed')}


def main(args):
    selection = json.loads(args.inventory.read_text())
    baseline_routes = json.loads(args.baseline_routes.read_text())
    candidate_routes = json.loads(args.candidate_routes.read_text())
    mapped = {item['path']: item for item in selection['records']}
    errors, pages, protected, fragments, changed_bundles = [], [], [], {}, []
    batches = defaultdict(Counter)

    def check(result, message):
        if not result:
            errors.append(message)

    check(baseline_routes == candidate_routes == selection['routes'], 'Route manifest, metadata or indexation changed')
    check(len(candidate_routes) == 1256 and len({row['path'] for row in candidate_routes}) == 1256, 'Route inventory drift')
    check(len(mapped) == 78, 'The localized selection must have 78 unique URLs')
    expected = {f'{ORIGIN}{row["path"]}' for row in candidate_routes if row['indexable']}
    sitemap = (args.candidate / 'sitemap.xml').read_bytes()
    locations = ElementTree.fromstring(sitemap).findall('{*}url/{*}loc')
    check(sitemap == (args.baseline / 'sitemap.xml').read_bytes(), 'Sitemap bytes changed')
    check(len(locations) == 1005 and {item.text for item in locations} == expected, 'Sitemap mismatch')
    check((args.baseline / 'robots.txt').read_bytes() == (args.candidate / 'robots.txt').read_bytes(), 'robots.txt changed')
    for route in candidate_routes:
        path = route['path']
        old_html = l3.get_markup(args.baseline, path)
        new_html = l3.get_markup(args.candidate, path)
        before, after = BrandPage(old_html), BrandPage(new_html)
        fragments[path] = after.ids
        for field in ('canonical', 'robots', 'language', 'hreflang'):
            check(before.fields[field] == after.fields[field], f'{path}: changed {field}')
        check(before.direction == after.direction, f'{path}: direction changed')
        check(before.directives == after.directives, f'{path}: robots directives changed')
        check(('noindex' not in after.fields['robots']) == route['indexable'], f'{path}: invalid noindex policy')
        check(Counter(before.contact) == Counter(after.contact), f'{path}: contact destinations or attribution changed')
        check(Counter(map(tuple, before.forms)) == Counter(map(tuple, after.forms)), f'{path}: form destinations changed')
        if path not in mapped:
            check(after.editorial_count == 0, f'{path}: content escaped brand scope')
            if l3.ENTRY_HASH.sub(r'\1\2', old_html) != l3.ENTRY_HASH.sub(r'\1\2', new_html):
                protected.append(path)
            continue

        item = mapped[path]
        copy = item['copy']
        directory = item['batch'] == 'L4.8'
        check(after.editorial_count == 1, f'{path}: expected one scoped L4 block in static HTML')
        check(after.fields['canonical'] == ORIGIN + path, f'{path}: incorrect canonical owner')
        check(after.fields['language'] == item['language'], f'{path}: locale mismatch')
        check(len(after.fields['h1']) == 1, f'{path}: expected one H1')
        for field in ('title', 'description', 'h1'):
            authored = copy.get('heading' if field == 'h1' else field)
            if authored:
                check(after.fields[field] == ([authored] if field == 'h1' else authored), f'{path}: authored {field} missing')
            check(bool(after.fields[field]), f'{path}: missing {field}')
        editorial = l3.clean(' '.join(after.editorial_text))
        for section in copy['sections']:
            check(section['heading'] in after.fields['h2'], f'{path}: missing heading {section["heading"]}')
            for paragraph in section['paragraphs']:
                check(l3.clean(paragraph) in editorial, f'{path}: missing paragraph under {section["heading"]}')
        if copy.get('intro'):
            check(l3.clean(copy['intro']) in l3.clean(unescape(new_html)), f'{path}: missing hero lead')
        if copy.get('enquiry'):
            check(l3.clean(copy['enquiry']) in editorial, f'{path}: missing enquiry guidance')
        targets = [link['path'] for section in copy['sections'] for link in section.get('links', [])]
        check(after.editorial_links == targets, f'{path}: initial HTML misses exact editorial targets')

        old_nodes, new_nodes = l3.schema_rows(before), l3.schema_rows(after)
        check(list(map(l3.identity, old_nodes)) == list(map(l3.identity, new_nodes)), f'{path}: schema IDs, types or providers changed')
        check(ENTITY_IDS <= {node.get('@id') for node in new_nodes}, f'{path}: missing business graph IDs')
        removed_catalog = False
        for old_node, new_node in zip(old_nodes, new_nodes):
            kind = new_node.get('@type')
            old_commercial, new_commercial = offer_fields(old_node), offer_fields(new_node)
            if kind == 'Service' and item['id'] in PRELIMINARY_ONLY:
                removed_catalog = bool(old_commercial['hasOfferCatalog']) and not new_commercial['hasOfferCatalog']
                old_commercial['hasOfferCatalog'] = None
            check(old_commercial == new_commercial, f'{path}: existing commercial schema scope changed for {kind}')
            if directory and kind == 'ItemList':
                entries = new_node['itemListElement']
                check(new_node['numberOfItems'] == 38 and [entry['url'] for entry in entries] == [ORIGIN + target for target in targets],
                      f'{path}: ItemList and visible brand directory differ')
            elif kind not in ('WebPage', 'CollectionPage', 'Service'):
                check(old_node == new_node, f'{path}: unrelated schema changed for {kind}')
        changes = [key for key in ('title', 'description', 'h1') if before.fields[key] != after.fields[key]]
        added = sorted(set(after.editorial_links) - set(before.links))
        stats = batches[item['batch']]
        stats[item['language']] += 1
        stats['metadata_fields'] += len(changes)
        stats['authored_contextual_placements'] += 0 if directory else len(targets)
        stats['new_contextual_pairs'] += len(added)
        stats['removed_unverified_catalogs'] += int(removed_catalog)
        pages.append({**item, 'before': before.fields, 'after': after.fields, 'changed_fields': changes,
                      'new_contextual': added, 'before_links': sorted(set(before.links)), 'after_links': sorted(set(after.links)),
                      'schema_types_after': l3.schema_types(after), 'removed_unverified_catalog': removed_catalog})
    check(not protected, f'{len(protected)} protected pages differ: {protected[:12]}')
    for item in pages:
        for section in item['copy']['sections']:
            for link in section.get('links', []):
                target = urlsplit(link['path'])
                check(not target.fragment or target.fragment in fragments.get(target.path, set()), f'{item["path"]}: missing target fragment {link["path"]}')
    for field in ('title', 'description', 'h1'):
        counts = Counter(str(item['after'][field]).casefold() for item in pages)
        check(len(counts) == len(pages), f'Duplicate post-L4 {field}: {[key for key, count in counts.items() if count > 1]}')

    # Compare the research boundary in added brand chunks while preserving L3 assets.
    research_tokens = ('07-manufacturer-system-register.csv', '15-search-console-priority-register.csv',
                       'commercialRelevance', 'opportunitySignal', 'requiresCombustionEngine', 'componentIds', 'modelIds')
    for record in mapped.values():
        if record['language'] != 'en' or record['batch'] == 'L4.8':
            continue
        brand_id = record['id']
        files = [file for file in (args.candidate / 'assets').glob(f'{brand_id}-*.js')
                 if re.fullmatch(re.escape(brand_id) + r'-[-\w]{8}\.js', file.name)]
        check(len(files) == 1, f'{brand_id}: missing or repeated per-brand content chunk')
        if len(files) == 1:
            entry = files[0]
            data = entry.read_bytes()
            for token in research_tokens:
                check(token.encode() not in data, f'{entry.name}: offline research leaked to browser ({token})')
            changed_bundles.append({'id': brand_id, 'file': entry.name, 'gzip_bytes': len(gzip.compress(data))})
    check(len(changed_bundles) == 38, 'Expected 38 independently loaded brand content chunks')
    summary = dict(routes=len(candidate_routes), sitemap_urls=len(locations), noindex=len(candidate_routes) - len(locations),
                   protected_routes_compared=len(candidate_routes) - len(mapped), protected_html_differences=protected,
                   english=sum(item['language'] == 'en' for item in pages), arabic=sum(item['language'] == 'ar' for item in pages),
                   batches={key: dict(value) for key, value in sorted(batches.items())},
                   bundle_before=bundle_sizes(args.baseline), bundle_after=bundle_sizes(args.candidate),
                   content_chunks=changed_bundles, failures=errors)
    args.output.write_text(json.dumps({'summary': summary, 'pages': pages}, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({key: value for key, value in summary.items() if key != 'content_chunks'}, ensure_ascii=False, indent=2))
    if errors:
        raise SystemExit(1)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for flag in ('baseline', 'candidate', 'baseline-routes', 'candidate-routes', 'inventory', 'output'):
        parser.add_argument('--' + flag, type=Path, required=True)
    main(parser.parse_args())
