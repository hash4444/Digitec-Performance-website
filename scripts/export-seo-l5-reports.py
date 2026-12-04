#!/usr/bin/env python3
"""Reconcile L5 rendered owners and authored links with the approved L2 audit inputs."""

import argparse
import csv
import json
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlsplit

ORIGIN = 'https://digitecme.com'


def read_csv(path):
    with path.open(encoding='utf-8-sig', newline='') as source:
        return list(csv.DictReader(source))


def write_csv(path, records):
    with path.open('w', encoding='utf-8-sig', newline='') as target:
        writer = csv.DictWriter(target, fieldnames=list(records[0]), lineterminator='\n')
        writer.writeheader()
        writer.writerows(records)


def scoped(url):
    split = urlsplit(url)
    path = split.path.removeprefix('/ar/')
    if not path.startswith('/'):
        path = '/' + path
    return path.startswith(('/brands/', '/services/', '/blog/', '/porsche/', '/mercedes/', '/bmw/', '/tuning/', '/vrx/'))


def disposition(row):
    if row['brandId'] == 'mercedes-benz' or row['id'] == 'rox:soft-close-door-installation':
        return 'Preserve protected specialist service'
    if row.get('copy'):
        return 'Optimize with evidence-backed guidance and scope restriction' if row['guards'] else 'Optimize with evidence-backed guidance'
    if row['guards']:
        return 'Qualify inherited scope and defer unverified operations'
    if not row['indexable']:
        return 'Preserve valid noindex and review before expanding publication'
    return 'Preserve existing useful content pending a distinct opportunity or additional evidence'


