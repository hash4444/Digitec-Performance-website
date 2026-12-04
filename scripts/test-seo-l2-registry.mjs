import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { createServer } from 'vite';
import { parseSeoCsv, readKeywordRegistry, getCanonicalOwnerForKeyword } from '../src/lib/seo-registry/keywords.ts';

const { values } = parseArgs({ options: { 'audit-dir': { type: 'string' } } });
const docs = resolve('docs/seo/L2');
const readCsv = (dir, path) => readFile(join(dir, path), 'utf8').then(parseSeoCsv);
const exactPaths = (records, field) => new Set(records.map(row => new URL(row[field]).pathname));
const asSet = values => new Set(values);
const assertUnique = (records, label) => assert.equal(new Set(records.map(record => record.id)).size, records.length, label);
const root = await createServer({ configFile: false, resolve: { alias: { '@': resolve('src') } },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true }, appType: 'custom' });

try {
  const registry = await root.ssrLoadModule('/src/lib/seo-registry/index.ts');
  const { brands, services, components, manufacturerSystems, symptoms, models, specialistRoutes,
    manufacturerFitments, brandServices, relationships, routes, unsupportedBrandIds, evaluateRelationship } = registry;
  const ids = list => asSet(list.map(row => row.id));
  const byPath = new Map(routes.map(row => [row.path, row]));
  const brandIds = ids(brands);
  const serviceIds = ids(services);
  const componentIds = ids(components);
  const symptomIds = ids(symptoms);
  const systemIds = ids(manufacturerSystems);
  const modelIds = ids(models);
  const allRefs = (values, keys, context) => {
    for (const value of values.filter(Boolean)) assert(keys.has(value), `${context}: missing ${value}`);
  };
  const existingPath = (path, context) => {
    if (path) assert(byPath.has(path), `${context}: missing ${path}`);
  };

  assert.equal(brands.length, 38);
  assert.equal(unsupportedBrandIds.length, 13);
  assert(unsupportedBrandIds.every(id => !brandIds.has(id) && registry.getPublishedServicesForBrand(id).length === 0));
  assert.equal(services.filter(row => row.pageType === 'commercial-service').length, 37);
  assert.equal(services.filter(row => row.pageType === 'commercial-service' && row.arabicPath).length, 33);
  assert.equal(brandServices.length, 424);
  assert.equal(specialistRoutes.filter(row => row.l1Dedicated).length, 110);
  assert.equal(routes.length, 1256);
  assert.equal(routes.filter(row => row.indexable).length, 1005);
  assert.equal(routes.filter(row => !row.indexable).length, 251);
  for (const [name, rows] of Object.entries({ brands, services, components, manufacturerSystems, manufacturerFitments, symptoms, models, specialistRoutes, brandServices, relationships })) assertUnique(rows, name);
  assert.equal(byPath.size, routes.length);

  const catalog = [...brands, ...services, ...components, ...manufacturerSystems, ...symptoms];
  for (const row of catalog) {
    assert(row.nameEn.trim(), row.id);
    assert(/\p{Script=Arabic}/u.test(row.nameAr), row.id);
    assert(row.evidence.length, `Missing evidence on ${row.id}`);
    if (row.canonicalPath) existingPath(row.canonicalPath, row.id);
    if (row.arabicPath) {
      assert(row.arabicPath.startsWith('/ar/'));
      existingPath(row.arabicPath, row.id);
    }
    for (const path of [...row.servicePaths ?? [], ...row.commercialPaths ?? [], ...row.educationalPaths ?? []]) existingPath(path, row.id);
  }
  for (const row of brands) {
    allRefs([row.parentBrandId], brandIds, row.id);
    allRefs(row.modelIds, modelIds, row.id);
    allRefs(row.serviceIds, serviceIds, row.id);
  }
  for (const row of models) allRefs([row.brandId], brandIds, row.id);
  for (const row of specialistRoutes) {
    allRefs([row.brandId], brandIds, row.id);
    allRefs(row.modelIds, modelIds, row.id);
    existingPath(row.canonicalPath, row.id);
    existingPath(row.arabicPath, row.id);
  }
  for (const row of manufacturerSystems) {
    allRefs(row.brandIds, brandIds, row.id);
    allRefs(row.componentIds, componentIds, row.id);
    allRefs(row.symptomIds, symptomIds, row.id);
    for (const fitment of row.fitments) {
      assert(row.brandIds.includes(fitment.brandId), `${row.id} has mismatched brand fitment`);
      assert(fitment.source && fitment.scope && fitment.model, row.id);
      if (fitment.years) assert(fitment.years.from <= fitment.years.to, row.id);
    }
  }
  for (const row of symptoms) {
    allRefs(row.componentIds, componentIds, row.id);
    assert(row.diagnosticUncertainty, row.id);
  }
  for (const fitment of manufacturerFitments) assert(modelIds.has(fitment.modelId), `Unresolved manufacturer model ${fitment.brandId} ${fitment.model}`);
  for (const link of relationships) {
    allRefs([link.brandId], brandIds, link.id);
    allRefs([link.serviceId], serviceIds, link.id);
    allRefs([link.componentId], componentIds, link.id);
    allRefs([link.symptomId], symptomIds, link.id);
    allRefs([link.systemId], systemIds, link.id);
    allRefs([link.modelId], modelIds, link.id);
    if (link.modelId) assert(link.modelId.startsWith(`${link.brandId}:`), link.id);
    if (link.systemId) assert(manufacturerSystems.find(row => row.id === link.systemId).brandIds.includes(link.brandId), link.id);
    existingPath(link.canonicalPath, link.id);
    existingPath(link.arabicPath, link.id);
    existingPath(link.referencePath, link.id);
    assert(link.evidence.length && link.requiredConfirmation, link.id);
    assert(!link.eligibleForNewClaims, `New claim escaped workshop validation: ${link.id}`);
    if (link.sourceKind === 'brand-service') assert.equal(link.publication, 'existing-approved-publication', link.id);
  }

  const options = { id: 'test', brandId: 'bmw', brandSupported: true, validReferences: true, operation: 'repair', fitment: 'applicable' };
  const approval = { relationshipId: 'test', capability: 'confirmed-in-house', operations: ['repair'],
    source: 'Synthetic approved work-order reference', reviewer: 'Test reviewer', reviewedOn: '2026-12-04' };
  const cases = [
    [{ ...options, brandId: 'Alfa Romeo' }, 'not-applicable', 'blocked', false],
    [{ ...options, validReferences: false }, 'not-applicable', 'blocked', false],
    [{ ...options, systemBrandMatches: false }, 'not-applicable', 'blocked', false],
    [{ ...options, systemBrandMatches: true }, 'fitted-system-dependent', 'research-only', false],
    [{ ...options, requiredTransmission: 'dual-clutch', fittedTransmission: 'cvt' }, 'not-applicable', 'blocked', false],
    [{ ...options, requiredTransmission: 'dual-clutch' }, 'fitted-system-dependent', 'research-only', false],
    [{ ...options, requiresCombustion: true, powertrain: 'battery-electric' }, 'not-applicable', 'blocked', false],
    [{ ...options, brandId: 'tesla', requiresCombustion: true, powertrain: 'petrol' }, 'not-applicable', 'blocked', false],
    [{ ...options, requiresCombustion: true, powertrain: 'plug-in-hybrid' }, 'powertrain-dependent', 'research-only', false],
    [{ ...options, requiresCombustion: true, powertrain: 'range-extender' }, 'powertrain-dependent', 'research-only', false],
    [{ ...options, highVoltageWork: true, workshopDecision: approval }, 'applicable', 'blocked', false],
    [{ ...options, publishedClaim: true, existingCanonicalPath: '/path' }, 'applicable', 'existing-approved-publication', false],
    [{ ...options, workshopDecision: { ...approval, relationshipId: 'different' } }, 'applicable', 'research-only', false],
    [{ ...options, workshopDecision: { ...approval, reviewedOn: '2026-02-31' } }, 'applicable', 'research-only', false],
    [{ ...options, workshopDecision: { ...approval, capability: 'confirmed-partner-or-referral' } }, 'applicable', 'pending-approval', false],
    [{ ...options, workshopDecision: { ...approval, capability: 'confirmed-diagnostic-only' } }, 'applicable', 'pending-approval', false],
    [{ ...options, operation: 'diagnose', workshopDecision: { ...approval, capability: 'confirmed-diagnostic-only', operations: ['diagnose'] } }, 'applicable', 'eligible-for-future-optimization', true],
    [{ ...options, operation: 'rebuild', workshopDecision: approval }, 'applicable', 'research-only', false],
    [{ ...options, operation: 'program', workshopDecision: approval }, 'applicable', 'research-only', false],
    [{ ...options, workshopDecision: approval }, 'applicable', 'eligible-for-future-optimization', true],
  ];
  for (const [input, compatibility, publication, eligibleForNewClaims] of cases) {
    const evaluated = evaluateRelationship(input);
    assert.deepEqual([evaluated.compatibility, evaluated.publication, evaluated.eligibleForNewClaims],
      [compatibility, publication, eligibleForNewClaims], JSON.stringify(input));
  }

  assert(registry.getPublishedServicesForBrand('bmw').length > 0);
  assert.equal(registry.getApprovedServicesForBrand('bmw').length, 0);
  const technicallyApplicable = registry.getApplicableBrandsForService('head-unit-repair-dubai', 'diagnose');
  assert(technicallyApplicable.some(({ brand, decisions }) => brand.id === 'tesla' && decisions.every(link => !link.eligibleForNewClaims)));
  assert(!registry.getApplicableBrandsForService('head-unit-repair-dubai', 'repair').some(({ brand }) => brand.id === 'tesla'));
  assert(registry.getComponentsForService('head-unit-repair-dubai').some(row => row.id === 'head-unit'));
  assert(registry.getSymptomsForComponent('head-unit').some(row => row.id === 'screen-black'));
  assert(registry.getManufacturerSystemsForBrand('mercedes-benz').some(row => row.id === 'mercedes-benz-comand'));
  assert(!registry.getApplicableSystemsForModel({ brandId: 'porsche', model: 'Taycan' }).some(item => item.systemId === 'porsche-pdk'));
  assert(registry.getApplicableSystemsForModel({ brandId: 'tesla', model: 'Model 3', powertrain: 'battery-electric' }).some(item => item.systemId === 'tesla-touchscreen'));
  const tesla2024 = registry.getApplicableSystemsForModel({ brandId: 'tesla', model: 'tesla:model-3', productionYear: 2024, powertrain: 'battery-electric' });
  assert.equal(tesla2024.find(item => item.systemId === 'tesla-touchscreen')?.matchedFitments.length, 1);
  assert(!registry.getApplicableSystemsForModel({ brandId: 'tesla', model: 'Model 3', productionYear: 2009 }).some(item => item.systemId === 'tesla-touchscreen'));
  assert(!registry.getApplicableSystemsForModel({ brandId: 'tesla', model: 'Model 3', powertrain: 'petrol' }).some(item => item.systemId === 'tesla-touchscreen'));
  assert(!registry.getApplicableSystemsForModel({ brandId: 'bmw', model: 'unknown' }).length);
  assert(registry.getExistingCommercialDestinationsForSymptom('screen-black').includes('/services/head-unit-repair-dubai'));
  assert(registry.getEligibleContextualLinks({ brandId: 'bmw', locale: 'ar' }).every(path => path.startsWith('/ar/') && byPath.get(path).indexable));
  assert(registry.getEligibleContextualLinks({ brandId: 'cadillac', symptomId: 'touchscreen-not-responding', locale: 'en' }).includes('/services/cadillac-cue-screen-repair-dubai'));
  assert(registry.getPendingWorkshopDecisions().length >= brandServices.length);
  assert.equal(registry.getBilingualTerminology('toyota'), undefined);

  const [keywordRegistry, owners, serviceRows] = await Promise.all([
    readKeywordRegistry(docs), readCsv(docs, '11-canonical-url-ownership.csv'), readCsv(docs, '05-master-service-register.csv'),
  ]);
  assert.equal(keywordRegistry.records.filter(row => row.source === 'requested-taxonomy').length, 164);
  assert.equal(keywordRegistry.records.filter(row => row.source === 'search-console-query').length, 3000);
  assert.equal(serviceRows.filter(row => row.record_kind === 'audited-intent').length, 164);
  assert(serviceRows.every(row => /\p{Script=Arabic}/u.test(row.name_ar) && !!row.topic_type));
  assert.equal(owners.filter(row => row.record_kind === 'route').length, routes.length);
  const ownerRoutes = owners.filter(row => row.record_kind === 'route');
  assert.equal(new Set(ownerRoutes.map(row => row.route_or_intent)).size, routes.length);
  for (const owner of ownerRoutes) existingPath(new URL(owner.canonical_owner).pathname, owner.route_or_intent);
  assert.equal(getCanonicalOwnerForKeyword(keywordRegistry, 'transmission repair dubai'), '/services/transmission-repair-dubai');

  if (values['audit-dir']) {
    const [auditBrand, auditServices, auditRelations] = await Promise.all([
      readCsv(values['audit-dir'], '05-brand-page-audit.csv'), readCsv(values['audit-dir'], '04-service-keyword-coverage.csv'),
      readCsv(values['audit-dir'], '06-brand-service-symptom-matrix.csv'),
    ]);
    assert.deepEqual(asSet(brands.map(row => row.canonicalPath)), exactPaths(auditBrand, 'English URL'));
    assert.deepEqual(asSet(brands.map(row => row.arabicPath)), exactPaths(auditBrand, 'Arabic URL'));
    assert.deepEqual(asSet(services.filter(row => row.pageType === 'commercial-service').map(row => row.canonicalPath)),
      exactPaths(auditServices.filter(row => row['Row type'] === 'Individual service page audit'), 'Existing primary URL'));
    for (const [kind, rows] of [['Existing current brand-service relationship', brandServices],
      ['Existing live dedicated relationship', specialistRoutes.filter(row => row.l1Dedicated)]]) {
      assert.deepEqual(asSet(rows.map(row => row.canonicalPath)), exactPaths(auditRelations.filter(row => row['Row type'] === kind), 'Existing URL'));
    }
  }

  console.log(JSON.stringify({ status: 'PASS', baselineAuditReconciled: !!values['audit-dir'], brands: brands.length,
    services: services.length, models: models.length, components: components.length, systems: manufacturerSystems.length,
    symptoms: symptoms.length, brandServices: brandServices.length, specialistRelationships: specialistRoutes.length,
    checkedPolicyScenarios: cases.length, testedRelationships: relationships.length, canonicals: ownerRoutes.length }, null, 2));
} finally {
  await root.close();
}
