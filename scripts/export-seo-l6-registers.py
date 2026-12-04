#!/usr/bin/env python3
"""Project the accepted L2/L3 inventories into a safe local discovery review."""

import argparse
import csv
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit

ORIGIN = 'https://digitecme.com'
AUTO_REPAIR = 'Auto repair shop'
PUBLISHED_DRAFTS = {
    'mechanical-repair-dubai': ('Mechanical and cooling assessment', 'فحص الأعطال الميكانيكية والتبريد', 'Discuss leaks, cooling or drivability symptoms and the checks available for the fitted vehicle.', 'ناقش التسرب أو التبريد أو تغير أداء السيارة لتحديد الفحص المتاح حسب التجهيز.'),
    'car-diagnostics-dubai': ('Vehicle diagnostics', 'تشخيص أعطال السيارات', 'Assess warning messages and symptoms using vehicle-specific checks and supported diagnostic access.', 'فحص رسائل التحذير والأعراض حسب تجهيز السيارة ووظائف التشخيص المتاحة.'),
    'transmission-repair-dubai': ('Transmission and gearbox assessment', 'فحص القير وناقل الحركة', 'Review the fitted gearbox, shift behavior and reported warnings before confirming service or repair options.', 'مراجعة القير المركّب والتبديلات والتحذيرات قبل تحديد خيارات الصيانة أو الإصلاح.'),
    'suspension-repair-dubai': ('Suspension assessment', 'فحص نظام التعليق', 'Check ride-height concerns, noises and the installed suspension equipment before outlining work.', 'مراجعة ارتفاع السيارة والأصوات ونظام التعليق المركّب قبل تحديد نطاق العمل.'),
    'steering-repair-dubai': ('Steering assessment', 'فحص نظام التوجيه', 'Review heavy steering, vibration or pulling with attention to the fitted steering and nearby components.', 'مراجعة ثقل المقود أو الرجفة أو انحراف السيارة حسب تجهيز التوجيه والقطع المرتبطة.'),
    'brake-repair-dubai': ('Brake and parking-brake inspection', 'فحص الفرامل وفرامل اليد', 'Review brake noise, vibration, warnings and the fitted parking-brake type before recommending work.', 'مراجعة أصوات الفرامل والرجفة والتحذيرات ونوع فرامل اليد قبل اقتراح العمل.'),
    'car-service-dubai': ('Scheduled vehicle maintenance', 'الصيانة الدورية للسيارات', 'Review the schedule, service history and fitted systems to identify maintenance due.', 'مراجعة جدول الصيانة والسجل وتجهيزات السيارة لتحديد البنود المستحقة.'),
    'oil-change-dubai': ('Engine oil and filter service', 'خدمة زيت المحرك والفلتر', 'Confirm oil approval and filter fitment for the combustion engine. Hybrid requirements depend on the vehicle.', 'تأكيد مواصفة الزيت والفلتر لمحرك الاحتراق. تختلف المتطلبات في السيارات الهجينة بحسب التجهيز.'),
    'tire-repair-dubai': ('Tyre inspection', 'فحص الإطارات', 'Check a pressure warning, damage or wear against the fitted tyre and axle requirements.', 'فحص تحذير الضغط أو الضرر أو التآكل وفق الإطار المركّب ومتطلبات المحور.'),
    'battery-replacement-dubai': ('Low-voltage battery assessment', 'فحص البطارية منخفضة الجهد', 'Identify the auxiliary battery specification and checks available before proposing compatible replacement.', 'تحديد مواصفة البطارية المساعدة والفحص المتاح قبل اقتراح بديل متوافق.'),
    'exhaust-repair-dubai': ('Exhaust inspection', 'فحص نظام العادم', 'Assess noise, leaks or warnings on a fitted combustion exhaust system.', 'فحص الضوضاء أو التسرب أو التحذيرات في نظام عادم محرك الاحتراق المركّب.'),
    'auto-electrical-repair-dubai': ('Vehicle electrical assessment', 'فحص كهرباء السيارات', 'Review electrical symptoms, supply and communication faults within the available vehicle-specific scope.', 'مراجعة الأعراض الكهربائية وأعطال التغذية والاتصال وفق نطاق الفحص المتاح للسيارة.'),
    'car-ac-repair-dubai': ('Cabin air-conditioning assessment', 'فحص تكييف المقصورة', 'Check cabin cooling, airflow and fitted AC equipment before work is agreed.', 'فحص تبريد المقصورة وتدفق الهواء وتجهيزات التكييف قبل الاتفاق على العمل.'),
    'car-body-repair-dubai': ('Bodywork and paint assessment', 'فحص الهيكل والطلاء', 'Review visible impact or finish damage and confirm a suitable inspection or specialist referral.', 'مراجعة الضرر الظاهر في الهيكل أو الطلاء وتحديد الفحص المناسب أو الإحالة إلى مختص.'),
    'paint-protection-film': ('Paint protection film', 'أفلام حماية الطلاء', 'Assess paint condition and coverage needs before confirming film and fitting options.', 'مراجعة حالة الطلاء ونطاق التغطية قبل تحديد خيارات الفيلم والتركيب.'),
    'ceramic-coating': ('Ceramic coating assessment', 'تقييم الطلاء السيراميكي', 'Review paint condition and required preparation before agreeing a coating scope.', 'مراجعة حالة الطلاء والتحضير المطلوب قبل الاتفاق على نطاق الطلاء السيراميكي.'),
    'car-polishing-dubai': ('Paint correction assessment', 'تقييم تصحيح الطلاء', 'Assess the surface and defect depth to identify a suitable correction scope.', 'فحص السطح وعمق العيب لتحديد نطاق التصحيح المناسب.'),
    'head-unit-repair-dubai': ('Head unit and infotainment assessment', 'فحص وحدة الترفيه والشاشة', 'Identify the fitted system and whether the symptom affects the screen, controls, audio or power supply.', 'تحديد النظام المركّب وما إذا كان العطل يخص الشاشة أو التحكم أو الصوت أو التغذية.'),
    'fuel-system-repair-dubai': ('Fuel-system assessment', 'فحص نظام الوقود', 'Review an applicable combustion fuel system and the warning or symptoms before defining the available checks.', 'مراجعة نظام الوقود في محرك الاحتراق الملائم والتحذير أو الأعراض قبل تحديد الفحص المتاح.'),
}