def main(args):
    data = json.loads(args.inventory.read_text())
    pages = json.loads(args.rendered.read_text())['pages']
    route_by_path = {route['path']: route for route in data['routes']}
    page_by_path = {row['path']: row for row in pages}
    brand_by_id = {row['id']: row for row in data['brands']}
    services = {row['service_or_audit_id']: row for row in read_csv(args.l2 / '05-master-service-register.csv')}
    exact = {} if not args.audit_pages else {
        row['Landing page exact URL']: row for row in read_csv(args.audit_pages) if row['Reporting window'] == '28d'
    }
    tables = defaultdict(list)
    for item in sorted(pages, key=lambda row: (row['batch'], row['id'], row['language'])):
        by_path = ORIGIN + item['path']
        before, after = item['before'], item['after']
        source = exact.get(by_path, {})
        copy = item.get('copy', {})
        common = {key: item[key] for key in ('id', 'brandId', 'serviceId', 'batch', 'language', 'path')}
        guard = ' | '.join(item['guards'])
        decision = disposition(item)
        before_links = {url for url in item['before_links'] if scoped(url)}
        after_links = {url for url in item['after_links'] if scoped(url)}
        service_meta = services.get(item['serviceId'], {})
        brand = brand_by_id[item['brandId']]
        model_routes = set()
        for model in data['models']:
            if model['brandId'] == brand['id']:
                model_routes.update(model['routePaths'])
        model_destinations = sorted(path for path in before_links if path.removeprefix('/ar') in model_routes)
        previous_specialists = sorted(path for path in before_links if route_by_path.get(urlsplit(path).path, {}).get('family') in ('article', 'workshop-guide', 'model', 'specialist'))
        tables['inventory'].append({
            **common, 'brand_name': brand['nameAr' if item['language'] == 'ar' else 'nameEn'],
            'counterpart': item['counterpart'], 'canonical': after['canonical'], 'indexable': item['indexable'],
            'current_title': before['title'], 'current_description': before['description'], 'current_h1': ' | '.join(before['h1']),
            'baseline_visible_intro': item['before_intro'],
            'baseline_h2_h3': ' | '.join(before['h2'] + before['h3']),
            'baseline_model_destinations': ' | '.join(model_destinations),
            'baseline_specialist_destinations': ' | '.join(previous_specialists),
            'L2_service_component_and_system_context': service_meta.get('components', '') + ' / ' + service_meta.get('systems', ''),
            'L2_service_symptom_context': service_meta.get('symptoms', ''),
            'baseline_link_count': len(before_links),
            'structured_types': ' | '.join(item['schema_types_after']),
            'baseline_static_sha256': item['before_sha256'],
            'capability_status': item['capability'], 'technical_compatibility': item['compatibility'],
            'reviewed_scope': item['scope'], 'runtime_scope_guard': guard,
            'primary_intent': after['h1'][0],
            '28d_exact_page_clicks': source.get('Clicks', ''), '28d_exact_page_impressions': source.get('Impressions', ''),
            '28d_exact_page_position': source.get('Average position', ''), 'exact_pages_source_row': source.get('Source row', ''),
            'disposition': decision, 'modified': item['changed'],
            'scope_evidence': ' | '.join(item['evidence']),
        })
        if item['changed_fields']:
            tables['metadata'].append({
                **common, 'changed_fields': ' | '.join(item['changed_fields']),
                **{f'{field}_{label}': ' | '.join(values[field]) if field == 'h1' else values[field]
                   for label, values in [('l4', before), ('l5', after)] for field in ('title', 'description', 'h1')},
                'reason': decision, 'scope_guard': guard,
            })
        authored = {
            link['path']: (section['heading'], link['label'])
            for section in copy.get('sections', []) for link in section.get('links', [])
        }
        for target in sorted(before_links | after_links | set(authored)):
            route = route_by_path.get(urlsplit(target).path, {})
            heading, label = authored.get(target, ('', ''))
            status = ('authored, new pair' if target in item['new_contextual'] else 'authored, existing pair') if target in authored else (
                'existing relevant link' if target in after_links else 'removed from inherited offer/navigation display'
            )
            if not route and not heading:
                status = 'inherited alias or fragment for review'
            tables['links'].append({
                **common, 'target': target, 'status': status, 'target_family': route.get('family', ''),
                'target_indexable': route.get('indexable', ''), 'baseline': target in before_links,
                'candidate': target in after_links, 'authored_context': heading, 'authored_anchor': label,
            })
        tables['canonical'].append({
            'kind': 'localized existing owner', **common, 'intent': after['h1'][0],
            'canonical': after['canonical'], 'counterpart': item['counterpart'], 'indexable': item['indexable'],
            'related_distinct_owner': service_meta.get('canonical_ar' if item['language'] == 'ar' else 'canonical_or_existing_owner_en', ''),
            'decision': (
                'Preserve existing Arabic noindex for installation and separate fitted-door fault assessment'
                if item['id'] == 'rox:soft-close-door-installation' and item['language'] == 'ar'
                else 'Preserve current canonical and its established indexation decision'
            ),
        })
        for section in copy.get('sections', []):
            tables['keywords'].append({
                **common, 'evidence_grain': 'Authored, no GSC metrics',
                'exact_query_or_topic': section['heading'], 'language_as_exported': item['language'],
                'editorial_owner': after['canonical'], 'recommended_destination': ' | '.join(link['path'] for link in section.get('links', [])),
                'publication_boundary': 'Existing scoped content; no new operation grant', 'period': '', 'clicks': '',
                'impressions': '', 'position': '', 'ctr_validation': '', 'source': ' | '.join(item['evidence']),
            })

    priority_services = {
        'head-unit-repair-dubai', 'cadillac-cue-screen-repair-dubai', 'mercedes-audio-upgrade-dubai', 'transmission-repair-dubai',
        'suspension-repair-dubai', 'brake-repair-dubai', 'oil-change-dubai', 'car-service-dubai', 'exhaust-repair-dubai',
        'soft-close-door-repair-dubai', 'soft-close-door-installation',
    }
    for keyword in read_csv(args.l2 / '10-master-keyword-register.csv'):
        owner = keyword['canonicalOwner']
        proposed = keyword['recommendedDestination']
        owner_page = page_by_path.get(urlsplit(owner).path)
        recommended_page = page_by_path.get(urlsplit(proposed).path)
        candidate = owner_page or recommended_page or {}
        related = keyword['serviceId'] in priority_services or keyword['brandId'] in brand_by_id
        if (not candidate and not related) or keyword['commercialRelevance'].casefold().startswith('irrelevant'):
            continue
        tables['keywords'].append({
            'id': candidate.get('id', ''), 'brandId': keyword['brandId'], 'serviceId': keyword['serviceId'],
            'batch': candidate.get('batch', ''), 'language': candidate.get('language', ''), 'path': candidate.get('path', ''),
            'evidence_grain': 'Queries worksheet; no page attribution' if keyword['source'] == 'search-console-query' else 'Historic audit or unmeasured research',
            'exact_query_or_topic': keyword['exactQuery'] or keyword['clusterLabel'],
            'language_as_exported': keyword['language'], 'editorial_owner': owner, 'recommended_destination': proposed,
            'publication_boundary': keyword['publicationEligibility'], 'period': keyword['period'], 'clicks': keyword['clicks'],
            'impressions': keyword['impressions'], 'position': keyword['position'], 'ctr_validation': keyword['ctrValidation'],
            'source': f'{keyword["evidenceSource"]} {keyword["sourceRow"]}'.strip(),
        })

    focus = [
        ('Head unit and infotainment screening', '/services/head-unit-repair-dubai', '/brands/bmw-service-dubai/electrical-repair', 'Cross-brand head unit service owns generic component intent. Fitted iDrive and MMI enquiries can use approved vehicle electrical owners.'),
        ('Cadillac SRX and XTS CUE screen and digitizer', '/services/cadillac-cue-screen-repair-dubai', '/brands/cadillac-service-dubai/electrical-repair', 'Retain the English specialist owner for CUE. Cadillac electrical remains a broader valid noindex intake page. Use the Arabic shared electrical assessment.'),
        ('Arabic Cadillac electrical and displays', '/ar/services/auto-electrical-repair-dubai', '/ar/brands/cadillac-service-dubai/electrical-repair', 'Keep the valid Arabic electrical intake and its existing robots. There is no Arabic dedicated CUE owner.'),
        ('COMAND failure versus audio upgrade', '/services/mercedes-electrical-repair-dubai', '/services/mercedes-audio-upgrade-dubai', 'Direct faults to electrical diagnosis or existing infotainment owner. The upgrade service retains different intent and no L5 edits.'),
        ('Generic gearbox fault versus BMW xDrive or transmission concern', '/services/transmission-repair-dubai', '/brands/bmw-service-dubai/transmission-repair', 'Model guide and fitted gearbox or transfer-case content support the distinct BMW owner.'),
        ('Porsche PDK warnings', '/brands/porsche-service-dubai/transmission-repair', '/porsche/problems/pdk-warning-message', 'Preserve the existing commercial owner, educational warning guide and model-specific fitment.'),
        ('Range Rover overnight ride drop', '/brands/range-rover-service-dubai/suspension-repair', '/brands/land-rover-service-dubai/suspension-repair', 'Keep owner and family guidance distinct. Fitment differs by vehicle, including Discovery and Defender.'),
        ('Brakes and handbrake', '/services/brake-repair-dubai', '/brands/range-rover-service-dubai/brake-repair', 'Generic service and fitted brand assessment are different. Retain high-CTR validation flags and inspect exact landing attribution separately.'),
        ('ROX 01 installed soft-close fault versus new installation', '/services/soft-close-door-repair-dubai', '/brands/rox-service-dubai/soft-close-door-installation', 'Retain repair and installation intent separately and preserve the Arabic installation noindex.'),
        ('Engine oil and dated maintenance', '/services/oil-change-dubai', '/services/car-service-dubai', 'Protect single oil service, complete scheduled maintenance and separate Mercedes oil ownership.'),
        ('Exhaust fault versus performance', '/services/exhaust-repair-dubai', '/tuning', 'Separate physical fault diagnosis from performance upgrades. Preserve historical tuning redirects and current canonical.'),
    ]
    for intent, owner, distinct, decision in focus:
        route = route_by_path[owner]
        tables['canonical'].append({
            'kind': 'priority ownership review', 'id': '', 'brandId': '', 'serviceId': '', 'batch': 'L5.8',
            'language': 'ar' if owner.startswith('/ar/') else 'en', 'path': owner, 'intent': intent,
            'canonical': ORIGIN + owner, 'counterpart': '', 'indexable': route['indexable'],
            'related_distinct_owner': ORIGIN + distinct, 'decision': decision,
        })
    names = {
        'inventory': '02-brand-service-page-inventory.csv',
        'metadata': '03-metadata-before-after.csv',
        'keywords': '04-brand-service-keyword-coverage.csv',
        'links': '09-contextual-internal-link-register.csv',
        'canonical': '10-canonical-ownership-and-cannibalization-review.csv',
    }
    args.output.mkdir(parents=True, exist_ok=True)
    for key, filename in names.items():
        write_csv(args.output / filename, tables[key])
        print(f'{filename}: {len(tables[key])} rows')


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--inventory', type=Path, default=Path('release-qa.local/l5/registry-selection.json'))
    p.add_argument('--rendered', type=Path, default=Path('release-qa.local/l5/rendered-evidence.json'))
    p.add_argument('--l2', type=Path, default=Path('docs/seo/L2'))
    p.add_argument('--output', type=Path, default=Path('docs/seo/L5'))
    p.add_argument('--audit-pages', type=Path)
    main(p.parse_args())
