import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { parseArgs } from 'node:util';
import {
  getCanonicalOwnerForKeyword, getPrioritizedOpportunities, normalizeKeyword, parseSeoCsv, readKeywordRegistry,
} from '../src/lib/seo-registry/keywords.ts';

const { values: args } = parseArgs({ options: { 'audit-dir': { type: 'string' }, 'registry-dir': { type: 'string' } } });
const registry = await readKeywordRegistry(args['registry-dir']);
const measured = registry.records.filter((row) => row.source === 'search-console-query');
const audited = registry.records.filter((row) => row.source === 'requested-taxonomy' || row.source === 'additional-audit-coverage');
const curated = registry.records.filter((row) => row.source === 'requested-taxonomy');

assert.equal(measured.length, 3000);
assert.equal(new Set(measured.map((row) => row.exactQuery)).size, 1444);
assert.equal(curated.length, 164);
assert.equal(new Set(curated.map((row) => row.exactQuery)).size, 163);
assert.deepEqual(Object.fromEntries(['7 days', '28 days', '3 months'].map((period) =>
  [period, measured.filter((row) => row.period === period).length])), { '7 days': 1000, '28 days': 1000, '3 months': 1000 });

assert.equal(normalizeKeyword('إصْلاح نَاقل الحركة'), 'اصلاح ناقل الحركة');
assert.equal(normalizeKeyword('Cadillac CUE — Touchscreen!'), 'cadillac cue touchscreen');
assert.deepEqual(parseSeoCsv('\uFEFFone,two\r\n"literal, text","quoted ""word""\nline"\r\n'),
  [{ one: 'literal, text', two: 'quoted "word"\nline' }]);
assert.throws(() => parseSeoCsv('one,two\n"incomplete'));

for (const row of registry.records) {
  if (row.source === 'search-console-query') {
    assert(row.evidenceSource.endsWith('.xlsx'));
    assert.match(row.sourceRow, /^Queries!A\d+:E\d+$/u);
    assert(Number.isInteger(row.clicks) && Number.isInteger(row.impressions));
  } else {
    assert.deepEqual([row.clicks, row.impressions, row.ctr, row.position], [null, null, null, null]);
  }
  if (row.language === 'ar' || row.language === 'mixed') assert.match(row.nativeReview, /native/u);
  if (row.publicationEligibility === 'blocked') assert.equal(row.canonicalOwner, '');
}

const owners = new Map([
  ['Transmission repair Dubai', '/services/transmission-repair-dubai'],
  ['BMW repair Dubai', '/brands/bmw-service-dubai'],
  ['BMW transmission repair Dubai', '/brands/bmw-service-dubai/transmission-repair'],
  ['Mercedes gearbox jerking', '/mercedes/problems/gearbox-jerking'],
  ['Cadillac CUE screen replacement in Dubai', '/services/cadillac-cue-screen-repair-dubai'],
  ['Mercedes C Class audio upgrade in Dubai', '/services/mercedes-audio-upgrade-dubai'],
  ['head unit repairing dubai', '/services/head-unit-repair-dubai'],
]);
for (const [phrase, expected] of owners) assert.equal(getCanonicalOwnerForKeyword(registry, phrase), expected);
assert.equal(getCanonicalOwnerForKeyword(registry, 'lexus audio system upgrade in dubai'), undefined);
assert.equal(getCanonicalOwnerForKeyword(registry, 'BMW X5 gearbox jerking'), undefined);

const querySignal = (text) => registry.opportunities.find((row) => row.grain === 'query' && row.subject === text && row.period === '28d');
for (const [text, impressions, position] of [
  ['head unit repairing dubai', 477, 36.07], ['cadillac cue screen replacement in dubai', 276, 27.10],
  ['cadillac srx screen replacement in dubai', 234, 35.79], ['cadillac xts touch screen replacement in dubai', 189, 16.69],
]) {
  const row = querySignal(text);
  assert.deepEqual([row.clicks, row.impressions, row.position, row.observedPageUrl], [0, impressions, position, '']);
}
assert.match(querySignal('handbrake repair service').ctrValidation, /validat/iu);

const bmw = getPrioritizedOpportunities(registry, { brandId: 'bmw', period: '28d' });
assert(bmw.length > 0);
assert(bmw.every((row) => row.period === '28d' && row.brandId.split(' | ').includes('bmw')));
assert(bmw.some((row) => row.observedPageUrl === 'https://digitecme.com/brands/bmw-service-dubai' && row.clicks === 1 && row.impressions === 1991));
const cohort = registry.opportunities.find((row) => row.grain === 'page-cohort');
assert.deepEqual([cohort.period, cohort.clicks, cohort.impressions, cohort.observedPageUrl], ['28d', 96, 10560, '']);
assert(registry.opportunities.filter((row) => row.grain === 'query').every((row) => row.observedPageUrl === '' &&
  row.attributionBoundary.includes('no measured query-to-page association')));

const conflict = { ...registry, records: [{ ...registry.records[0], exactQuery: 'ambiguous', normalizedQuery: 'ambiguous', canonicalOwner: '/left' },
  { ...registry.records[0], exactQuery: 'ambiguous', normalizedQuery: 'ambiguous', canonicalOwner: '/right' }] };
assert.equal(getCanonicalOwnerForKeyword(conflict, 'ambiguous'), undefined);

if (args['audit-dir']) {
  const readRows = async (name) => parseSeoCsv(await readFile(resolve(args['audit-dir'], name), 'utf8'));
  const [querySource, pageSource, auditSource] = await Promise.all([
    readRows('15-search-query-opportunities.csv'), readRows('16-landing-page-opportunities.csv'), readRows('04-service-keyword-coverage.csv'),
  ]);
  assert.equal(pageSource.length, 1665);
  assert.deepEqual(measured.map((row) => [row.exactQuery, row.period, row.startDate, row.endDate,
    row.clicks, row.impressions, row.ctr, row.position, row.evidenceSource, row.sourceRow]),
  querySource.map((row) => [row.Query, row.Period, row['Period start'], row['Period end'], Number(row.Clicks),
    Number(row.Impressions), Number(row['CTR fraction']), Number(row['Average position']), row['Source workbook'], row['Source worksheet range']]));
  assert.deepEqual(audited.map((row) => row.exactQuery), auditSource.map((row) => row['Keyword or service cluster']));
  const pages = new Map(pageSource.map((row) => [`page-${row['Reporting window']}-${row['Source row']}`, row]));
  for (const observation of registry.opportunities.filter((row) => row.grain === 'page')) {
    const source = pages.get(observation.id);
    assert.deepEqual([observation.observedPageUrl, observation.period, observation.clicks, observation.impressions, observation.position],
      [source['Landing page exact URL'], source['Reporting window'], Number(source.Clicks), Number(source.Impressions), Number(source['Average position'])]);
  }
}

console.log(`Verified ${measured.length} query observations, ${audited.length} audited rows, and ${registry.opportunities.length} ranked opportunities.`);
