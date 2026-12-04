#!/usr/bin/env python3
"""Export L5 technical coverage and compatibility from checked local evidence."""

import argparse
import csv
import json
import re
from pathlib import Path


INPUT_ROOT = Path('release-qa.local/l5')
TECHNICAL_REVIEW = 'Confirm exact vehicle and fitted system. Diagnostic relevance does not approve a workshop operation.'
GUARD_SCOPE = {
    'preliminary': 'Preliminary assessment or referral only. Confirm handling, procedures, parts and the provider before booking.',
    'fitment': 'Confirm the fitted engine or gearbox. Inapplicable battery-electric model examples are excluded from applicable combustion and gearbox cards.',
    'electrified': 'Service scope is tied to the applicable hybrid or generator engine, auxiliary low-voltage system, or inspection operation.',
}
# These examples have direct citations in the L5 editorial review. The L2 model
# records do not always store a separate generation or model-year field for them.
ADDITIONAL_GENERATION_TERMS = {
    'bmw:x5': ('2023',),
    'bmw:x6': ('2023',),
    'corvette:c6': ('C6',),
    'corvette:c7-stingray': ('C7',),
    'corvette:c8-stingray': ('C8',),
    'corvette:e-ray': ('2024',),
    'porsche:911-carrera': ('997.2',),
    'range-rover:range-rover': ('L460',),
}


def load_json(path):
    return json.loads(path.read_text(encoding='utf-8'))


def joined(values):
    return ' | '.join(dict.fromkeys(str(value) for value in values if value))


def map_by_id(rows):
    result = {row['id']: row for row in rows}
    assert len(result) == len(rows), 'Duplicate source IDs'
    return result


def write_csv(path, rows):
    with path.open('w', encoding='utf-8-sig', newline='') as stream:
        writer = csv.DictWriter(stream, fieldnames=tuple(rows[0]), lineterminator='\n')
        writer.writeheader()
        writer.writerows(rows)
    print(f'{path.name}: {len(rows)} rows')


def match_model(fitment, model):
    return fitment['brandId'] == model['brandId'] and simple_name(fitment.get('model')) in {
        simple_name(model['modelKey']), simple_name(model['nameEn'])
    }


def simple_name(text):
    return re.sub(r'[^a-z0-9]', '', (text or '').casefold())


def fitment_text(fitment):
    years = fitment.get('years', {})
    if years.get('from') and years.get('from') == years.get('to'):
        years_label = f'MY {years["from"]}'
    elif years:
        years_label = f'MY {years.get("from", "?")}–{years.get("to", "?")}'
    else:
        years_label = ''
    return joined((fitment.get('model'), fitment.get('generation'), years_label, fitment.get('powertrain'),
                   fitment.get('scope'), fitment.get('source')))


def visible_copy(record):
    copy = record['copy']
    return joined([
        copy.get('intro'),
        *[paragraph for section in copy['sections'] for paragraph in section['paragraphs']],
    ])


def mentions(term, text):
    return bool(re.search(rf'(?<![\w]){re.escape(term)}(?![\w])', text, re.IGNORECASE))


def explicit_generation_examples(model, fitments, en, ar):
    # Catalog generations provide context. Highlight only identifiers found in authored text.
    generations = [re.sub(r'\s*\(.*\)$', '', gen['code']) for gen in model['generations']]
    for fitment in fitments:
        generation = fitment.get('generation')
        if generation:
            generations.append(generation)
            if ' LCI' in generation:
                generations.append(generation.removesuffix(' LCI'))
        years = fitment.get('years', {})
        if years.get('from') and years.get('from') == years.get('to'):
            generations.append(str(years['from']))
    generations = list(dict.fromkeys([*generations, *ADDITIONAL_GENERATION_TERMS.get(model['id'], ())]))
    return tuple(joined(term for term in generations if mentions(term, text)) for text in (en, ar))


def summaries(pair, brands):
    en, ar = pair
    brand = brands[en['brandId']]
    return {
        'relationship_id': en['id'],
        'batch': en['batch'],
        'brand_id': brand['id'],
        'brand_en': brand['nameEn'],
        'brand_ar': brand['nameAr'],
        'service_id': en['serviceId'],
        'canonical_en_path': en['path'],
        'canonical_ar_path': ar['path'],
    }


