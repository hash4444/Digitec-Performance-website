import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export type KeywordPriority = 'P0' | 'P1' | 'P2' | 'P3';
export type KeywordLanguage = 'en' | 'ar' | 'mixed' | 'und';
export type KeywordIntent =
  | 'broad-commercial' | 'brand-commercial' | 'service-commercial' | 'brand-service-commercial'
  | 'component-repair' | 'manufacturer-system-repair' | 'model-specific-commercial'
  | 'symptom-diagnosis' | 'educational' | 'maintenance' | 'comparison' | 'local-workshop-discovery'
  | 'navigational' | 'irrelevant-or-unsupported' | 'research-review';

type KeywordSource = 'search-console-query' | 'requested-taxonomy' | 'additional-audit-coverage' | 'research-variant';
type OpportunityGrain = 'query' | 'page' | 'page-cohort' | 'property-day';

type CsvRow = Record<string, string>;

const keywordSources = ['search-console-query', 'requested-taxonomy', 'additional-audit-coverage', 'research-variant'] as const;
const languages = ['en', 'ar', 'mixed', 'und'] as const;
const priorities = ['P0', 'P1', 'P2', 'P3'] as const;
const opportunityGrains = ['query', 'page', 'page-cohort', 'property-day'] as const;
const intents = [
  'broad-commercial', 'brand-commercial', 'service-commercial', 'brand-service-commercial',
  'component-repair', 'manufacturer-system-repair', 'model-specific-commercial', 'symptom-diagnosis',
  'educational', 'maintenance', 'comparison', 'local-workshop-discovery', 'navigational',
  'irrelevant-or-unsupported', 'research-review',
] as const;

function registryValue<T extends string>(allowed: readonly T[], value: string, name: string): T {
  if (!allowed.includes(value as T)) throw new Error(`Invalid ${name} in SEO CSV`);
  return value as T;
}

interface SearchObservation {
  readonly period: string;
  readonly startDate: string;
  readonly endDate: string;
  readonly clicks: number | null;
  readonly impressions: number | null;
  readonly ctr: number | null;
  readonly position: number | null;
  readonly positionBand: string;
  readonly evidenceSource: string;
  readonly sourceRow: string;
}

export interface KeywordRecord extends SearchObservation {
  readonly id: string;
  readonly source: KeywordSource;
  readonly exactQuery: string;
  readonly normalizedQuery: string;
  readonly clusterId: string;
  readonly clusterLabel: string;
  readonly language: KeywordLanguage;
  readonly alternativeSpelling: string;
  readonly brandId: string;
  readonly model: string;
  readonly serviceId: string;
  readonly component: string;
  readonly manufacturerSystem: string;
  readonly symptom: string;
  readonly location: string;
  readonly intent: KeywordIntent;
  readonly canonicalOwner: string;
  readonly recommendedDestination: string;
  readonly ownershipStatus: string;
  readonly commercialRelevance: string;
  readonly capabilityStatus: string;
  readonly coverageStatus: string;
  readonly priority: KeywordPriority;
  readonly publicationEligibility: string;
  readonly ctrValidation: string;
  readonly nativeReview: string;
}

export interface SearchOpportunity extends SearchObservation {
  readonly id: string;
  readonly rank: number;
  readonly grain: OpportunityGrain;
  readonly subject: string;
  readonly observedPageUrl: string;
  readonly editorialDestination: string;
  readonly brandId: string;
  readonly serviceId: string;
  readonly priority: KeywordPriority;
  readonly capabilityStatus: string;
  readonly ctrValidation: string;
  readonly attributionBoundary: string;
}

export interface KeywordRegistry {
  readonly records: readonly KeywordRecord[];
  readonly opportunities: readonly SearchOpportunity[];
}

