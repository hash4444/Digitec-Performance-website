import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { createServer } from 'vite';
import { normalizeKeyword, parseSeoCsv } from '../src/lib/seo-registry/keywords.ts';
import { auditArabicTerms } from '../src/lib/seo-registry/audit-terms.ts';

const { values } = parseArgs({ options: { 'audit-dir': { type: 'string' }, dist: { type: 'string', default: 'dist' } } });
if (!values['audit-dir']) throw new Error('Pass --audit-dir pointing to the retained L1.1 phase-01-audit directory.');
const audit = filename => readFile(join(values['audit-dir'], filename), 'utf8').then(parseSeoCsv);
const output = resolve('docs/seo/L2');
const origin = 'https://digitecme.com';
const availableScope = new Map([
  ['cadillac-cue-screen-repair-dubai', 'Owner confirmed CUE screen replacement availability on 2026-09-16. Exact vehicle, parts and provider workflow remain open.'],
  ['mercedes-audio-upgrade-dubai', 'Owner confirmed audio upgrade availability on 2026-09-16. Factory system, parts and provider workflow remain open.'],
]);
const ownerEvidence = 'docs/seo/master-seo-implementation-2026-09-16.md';

function url(path) { return path ? `${origin}${path}` : ''; }
function pathOf(value) {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const parsed = new URL(value.trim(), origin);
    return parsed.origin === origin ? parsed.pathname : '';
  } catch { return ''; }
}