def coverage_rows(pairs, brands, components, systems, models, symptoms):
    component_rows, system_rows, model_rows, symptom_rows = [], [], [], []
    for en, ar in pairs:
        if not en.get('copy'):
            assert not ar.get('copy'), f'Partial bilingual authorship for {en["id"]}'
            continue
        assert ar.get('copy'), f'Missing Arabic authored copy for {en["id"]}'
        assert all(en[key] == ar[key] for key in ('componentIds', 'systemIds', 'modelIds', 'symptomIds'))
        common = summaries((en, ar), brands)
        source_fields = {
            'authored_scope': en['scope'],
            'authored_evidence': joined(en['evidence']),
            'workshop_boundary': TECHNICAL_REVIEW,
        }
        selected_systems = [systems[ident] for ident in en['systemIds']]
        for ident in en['componentIds']:
            item = components[ident]
            linked = [system['id'] for system in selected_systems if ident in system['componentIds']]
            component_rows.append({
                **common, 'component_id': ident, 'component_en': item['nameEn'], 'component_ar': item['nameAr'],
                'category': item['category'], 'selected_system_ids_with_component_in_l2': joined(linked),
                'vehicle_configuration_requirement': item['vehicleConfiguration'],
                'assessment_only_context': item['diagnosticRelationship'], 'component_capability_l2': item['capability'],
                'component_evidence_l2': joined(item['evidence']), **source_fields,
            })
        for item in selected_systems:
            fitments = [fitment for fitment in item['fitments'] if fitment['brandId'] == en['brandId']]
            system_rows.append({
                **common, 'manufacturer_system_id': item['id'], 'system_en': item['nameEn'], 'system_ar': item['nameAr'],
                'category': item['category'], 'technical_evidence_type': item['technicalEvidence'],
                'l2_fitments_for_this_manufacturer': joined(fitment_text(fitment) for fitment in fitments),
                'selected_components_mapped_to_system_in_l2': joined(ident for ident in en['componentIds'] if ident in item['componentIds']),
                'diagnostic_requirement': item['diagnosticRequirements'], 'system_capability_l2': item['capability'],
                'system_evidence_l2': joined(item['evidence']), **source_fields,
            })
        en_text, ar_text = visible_copy(en), visible_copy(ar)
        for ident in en['modelIds']:
            model = models[ident]
            fitments = [
                fitment for system in selected_systems for fitment in system['fitments'] if match_model(fitment, model)
            ]
            en_terms, ar_terms = explicit_generation_examples(model, fitments, en_text, ar_text)
            model_rows.append({
                **common, 'model_id': ident, 'model_en': model['nameEn'], 'model_ar_l2': model.get('nameAr', ''),
                'model_record_origin': model['modelSource'], 'market_evidence_l2': model.get('evidenceMarket', ''),
                'powertrain_labels_l2': joined(model.get('powertrains', [])),
                'generation_or_model_year_mentions_en': en_terms, 'generation_or_model_year_mentions_ar': ar_terms,
                'generation_references_l2': joined(gen['code'] for gen in model['generations']),
                'generation_qualifications_l2': joined(model.get('generationNotes', [])),
                'fitments_for_selected_systems_and_exact_model': joined(fitment_text(fitment) for fitment in fitments),
                'existing_model_paths': joined(model['routePaths']), 'model_evidence_l2': joined(model['evidence']),
                **source_fields,
            })
        for ident in en['symptomIds']:
            item = symptoms[ident]
            symptom_rows.append({
                **common, 'symptom_id': ident, 'symptom_en': item['nameEn'], 'symptom_ar': item['nameAr'],
                'system_category': item['category'], 'urgency_l2': item['urgency'],
                'possible_component_ids_l2': joined(item['componentIds']),
                'diagnostic_uncertainty': item['diagnosticUncertainty'],
                'diagnostic_paths_l2': joined(item['diagnosticServicePaths']),
                'educational_paths_l2': joined(item['educationalPaths']), 'symptom_evidence_l2': joined(item['evidence']),
                'authored_diagnostic_context_en': en_text, 'authored_diagnostic_context_ar': ar_text, **source_fields,
            })
    return component_rows, system_rows, model_rows, symptom_rows


