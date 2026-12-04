#!/usr/bin/env python3
"""Verify that L6 site changes are limited to existing About pages and discovery files."""

import argparse
import gzip
import importlib.util
import json
import re
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree

spec = importlib.util.spec_from_file_location('seo_l3', Path(__file__).with_name('verify-seo-l3.py'))
l3 = importlib.util.module_from_spec(spec)
spec.loader.exec_module(l3)
ORIGIN = l3.ORIGIN
IDS = {name: f'{ORIGIN}/#{name}' for name in ('organization', 'business', 'website')}
CHANGED_PAGES = {'/about', '/ar/about'}
CONTACT = re.compile(r'^(?:tel:|mailto:|https://(?:wa\.me|api\.whatsapp\.com|maps\.google\.com)/)')
LINK = re.compile(r'\]\((https://[^)\s]+)\)')


class Page(l3.Page):
    def __init__(self, markup):
        self.contacts = []
        self.dir = ''
        self.robots = []
        super().__init__(markup)

    def handle_starttag(self, tag, values):
        attrs = dict(values)
        if tag == 'html':
            self.dir = attrs.get('dir', '')
        if tag == 'meta' and attrs.get('name') in ('robots', 'googlebot', 'bingbot', 'oai-searchbot'):
            self.robots.append((attrs['name'], attrs.get('content', '')))
        if tag == 'a' and CONTACT.match(attrs.get('href') or ''):
            self.contacts.append((attrs['href'], attrs.get('data-cta-placement', '')))
        super().handle_starttag(tag, values)


def normalized(markup):
    return l3.ENTRY_HASH.sub(r'\1\2', markup)


def local_assets(root):
    files = [p for p in (root / 'assets').iterdir() if p.suffix in ('.js', '.css')]
    entry = [p for p in files if re.fullmatch(r'index-[\w-]{8}\.(js|css)', p.name)]
    about = [p for p in files if re.fullmatch(r'AboutUs-[\w-]{8}\.js', p.name)]
    return {name: {'files': len(group), 'gzip_bytes': sum(len(gzip.compress(file.read_bytes())) for file in group)}
            for name, group in (('entry', entry), ('about', about), ('all', files))}


