import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

async function main() {
  const dir = resolve('release-qa.local/l3');
  await mkdir(dir, { recursive: true });
  const bundle = resolve(dir, 'inventory-inputs.mjs');
  await build({
    stdin: {
      contents: `export * as registry from './src/lib/seo-registry/index.ts';
export * as editorial from './src/data/service-optimization/index.ts';`,
      resolveDir: process.cwd(),
    },
    bundle: true, platform: 'node', format: 'esm', packages: 'external', outfile: bundle,
    loader: { '.jpg': 'empty', '.jpeg': 'empty', '.png': 'empty', '.webp': 'empty', '.mov': 'empty', '.svg': 'empty', '.css': 'empty' },
  });
  const { registry, editorial } = await import(pathToFileURL(bundle));
  const { serviceOptimizations } = editorial;
  const { services, routes, brands, brandServices, components, symptoms, manufacturerSystems,
    unsupportedBrandIds, relationships, evaluateRelationship } = registry;
  const servicesById = new Map(services.map(service => [service.id, service]));
  const routeByPath = new Map(routes.map(route => [route.path, route]));
  const componentIds = new Set(components.map(item => item.id));
  const symptomIds = new Set(symptoms.map(item => item.id));
  const systemIds = new Set(manufacturerSystems.map(item => item.id));
  const knownIds = new Set(serviceOptimizations.map(item => item.id));
  assert.equal(serviceOptimizations.length, 43);
  assert.equal(knownIds.size, serviceOptimizations.length, 'Duplicate editorial service ID');
  assert.deepEqual(knownIds, new Set(servicesById.keys()), 'L3 must reconcile every L2 service destination once');
  const records = [];
  const brandByPath = new Map(brands.flatMap(brand => [[brand.canonicalPath, brand], [brand.arabicPath, brand]]));
  const brandServiceByPath = new Map(brandServices.flatMap(service => [[service.canonicalPath, service], [service.arabicPath, service]]));
  const unsupportedText = new RegExp(`\\b(?:${unsupportedBrandIds.join('|').replaceAll('-', '[- ]')})\\b`, 'iu');
  const unsupportedArabic = /تويوتا|نيسان|لكزس|إنفينيتي|انفينيتي|مازدا|ميتسوبيشي|ألفا روميو|أبارث|فيات|رينو|لوتس|زيكر|هونغتشي/u;
  assert(relationships.every(item => !item.eligibleForNewClaims), 'Re-review the L3 scope before accepting new workshop approvals');
  const request = { id: 'l3-guard-test', brandId: 'porsche', brandSupported: true, validReferences: true, operation: 'repair' };
  assert.equal(evaluateRelationship({ ...request, requiresCombustion: true, powertrain: 'battery-electric' }).publication, 'blocked');
  assert.equal(evaluateRelationship({ ...request, highVoltageWork: true }).publication, 'blocked');
  assert.equal(evaluateRelationship({ ...request, fitment: 'applicable' }).eligibleForNewClaims, false);

  for (const item of serviceOptimizations) {
    const service = servicesById.get(item.id);
    assert.equal(!!item.ar, !!service.arabicPath, `${item.id} localization differs from L2`);
    assert(item.evidence.length > 0, `${item.id} has no provenance`);
    for (const [references, allowed] of [[item.componentIds, componentIds], [item.symptomIds, symptomIds], [item.systemIds, systemIds]]) {
      const ids = references ?? [];
      assert.equal(new Set(ids).size, ids.length, `${item.id} repeats a relationship`);
      for (const id of ids) assert(allowed.has(id), `${item.id} refers to unknown L2 ID ${id}`);
    }
    const localized = [[service.canonicalPath, item.en, 'en']];
    if (service.arabicPath) localized.push([service.arabicPath, item.ar, 'ar']);
    for (const [path, copy, language] of localized) {
      assert(routeByPath.has(path), `${path} is not a current route`);
      assert(copy.sections.length > 0, `${path} has no substantive new sections`);
      assert.equal(new Set(copy.sections.map(section => section.heading)).size, copy.sections.length, `Duplicate heading on ${path}`);
      const text = [copy.title, copy.description, copy.heading, copy.intro, copy.enquiry,
        ...copy.sections.flatMap(section => [section.heading, ...section.paragraphs, ...section.links?.map(link => link.label) ?? []])].filter(Boolean).join(' ');
      assert(!unsupportedText.test(text) && !unsupportedArabic.test(text), `${path} introduced an unsupported brand`);
      if (language === 'ar') assert(/\p{Script=Arabic}/u.test(text), `${path} lacks Arabic editorial copy`);
      const links = copy.sections.flatMap(section => section.links ?? []);
      assert.equal(new Set(links.map(link => link.path)).size, links.length, `Duplicate editorial target on ${path}`);
      for (const { path: target, label } of links) {
        assert(/^\/(?!\/)/u.test(target), `${path} has an external editorial target`);
        const pathname = target.split('#', 1)[0];
        assert(routeByPath.get(pathname)?.indexable, `${path} targets a missing or nonindexable route ${target}`);
        assert(pathname !== path, `${path} links to its own canonical without a distinct purpose`);
        assert.equal(pathname === '/ar' || pathname.startsWith('/ar/'), language === 'ar', `${path} links to a mismatched locale ${target}`);
        assert(label.trim(), `${path} has a link without descriptive text`);
        const brand = brandByPath.get(pathname);
        const brandService = brandServiceByPath.get(pathname);
        if (brand?.id) assert(!unsupportedBrandIds.includes(brand.id), `Unsupported brand ${brand.id}`);
        if (brandService) {
          assert(!unsupportedBrandIds.includes(brandService.brandId), `Unsupported brand-service target ${target}`);
          assert(!(brandService.brandId === 'tesla' && brandService.requiresCombustionEngine), `EV combustion target ${target}`);
        }
      }
      records.push({ path, language, copy, id: item.id, batch: item.batch, evidence: item.evidence,
        componentIds: item.componentIds ?? [], symptomIds: item.symptomIds ?? [], systemIds: item.systemIds ?? [],
        eligibleForNewClaims: false, indexable: routeByPath.get(path).indexable });
    }
  }
  await writeFile(resolve(dir, 'registry-selection.json'), `${JSON.stringify({ records, services, routes }, null, 2)}\n`);
  console.log(`Validated L2 IDs, scope, locale and link eligibility for ${serviceOptimizations.length} destinations and ${records.length} localized pages.`);
}

await main();
