import assert from 'node:assert/strict';
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const source = './src/data/brand-service-optimization/pages';
const output = resolve('release-qa.local/l5');
await mkdir(output, { recursive: true });
const files = (await readdir(source)).filter(file => file.endsWith('.ts')).sort();
const bundle = resolve(output, 'inventory-inputs.mjs');
await build({
  stdin: {
    contents: [
      "export * as registry from './src/lib/seo-registry/index.ts';",
      "export { reviews } from './scripts/seo-l5-editorial-review.ts';",
      ...files.map((file, i) => `import copy${i} from '${source}/${file}';`),
      `export const copies = [${files.map((_, i) => `copy${i}`).join(',')}];`,
    ].join('\n'),
    resolveDir: process.cwd(),
  },
  bundle: true, platform: 'node', format: 'esm', packages: 'external', outfile: bundle,
  loader: { '.jpg': 'empty', '.jpeg': 'empty', '.png': 'empty', '.webp': 'empty', '.mov': 'empty', '.svg': 'empty', '.css': 'empty' },
});
const { registry, reviews, copies } = await import(pathToFileURL(bundle));
const { routes, brands, brandServices, models, components, symptoms, manufacturerSystems, relationships,
  unsupportedBrandIds, evaluateRelationship } = registry;
const scopes = new Map(reviews.map(review => [review.id, review]));
const copyById = new Map(files.map((file, i) => [file.slice(0, -3).replace('--', ':'), copies[i]]));
assert.deepEqual(new Set(scopes.keys()), new Set(copyById.keys()), 'Offline reviews and authored pages differ');
assert.equal(copyById.size, files.length);
assert.equal(scopes.size, reviews.length);
assert.equal(brandServices.length, 424);
const validatedBrands = new Map(brands.map(brand => [brand.id, brand]));
const owners = new Map(brandServices.map(pair => [pair.id, pair]));
const routeByPath = new Map(routes.map(route => [route.path, route]));
const canonicalOwners = new Map(brandServices.flatMap(pair => [[pair.canonicalPath, pair], [pair.arabicPath, pair]]));
const fields = {
  modelIds: new Map(models.map(entity => [entity.id, entity])),
  componentIds: new Map(components.map(entity => [entity.id, entity])),
  symptomIds: new Map(symptoms.map(entity => [entity.id, entity])),
  systemIds: new Map(manufacturerSystems.map(entity => [entity.id, entity])),
};
const unsupported = new RegExp(`(?<![\\p{L}\\p{M}])(?:${unsupportedBrandIds.join('|').replaceAll('-', '[- ]')})(?![\\p{L}\\p{M}])`, 'iu');
const unsupportedAr = /(?<![\p{L}\p{M}])(?:تويوتا|نيسان|لكزس|إنفينيتي|انفينيتي|مازدا|ميتسوبيشي|ألفا روميو|أبارث|فيات|رينو|لوتس|زيكر|هونغتشي)(?![\p{L}\p{M}])/u;
const phase = new Map([
  ['brake-repair', 'L5.2'], ['suspension-repair', 'L5.2'], ['steering-repair', 'L5.2'],
  ['transmission-repair', 'L5.3'], ['engine-diagnostics', 'L5.4'], ['electrical-repair', 'L5.4'],
  ['mechanical-repair', 'L5.5'], ['exhaust-repair', 'L5.5'], ['fuel-system-repair', 'L5.5'],
  ['ac-repair', 'L5.6'], ['battery-replacement', 'L5.6'], ['oil-change', 'L5.6'], ['soft-close-door-installation', 'L5.6'],
  ['body-repair', 'L5.7'], ['tire-repair', 'L5.7'],
]);
const input = { id: 'l5-validation', brandId: 'porsche', brandSupported: true, validReferences: true, operation: 'repair' };
assert.equal(evaluateRelationship({ ...input, requiresCombustion: true, powertrain: 'battery-electric' }).publication, 'blocked');
assert.equal(evaluateRelationship({ ...input, brandId: 'tesla', requiresCombustion: true }).publication, 'blocked');
assert.equal(evaluateRelationship({ ...input, highVoltageWork: true }).publication, 'blocked');
assert.equal(evaluateRelationship({ ...input, requiredTransmission: 'dual-clutch', fittedTransmission: 'electric-drive' }).publication, 'blocked');
assert.equal(evaluateRelationship({ ...input, systemBrandMatches: false }).publication, 'blocked');
assert.equal(evaluateRelationship({ ...input, brandId: 'toyota' }).publication, 'blocked');
assert.equal(evaluateRelationship({ ...input, fitment: 'applicable', publishedClaim: true, existingCanonicalPath: '/test' }).eligibleForNewClaims, false);
assert(relationships.every(row => !row.eligibleForNewClaims), 'Expected no new workshop capability grants');

