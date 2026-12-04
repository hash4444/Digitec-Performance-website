#!/usr/bin/env python3
"""Write the L4 inventory and coverage CSVs from rendered HTML and the approved L2 registry."""

import argparse
import csv
import json
import re
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlsplit

ORIGIN = 'https://digitecme.com'
# The reviewed copy cites these narrower chassis, generations and model years.
# Report them alongside any generation codes with a formal L2 model entry.
FITMENT_TERMS = {
    'cadillac:escalade': ('2025',),
    'cadillac:srx': ('2016',),
    'cadillac:xts': ('2013',),
    'corvette:c6': ('C6',),
    'corvette:c7-stingray': ('C7',),
    'corvette:c7-z06': ('C7',),
    'corvette:c8-stingray': ('C8',),
    'corvette:c8-z06': ('C8',),
    'mercedes-benz:amg-c63': ('W205',),
    'mercedes-benz:s-class': ('W220', 'W221'),
    'porsche:911-carrera': ('997.2',),
    'range-rover:range-rover': ('L460',),
}


def read_csv(path):
    with path.open(encoding='utf-8-sig', newline='') as source:
        return list(csv.DictReader(source))


def write_csv(path, columns, rows):
    with path.open('w', encoding='utf-8-sig', newline='') as target:
        output = csv.DictWriter(target, columns, lineterminator='\n')
        output.writeheader()
        output.writerows(rows)


def lookup(rows, key):
    return {row[key]: row for row in rows}


def relevant_link(url):
    path = urlsplit(url).path.removeprefix('/ar/')
    if not path.startswith('/'):
        path = '/' + path
    return path.startswith(('/brands', '/services', '/blog', '/porsche', '/mercedes', '/tuning', '/vrx'))


def has_term(term, text):
    return re.search(r'(?<![\w])' + re.escape(term) + r'(?![\w])', text, re.I) is not None


def text_for(copy, current):
    return ' '.join([
        copy.get('intro', ''), copy.get('enquiry', ''), *current['h1'],
        *(value for section in copy['sections'] for value in [section['heading'], *section['paragraphs'], *[link['label'] for link in section.get('links', [])]]),
    ])