def main(args):
    before_routes = json.loads(args.baseline_routes.read_text())
    after_routes = json.loads(args.candidate_routes.read_text())
    failures, changed, protected, inherited_providers = [], [], [], []
    schema_types = Counter()

    def check(condition, message):
        if not condition:
            failures.append(message)

    check(before_routes == after_routes and len(after_routes) == 1256, 'Route inventory changed')
    check(len({row['path'] for row in after_routes}) == 1256, 'Duplicate public route')
    old_sitemap = (args.baseline / 'sitemap.xml').read_bytes()
    sitemap = (args.candidate / 'sitemap.xml').read_bytes()
    locations = [node.text for node in ElementTree.fromstring(sitemap).findall('{*}url/{*}loc')]
    check(sitemap == old_sitemap, 'Sitemap bytes changed')
    check(len(locations) == 1005 and set(locations) == {ORIGIN + p['path'] for p in after_routes if p['indexable']},
          'Canonical sitemap membership changed')
    check((args.baseline / 'robots.txt').read_bytes() == (args.candidate / 'robots.txt').read_bytes(), 'Crawler directives changed')
    old_llms = (args.baseline / 'llms.txt').read_text()
    llms = (args.candidate / 'llms.txt').read_text()
    old_links = LINK.findall(old_llms)
    new_links = LINK.findall(llms)
    check(set(old_links) <= set(new_links), 'Existing discovery links were removed')
    check(len(new_links) == len(set(new_links)), 'Duplicate discovery URLs')
    for url in new_links:
        parts = urlsplit(url)
        check(url in locations and parts.netloc == 'digitecme.com' and not (parts.query or parts.fragment), f'Invalid discovery link {url}')
    check('independent multi-brand' in llms and '+971 4 340 2223' in llms and 'Al Quoz Industrial Area 3, Dubai, UAE' in llms,
          'Discovery identity mismatch')
    check('verify specific operations' in llms and 'high-voltage' in llms, 'Missing conditional operation scope')

    for row in after_routes:
        path = row['path']
        old = l3.get_markup(args.baseline, path)
        new = l3.get_markup(args.candidate, path)
        before, after = Page(old), Page(new)
        if normalized(old) != normalized(new):
            (changed if path in CHANGED_PAGES else protected).append(path)

        for field in ('language', 'canonical', 'robots', 'hreflang', 'h1', 'title', 'description'):
            check(before.fields[field] == after.fields[field], f'{path}: {field} changed')
        check(before.dir == after.dir and before.robots == after.robots, f'{path}: locale or index directive changed')
        check(('noindex' not in after.fields['robots']) == row['indexable'], f'{path}: invalid index directive')
        check(Counter(before.contacts) == Counter(after.contacts), f'{path}: contact link or attribution changed')
        check(Counter(map(tuple, before.forms)) == Counter(map(tuple, after.forms)), f'{path}: form attributes changed')
        old_nodes, new_nodes = l3.schema_rows(before), l3.schema_rows(after)
        for kind in l3.schema_types(after):
            schema_types[kind] += 1
        check(list(map(l3.identity, old_nodes)) == list(map(l3.identity, new_nodes)), f'{path}: schema node IDs, roles or provider changed')
        for key, identifier in IDS.items():
            instances = [node for node in new_nodes if node.get('@id') == identifier]
            old_instances = [node for node in old_nodes if node.get('@id') == identifier]
            check(len(instances) == 1 and instances == old_instances, f'{path}: {key} identity drift')
            if instances:
                node = instances[0]
                check(node.get('name') == 'Digi-Tec Performance Center' and node.get('url') == ORIGIN + '/',
                      f'{path}: wrong named identity for {key}')
                if key == 'business':
                    address = node.get('address', {})
                    check(address.get('addressLocality') == 'Dubai' and address.get('addressCountry') == 'AE'
                          and 'Al Quoz Industrial Area 3' in address.get('streetAddress', '')
                          and node.get('telephone') == '+971 4 340 2223' and node.get('email') == 'info@digitecme.com',
                          f'{path}: inconsistent workshop contact fields')
        for old_node, new_node in zip(old_nodes, new_nodes):
            if path in CHANGED_PAGES and new_node.get('@type') == 'AboutPage':
                prefix = '/ar' if path.startswith('/ar/') else ''
                targets = [f'{prefix}/services', f'{prefix}/brands']
                check(new_node.get('significantLink') == [ORIGIN + target for target in targets]
                      and all(target in after.links for target in targets), f'{path}: AboutPage links do not match visible paths')
                description_term = 'العلامات' if prefix else 'multi-brand'
                check(new_node.get('mainEntity') == {'@id': IDS['business']} and description_term in new_node['description'],
                      f'{path}: AboutPage entity or description mismatch')
                check({k: v for k, v in new_node.items() if k not in ('description', 'significantLink')}
                      == {k: v for k, v in old_node.items() if k != 'description'}, f'{path}: unexpected AboutPage schema changes')
            else:
                check(old_node == new_node, f'{path}: existing schema changed unexpectedly')
            if new_node.get('@type') == 'Service' and new_node.get('provider') != {'@id': IDS['business']}:
                inherited_providers.append(path)

    check(set(changed) == CHANGED_PAGES, 'Expected only the two existing About documents to change')
    check(not protected, f'{len(protected)} protected documents changed: {protected[:8]}')
    research_tokens = (b'commercialRelevance', b'capabilityPrerequisite', b'eligibleForNewClaims',
                       b'10-master-keyword-register.csv', b'consolidated-workshop-capability-approval.csv')
    for file in (args.candidate / 'assets').glob('*.js'):
        contents = file.read_bytes()
        for token in research_tokens:
            check(token not in contents, f'{file.name}: private audit data shipped to the browser')

    summary = dict(routes=len(after_routes), sitemap_links=len(locations), noindex=len(after_routes)-len(locations),
                   changed=changed, protected=len(after_routes)-len(changed), protected_changed=protected,
                   discovery_before=len(old_links), discovery_after=len(new_links), new_discovery_links=sorted(set(new_links)-set(old_links)),
                   schema_types=dict(schema_types), inherited_service_provider_exceptions=sorted(set(inherited_providers)),
                   assets_before=local_assets(args.baseline), assets_after=local_assets(args.candidate), failures=failures)
    args.output.write_text(json.dumps(summary, indent=2, ensure_ascii=False) + '\n')
    print(json.dumps(summary, indent=2, ensure_ascii=False))
    if failures:
        raise SystemExit(1)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for flag in ('baseline', 'candidate', 'baseline-routes', 'candidate-routes', 'output'):
        parser.add_argument('--' + flag, type=Path, required=True)
    main(parser.parse_args())