for (const [id, review] of scopes) {
  const pair = owners.get(id);
  assert(pair && pair.brandId !== 'mercedes-benz' && id !== 'rox:soft-close-door-installation', `Ineligible L5 content destination ${id}`);
  assert(review.scope.trim() && review.evidence.length, `Missing technical scope or evidence: ${id}`);
  for (const [name, lookup] of Object.entries(fields)) {
    const values = review[name] ?? [];
    assert.equal(new Set(values).size, values.length, `Duplicate ${name} on ${id}`);
    for (const entity of values) {
      const record = lookup.get(entity);
      assert(record, `Unknown ${name} entry ${entity} on ${id}`);
      if (name === 'modelIds') assert.equal(record.brandId, pair.brandId, `Mismatch for model ${entity} on ${id}`);
      if (name === 'systemIds') {
        assert(record.brandIds.includes(pair.brandId), `Mismatch for system ${entity} on ${id}`);
        assert(!record.fitments.length || record.fitments.some(fitment => fitment.brandId === pair.brandId), `Manufacturer fitment contradicts ${entity} on ${id}`);
      }
    }
  }
}
const records = [];
for (const pair of brandServices) {
  assert(validatedBrands.has(pair.brandId), `Unsupported owner ${pair.brandId}`);
  const authored = copyById.get(pair.id);
  const review = scopes.get(pair.id);
  const existing = relationships.find(relation => relation.sourceKind === 'brand-service' && relation.id === pair.id);
  assert(existing && !existing.eligibleForNewClaims, `Changed L2 capability for ${pair.id}`);
  const batch = pair.brandId === 'mercedes-benz' ? 'L5.1' : phase.get(pair.serviceKey);
  assert(batch, `Forgot to assign ${pair.id}`);
  for (const [language, path, indexable] of [['en', pair.canonicalPath, pair.indexable], ['ar', pair.arabicPath, pair.arabicIndexable]]) {
    const copy = authored?.[language];
    assert(path && routeByPath.get(path)?.indexable === indexable, `Unknown route or mismatch: ${path}`);
    if (copy) {
      assert(copy.sections.length > 0, `No useful editorial section for ${path}`);
      const text = [copy.title, copy.description, copy.heading, copy.intro, copy.enquiry,
        ...copy.sections.flatMap(section => [section.heading, ...section.paragraphs, ...(section.links ?? []).map(link => link.label)])].filter(Boolean).join(' ');
      assert(!unsupported.test(text) && !unsupportedAr.test(text), `Unsupported brand in ${path}`);
      if (language === 'ar') assert(/\p{Script=Arabic}/u.test(text), `No Arabic editorial content in ${path}`);
      const links = copy.sections.flatMap(section => section.links ?? []);
      assert.equal(new Set(links.map(link => link.path)).size, links.length, `Repeated target on ${path}`);
      for (const { path: target, label } of links) {
        const pathname = target.split('#')[0];
        assert(/^\/(?!\/)/u.test(target) && routeByPath.get(pathname)?.indexable, `Unapproved link ${target} in ${path}`);
        assert(pathname !== path && label.trim(), `Self link or missing anchor: ${target} in ${path}`);
        assert.equal(pathname.startsWith('/ar/'), language === 'ar', `Wrong locale ${target} in ${path}`);
        const linkedPair = canonicalOwners.get(pathname);
        assert(!(linkedPair?.brandId === 'tesla' && linkedPair.requiresCombustionEngine), `Incompatible Tesla link ${target}`);
      }
    }
    records.push({
      id: pair.id, brandId: pair.brandId, serviceId: pair.serviceId, serviceKey: pair.serviceKey, batch, path, language,
      indexable, counterpart: language === 'en' ? pair.arabicPath : pair.canonicalPath,
      copy, evidence: review?.evidence ?? pair.evidence,
      scope: review?.scope ?? pair.applicabilityNote,
      capability: existing.capability, compatibility: existing.compatibility, publication: existing.publication,
      requiresCombustionEngine: pair.requiresCombustionEngine,
      ...Object.fromEntries(Object.keys(fields).map(field => [field, review?.[field] ?? pair[field] ?? []])),
    });
  }
}
assert.equal(new Set(records.map(row => row.path)).size, 848, 'Localized scope mismatch');
assert.equal(records.filter(row => row.language === 'en' && row.indexable).length, 301);
assert.equal(records.filter(row => row.language === 'ar' && row.indexable).length, 300);
assert.deepEqual(records.filter(row => row.id === 'rox:soft-close-door-installation').map(row => row.indexable), [true, false]);
await writeFile(resolve(output, 'registry-selection.json'), `${JSON.stringify({
  records, routes, brands, models, relationships, manufacturerSystems, components, symptoms,
}, null, 2)}\n`);
console.log(`Reviewed ${owners.size} L2 relationships, ${records.length} localized owners and ${copyById.size} authored pairs.`);