STANDALONE_HOLD = {
    'soft-close-door-repair-dubai': 'Fitted soft-close fault assessment remains distinct from installation. Confirm supported output and parts.',
    'soft-close-door-installation': 'ROX 01 compatibility only. Confirm doors, wiring, parts and provider. Keep the existing locale policy.',
    'cadillac-cue-screen-repair-dubai': 'Keep the existing specialist owner. Confirm unit fitment and supported operation. Consolidate under infotainment for Profile review.',
    'mercedes-audio-upgrade-dubai': 'Keep the existing upgrade owner separate from faults. Verify the hardware, installation provider and available operation.',
    'roadside-assistance-dubai': 'Confirm who provides assistance, availability and terms. Do not claim an independently operated service or hours without evidence.',
    'tuning': 'Keep existing performance-project enquiries and verify software, hardware, legal applicability and service provider for each proposal.',
    'vrx': 'Use as a link to project enquiry information. Confirm fitment and actual installation scope separately.',
    'paint-protection-dubai': 'Keep as a website hub. Candidate Profile entries are film and ceramic coating when separately confirmed.',
    'garage-near-me-dubai': 'Existing local landing page. Reuse the single location and the actual service entry rather than listing a duplicate.',
    'car-garage-dubai': 'Existing Al Quoz landing page. Do not add another business location or service listing for this wording.',
}

CAUTIONS = {
    'mechanical-repair-dubai': 'Internal engine rebuild and provider require separate approval.',
    'transmission-repair-dubai': 'Identify the fitted unit. Fluid service, internal repair, rebuild and programming have separate gates.',
    'car-ac-repair-dubai': 'Identify the fitted compressor. High-voltage, refrigerant and access limitations apply.',
    'auto-electrical-repair-dubai': 'Coding, programming, component repair and high-voltage work need an operation-specific decision.',
    'battery-replacement-dubai': 'Auxiliary low-voltage batteries only. Traction batteries and charging require separate qualified review.',
    'car-body-repair-dubai': 'Structural, carbon and calibration work requires specialist confirmation.',
    'head-unit-repair-dubai': 'Separate display, digitizer, main unit, coding and upgrade operations after fitment checks.',
    'fuel-system-repair-dubai': 'Combustion fuel systems only. High-pressure work and provider need exact confirmation.',
    'exhaust-repair-dubai': 'Combustion scope only. Exhaust repair and performance upgrades have distinct owners.',
    'oil-change-dubai': 'Combustion engine only. A range extender uses its generator-engine specification.',
}

LOCAL = {
    'Dubai / Al Quoz explicit', 'Dubai service research', 'Near-me explicit', 'Implicit local workshop', 'UAE explicit',
}


def read_csv(path):
    with path.open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def write_csv(path, rows):
    with path.open('w', encoding='utf-8-sig', newline='') as stream:
        writer = csv.DictWriter(stream, fieldnames=list(rows[0]), lineterminator='\n')
        writer.writeheader()
        writer.writerows(rows)


