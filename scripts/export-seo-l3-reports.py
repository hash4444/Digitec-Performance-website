#!/usr/bin/env python3
"""Write the L3 evidence tables from verified builds and the retained audits."""

import argparse
import csv
import json
import re
import unicodedata
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlsplit


ORIGIN = 'https://digitecme.com'


def read_csv(path):
    with path.open(encoding='utf-8-sig', newline='') as source:
        return list(csv.DictReader(source))


def write_csv(path, rows):
    assert rows, path
    with path.open('w', encoding='utf-8-sig', newline='') as result:
        writer = csv.DictWriter(result, fieldnames=list(rows[0]), lineterminator='\n')
        writer.writeheader()
        writer.writerows(rows)


def unique_text(values):
    return ' | '.join(dict.fromkeys(value for value in values if value))


def normalize_phrase(value):
    value = unicodedata.normalize('NFKC', value).casefold()
    value = re.sub(r'[\u0640\u064b-\u065f\u0670]', '', value)
    value = value.translate(str.maketrans('أإآٱى', 'ااااي'))
    return ' '.join(re.findall(r'\w+', value))


def intent_of(r):
    return {'commercial-service': 'Exact existing service owner', 'brand-service': 'ROX 01 retrofit and fitment enquiry',
            'local-service': 'Local workshop discovery or recovery coordination',
            'program': 'Existing scoped performance or conversion program'}.get(r['pageType'], r['pageType'])


