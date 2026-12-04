#!/usr/bin/env python3
"""Compare two prerendered builds and their authoritative route snapshots."""

import argparse
import hashlib
import json
import xml.etree.ElementTree as ET
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path


class SeoPage(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.fields = {name: [] for name in (
            'lang', 'title', 'h1', 'description', 'canonical', 'robots', 'hreflang',
            'structured_data', 'internal_links', 'enquiry_targets', 'forms',
        )}
        self.capture = None
        self.parts = []
        self.feed(html)

    def handle_starttag(self, tag, pairs):
        attrs = dict(pairs)
        if tag == 'html':
            self.fields['lang'].append(attrs.get('lang'))
        if tag in ('title', 'h1'):
            self.capture = tag
            self.parts = []
        if tag == 'script' and attrs.get('type') == 'application/ld+json':
            self.capture = 'structured_data'
            self.parts = []
        if tag == 'meta' and attrs.get('name') in ('description', 'robots'):
            self.fields[attrs['name']].append(attrs.get('content'))
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.fields['canonical'].append(attrs.get('href'))
        if tag == 'link' and attrs.get('rel') == 'alternate' and attrs.get('hreflang'):
            self.fields['hreflang'].append((attrs['hreflang'], attrs.get('href')))
        if tag == 'a':
            href = attrs.get('href') or ''
            if href.startswith(('/', '#', 'https://digitecme.com')):
                self.fields['internal_links'].append(href)
            if href.startswith(('tel:', 'mailto:', 'https://wa.me/', 'https://api.whatsapp.com/')):
                self.fields['enquiry_targets'].append(href)
        if tag == 'form':
            self.fields['forms'].append((attrs.get('action'), attrs.get('method')))

    def handle_data(self, data):
        if self.capture:
            self.parts.append(data)

    def handle_endtag(self, tag):
        if tag == self.capture:
            self.fields[self.capture].append(' '.join(''.join(self.parts).split()))
            self.capture = None
        if tag == 'script' and self.capture == 'structured_data':
            self.fields[self.capture].append(json.loads(''.join(self.parts)))
            self.capture = None


def route_map(file):
    entries = json.loads(file.read_bytes())
    result = {entry['path']: entry for entry in entries}
    if len(result) != len(entries):
        raise ValueError(f'Duplicate paths in {file}')
    return result


def compare(before, after, before_routes, after_routes):
    previous = route_map(before_routes)
    current = route_map(after_routes)
    common = previous.keys() & current.keys()
    changed = Counter()
    first_examples = {}
    home = {}
    for path in sorted(common):
        relative = Path(path.lstrip('/')) / 'index.html'
        old_bytes = (before / relative).read_bytes()
        new_bytes = (after / relative).read_bytes()
        old = SeoPage(old_bytes.decode())
        new = SeoPage(new_bytes.decode())
        field_diffs = [name for name, value in old.fields.items() if value != new.fields[name]]
        if old_bytes != new_bytes:
            field_diffs.append('html_bytes')
        if previous[path] != current[path]:
            field_diffs.append('route_manifest_record')
        changed.update(field_diffs)
        for field in field_diffs:
            first_examples.setdefault(field, path)
        if path in ('/', '/ar'):
            home[path] = {'before_sha256': hashlib.sha256(old_bytes).hexdigest(),
                          'after_sha256': hashlib.sha256(new_bytes).hexdigest()}

    sitemaps = [(directory / 'sitemap.xml').read_bytes() for directory in (before, after)]
    url_lists = [[node.text for node in ET.fromstring(data).findall('{*}url/{*}loc')] for data in sitemaps]
    url_sets = [set(urls) for urls in url_lists]
    assert all(len(urls) == len(unique) for urls, unique in zip(url_lists, url_sets))
    sitemap_matches_manifest = [urls == {f'https://digitecme.com{path}' for path, row in manifest.items() if row['indexable']}
                                for urls, manifest in zip(url_sets, (previous, current))]
    assets = []
    for directory in (before, after):
        assets.append({str(file.relative_to(directory)): hashlib.sha256(file.read_bytes()).hexdigest()
                       for file in (directory / 'assets').glob('*') if file.suffix in ('.js', '.css')})
    result = {
        'routes_before': len(previous), 'routes_after': len(current), 'routes_compared': len(common),
        'routes_added': sorted(current.keys() - previous.keys()), 'routes_removed': sorted(previous.keys() - current.keys()),
        'noindex_before': sum(not row['indexable'] for row in previous.values()),
        'noindex_after': sum(not row['indexable'] for row in current.values()),
        'sitemap_urls': [len(urls) for urls in url_sets], 'sitemap_matches_manifest': sitemap_matches_manifest,
        'sitemap_identical_bytes': sitemaps[0] == sitemaps[1],
        'sitemap_sha256': hashlib.sha256(sitemaps[1]).hexdigest(),
        'same_robots': (before / 'robots.txt').read_bytes() == (after / 'robots.txt').read_bytes(),
        'same_javascript_and_css': assets[0] == assets[1],
        'fields_compared': list(SeoPage('').fields), 'changed_fields': dict(changed),
        'first_change_examples': first_examples, 'homepage': home,
    }
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ('before', 'after', 'before-routes', 'after-routes'):
        parser.add_argument(f'--{name}', type=Path, required=True)
    args = parser.parse_args()
    result = compare(args.before, args.after, args.before_routes, args.after_routes)
    print(json.dumps(result, indent=2))
    assert not (result['routes_added'] or result['routes_removed'] or result['changed_fields'])
    assert all(result['sitemap_matches_manifest']) and result['sitemap_identical_bytes']
    assert result['same_robots'] and result['same_javascript_and_css']


if __name__ == '__main__':
    main()