function cell(value) {
  const plain = Array.isArray(value) ? value.join(' | ') : value ?? '';
  const text = String(plain);
  return /[,"\r\n]/u.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

async function writeCsv(filename, header, rows) {
  const serialized = [header, ...rows].map(row => {
    if (row.length !== header.length) throw new Error(`${filename} has ${row.length} columns, expected ${header.length}.`);
    return row.map(cell).join(',');
  });
  await writeFile(join(output, filename), `\uFEFF${serialized.join('\r\n')}\r\n`);
  return [filename, rows.length];
}

const vite = await createServer({ configFile: false, resolve: { alias: { '@': resolve('src') } },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true }, appType: 'custom' });

try {
  const [registry, coverage, auditMatrix, brandAudit] = await Promise.all([
    vite.ssrLoadModule('/src/lib/seo-registry/index.ts'),
    audit('04-service-keyword-coverage.csv'), audit('06-brand-service-symptom-matrix.csv'), audit('05-brand-page-audit.csv'),
  ]);
  const { brands, services, routes, brandServices, specialistRoutes, models, components, symptoms,
    manufacturerSystems, manufacturerFitments, relationships, getComponentsForService } = registry;
  const routeByPath = new Map(routes.map(route => [route.path, route]));
  const serviceByPath = new Map(services.map(service => [service.canonicalPath, service]));
  const serviceById = new Map(services.map(service => [service.id, service]));
  const modelById = new Map(models.map(model => [model.id, model]));
  const brandIdByName = new Map(brands.map(brand => [normalizeKeyword(brand.nameEn), brand.id]));
  const coreAudit = coverage.filter(row => row['Row type'] === 'Requested taxonomy entry');
  const auditCandidates = auditMatrix.filter(row => row['Row type'] === 'Targeted search-intent and compatibility assessment');
  const specialistsByPath = new Map(specialistRoutes.map(row => [row.canonicalPath, row]));
  const terms = [...components, ...symptoms, ...manufacturerSystems];
  const normalizedTerm = value => normalizeKeyword(value).replace(/([a-z]{3,})s\b/gu, '$1');
  const byTerm = term => terms.find(record => [record.nameEn, ...record.aliases].some(alias => normalizedTerm(alias) === normalizedTerm(term)));
  const referencedService = row => serviceByPath.get(pathOf(row['Existing primary URL']))
    ?? serviceById.get(brandServices.find(link => link.canonicalPath === pathOf(row['Existing primary URL']))?.serviceId);
  const arabicReview = row => row.arabicEditorialReview ? 'Native review pending' : 'Existing site terminology';
  const compatibility = row => row.requiresCombustionEngine ? 'Confirm a fitted combustion engine. Exclude BEV.' : 'Confirm the VIN, fitted equipment and operation.';
  const sourceRefs = record => record.evidence.map(item => `${item.kind} ${item.source}`);
  const siteURL = path => routeByPath.has(path) ? url(path) : '';
  const publishedByPath = new Map(brandServices.map(item => [item.canonicalPath, item]));

  await mkdir(output, { recursive: true });
  const serviceMatches = new Map(services.map(service => [service.id, coreAudit.filter(row => referencedService(row)?.id === service.id)]));
  const disclosures = new Map(brandAudit.map(row => [row.Brand, row['Manufacturer evidence']]));
  const brandRows = brands.map(brand => {
    const brandSystems = manufacturerSystems.filter(system => system.brandIds.includes(brand.id));
    const associatedModels = brand.modelIds.map(id => modelById.get(id));
    return [brand.id, brand.nameEn, brand.nameAr, brand.alternativeNames, brand.arabicAliases, brand.originClass, brand.originNote,
      brand.parentBrandId, brand.vehicleFamily, url(brand.canonicalPath), url(brand.arabicPath),
      associatedModels.filter(model => model.modelSource === 'existing-site-data').map(model => model.id),
      associatedModels.filter(model => model.modelSource === 'manufacturer-research-only').map(model => model.id),
      associatedModels.flatMap(model => model.generations.map(generation => `${model.id}:${generation.code}`)), brand.powertrains,
      brandSystems.map(system => system.id), brand.serviceIds, [...new Set(brandSystems.flatMap(system => system.componentIds))],
      [...new Set(brandSystems.flatMap(system => system.symptomIds))], brand.specialistPaths.map(url), brand.capability,
      [...brand.evidence, disclosures.get(brand.nameEn)].filter(Boolean),
      ['bmw', 'porsche', 'range-rover', 'land-rover'].includes(brand.id) ? 'Priority hub in 28-day Pages export' : 'See separate Pages priority register',
      brand.indexable, brand.arabicIndexable, arabicReview(brand)];
  });

  const serviceRows = services.map(service => {
    const matches = serviceMatches.get(service.id);
    return [service.id, service.pageType, 'existing-service-destination', service.category, service.nameEn, service.nameAr, url(service.canonicalPath), url(service.arabicPath),
      matches.map(row => row['Keyword or service cluster']), getComponentsForService(service.id).map(item => item.id),
      symptoms.filter(item => item.servicePaths.includes(service.canonicalPath)).map(item => item.id),
      manufacturerSystems.filter(item => item.servicePaths.includes(service.canonicalPath)).map(item => item.id),
      service.brandIds, compatibility(service), service.capability, service.commercialPaths.map(url), service.educationalPaths.map(url),
      service.indexable, service.arabicIndexable, 'See 13-google-maps-service-mapping.csv', 'See independently measured 15-search-console-priority-register.csv',
      availableScope.get(service.id) ?? 'Validate scope and use the existing exact owner for future optimization.', service.evidence, arabicReview(service)];
  });
  coreAudit.forEach((row, index) => {
    const term = row['Keyword or service cluster'];
    const record = byTerm(term);
    const owner = referencedService(row);
    const ownerPath = pathOf(row['Existing primary URL']);
    const topicType = record && 'diagnosticRelationship' in record ? 'component' : record && 'diagnosticUncertainty' in record ? 'symptom'
      : record && 'technicalEvidence' in record ? 'manufacturer-system' : /diagnos|inspection/i.test(term) ? 'diagnostic-or-inspection'
        : /repair|replacement|rebuild|service|change|programming|coding|upgrad|install|maintena|tuning|coating|polishing|detailing|wrapping|tinting|conversion|restoration/i.test(term)
          ? 'proposed-operation' : 'other-research-topic';
    const arabicLabel = auditArabicTerms[term];
    if (!arabicLabel) throw new Error(`No research Arabic label for ${term}`);
    serviceRows.push([`l1-taxonomy-${String(index + 1).padStart(3, '0')}`, 'audited-intent', topicType, row['Service category'], term,
      arabicLabel, siteURL(ownerPath), '', '', record && 'diagnosticRelationship' in record ? record.id : '',
      record && 'diagnosticUncertainty' in record ? record.id : '', record && 'technicalEvidence' in record ? record.id : '',
      '', owner ? compatibility(owner) : 'Exact scope and fitment unresolved', 'pending-workshop-validation', '', '', '', '', '',
      'See 10-master-keyword-register.csv', `${row['Coverage status']}. ${row['Identified gap / action']}`, `L1 04-service-keyword-coverage.csv row ${coverage.indexOf(row) + 2}`, 'Native review pending']);
  });

  const matrix = relationships.map(row => [row.id, row.sourceKind, row.brandId, row.modelId, row.modelHint, row.generation, row.powertrain,
    row.serviceId, row.componentId, row.systemId, row.symptomId, row.operation, url(row.canonicalPath), url(row.arabicPath), url(row.referencePath),
    row.compatibility, row.capability, row.publication, row.eligibleForNewClaims, sourceRefs(row), row.requiredConfirmation]);
  matrix.push(...specialistRoutes.map(row => [row.id, row.kind, row.brandId, row.modelIds, row.nameEn, '', '', '', '', '', '', 'inspect',
    url(row.canonicalPath), url(row.arabicPath), row.relatedPaths.map(url), 'model-dependent', 'existing-published-claim',
    'existing-approved-publication', false, row.evidence, 'Preserve the authored scope. Confirm exact compatibility and the operation before expanding any claim.']));
  const systemById = new Map(manufacturerSystems.map(system => [system.id, system]));
  for (const fitment of manufacturerFitments) {
    const system = systemById.get(fitment.systemId);
    matrix.push([fitment.id, 'manufacturer-fitment', fitment.brandId, fitment.modelId, fitment.model, fitment.generation, fitment.powertrain,
      '', system.componentIds, system.id, system.symptomIds, 'inspect', '', '', system.educationalPaths.map(url),
      'model-dependent', 'pending-workshop-validation', 'research-only', false, fitment.source, fitment.scope]);
  }
  auditCandidates.forEach((row, index) => {
    const incompatible = /invalid|unsupported by owner/i.test(row['Compatibility status']);
    matrix.push([`l1-target-${index + 1}`, 'audit-targeted-evidence', brandIdByName.get(normalizeKeyword(row.Brand)) ?? normalizeKeyword(row.Brand), '',
      row.Model, row['Generation / fitment rule'], row.Powertrain, row.Service, row.Component, row['Manufacturer-specific system'], row.Symptom, 'unspecified',
      '', '', row['Existing URL'], incompatible ? 'not-applicable' : 'vin-verification-required', incompatible ? 'unsupported' : 'pending-workshop-validation',
      incompatible ? 'blocked' : 'research-only', false, `L1 06-brand-service-symptom-matrix.csv row ${auditMatrix.indexOf(row) + 2}`, row['Capability validation status']]);
  });

  const owners = await Promise.all(routes.map(async route => {
    const html = await readFile(join(values.dist, route.path.slice(1), 'index.html'), 'utf8');
    const canonical = /<link\s+rel="canonical"\s+href="([^"]+)"/u.exec(html)?.[1];
    if (!canonical) throw new Error(`Missing built canonical for ${route.path}.`);
    const english = route.path === '/ar' ? '/' : route.path.replace(/^\/ar\//u, '/');
    const localized = route.path === '/' ? '/ar' : `/ar${route.path}`;
    return ['route', route.path, route.family, route.path === '/ar' || route.path.startsWith('/ar/') ? 'ar' : 'en', canonical,
      route.path !== english ? siteURL(english) : siteURL(localized), route.indexable, 'preserve-existing', '', 'Built route manifest and initial HTML'];
  }));
  const ownershipCases = [
    ['mercedes-brand-repair', '/brands/mercedes-benz-service-dubai', '/services/mercedes-repair-dubai | /services/mercedes-service-dubai', 'Keep the brand hub and the established same-language alias policy.'],
    ['mercedes-commercial-gearbox', '/services/mercedes-transmission-repair-dubai', '/mercedes/problems/gearbox-jerking | /mercedes/problems/transmission-slipping', 'Keep symptom diagnosis distinct from repair and booking.'],
    ['historical-tuning', '/tuning', '/services/performance-tuning-dubai/', 'Preserve the intended canonical owner. Existing production HTTP fallback remains deferred.'],
    ['mercedes-oil', '/services/mercedes-oil-change-dubai', '/services/mercedes-oil-change-dubai/ | /services/oil-change-dubai | /blog/best-oil-change-dubai-mercedes', 'Preserve both established slash forms and the declared canonical pending fresh URL Inspection evidence.'],
    ['mercedes-oil-ar', '/ar/services/mercedes-oil-change-dubai', '/ar/services/mercedes-oil-change-dubai/', 'Preserve both established Arabic forms and declared canonical pending fresh evidence.'],
    ['bmw-transmission', '/brands/bmw-service-dubai/transmission-repair', '/services/transmission-repair-dubai | /brands/bmw-service-dubai', 'Keep the generic repair, broad make, and make plus gearbox intents distinct.'],
    ['land-rover-family', '/brands/land-rover-service-dubai', '/brands/range-rover-service-dubai | /brands/defender-service-dubai', 'Keep each existing parent and family owner.'],
    ['al-quoz-garage', '/services/car-garage-dubai', '/services/garage-near-me-dubai | /best-car-workshop-dubai | /about', 'Retain current owners; confirm exact query and landing page overlap before changing scope.'],
    ['infotainment-audio', '/services/head-unit-repair-dubai', '/services/mercedes-audio-upgrade-dubai | /services/cadillac-cue-screen-repair-dubai | /services/car-diagnostics-dubai', 'Separate general head unit fault, audio upgrade, exact CUE and diagnostic intents.'],
    ['maintenance-scope', '/services/car-service-dubai', '/services | /services/brake-repair-dubai | /services/oil-change-dubai', 'Preserve separate browsing, scheduled service, brake and oil owners.'],
    ['bmw-hub-comparison', '/brands/bmw-service-dubai', '/best-bmw-workshop-dubai', 'Assess comparison versus direct booking with joined query-page evidence before considering changes.'],
  ];
  owners.push(...ownershipCases.map(([id, primary, alternatives, decision]) => ['overlap-review', id, '', primary.startsWith('/ar/') ? 'ar' : 'en',
    siteURL(primary), '', '', 'preserve-existing-pending-evidence', alternatives, `${decision} L1 08-keyword-cannibalization-audit.md` ]));

  const risk = row => row.operation === 'unspecified' || row.operation === 'inspect' || row.operation === 'diagnose' ? 'Validate workflow before expansion' : 'High if added before operation approval';
  const workshop = relationships.filter(row => row.publication !== 'blocked' || row.id === 'ferrari-296-high-voltage').map(row => [row.id, row.brandId,
    row.modelHint ?? row.modelId, row.generation, row.powertrain ?? 'Identify at intake', row.serviceId, row.componentId, row.systemId,
    row.operation, publishedByPath.get(row.canonicalPath)?.publishedClaim ?? '', sourceRefs(row), row.requiredConfirmation, risk(row),
    row.symptomId || row.systemId ? 'P1' : 'P2', '', '', '']);
  workshop.push(...coreAudit.map((row, index) => [`l1-taxonomy-${String(index + 1).padStart(3, '0')}`, '', '', '', '',
    row['Keyword or service cluster'], '', '', 'Confirm operation and provider', row['Existing primary URL'], 'L1 04-service-keyword-coverage.csv',
    row['Capability validation requirement'] || 'Confirm workshop operation and applicability before expansion.', 'Hold publication', row.Priority, '', '', '']));
  workshop.push(...auditCandidates.flatMap((row, index) => /invalid|unsupported by owner/i.test(row['Compatibility status']) ? [] :
    [[`l1-target-${index + 1}`, row.Brand, row.Model, row['Generation / fitment rule'], row.Powertrain, row.Service, row.Component,
      row['Manufacturer-specific system'], 'Confirm operation and provider', row['Existing URL'], 'L1 06-brand-service-symptom-matrix.csv',
      row['Capability validation status'], 'Hold publication', row.Priority, '', '', '']]));
  workshop.push(...terms.map(record => [`taxonomy:${record.id}`, 'brandIds' in record ? record.brandIds : '', '', '', '', record.servicePaths,
    'diagnosticRelationship' in record ? record.id : '', 'technicalEvidence' in record ? record.id : '',
    'diagnosticUncertainty' in record ? 'Triage / diagnostics' : 'Operation-specific provider scope', '', record.evidence,
    'diagnosticUncertainty' in record ? 'Confirm the published triage advice and diagnostic boundary.' : 'Confirm compatible vehicles and authorized operations individually.',
    'Hold publication', 'P2', '', '', '']));
  workshop.push(...services.map(service => [`service:${service.id}`, service.brandIds, '', '', compatibility(service), service.id, '', '',
    'Confirm offered scope and provider', url(service.canonicalPath), service.evidence,
    availableScope.get(service.id) ?? 'Confirm offered operations, compatible vehicles, in-house versus partner work, and the existing enquiry path.',
    'Hold scope expansion', serviceMatches.get(service.id).some(row => row.Priority === 'P0' || row.Priority === 'P1') ? 'P1' : 'P2', '', '', '']));
  const maps = services.map(service => {
    const scope = availableScope.get(service.id);
    const discovery = service.id === 'garage-near-me-dubai' || service.id === 'car-garage-dubai';
    const profileText = discovery ? '' : service.nameEn.replace(/\s+(?:in )?Dubai$/iu, '');
    return [service.id, profileText, url(service.canonicalPath), 'Auto repair shop — proposed category, verify actual profile', 'Al Quoz, Dubai, UAE',
      service.brandIds, scope ?? 'Existing website offer. Provider scope and profile service list require verification.',
      serviceMatches.get(service.id).map(row => row['Keyword or service cluster']),
      discovery ? 'Workshop discovery destination. Use for location navigation.' : `Assess the exact vehicle and requested work for ${profileText}.`,
      discovery ? 'صفحة للتعرّف إلى موقع الورشة وطرق التواصل.' : `يُحدَّد نطاق ${service.nameAr} بعد التحقق من السيارة والعمل المطلوب.`,
      discovery ? 'Discovery only' : 'Draft pending business verification', scope ? [ownerEvidence, ...service.evidence] : service.evidence, arabicReview(service)];
  });

  const outputRows = await Promise.all([
    writeCsv('04-master-brand-register.csv', ['brand_id', 'name_en', 'name_ar', 'en_aliases', 'ar_aliases', 'origin_class', 'origin_note', 'parent_brand_id', 'family_role', 'canonical_en', 'canonical_ar', 'existing_model_ids', 'research_only_model_ids', 'generation_ids', 'powertrains', 'system_ids', 'service_ids', 'component_ids', 'symptom_ids', 'specialist_pages', 'capability_status', 'evidence', 'search_priority', 'indexable_en', 'indexable_ar', 'arabic_review'], brandRows),
    writeCsv('05-master-service-register.csv', ['service_or_audit_id', 'record_kind', 'topic_type', 'parent_category', 'name_en', 'name_ar', 'canonical_or_existing_owner_en', 'canonical_ar', 'keyword_variants', 'components', 'symptoms', 'systems', 'brand_ids', 'powertrain_restriction', 'capability_status', 'related_commercial', 'related_educational', 'indexable_en', 'indexable_ar', 'gbp_mapping', 'gsc_evidence', 'next_action', 'evidence', 'arabic_review'], serviceRows),
    writeCsv('06-master-component-register.csv', ['component_id', 'name_en', 'name_ar', 'parent_system', 'aliases', 'related_service_ids', 'manufacturer_system_ids', 'possible_symptom_ids', 'fitment_limits', 'diagnostic_relationship', 'existing_page_coverage', 'capability', 'evidence', 'arabic_review'], components.map(row => [row.id, row.nameEn, row.nameAr, row.category, row.aliases, row.servicePaths.map(path => serviceByPath.get(path)?.id).filter(Boolean), manufacturerSystems.filter(system => system.componentIds.includes(row.id)).map(system => system.id), symptoms.filter(symptom => symptom.componentIds.includes(row.id)).map(symptom => symptom.id), row.vehicleConfiguration, row.diagnosticRelationship, row.servicePaths.map(url), row.capability, row.evidence, row.arabicReview])),
    writeCsv('07-manufacturer-system-register.csv', ['system_id', 'name_en', 'name_ar', 'brand_ids', 'parent_system', 'aliases', 'fitments_with_source', 'component_ids', 'symptom_ids', 'existing_commercial_urls', 'existing_educational_urls', 'diagnostic_requirements', 'technical_evidence_status', 'capability_status', 'sources', 'arabic_review'], manufacturerSystems.map(row => [row.id, row.nameEn, row.nameAr, row.brandIds, row.category, row.aliases, row.fitments.map(item => JSON.stringify(item)), row.componentIds, row.symptomIds, row.commercialPaths.map(url), row.educationalPaths.map(url), row.diagnosticRequirements, row.technicalEvidence, row.capability, row.evidence, row.arabicReview])),
    writeCsv('08-master-symptom-register.csv', ['symptom_id', 'name_en', 'name_ar', 'parent_system', 'search_phrases', 'possible_components', 'related_system_ids', 'supported_brand_contexts', 'diagnostic_services', 'existing_symptom_guides', 'existing_commercial_destinations', 'diagnostic_uncertainty', 'urgency', 'content_coverage', 'gsc_evidence', 'evidence', 'arabic_review'], symptoms.map(row => [row.id, row.nameEn, row.nameAr, row.category, row.aliases, row.componentIds, manufacturerSystems.filter(system => system.symptomIds.includes(row.id)).map(system => system.id), [...new Set(relationships.filter(link => link.symptomId === row.id && link.publication !== 'blocked').map(link => link.brandId))], row.diagnosticServicePaths.map(url), row.educationalPaths.map(url), row.servicePaths.map(url), row.diagnosticUncertainty, row.urgency, row.educationalPaths.length ? 'Existing dedicated or supporting guides' : 'Service destination context; validate dedicated opportunity', 'See separate query and page records in 15-search-console-priority-register.csv', row.evidence, row.arabicReview])),
    writeCsv('09-brand-service-component-symptom-matrix.csv', ['relationship_id', 'record_kind', 'brand_id', 'model_id', 'model_or_scope', 'generation', 'powertrain', 'service_id_or_audit_label', 'component_ids_or_audit_labels', 'system_id_or_audit_label', 'symptom_id_or_audit_label', 'operation', 'existing_owner', 'arabic_owner', 'reference_destination', 'compatibility', 'capability', 'publication', 'new_claims_eligible', 'evidence', 'required_confirmation'], matrix),
    writeCsv('11-canonical-url-ownership.csv', ['record_kind', 'route_or_intent', 'route_family', 'locale', 'canonical_owner', 'existing_language_counterpart', 'indexable', 'ownership_decision', 'alternate_paths_for_review', 'evidence'], owners),
    writeCsv('12-workshop-capability-validation.csv', ['decision_id', 'brand', 'model', 'generation', 'powertrain', 'service', 'component', 'manufacturer_system', 'proposed_capability', 'existing_published_claim', 'current_evidence', 'required_confirmation', 'publication_risk', 'priority', 'workshop_decision', 'reviewer', 'review_date'], workshop),
    writeCsv('13-google-maps-service-mapping.csv', ['service_id', 'proposed_gbp_name', 'existing_destination', 'proposed_category', 'workshop_location', 'associated_brands', 'current_scope_evidence', 'local_search_terms', 'draft_en', 'draft_ar', 'business_verification_status', 'evidence', 'arabic_review'], maps),
  ]);
  console.log(JSON.stringify({ exports: Object.fromEntries(outputRows), routeOwners: routes.length,
    knownSpecialistReferencePaths: specialistsByPath.size, existingBrandServiceRows: brandServices.length,
    computedDecisions: relationships.reduce((counts, item) => {
      counts[item.compatibility] = (counts[item.compatibility] ?? 0) + 1;
      return counts;
    }, {}) }, null, 2));
} finally {
  await vite.close();
}