def run(args):
    data = json.loads(args.verification.read_bytes())
    if data['summary']['failures']:
        raise ValueError('Resolve the rendered checks before exporting L3 evidence.')
    selection = json.loads(args.inventory.read_bytes())
    services = {row['id']: row for row in selection['services']}
    routes = {row['path']: row for row in selection['routes']}
    pages = {row['path']: row for row in data['pages']}
    l2 = args.l2
    components = {row['component_id']: row for row in read_csv(l2 / '06-master-component-register.csv')}
    symptoms = {row['symptom_id']: row for row in read_csv(l2 / '08-master-symptom-register.csv')}
    keywords = read_csv(l2 / '10-master-keyword-register.csv')
    local_gsc = read_csv(args.audit_dir / '16-landing-page-opportunities.csv')
    undecorated_urls = {f'{ORIGIN}{path}' for path in routes}
    page_gsc = {row['Landing page exact URL']: row for row in local_gsc if row['Reporting window'] == '28d'}
    keywords_by_service = defaultdict(list)
    for keyword in keywords:
        if keyword['serviceId']:
            for key in keyword['serviceId'].split(' | '):
                keywords_by_service[key].append(keyword)

    inventory, metadata = [], []
    components_rows, symptoms_rows, links_rows = [], [], []
    for path, page in pages.items():
        service = services[page['id']]
        before, after = page['before'], page['after']
        observed = page_gsc.get(f'{ORIGIN}{path}', {})
        links_authored = [link for section in page['copy']['sections'] for link in section.get('links', [])]
        primary_extras = unique_text(phrase['intent'] for phrase in keywords_by_service[page['id']] if phrase['commercialRelevance'] != 'Irrelevant')
        inventory.append(dict(service_id=page['id'], page_type=service['pageType'], batch=page['batch'], locale=page['language'],
                              canonical=after['canonical'], existing_en_url=f'{ORIGIN}{service["canonicalPath"]}',
                              existing_ar_url=f'{ORIGIN}{service["arabicPath"]}' if service['arabicPath'] else '',
                              indexable=routes[path]['indexable'], original_title=before['title'], original_description=before['description'],
                              original_h1=unique_text(before['h1']), original_h2=unique_text(before['h2']), primary_intent=intent_of(service),
                              secondary_intents=primary_extras, source_page_clicks_28d=observed.get('Clicks', ''),
                              source_page_impressions_28d=observed.get('Impressions', ''), source_page_ctr_percent_28d=observed.get('CTR percent', ''),
                              source_page_avg_position_28d=observed.get('Average position', ''), source_page_ctr_validation=observed.get('CTR validation flag', ''),
                              observation_status='Exact Pages worksheet row; independent from query observations' if observed else 'No exact URL row in this Pages export',
                              original_internal_links=unique_text(page['before_links']), original_schema=unique_text(page['schema_types_before']),
                              contextual_component_ids=unique_text(page['componentIds']), contextual_symptom_ids=unique_text(page['symptomIds']),
                              manufacturer_system_ids=unique_text(page['systemIds']), brand_relationship_paths=unique_text(
                                  link['path'] for link in links_authored if '/brands/' in link['path']),
                              scope_requirement='Exact fitted vehicle and requested operation; no new capability approved from L3 copy',
                              status='Optimized and verified in initial HTML', structured_data_change=before['schema'] != after['schema'],
                              evidence=unique_text(page['evidence'])))
        metadata.append(dict(service_id=page['id'], batch=page['batch'], locale=page['language'], canonical=after['canonical'],
                             before_title=before['title'], after_title=after['title'], before_description=before['description'],
                             after_description=after['description'], before_h1=unique_text(before['h1']), after_h1=unique_text(after['h1']),
                             fields_changed=unique_text(page['changed_fields']),
                             justification=(f'{intent_of(service)}; improve search promise while preserving existing route and scope'
                                            if page['changed_fields'] else 'Current specific metadata retained; improve relevant initial HTML and contextual links'),
                             governance='URL, hreflang, robots and existing enquiry destinations preserved'))
        for component_id in page['componentIds']:
            component = components[component_id]
            components_rows.append(dict(service_id=page['id'], batch=page['batch'], locale=page['language'], canonical=after['canonical'], component_id=component_id,
                                        name=component['name_ar' if page['language'] == 'ar' else 'name_en'], parent_system=component['parent_system'],
                                        model_limit=component['fitment_limits'], diagnostic_context=component['diagnostic_relationship'],
                                        scope='Editorial diagnostic context; no newly approved repair, replacement or programming',
                                        capability=component['capability'], evidence=unique_text([component['evidence'], *page['evidence']])))
        for symptom_id in page['symptomIds']:
            symptom = symptoms[symptom_id]
            guides = symptom['existing_symptom_guides'].split(' | ')
            new_links = [link['path'] for link in links_authored if f'{ORIGIN}{link["path"]}' in guides]
            symptoms_rows.append(dict(service_id=page['id'], batch=page['batch'], locale=page['language'], canonical=after['canonical'], symptom_id=symptom_id,
                                      customer_phrase=symptom['name_ar' if page['language'] == 'ar' else 'name_en'], urgency=symptom['urgency'],
                                      diagnostic_uncertainty=symptom['diagnostic_uncertainty'], existing_guide_candidates=unique_text(guides),
                                      linked_guide_paths=unique_text(new_links), evidence=unique_text([symptom['evidence'], *page['evidence']])))
        authored_targets = {link['path'] for link in links_authored}
        for link in links_authored:
            target = urlsplit(link['path']).path
            links_rows.append(dict(service_id=page['id'], locale=page['language'], source=after['canonical'], target=f'{ORIGIN}{link["path"]}',
                                   anchor=link['label'], relationship='brand or brand-service' if '/brands/' in target else 'service or educational context',
                                   status='New source-to-target pair' if link['path'] in page['new_contextual'] else 'Existing destination reinforced in context',
                                   eligibility='Existing indexable route in the matching language', evidence=unique_text(page['evidence'])))
        for target in sorted((set(page['before_links']) | set(page['after_links'])) - authored_targets):
            parts = urlsplit(target)
            if parts.netloc and parts.netloc != 'digitecme.com':
                continue
            if '/brands/' not in parts.path or parts.path == path:
                continue
            if target in page['before_links'] and target in page['after_links']:
                status = 'Existing brand navigation retained'
            elif target in page['before_links']:
                status = 'Broad brand grid placement removed; directory retained'
            else:
                status = 'Existing directory navigation link'
            links_rows.append(dict(service_id=page['id'], locale=page['language'], source=after['canonical'], target=f'{ORIGIN}{parts.path}',
                                   anchor='', relationship='existing brand navigation', status=status,
                                   eligibility='Existing route' if parts.path in routes else 'Historical baseline reference',
                                   evidence='Exact initial HTML link comparison'))

    audited = [row for row in keywords if row['source'] == 'requested-taxonomy']
    clusters = defaultdict(list)
    for row in keywords:
        clusters[row['clusterId']].append(row)
    assert len(audited) == 164 and len(clusters) == 915

    def keyword_record(row, members, kind):
        candidates = [member['canonicalOwner'] for member in members if member['canonicalOwner'] in undecorated_urls]
        proposals = [member['recommendedDestination'] for member in members if member['recommendedDestination'] in undecorated_urls]
        owner = candidates[0] if candidates and len(set(candidates)) == 1 else ''
        owned_page = pages.get(urlsplit(owner).path)
        coverage = 'No single approved owner assigned for review'
        if owner:
            coverage = 'Existing alternate or brand owner outside L3 edits'
        if owned_page:
            phrase = normalize_phrase(row['normalizedQuery'] if kind == 'audited source label' else row['clusterLabel'])
            copy = owned_page['copy']
            visible = normalize_phrase(' '.join([owned_page['after']['title'], owned_page['after']['description'],
                                                copy.get('intro', ''), *[term for section in copy['sections'] for term in [section['heading'], *section['paragraphs']]]]))
            coverage = ('Phrase appears in the optimized initial page title or copy' if phrase and phrase in visible else
                        'Related existing owner optimized; exact phrase or operation remains a research item')
        return dict(scope=kind, id=row['id'] if kind == 'audited source label' else row['clusterId'], cluster_id=row['clusterId'],
                    label=row['exactQuery'] if kind == 'audited source label' else row['clusterLabel'], language=unique_text(member['language'] for member in members),
                    existing_editorial_owner=owner, existing_owner_candidates=unique_text(sorted(set(candidates))),
                    recommendation_for_review=unique_text(sorted(set(proposals))), intent=unique_text(member['intent'] for member in members),
                    l2_coverage=row['coverageStatus'], l3_coverage=coverage, provenance=row['evidenceSource'] if kind == 'audited source label' else 'L2 10-master-keyword-register.csv',
                    attribution_boundary='Editorial ownership only. Query and Pages observations are independent; overlapping windows are not summed.',
                    capability_prerequisite=row['capabilityPrerequisite'], eligibility=row['publicationEligibility'])

    keyword_rows = [keyword_record(row, [row], 'audited source label') for row in audited]
    keyword_rows.extend(keyword_record(members[0], members, 'normalized intent cluster') for members in clusters.values())

    args.output.mkdir(parents=True, exist_ok=True)
    reports = {
        '02-service-page-inventory.csv': inventory, '03-metadata-before-after.csv': metadata,
        '04-service-keyword-coverage.csv': keyword_rows, '05-component-coverage.csv': components_rows,
        '06-symptom-coverage.csv': symptoms_rows, '07-brand-service-internal-links.csv': links_rows,
    }
    for filename, rows in reports.items():
        write_csv(args.output / filename, rows)
    print(json.dumps({name: len(rows) for name, rows in reports.items()}, indent=2))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    for option in ('verification', 'inventory', 'l2', 'audit-dir', 'output'):
        parser.add_argument(f'--{option}', type=Path, required=True)
    run(parser.parse_args())
