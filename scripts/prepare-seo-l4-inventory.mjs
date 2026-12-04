import assert from 'node:assert/strict';
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const output = resolve('release-qa.local/l4');
const source = './src/data/brand-optimization';
const files = (await readdir(resolve(source, 'hubs'))).filter(file => file.endsWith('.ts')).sort();
const bundle = resolve(output, 'inventory-inputs.mjs');
await mkdir(output, { recursive: true });
await build({
  stdin: {
    contents: [
      "export * as registry from './src/lib/seo-registry/index.ts';",
      `export { brandDirectoryName, brandGroups, familyDescriptions } from '${source}/directory.ts';`,
      "export { brands as directoryBrands } from './src/data/brands.ts';",
      "export { reviews } from './scripts/seo-l4-brand-review.ts';",
      ...files.map((file, i) => `import copy${i} from '${source}/hubs/${file}';`),
      `export const copies = [${files.map((_, i) => `copy${i}`).join(',')}];`,
    ].join('\n'),
    resolveDir: process.cwd(),
  },
  bundle: true, platform: 'node', format: 'esm', packages: 'external', outfile: bundle,
  loader: { '.jpg': 'empty', '.jpeg': 'empty', '.png': 'empty', '.webp': 'empty', '.mov': 'empty', '.svg': 'empty', '.css': 'empty' },
});
const { registry, reviews, copies, brandDirectoryName, brandGroups, familyDescriptions, directoryBrands } = await import(pathToFileURL(bundle));
const reviewsById = new Map(reviews.map(review => [review.id, review]));
assert.equal(reviewsById.size, copies.length, 'Each authored hub needs one offline review record');
const editorial = files.map((file, index) => ({ ...reviewsById.get(file.slice(0, -3)), ...copies[index] }));
const { routes, brands, brandServices, models, components, symptoms, manufacturerSystems,
  unsupportedBrandIds, relationships, evaluateRelationship } = registry;