def produce(args):
    routes = {row['canonical_owner']: row for row in read_csv(args.l2 / '11-canonical-url-ownership.csv')
              if row['record_kind'] == 'route' and row['canonical_owner']}
    # The route inventory is the eligibility source. The catalogue can retain
    # nonpublishable review rows independently of whether its owner is indexable.
    assert len(routes) == 1256, len(routes)
    alignment = {row['service_id']: row for row in read_csv(args.l3 / '10-google-maps-service-alignment.csv')}
    catalogue = []
    for row in read_csv(args.l2 / '13-google-maps-service-mapping.csv'):
        key = row['service_id']
        current = alignment[key]
        existing = row['existing_destination']
        assert existing in routes, existing
        if key in PUBLISHED_DRAFTS:
            name_en, name_ar, text_en, text_ar = PUBLISHED_DRAFTS[key]
            action = 'Shortlist for owner review. Confirm the actual Profile label, operation and provider before proposing an edit.'
            status = 'Existing bounded website operation; GBP inventory unverified'
        elif key in STANDALONE_HOLD:
            name_en = row['proposed_gbp_name']
            name_ar = text_en = text_ar = ''
            action = STANDALONE_HOLD[key]
            status = 'Existing owner for reference; separate Profile publication on hold'
        else:
            name_en = row['proposed_gbp_name']
            name_ar = text_en = text_ar = ''
            action = 'Keep the dedicated website owner. Consolidate under the applicable generic service family instead of duplicating by manufacturer.'
            status = 'Existing specialist owner; individual service entry excluded from draft shortlist'
        catalogue.append({
            'service_id': key, 'website_owner_en': existing, 'website_owner_ar': current['existing_canonical_ar'],
            'category_basis': AUTO_REPAIR, 'label_en': name_en, 'label_ar': name_ar, 'draft_en': text_en, 'draft_ar': text_ar,
            'capability_status': status, 'brand_context_requires_fitment': row['associated_brands'],
            'compatibility_and_provider_limits': CAUTIONS.get(key, current['documented_or_pending_scope']),
            'workshop_review_refs': ' | '.join(filter(None, (current['workshop_decision_id'], current['related_workshop_decision_ids']))),
            'public_edition_status': 'Individual GBP service status unavailable from public listing',
            'proposed_action': action, 'scope_evidence': current['evidence_source'],
            'account_action': 'None', 'native_ar_review': 'Pending for drafted Arabic labels' if name_ar else 'No individual Arabic entry proposed',
        })
    assert len(catalogue) == 43 and len({row['service_id'] for row in catalogue}) == 43

    def allowed(url):
        return urlsplit(url).netloc == 'digitecme.com' and routes.get(url, {}).get('indexable', '').lower() == 'true'

    keywords = []
    omitted = Counter()
    for row in read_csv(args.l2 / '10-master-keyword-register.csv'):
        if row['location'] not in LOCAL:
            omitted['no approved local qualifier'] += 1
            continue
        relevance = row['commercialRelevance'].lower()
        if any(token in relevance for token in ('irrelevant', 'other named market', 'unclear relevance')) or row['coverageStatus'] == 'excluded':
            omitted['excluded or unclear intent'] += 1
            continue
        owner = row['canonicalOwner']
        alternative = row['recommendedDestination']
        target = owner if allowed(owner) else alternative if allowed(alternative) else ''
        if target:
            path = urlsplit(target).path
            locale = 'ar' if path == '/ar' or path.startswith('/ar/') else 'en'
            note = 'Existing eligible alternate, validate exact ownership' if target != owner else 'Existing canonical editorial owner'
            if row['language'] == 'ar' and locale == 'en':
                note = 'Existing English owner; retain the documented Arabic scope and verify any Arabic alternative independently'
        else:
            locale = ''
            note = 'Unassigned local intent or held route. Review ownership and fitment before targeting.'
        keywords.append({
            'record_id': row['id'], 'cluster_id': row['clusterId'], 'cluster': row['clusterLabel'],
            'query_or_research_phrase': row['exactQuery'] or row['normalizedQuery'] or row['clusterLabel'],
            'language': row['language'], 'local_scope': row['location'], 'brand_id': row['brandId'],
            'service_id': row['serviceId'], 'manufacturer_system': row['manufacturerSystem'], 'symptom': row['symptom'],
            'existing_editorial_owner': owner, 'eligible_target_for_review': target, 'target_language': locale,
            'ownership_note': note, 'publication_scope': row['publicationEligibility'],
            'period': row['period'], 'clicks': row['clicks'], 'impressions': row['impressions'],
            'position': row['position'], 'ctr_validation': row['ctrValidation'],
            'evidence_grain': 'Independent Queries worksheet' if row['source'] == 'search-console-query' else 'Local intent research or historical audit',
            'source': ' '.join(filter(None, (row['evidenceSource'], row['sourceRow']))),
        })
    args.output.mkdir(parents=True, exist_ok=True)
    write_csv(args.output / '05-google-business-profile-service-catalog.csv', catalogue)
    write_csv(args.output / '06-local-keyword-register.csv', keywords)
    print(f'{len(catalogue)} website owners reviewed, {len(PUBLISHED_DRAFTS)} suggested operational labels.')
    print(f'{len(keywords)} intent observations, {len({row["cluster_id"] for row in keywords})} clusters, '
          f'{sum(bool(row["eligible_target_for_review"]) for row in keywords)} mapped rows. Excluded: {dict(omitted)}.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--l2', type=Path, default=Path('docs/seo/L2'))
    parser.add_argument('--l3', type=Path, default=Path('docs/seo/L3'))
    parser.add_argument('--output', type=Path, default=Path('docs/seo/L6'))
    produce(parser.parse_args())