def pair_scope(en, guards):
    notes = [GUARD_SCOPE[guard] for guard in guards]
    brand, service = en['brandId'], en['serviceKey']
    if brand == 'mercedes-benz':
        notes.append('Protected Mercedes service and locale canonicals. Keep oil ownership and fitted combustion scope.' if service == 'oil-change'
                     else 'Protected Mercedes service owner and specialist scope preserved.')
    if brand == 'tesla':
        notes.append('Tesla has no engine-oil, conventional exhaust or fuel-system owner in the 424 existing pairs. Auxiliary and traction operations have separate scope.')
    if brand == 'byd' and en['requiresCombustionEngine']:
        notes.append('Applies only to the fitted combustion side of a compatible hybrid after identifying that model and operation.')
    if brand == 'rox' and en['requiresCombustionEngine']:
        notes.append('Confirm range-extender generator engine and documented scope. Electric propulsion and traction service are separate.')
    if brand in ('tesla', 'byd', 'rox') and service == 'battery-replacement':
        notes.append('Battery assessment refers to the auxiliary low-voltage supply. Confirm chemistry and voltage before selecting parts.')
    if brand in ('tesla', 'byd', 'rox') and service == 'transmission-repair':
        notes.append('Identify the exact electrified drivetrain before assessment or referral.')
    if brand in ('tesla', 'byd', 'rox') and service in ('electrical-repair', 'engine-diagnostics', 'ac-repair', 'mechanical-repair'):
        notes.append('Confirm auxiliary or fitted climate checks separately from charging, traction and high-voltage operations.')
        if brand in ('byd', 'rox'):
            notes.append('Combustion diagnostics apply only to the corresponding fitted hybrid or generator engine.')
    if brand == 'rox' and service == 'soft-close-door-installation':
        notes.append('Existing installation pair preserved. EN is indexable and AR remains noindex. Fitted door faults follow their separate assessment owner.')
    if en['requiresCombustionEngine'] and not notes:
        notes.append('Applies to the corresponding fitted combustion equipment only. Identify the exact engine and procedure.')
    return joined(notes) or TECHNICAL_REVIEW