const owners = new Map(brands.map(brand => [brand.id, brand]));
const routesByPath = new Map(routes.map(route => [route.path, route]));
const servicesByPath = new Map(brandServices.flatMap(service => [[service.canonicalPath, service], [service.arabicPath, service]]));
const allowedBatches = { 'L4.1': 5, 'L4.2': 8, 'L4.3': 2, 'L4.4': 11, 'L4.5': 3, 'L4.6': 6, 'L4.7': 3 };
assert.equal(editorial.length, 38);
assert.deepEqual(new Set(editorial.map(item => item.id)), new Set(owners.keys()));
for (const [batch, count] of Object.entries(allowedBatches)) {
  assert.equal(editorial.filter(item => item.batch === batch).length, count, `Unexpected ${batch} brand count`);
}
const unsupportedEnglish = new RegExp(`\\b(?:${unsupportedBrandIds.join('|').replaceAll('-', '[- ]')})\\b`, 'iu');
const unsupportedArabic = /(?<![\p{L}\p{M}])(?:تويوتا|نيسان|لكزس|إنفينيتي|انفينيتي|مازدا|ميتسوبيشي|ألفا روميو|أبارث|فيات|رينو|لوتس|زيكر|هونغتشي)(?![\p{L}\p{M}])/u;
assert(relationships.every(item => !item.eligibleForNewClaims), 'Reconcile newly approved capability separately');
const request = { id: 'l4-capability-check', brandId: 'tesla', brandSupported: true, validReferences: true, operation: 'repair' };
assert.equal(evaluateRelationship({ ...request, requiresCombustion: true, powertrain: 'battery-electric' }).publication, 'blocked');
assert.equal(evaluateRelationship({ ...request, highVoltageWork: true }).publication, 'blocked');
assert.equal(evaluateRelationship({ ...request, fitment: 'applicable' }).eligibleForNewClaims, false);
const lookups = {
  modelIds: new Map(models.map(item => [item.id, item])),
  componentIds: new Map(components.map(item => [item.id, item])),
  systemIds: new Map(manufacturerSystems.map(item => [item.id, item])),
  symptomIds: new Map(symptoms.map(item => [item.id, item])),
};
const records = [];
for (const item of editorial) {
  const brand = owners.get(item.id);
  assert(item.evidence.length, `${item.id} has no evidence`);
  for (const [field, allowed] of Object.entries(lookups)) {
    const ids = item[field] ?? [];
    assert(ids.length && new Set(ids).size === ids.length, `${item.id} has missing or repeated ${field}`);
    for (const id of ids) {
      const entity = allowed.get(id);
      assert(entity, `${item.id} refers to unknown ${field} record ${id}`);
      if (field === 'modelIds') assert.equal(entity.brandId, item.id, `${id} is owned by a different hub`);
      if (field === 'systemIds') assert(entity.brandIds.includes(item.id), `${id} is not mapped to ${item.id}`);
    }
  }
  for (const [language, path] of [['en', brand.canonicalPath], ['ar', brand.arabicPath]]) {
    const copy = item[language];
    assert(routesByPath.get(path)?.indexable, `${path} must remain an indexable brand owner`);
    assert(copy.sections.length >= 2, `${path} needs two specific guidance sections`);
    assert.equal(new Set(copy.sections.map(section => section.heading)).size, copy.sections.length, `${path} repeats a heading`);
    const text = [copy.title, copy.description, copy.heading, copy.intro, copy.enquiry, ...copy.sections.flatMap(section =>
      [section.heading, ...section.paragraphs, ...(section.links ?? []).map(link => link.label)])].filter(Boolean).join(' ');
    assert(!unsupportedEnglish.test(text) && !unsupportedArabic.test(text), `${path} links or markets an unsupported brand`);
    if (language === 'ar') assert(/\p{Script=Arabic}/u.test(text), `${path} is missing Arabic content`);
    const links = copy.sections.flatMap(section => section.links ?? []);
    assert(links.length && new Set(links.map(link => link.path)).size === links.length, `${path} has missing or repeated editorial targets`);
    for (const { path: target, label } of links) {
      const pathname = target.split('#')[0];
      assert(/^\/(?!\/)/u.test(target) && routesByPath.get(pathname)?.indexable, `${path} has a missing or nonindexable target ${target}`);
      assert.equal(pathname.startsWith('/ar/'), language === 'ar', `${path} has a mismatched locale target ${target}`);
      assert(pathname !== path && label.trim(), `${path} has a self link or unlabeled anchor ${target}`);
      const service = servicesByPath.get(pathname);
      if (service) assert(!unsupportedBrandIds.includes(service.brandId) &&
        !(service.brandId === 'tesla' && service.requiresCombustionEngine), `Incompatible target ${target}`);
      if (item.id === 'tesla') assert(!/oil-change|fuel-system|exhaust|transmission-repair/u.test(pathname), `Combustion service linked from Tesla: ${target}`);
    }
    records.push({
      id: item.id, batch: item.batch, path, language, copy, evidence: item.evidence, indexable: true,
      ...Object.fromEntries(Object.keys(lookups).map(field => [field, item[field]])),
    });
  }
}
const orderedGroups = brandGroups.map(group => ({
  ...group, entries: directoryBrands.filter(brand => group.brands.includes(brand.slug.replace(/-service-dubai$/, ''))),
}));
const directoryIds = orderedGroups.flatMap(group => group.entries.map(brand => brand.slug.replace(/-service-dubai$/, '')));
assert.equal(directoryIds.length, 38, 'The public directory must list each brand exactly once');
assert.deepEqual(new Set(directoryIds), new Set(owners.keys()));
for (const language of ['en', 'ar']) {
  const prefix = language === 'ar' ? '/ar' : '';
  records.push({
    id: 'brand-directory', batch: 'L4.8', path: `${prefix}/brands`, language, indexable: true,
    evidence: ['src/data/brands.ts', 'docs/seo/L2/04-master-brand-register.csv'],
    copy: { sections: orderedGroups.map(group => ({
      heading: group[language],
      paragraphs: group.entries.flatMap(brand => familyDescriptions[brand.name]?.[language] ?? []),
      links: group.entries.map(brand => ({ path: `${prefix}/brands/${brand.slug}`, label: brandDirectoryName(brand, language) })),
    })) },
  });
}
await writeFile(resolve(output, 'registry-selection.json'), `${JSON.stringify({ records, routes, models }, null, 2)}\n`);
console.log(`Checked the L2 relationships and canonical link targets for ${editorial.length} brands and ${records.length} localized pages.`);