export function normalizeKeyword(query: string): string {
  return query.normalize('NFKC').toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/gu, '')
    .replace(/[آأإٱ]/gu, 'ا')
    .replace(/ى/gu, 'ي')
    .replace(/[’']/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

export function parseSeoCsv(contents: string): CsvRow[] {
  const text = contents.replace(/^\uFEFF/u, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let value = '';
  let quoted = false;
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (quoted) {
      if (character === '"' && text[index + 1] === '"') {
        value += '"';
        index += 1;
      } else if (character === '"') quoted = false;
      else value += character;
    } else if (character === '"' && value === '') quoted = true;
    else if (character === ',') {
      row.push(value);
      value = '';
    } else if (character === '\n' || character === '\r') {
      if (character === '\r' && text[index + 1] === '\n') index += 1;
      row.push(value);
      if (row.some(Boolean)) rows.push(row);
      row = [];
      value = '';
    } else value += character;
  }
  if (quoted) throw new Error('Unclosed quoted field in SEO CSV');
  row.push(value);
  if (row.some(Boolean)) rows.push(row);
  const [headers, ...records] = rows;
  if (!headers?.length || new Set(headers).size !== headers.length) {
    throw new Error('Missing or duplicate column name in SEO CSV');
  }
  return records.map((fields, index) => {
    if (fields.length !== headers.length) throw new Error(`SEO CSV row ${index + 2} has ${fields.length} fields, expected ${headers.length}`);
    return Object.fromEntries(headers.map((header, position) => [header, fields[position]]));
  });
}

function numberOrNull(value: string, field: string): number | null {
  if (value === '') return null;
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) throw new Error(`Invalid ${field} in SEO CSV`);
  return parsed;
}

function decodeObservation(row: CsvRow): SearchObservation {
  const clicks = numberOrNull(row.clicks, 'clicks');
  const impressions = numberOrNull(row.impressions, 'impressions');
  const ctr = numberOrNull(row.ctr, 'CTR');
  if ((clicks !== null && !Number.isInteger(clicks)) || (impressions !== null && !Number.isInteger(impressions)) || (ctr !== null && ctr > 1)) {
    throw new Error(`Invalid observation on ${row.id}`);
  }
  return { period: row.period, startDate: row.startDate, endDate: row.endDate, clicks, impressions, ctr,
    position: numberOrNull(row.position, 'position'), positionBand: row.positionBand,
    evidenceSource: row.evidenceSource, sourceRow: row.sourceRow };
}

function validateIds(rows: readonly CsvRow[]): void {
  if (rows.some((row) => !row.id) || new Set(rows.map((row) => row.id)).size !== rows.length) {
    throw new Error('Missing or duplicate SEO evidence ID');
  }
}

export async function readKeywordRegistry(directory = join(process.cwd(), 'docs', 'seo', 'L2')): Promise<KeywordRegistry> {
  const [keywordCsv, priorityCsv] = await Promise.all([
    readFile(join(directory, '10-master-keyword-register.csv'), 'utf8'),
    readFile(join(directory, '15-search-console-priority-register.csv'), 'utf8'),
  ]);
  const keywordRows = parseSeoCsv(keywordCsv);
  const opportunityRows = parseSeoCsv(priorityCsv);
  validateIds(keywordRows);
  validateIds(opportunityRows);
  const records = keywordRows.map((row) => {
    if (row.normalizedQuery !== normalizeKeyword(row.exactQuery) || !row.clusterId) {
      throw new Error(`Invalid normalization on ${row.id}`);
    }
    return {
      id: row.id, source: registryValue(keywordSources, row.source, 'keyword source'), exactQuery: row.exactQuery,
      normalizedQuery: row.normalizedQuery, clusterId: row.clusterId, clusterLabel: row.clusterLabel,
      language: registryValue(languages, row.language, 'language'), alternativeSpelling: row.alternativeSpelling,
      brandId: row.brandId, model: row.model, serviceId: row.serviceId, component: row.component,
      manufacturerSystem: row.manufacturerSystem, symptom: row.symptom, location: row.location,
      intent: registryValue(intents, row.intent, 'keyword intent'), canonicalOwner: row.canonicalOwner,
      recommendedDestination: row.recommendedDestination, ownershipStatus: row.ownershipStatus,
      commercialRelevance: row.commercialRelevance, capabilityStatus: row.capabilityStatus,
      coverageStatus: row.coverageStatus, priority: registryValue(priorities, row.priority, 'priority'),
      publicationEligibility: row.publicationEligibility, ctrValidation: row.ctrValidation,
      nativeReview: row.nativeReview, ...decodeObservation(row),
    };
  });
  const opportunities = opportunityRows.map((row, index) => {
    if (Number(row.rank) !== index + 1 || (row.grain === 'query' && row.observedPageUrl)) {
      throw new Error(`Invalid priority order or query attribution on ${row.id}`);
    }
    return {
      id: row.id, rank: Number(row.rank), grain: registryValue(opportunityGrains, row.grain, 'evidence grain'),
      subject: row.subject, observedPageUrl: row.observedPageUrl,
      editorialDestination: row.editorialDestination, brandId: row.brandId, serviceId: row.serviceId,
      priority: registryValue(priorities, row.priority, 'priority'), capabilityStatus: row.capabilityStatus,
      ctrValidation: row.ctrValidation, attributionBoundary: row.attributionBoundary,
      ...decodeObservation(row),
    };
  });
  return { records, opportunities };
}

export function getCanonicalOwnerForKeyword(registry: KeywordRegistry, phraseOrCluster: string): string | undefined {
  const query = normalizeKeyword(phraseOrCluster);
  const matches = registry.records.filter((row) => row.clusterId === phraseOrCluster || row.normalizedQuery === query);
  const owners = new Set(matches.map((row) => row.canonicalOwner).filter(Boolean));
  const owner = owners.size === 1 ? [...owners][0] : undefined;
  return owner ? new URL(owner, 'https://digitecme.com').pathname : undefined;
}

export function getPrioritizedOpportunities(
  registry: KeywordRegistry,
  filter: Readonly<{ brandId?: string; serviceId?: string; period?: string; limit?: number }> = {},
): SearchOpportunity[] {
  const matches = registry.opportunities.filter((row) =>
    (!filter.brandId || row.brandId.split(' | ').includes(filter.brandId)) &&
    (!filter.serviceId || row.serviceId.split(' | ').includes(filter.serviceId)) &&
    (!filter.period || row.period === filter.period));
  return filter.limit === undefined ? matches : matches.slice(0, Math.max(0, filter.limit));
}