def compatibility_rows(pairs, brands, relationships, rendered):
    compatibility = []
    common_keys = ('operation', 'l2_compatibility', 'l2_capability', 'l2_publication', 'eligible_for_new_claims',
                   'l2_reason', 'required_confirmation')

    def technical_policy(row):
        fields = ('operation', 'compatibility', 'capability', 'publication', 'eligibleForNewClaims', 'reason', 'requiredConfirmation')
        return dict(zip(common_keys, [row.get(field, '') for field in fields]))

    def sources(row):
        return joined(item['source'] for item in row['evidence'])

    for en, ar in pairs:
        record = relationships[en['id']]
        assert record['sourceKind'] == 'brand-service' and not record['eligibleForNewClaims']
        assert record['canonicalPath'] == en['path'] and record['arabicPath'] == ar['path']
        output_en, output_ar = rendered[en['path']], rendered[ar['path']]
        assert output_en['guards'] == output_ar['guards'], f'Guard differs by locale for {en["id"]}'
        guards = output_en['guards']
        if 'preliminary' in guards:
            status = 'Visible scope narrowed to preliminary review'
        elif guards and en.get('copy'):
            status = 'Authored guidance and explicit scope correction'
        elif guards:
            status = 'Visible powertrain or operation scope corrected'
        elif en.get('copy'):
            status = 'Authored diagnostic or service guidance'
        else:
            status = 'Established scope and page content preserved'
        compatibility.append({
            'record_kind': 'existing brand-service pair', **summaries((en, ar), brands),
            'indexable_en': en['indexable'], 'indexable_ar': ar['indexable'],
            'brand_powertrain_labels_l2': joined(brands[en['brandId']]['powertrains']),
            'explicit_research_powertrain': '', 'requires_combustion_engine': en['requiresCombustionEngine'],
            'model_ids_or_hint': joined(en['modelIds']), 'manufacturer_system_ids': joined(en['systemIds']),
            'reference_path_not_a_new_owner': '', **technical_policy(record),
            'verified_rendered_guards': joined(guards), 'implementation_disposition': status,
            'current_limit_and_correction': pair_scope(en, guards), 'authored_or_existing_scope': en['scope'],
            'evidence': joined([sources(record), *en['evidence']]),
        })

    for record in relationships.values():
        if record['sourceKind'] != 'researched-intent':
            continue
        assert not record['eligibleForNewClaims']
        brand = brands[record['brandId']]
        blocked = record['publication'] == 'blocked'
        if record['compatibility'] == 'not-applicable':
            status = 'Incompatible operation blocked'
        elif blocked:
            status = 'Capability publication blocked'
        else:
            status = 'Research or conditional fitment, no new publication'
        compatibility.append({
            'record_kind': 'L2 researched combination', 'relationship_id': record['id'], 'batch': 'L5.8',
            'brand_id': brand['id'], 'brand_en': brand['nameEn'], 'brand_ar': brand['nameAr'],
            'service_id': record['serviceId'], 'canonical_en_path': '', 'canonical_ar_path': '',
            'indexable_en': '', 'indexable_ar': '', 'brand_powertrain_labels_l2': joined(brand['powertrains']),
            'explicit_research_powertrain': record.get('powertrain', ''), 'requires_combustion_engine': '',
            'model_ids_or_hint': joined((record.get('modelId'), record.get('modelHint'))),
            'manufacturer_system_ids': record.get('systemId', ''),
            'reference_path_not_a_new_owner': record.get('referencePath', ''), **technical_policy(record),
            'verified_rendered_guards': '', 'implementation_disposition': status,
            'current_limit_and_correction': record['requiredConfirmation'],
            'authored_or_existing_scope': 'Research record. No localized destination was added for this combination.',
            'evidence': sources(record),
        })
    return compatibility


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--selection', type=Path, default=INPUT_ROOT / 'registry-selection.json')
    parser.add_argument('--rendered', type=Path, default=INPUT_ROOT / 'rendered-evidence.json')
    parser.add_argument('--output', type=Path, default=Path('docs/seo/L5'))
    args = parser.parse_args()

    selection = load_json(args.selection)
    localized = {(row['id'], row['language']): row for row in selection['records']}
    pairs = sorted([(en, localized[(ident, 'ar')]) for (ident, language), en in localized.items() if language == 'en'],
                   key=lambda pair: (pair[0]['batch'], pair[0]['id']))
    assert len(localized) == len(selection['records']) == 848
    assert len(pairs) == 424
    assert all(en['counterpart'] == ar['path'] and ar['counterpart'] == en['path'] for en, ar in pairs)
    rendered_rows = load_json(args.rendered)['pages']
    rendered = {row['path']: row for row in rendered_rows}
    assert set(rendered) == {row['path'] for row in localized.values()} and len(rendered_rows) == len(rendered)
    assert all(rendered[row['path']]['id'] == row['id'] for row in localized.values())
    assert not any(en['requiresCombustionEngine'] for en, _ in pairs if en['brandId'] == 'tesla')

    brands, components, systems, models, symptoms, relationships = (
        map_by_id(selection[key]) for key in ('brands', 'components', 'manufacturerSystems', 'models', 'symptoms', 'relationships')
    )
    c, s, m, t = coverage_rows(pairs, brands, components, systems, models, symptoms)
    compatibility = compatibility_rows(pairs, brands, relationships, rendered)
    assert len(compatibility) == len(relationships)
    assert sum(row['l2_publication'] == 'blocked' for row in compatibility) == sum(
        row['publication'] == 'blocked' for row in relationships.values())

    args.output.mkdir(parents=True, exist_ok=True)
    write_csv(args.output / '05-brand-service-component-coverage.csv', c)
    write_csv(args.output / '06-brand-service-system-coverage.csv', s)
    write_csv(args.output / '07-brand-service-model-coverage.csv', m)
    write_csv(args.output / '08-brand-service-symptom-coverage.csv', t)
    write_csv(args.output / '12-powertrain-and-compatibility-review.csv', compatibility)


if __name__ == '__main__':
    main()