def main(args):
    l2 = args.l2
    evidence = json.loads(args.rendered.read_text())['pages']
    inventory = json.loads(args.inventory.read_text())
    models = lookup(inventory['models'], 'id')
    routes = lookup(inventory['routes'], 'path')
    brands = lookup(read_csv(l2 / '04-master-brand-register.csv'), 'brand_id')
    components = lookup(read_csv(l2 / '06-master-component-register.csv'), 'component_id')
    systems = lookup(read_csv(l2 / '07-manufacturer-system-register.csv'), 'system_id')
    symptoms = lookup(read_csv(l2 / '08-master-symptom-register.csv'), 'symptom_id')
    rows = defaultdict(list)
    brand_pages = defaultdict(dict)
    page_observations = {}
    if args.audit_pages:
        page_observations = lookup(
            [entry for entry in read_csv(args.audit_pages) if entry['Reporting window'] == '28d'], 'Landing page exact URL')

    for page in sorted(evidence, key=lambda item: (item['batch'], item['id'], item['language'] == 'ar')):
        brand, path, locale, batch = (page[key] for key in ('id', 'path', 'language', 'batch'))
        before, after = page['before'], page['after']
        directory = batch == 'L4.8'
        master = brands.get(brand, {})
        if not directory:
            brand_pages[brand][locale] = page
        common = {'batch': batch, 'brand_id': brand, 'locale': locale, 'path': path}
        observed = page_observations.get(ORIGIN + path, {})
        contextual_count = sum(len(section.get('links', [])) for section in page['copy']['sections'])
        rows['inventory'].append({
            **common, 'name': (master.get('name_ar' if locale == 'ar' else 'name_en') or
                               ('دليل العلامات' if locale == 'ar' else 'Brand directory')),
            'parent_brand_id': master.get('parent_brand_id', ''), 'page_type': 'directory' if directory else 'brand or vehicle-family hub',
            'canonical': after['canonical'], 'hreflang': '; '.join('/'.join(pair) for pair in after['hreflang']),
            'indexable': page['indexable'], 'status': 'implemented locally / prerendered',
            'authored_headings': ' | '.join(section['heading'] for section in page['copy']['sections']),
            'authored_links': contextual_count, 'net_new_contextual_pairs': len(page['new_contextual']),
            '28d_exact_url_clicks': observed.get('Clicks', ''), '28d_exact_url_impressions': observed.get('Impressions', ''),
            '28d_exact_url_position': observed.get('Average position', ''), '28d_exact_url_source': observed.get('Source row', ''),
            'search_evidence_grain': 'Pages exact URL, independent of Queries' if observed else 'No exact-URL 28d row available in input',
            'copy_evidence': ' | '.join(page['evidence']),
        })
        rows['metadata'].append({
            **common, **{f'{field}_{stage}': ' | '.join(values[field]) if field == 'h1' else values[field]
                         for stage, values in [('before', before), ('after', after)]
                         for field in ('title', 'description', 'h1')},
            'changed_fields': ' | '.join(page['changed_fields']),
            'schema_types': ' | '.join(page['schema_types_after']),
            'unverified_offer_catalog_removed': page['removed_unverified_catalog'],
        })
        authored = {}
        for section in page['copy']['sections']:
            for link in section.get('links', []):
                authored[link['path']] = (section['heading'], link['label'])
        previous = set(page['before_links'])
        current = set(page['after_links'])
        for target in sorted(url for url in previous | current if relevant_link(url)):
            pathname = urlsplit(target).path
            route = routes.get(pathname, {})
            heading, anchor = authored.get(target, ('', ''))
            if target in authored:
                relation = 'new contextual pair' if target not in previous else 'existing pair strengthened with contextual anchor'
                if directory:
                    relation = 'existing directory card, regrouped'
            else:
                relation = 'existing relevant link' if target in current else 'existing link removed from this hub'
            rows['links'].append({
                **common, 'target': target, 'target_route_family': route.get('family', ''),
                'target_indexable': route.get('indexable', ''), 'status': relation,
                'authored_placement': heading, 'authored_anchor': anchor,
                'present_before': target in previous, 'present_after': target in current,
            })

    for brand, locales in brand_pages.items():
        en, ar = locales['en'], locales['ar']
        common = {'batch': en['batch'], 'brand_id': brand, 'canonical_en': ORIGIN + en['path'], 'canonical_ar': ORIGIN + ar['path']}
        text = ' '.join(text_for(page['copy'], page['after']) for page in (en, ar))
        for model_id in en['modelIds']:
            model = models[model_id]
            generations = [entry for entry in model['generations']
                           if has_term(re.split(r'[ (]', entry['code'], maxsplit=1)[0], text)]
            reviewed_terms = [term for term in FITMENT_TERMS.get(model_id, ()) if has_term(term, text)]
            rows['models'].append({
                **common, 'model_id': model_id, 'model_en': model['nameEn'], 'model_ar': model.get('nameAr', ''),
                'generation_or_model_year_terms_in_hub_copy': ' | '.join(dict.fromkeys(
                    [entry['code'] for entry in generations] + reviewed_terms)),
                'source_context': model['modelSource'], 'evidence_market': model.get('evidenceMarket', ''),
                'existing_model_routes': ' | '.join(model['routePaths']),
                'fitment_and_capability': 'Verify year, market, VIN and fitted equipment',
                'model_evidence': ' | '.join(dict.fromkeys(model['evidence'] + [entry['evidence'] for entry in generations])),
                'hub_evidence': ' | '.join(en['evidence']),
            })
        for kind, entries, field in [('component', components, 'componentIds'), ('manufacturer system', systems, 'systemIds')]:
            for entity_id in en[field]:
                entry = entries[entity_id]
                rows['technical'].append({
                    **common, 'kind': kind, 'id': entity_id, 'name_en': entry['name_en'], 'name_ar': entry['name_ar'],
                    'parent_system': entry['parent_system'], 'fitment': entry.get('fitments_with_source') or entry.get('fitment_limits', ''),
                    'diagnostic_scope': entry.get('diagnostic_requirements') or entry.get('diagnostic_relationship', ''),
                    'capability_status': entry.get('capability_status') or entry.get('capability', ''),
                    'evidence': entry.get('sources') or entry.get('evidence') or ' | '.join(en['evidence']),
                })
        for symptom_id in en['symptomIds']:
            symptom = symptoms[symptom_id]
            rows['symptoms'].append({
                **common, 'symptom_id': symptom_id, 'name_en': symptom['name_en'], 'name_ar': symptom['name_ar'],
                'possible_component_ids': symptom['possible_components'], 'mapped_system_ids': symptom['related_system_ids'],
                'diagnostic_uncertainty': symptom['diagnostic_uncertainty'], 'existing_guides_in_registry': symptom['existing_symptom_guides'],
                'hub_editorial_links_en': ' | '.join(link['path'] for section in en['copy']['sections'] for link in section.get('links', [])),
                'hub_editorial_links_ar': ' | '.join(link['path'] for section in ar['copy']['sections'] for link in section.get('links', [])),
                'evidence': symptom['evidence'],
            })

    keywords = read_csv(l2 / '10-master-keyword-register.csv')
    for row in keywords:
        brand = row['brandId']
        if brand not in brand_pages or row['source'] != 'search-console-query' or row['commercialRelevance'].startswith('Irrelevant'):
            continue
        owner = row['canonicalOwner']
        dest = row['recommendedDestination']
        coverage = 'owner reviewed' if owner in {ORIGIN + page['path'] for page in brand_pages[brand].values()} else row['coverageStatus']
        rows['keywords'].append({
            'brand_id': brand, 'locale': row['language'], 'evidence_grain': 'Queries, independent of Pages',
            'topic': row['clusterLabel'], 'query_or_topic': row['exactQuery'], 'intent': row['intent'],
            'editorial_owner': owner, 'editorial_destination': dest, 'coverage': coverage,
            'period': row['period'], 'clicks': row['clicks'], 'impressions': row['impressions'], 'position': row['position'],
            'ctr_validation': row['ctrValidation'], 'native_review': row['nativeReview'], 'source': f'{row["evidenceSource"]} {row["sourceRow"]}',
            'capability_boundary': row['capabilityStatus'],
        })
    for brand, locales in brand_pages.items():
        for locale, page in locales.items():
            for section in page['copy']['sections']:
                topic = section['heading']
                rows['keywords'].append({
                    'brand_id': brand, 'locale': locale, 'evidence_grain': 'Editorial / research topic',
                    'topic': topic, 'query_or_topic': topic, 'intent': 'Manufacturer-specific diagnostic guidance',
                    'editorial_owner': ORIGIN + page['path'],
                    'editorial_destination': ' | '.join(ORIGIN + link['path'] for link in section.get('links', [])),
                    'coverage': 'Authored in initial HTML', 'period': '', 'clicks': '', 'impressions': '',
                    'position': '', 'ctr_validation': '', 'native_review': 'Gulf Arabic editorial review pending' if locale == 'ar' else '',
                    'source': ' | '.join(page['evidence']), 'capability_boundary': 'Fitment evidence and existing route scope only',
                })
    rows['keywords'].sort(key=lambda row: (row['brand_id'], row['evidence_grain'], row['locale'], row['query_or_topic'], row['period']))
    destinations = {
        'inventory': '02-brand-page-inventory.csv',
        'metadata': '03-brand-metadata-before-after.csv',
        'keywords': '04-brand-keyword-coverage.csv',
        'models': '05-brand-model-coverage.csv',
        'technical': '06-brand-component-system-coverage.csv',
        'symptoms': '07-brand-symptom-coverage.csv',
        'links': '08-brand-service-internal-links.csv',
    }
    args.output.mkdir(parents=True, exist_ok=True)
    for key, filename in destinations.items():
        dataset = rows[key]
        write_csv(args.output / filename, list(dataset[0]), dataset)
        print(f'{filename}: {len(dataset)} rows')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--inventory', type=Path, default=Path('release-qa.local/l4/registry-selection.json'))
    parser.add_argument('--rendered', type=Path, default=Path('release-qa.local/l4/rendered-evidence.json'))
    parser.add_argument('--l2', type=Path, default=Path('docs/seo/L2'))
    parser.add_argument('--audit-pages', type=Path)
    parser.add_argument('--output', type=Path, default=Path('docs/seo/L4'))
    main(parser.parse_args())
