import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { normalizeKeyword, parseSeoCsv } from '../src/lib/seo-registry/keywords.ts';

const { values: args } = parseArgs({ options: {
  'audit-dir': { type: 'string', default: 'docs/seo/L1/phase-01-audit' },
  'out-dir': { type: 'string', default: 'docs/seo/L2' },
  'route-module': { type: 'string', default: 'dist-server/entry-server.js' },
} });

const site = 'https://digitecme.com';
const { getPublicRoutes } = await import(pathToFileURL(resolve(args['route-module'])).href);
const routes = new Map(getPublicRoutes().map((route) => [route.path, route]));
const readAudit = async (name) => parseSeoCsv(await readFile(resolve(args['audit-dir'], name), 'utf8'));
const [audit, queryRows, pageRows, curator] = await Promise.all([
  readAudit('04-service-keyword-coverage.csv'), readAudit('15-search-query-opportunities.csv'),
  readAudit('16-landing-page-opportunities.csv'), readAudit('17-brand-service-symptom-priority.csv'),
]);

const unsupported = new Set([
  'toyota', 'nissan', 'lexus', 'infiniti', 'mazda', 'mitsubishi', 'alfa-romeo', 'abarth',
  'fiat', 'renault', 'lotus', 'zeekr', 'hongqi',
]);
const slugify = (value) => normalizeKeyword(value).replaceAll(' ', '-');
const split = (value) => value ? value.split(' | ') : [];
const brandPath = (brandId) => `/brands/${brandId}-service-dubai`;
const servicePath = (serviceId) => `/services/${serviceId}`;
const curated = new Map(curator.map((row) => [`${row['GSC source tab']}::${row['Exact exported query or URL']}`, row]));

const serviceMap = new Map([
  ['AC / HVAC', ['car-ac-repair-dubai', 'ac-repair']],
  ['Battery / starting', ['battery-replacement-dubai', 'battery-replacement']],
  ['Body / accident / paint repair', ['car-body-repair-dubai', 'body-repair']],
  ['Brakes / parking brake', ['brake-repair-dubai', 'brake-repair']],
  ['Ceramic coating', ['ceramic-coating', '']],
  ['Diagnostics / programming / electrical', ['car-diagnostics-dubai', 'engine-diagnostics']],
  ['Engine / cooling / mechanical', ['mechanical-repair-dubai', 'mechanical-repair']],
  ['Exhaust / emissions', ['exhaust-repair-dubai', 'exhaust-repair']],
  ['Fuel system', ['fuel-system-repair-dubai', 'fuel-system-repair']],
  ['Head unit / infotainment repair', ['head-unit-repair-dubai', '']],
  ['Oil service', ['oil-change-dubai', 'oil-change']],
  ['Paint correction / detailing', ['car-polishing-dubai', '']],
  ['Paint protection / PPF', ['paint-protection-film', 'paint-protection']],
  ['Scheduled maintenance', ['car-service-dubai', 'general-checkup']],
  ['Soft close / comfort', ['soft-close-door-repair-dubai', '']],
  ['Steering / alignment', ['steering-repair-dubai', 'steering-repair']],
  ['Suspension', ['suspension-repair-dubai', 'suspension-repair']],
  ['Transmission / gearbox', ['transmission-repair-dubai', 'transmission-repair']],
  ['Tyres / wheels', ['tire-repair-dubai', 'tire-repair']],
]);

function languageOf(query) {
  const arabic = /\p{Script=Arabic}/u.test(query);
  const latin = /\p{Script=Latin}/u.test(query);
  return arabic ? (latin ? 'mixed' : 'ar') : latin ? 'en' : 'und';
}

function relativePath(value) {
  if (value.startsWith('/')) return value;
  const candidate = /^https:\/\/digitecme\.com(?:\/[^\s;|]*)?/u.exec(value)?.[0];
  return candidate ? new URL(candidate).pathname : '';
}

function existingDestination(value, language = 'en') {
  const path = relativePath(value);
  if (!path || !routes.has(path)) return '';
  if (language === 'ar' || language === 'mixed') {
    const translation = path === '/' ? '/ar' : `/ar${path}`;
    if (routes.has(translation)) return translation;
  }
  return path;
}

function pathIdentity(value) {
  const path = relativePath(value).replace(/^\/ar(?=\/)/u, '');
  const brand = /^\/brands\/([^/]+)-service-dubai(?:\/(.+))?$/u.exec(path);
  const service = /^\/services\/([^/]+)$/u.exec(path);
  const specialist = /^\/(mercedes|porsche|bmw|audi|ferrari)(?:\/|$)/u.exec(path)?.[1];
  const serviceId = service?.[1] ?? (brand?.[2] && [...serviceMap.values()].find(([, key]) => key === brand[2])?.[0]);
  return { brandId: brand?.[1] ?? (specialist === 'mercedes' || service?.[1].startsWith('mercedes-')
    ? 'mercedes-benz' : service?.[1].startsWith('cadillac-') ? 'cadillac' : specialist ?? ''),
  serviceId: serviceId || (path.startsWith('/tuning/') || path === '/tuning' ? 'tuning' : path === '/vrx' ? 'vrx' : '') };
}

function contextualService(tags, phrase) {
  if (tags.includes('Oil service') && /\b(?:oil chang\w*|chang\w* (?:engine )?oil)\b|تغيير الزيت|تبديل الزيت/u.test(phrase)) {
    return serviceMap.get('Oil service');
  }
  if (tags.includes('Diagnostics / programming / electrical') && /\b(?:electrical|battery drain|wiring|alternator|starter)\b|كهرباء/u.test(phrase)) {
    return ['auto-electrical-repair-dubai', 'electrical-repair'];
  }
  return tags.map((tag) => serviceMap.get(tag)).find(Boolean) ?? ['', ''];
}

function exactProblemOwner(brandId, phrase) {
  if (brandId === 'mercedes-benz' || /\bairmatic\b/u.test(phrase)) {
    const symptomPath = [
      [/\bairmatic\b.*\b(?:malfunction|warning|fault)\b/u, 'airmatic-malfunction'],
      [/\b(?:suspension|airmatic)\b.*\b(?:drops|dropping|sitting low|overnight)\b/u, 'suspension-dropping-overnight'],
      [/\b(?:gearbox|transmission)\b.*\bjerk(?:ing|s)?\b/u, 'gearbox-jerking'],
      [/\b(?:gearbox|transmission)\b.*\bslip(?:ping|s)?\b/u, 'transmission-slipping'],
      [/\bcheck engine light\b/u, 'check-engine-light'],
      [/\b(?:engine overheating|overheating|overheats)\b/u, 'engine-overheating'],
      [/\b(?:wont|not|doesnt|will not) start(?:ing)?\b/u, 'wont-start'],
      [/\boil leak(?:ing|s)?\b/u, 'oil-leak'],
    ].find(([pattern]) => pattern.test(phrase))?.[1];
    if (symptomPath) return `/mercedes/problems/${symptomPath}`;
  }
  if (brandId === 'porsche' && /\bpdk\b/u.test(phrase)) {
    const symptom = [/\bjerk/u, /\bslip/u, /\bwarning\b/u].findIndex((pattern) => pattern.test(phrase));
    if (symptom >= 0) return `/porsche/problems/pdk-${['jerking', 'slipping', 'warning-message'][symptom]}`;
  }
  return '';
}

function editorialDestination(row, context) {
  const { brandIds, language, tags, phrase, genericId, combinationKey, curatedRow, intent } = context;
  const brandId = brandIds.length === 1 ? brandIds[0] : '';
  const knownAudited = existingDestination(curatedRow?.['Suggested editorial destination'] ?? '', language);
  if (knownAudited) return knownAudited;
  if (intent === 'symptom-diagnosis') return existingDestination(exactProblemOwner(brandId, phrase), language);
  if (intent === 'comparison' || intent === 'educational' || intent === 'research-review' || brandIds.length > 1) return '';

  if (row['Branded intent'] === 'DIGI-TEC branded' && intent === 'navigational') {
    return existingDestination('/', language);
  }
  if (tags.includes('Audio / infotainment upgrades')) {
    return brandId === 'mercedes-benz' ? existingDestination('/services/mercedes-audio-upgrade-dubai', language) : '';
  }
  if (tags.includes('Head unit / infotainment repair')) {
    if (brandId === 'cadillac' || /\bcue\b/u.test(phrase)) {
      return existingDestination('/services/cadillac-cue-screen-repair-dubai', language);
    }
    return existingDestination('/services/head-unit-repair-dubai', language);
  }
  if (tags.includes('Performance tuning')) {
    // A model hub can be researched without treating a specific stage or trim as covered.
    if (row['Vehicle model'] && /\b(?:stage [123]|performante|urus se)\b/u.test(phrase)) return '';
    return existingDestination('/tuning', language);
  }
  if (tags.includes('Reverse camera service / retrofit')) {
    return brandId === 'mercedes-benz' && /\b(?:retrofit|install|upgrade)\b/u.test(phrase)
      ? existingDestination('/services/mercedes-audio-upgrade-dubai', language) : '';
  }
  if (brandId === 'mercedes-benz' && genericId) {
    const direct = servicePath(`mercedes-${genericId.replace(/^car-/u, '')}`);
    if (routes.has(direct)) return existingDestination(direct, language);
  }
  if (brandId && combinationKey) {
    const combination = `${brandPath(brandId)}/${combinationKey}`;
    if (routes.has(combination)) return existingDestination(combination, language);
    // Preserve the broader owner as a recommendation rather than assigning a brand-specific promise.
    return '';
  }
  if (brandId && (intent === 'brand-commercial' || intent === 'model-specific-commercial')) {
    return intent === 'brand-commercial' ? existingDestination(brandPath(brandId), language) : '';
  }
  if (intent === 'local-workshop-discovery') {
    const localPath = row['Local search intent'] === 'Near-me explicit'
      ? '/services/garage-near-me-dubai' : '/services/car-garage-dubai';
    return existingDestination(localPath, language);
  }
  return !brandId && genericId ? existingDestination(servicePath(genericId), language) : '';
}

function operation(phrase) {
  const operations = [
    [/\b(?:versus|vs|difference|comparison)\b|مقارنه/u, 'comparison'],
    [/\b(?:rebuil[dt]|overhaul|reconditioning)\b|توضيب/u, 'rebuild'],
    [/\b(?:replac\w*|swap\b|tyres? chang\w*|tires? chang\w*|chang\w* (?:tyres?|tires?))|(?:تبديل|استبدال)/u, 'replacement'],
    [/\b(?:reprogramm\w*|programm\w*|coding|calibrat\w*)\b|برمجه/u, 'programming'],
    [/\b(?:upgrade\w*|retrofit\w*|remapp\w*|tuning|stage [123])\b|(?:ترقيه|تعديل)/u, 'upgrade'],
    [/\b(?:inspec\w*|diagnos\w*|test\w*|checkup)\b|(?:فحص|تشخيص)/u, 'diagnosis'],
  ];
  return operations.find(([pattern]) => pattern.test(phrase))?.[1] ?? 'standard';
}

function queryIntent(row, context) {
  const { tags, brandIds, phrase, curatedRow } = context;
  const relevance = row.Relevance;
  const sourceIntent = row['Commercial / informational intent'];
  if (brandIds.some((brand) => unsupported.has(brand)) || relevance.startsWith('Irrelevant')) return 'irrelevant-or-unsupported';
  if (relevance.startsWith('Lower relevance') || relevance.startsWith('Manual review')) return 'research-review';
  if (operation(phrase) === 'comparison') return 'comparison';
  if (curatedRow?.['Suggested editorial destination'].includes('/problems/') || sourceIntent.startsWith('Informational')) return 'symptom-diagnosis';
  if (curatedRow?.['Suggested editorial destination'].includes('/guides/') || /\b(?:how to|why does|guide)\b/u.test(phrase)) return 'educational';
  if (row['Branded intent'] === 'DIGI-TEC branded' && sourceIntent.startsWith('Navigational')) return 'navigational';
  if (tags.includes('Scheduled maintenance') || tags.includes('Oil service')) return 'maintenance';
  if (row['Manufacturer-specific system'] && (row.Service || row.Component)) return 'manufacturer-system-repair';
  if (row['Vehicle model'] && row.Service) return 'model-specific-commercial';
  if (row.Component) return 'component-repair';
  if (brandIds.length && tags.some((tag) => tag !== 'General workshop / repair')) return 'brand-service-commercial';
  if (brandIds.length && tags.includes('General workshop / repair')) return 'brand-commercial';
  if (tags.length && !tags.includes('General workshop / repair')) return 'service-commercial';
  if (tags.includes('General workshop / repair') && (/workshop|garage|ورشه/u.test(phrase) || row['Local search intent'] === 'Near-me explicit')) return 'local-workshop-discovery';
  if (row['Branded intent'] === 'DIGI-TEC branded' || sourceIntent.startsWith('Navigational')) return 'navigational';
  return sourceIntent.startsWith('Commercial') ? 'broad-commercial' : 'research-review';
}

function clusterFor(language, intent, concepts) {
  const label = [intent, ...concepts].filter(Boolean).join(' / ');
  const serial = [language, normalizeKeyword(label)].join(':');
  return { clusterLabel: label, clusterId: `kw-${createHash('sha256').update(serial).digest('hex').slice(0, 16)}` };
}

const aliases = (phrase) => phrase.replaceAll(/\b(?:repairing|repairs|repair|fixing|fix)\b/gu, 'repair')
  .replaceAll(/\b(?:gearbox|transmission)\b/gu, 'transmission')
  .replaceAll(/\b(?:tyres?|tires?)\b/gu, 'tyre')
  .replaceAll(/\b(?:touch screen|touchscreen)\b/gu, 'touchscreen');

const unavailable = (intent) => ['irrelevant-or-unsupported', 'research-review', 'comparison'].includes(intent);
const notForEV = /\b(?:combustion|engine oil|exhaust|dpf|muffler|spark plug|turbo)\b|(?:زيت المحرك|عادم)/u;
const highVoltageWork = /\b(?:high voltage|traction battery|hv battery)\b|(?:الجهد العالي|بطاريه الجر)/u;
const unverifiedBodyworkScope = /\bsteering wheel (?:restore|restoration|leather|refinish)/u;

function queryRecord(row) {
  const exactQuery = row.Query;
  const phrase = normalizeKeyword(exactQuery);
  const language = languageOf(exactQuery);
  const brandIds = split(row['Vehicle brand']).map(slugify);
  const tags = split(row.Service);
  const [genericId, combinationKey] = contextualService(tags, phrase);
  const curatedRow = curated.get(`Queries::${exactQuery}`);
  const intent = queryIntent(row, { tags, brandIds, phrase, curatedRow });
  const incompatible = brandIds.some((brand) => brand === 'tesla') &&
    (['oil-change-dubai', 'exhaust-repair-dubai'].includes(genericId) || notForEV.test(phrase));
  const blocked = incompatible || intent === 'irrelevant-or-unsupported';
  const workshopHold = highVoltageWork.test(phrase) || unverifiedBodyworkScope.test(phrase);
  const editor = unavailable(intent) || blocked || workshopHold ? '' : editorialDestination(row,
    { brandIds, language, tags, phrase, genericId, combinationKey, curatedRow, intent });
  const canonicalOwner = editor && routes.get(editor).indexable && !(language !== 'en' && !editor.startsWith('/ar')) ? editor : '';
  const recommendedDestination = blocked || unavailable(intent) || workshopHold ? '' : editor ||
    (genericId ? existingDestination(servicePath(genericId), language) : '');
  const destinationServiceId = pathIdentity(editor).serviceId;
  const serviceId = destinationServiceId === 'cadillac-cue-screen-repair-dubai' ? destinationServiceId : genericId || destinationServiceId;
  const priority = blocked ? 'P3' : curatedRow?.Priority ??
    (row['CTR validation flag'] ? 'P2' : /high impression/iu.test(row['Opportunity signal']) && editor ? 'P2' : 'P3');
  const specialistSymptom = intent === 'symptom-diagnosis' ? exactProblemOwner(brandIds[0], phrase).split('/').at(-1) : '';
  const exactTopic = specialistSymptom || row.Symptom || row['Manufacturer-specific system'] || serviceId || row.Component || tags.join(' | ');
  const clusterTopic = exactTopic || (!brandIds.length || unavailable(intent) ? aliases(phrase) : 'workshop');
  return {
    id: `query-${periodId(row.Period)}-${row['Source worksheet range'].match(/\d+/u)?.[0]}`,
    source: 'search-console-query', exactQuery, normalizedQuery: phrase,
    ...clusterFor(language, intent, [brandIds.join(' | '), row['Vehicle model'], clusterTopic,
      operation(phrase) === 'standard' ? '' : operation(phrase), row['Local search intent']]),
    language, alternativeSpelling: aliases(phrase) !== phrase ? aliases(phrase) : '',
    brandId: brandIds.join(' | '), model: row['Vehicle model'], serviceId, component: row.Component,
    manufacturerSystem: row['Manufacturer-specific system'], symptom: row.Symptom,
    location: row['Local search intent'], intent, canonicalOwner, recommendedDestination,
    ownershipStatus: canonicalOwner ? 'existing route; editorial intent owner' : editor
      ? 'coverage exists; indexability or language review' : recommendedDestination
      ? 'adjacent route; intent and fitment review' : 'unassigned',
    commercialRelevance: row.Relevance, capabilityStatus: incompatible ? 'incompatible'
      : brandIds.some((brand) => unsupported.has(brand)) ? 'unsupported'
      : blocked ? 'outside acquisition scope' : editor ? 'existing publication; capability confirmation required' : 'pending workshop validation',
    coverageStatus: blocked ? 'excluded' : editor ? 'existing route' : 'research; no assigned current owner',
    priority, publicationEligibility: blocked ? 'blocked' : editor ? 'existing route only; no new claim' : 'research only',
    ctrValidation: row['CTR validation flag'], nativeReview: language === 'ar' || language === 'mixed' ? 'native terminology review' : '',
    period: row.Period, startDate: row['Period start'], endDate: row['Period end'],
    clicks: row.Clicks, impressions: row.Impressions, ctr: row['CTR fraction'], position: row['Average position'],
    positionBand: row['Position band'], evidenceSource: row['Source workbook'], sourceRow: row['Source worksheet range'],
    upliftEvidence: row['Opportunity signal'], capabilityPrerequisite: curatedRow?.['Capability / fitment / data prerequisite'] ?? '',
    nextAction: curatedRow?.['Recommended next step'] ?? row['Priority action'],
  };
}

function auditRecord(row, index) {
  const exactQuery = row['Keyword or service cluster'];
  const phrase = normalizeKeyword(exactQuery);
  const language = languageOf(exactQuery);
  const owner = existingDestination(row['Existing primary URL'], language);
  const recommended = existingDestination(row['Recommended destination'], language);
  const identity = pathIdentity(owner || recommended);
  const isDiagnostic = row['Primary search intent'].startsWith('Diagnose');
  const matchedOperation = operation(phrase);
  const cluster = [identity.brandId, exactQuery, isDiagnostic ? 'diagnosis' : '', owner];
  const intent = isDiagnostic ? 'symptom-diagnosis' : matchedOperation === 'comparison' ? 'comparison'
    : row['Service category'] === 'Location / workshop' ? 'local-workshop-discovery'
    : row['Service category'] === 'Maintenance' ? 'maintenance'
    : row['Row type'] === 'Model service page audit' || row['Row type'] === 'Model tuning page audit' ? 'model-specific-commercial'
    : 'service-commercial';
  const existingHtml = owner && routes.get(owner);
  return {
    id: `coverage-${index + 2}`, source: row['Row type'] === 'Requested taxonomy entry' ? 'requested-taxonomy' : 'additional-audit-coverage',
    exactQuery, normalizedQuery: phrase, ...clusterFor(language, intent, cluster), language,
    alternativeSpelling: aliases(phrase) !== phrase ? aliases(phrase) : '', ...identity,
    model: intent === 'model-specific-commercial' ? exactQuery : '', component: '', symptom: isDiagnostic ? exactQuery : '',
    manufacturerSystem: '', location: 'Dubai service research', intent,
    canonicalOwner: existingHtml?.indexable ? owner : '', recommendedDestination: recommended,
    ownershipStatus: owner ? 'existing route; audit coverage' : 'unassigned', commercialRelevance: row['Primary search intent'],
    capabilityStatus: 'workshop validation required', coverageStatus: row['Coverage status'], priority: row.Priority,
    publicationEligibility: owner ? 'existing route only; no new claim' : 'research only', ctrValidation: '',
    nativeReview: language === 'ar' || language === 'mixed' ? 'native terminology review' : '',
    period: '', startDate: '', endDate: '', clicks: '', impressions: '', ctr: '', position: '', positionBand: '',
    evidenceSource: `04-service-keyword-coverage.csv | ${row.Evidence}`, sourceRow: `Row ${index + 2}`,
    upliftEvidence: row['Service category'], capabilityPrerequisite: row['Capability validation requirement'], nextAction: row['Identified gap / action'],
  };
}

function periodId(value) {
  return ({ '7 days': '7d', '28 days': '28d', '3 months': '3mo', '7d': '7d', '28d': '28d', '3mo': '3mo' })[value];
}

const blankObs = { period: '', startDate: '', endDate: '', clicks: '', impressions: '', ctr: '', position: '', positionBand: '' };

// Editorial research phrases. Matching existing coverage is an internal hand-off only.
const research = [
  ['en', 'BMW X5 gearbox jerking', 'bmw', 'X5', 'transmission-repair-dubai', 'Transmission', '', 'Gearbox jerking'],
  ['en', 'BMW iDrive screen black', 'bmw', '', 'head-unit-repair-dubai', 'Infotainment display', 'iDrive', 'Black screen'],
  ['en', 'Mercedes MBUX screen not working', 'mercedes-benz', '', 'head-unit-repair-dubai', 'Infotainment display', 'MBUX', 'Screen not working'],
  ['en', 'Mercedes COMAND repair Dubai', 'mercedes-benz', '', 'head-unit-repair-dubai', 'Head unit', 'COMAND', ''],
  ['en', 'Mercedes gearbox jerking', 'mercedes-benz', '', 'transmission-repair-dubai', 'Transmission', '', 'Gearbox jerking'],
  ['en', 'Cadillac CUE touchscreen replacement', 'cadillac', '', 'cadillac-cue-screen-repair-dubai', 'Touchscreen', 'CUE', ''],
  ['en', 'Cadillac SRX screen not responding', 'cadillac', 'SRX', 'cadillac-cue-screen-repair-dubai', 'Touchscreen', 'CUE if fitted', 'Touchscreen unresponsive'],
  ['en', 'Cadillac XTS infotainment screen repair', 'cadillac', 'XTS', 'cadillac-cue-screen-repair-dubai', 'Infotainment display', 'CUE if fitted', ''],
  ['en', 'Audi MMI black screen', 'audi', '', 'head-unit-repair-dubai', 'Infotainment display', 'MMI', 'Black screen'],
  ['en', 'Audi S-Tronic gearbox jerking', 'audi', '', 'transmission-repair-dubai', 'Transmission', 'S tronic', 'Gearbox jerking'],
  ['en', 'Porsche PDK transmission warning', 'porsche', '', 'transmission-repair-dubai', 'Transmission', 'PDK', 'Transmission warning'],
  ['en', 'Porsche PCM repair Dubai', 'porsche', '', 'head-unit-repair-dubai', 'Head unit', 'PCM', ''],
  ['en', 'Range Rover air suspension sitting low', 'range-rover', '', 'suspension-repair-dubai', 'Air suspension', '', 'Low ride height'],
  ['en', 'Defender suspension knocking', 'defender', '', 'suspension-repair-dubai', 'Suspension', '', 'Suspension knocking'],
  ['en', 'Bentley suspension compressor repair', 'bentley', '', 'suspension-repair-dubai', 'Air suspension compressor', '', ''],
  ['en', 'Volkswagen DSG mechatronic repair', 'volkswagen', '', 'transmission-repair-dubai', 'Mechatronics', 'DSG', ''],
  ['en', 'BYD infotainment screen not working', 'byd', '', 'head-unit-repair-dubai', 'Infotainment display', 'DiLink if fitted', 'Screen not working'],
  ['en', 'Jetour AC not cooling', 'jetour', '', 'car-ac-repair-dubai', '', '', 'AC not cooling'],
  ['en', 'Jeep engine overheating', 'jeep', '', 'mechanical-repair-dubai', '', '', 'Engine overheating'],
  ['en', 'Ford exhaust leak repair', 'ford', '', 'exhaust-repair-dubai', 'Exhaust', '', 'Exhaust leak'],
  ['en', 'Chevrolet transmission slipping', 'chevrolet', '', 'transmission-repair-dubai', 'Transmission', '', 'Transmission slipping'],
  ['en', 'Tesla touchscreen malfunction', 'tesla', '', 'head-unit-repair-dubai', 'Touchscreen', '', 'Touchscreen malfunction'],
  ['ar', 'تصليح جير السيارات دبي', '', '', 'transmission-repair-dubai', 'ناقل الحركة', '', ''],
  ['ar', 'إصلاح ناقل الحركة', '', '', 'transmission-repair-dubai', 'ناقل الحركة', '', ''],
  ['ar', 'تصليح محرك السيارة دبي', '', '', 'mechanical-repair-dubai', 'المحرك', '', ''],
  ['ar', 'تصليح كهرباء السيارات القوز', '', '', 'auto-electrical-repair-dubai', '', '', ''],
  ['ar', 'تصليح شاشة السيارة دبي', '', '', 'head-unit-repair-dubai', 'شاشة الترفيه', '', ''],
  ['ar', 'تصليح نظام التعليق دبي', '', '', 'suspension-repair-dubai', 'نظام التعليق', '', ''],
  ['ar', 'تصليح مكيف السيارة دبي', '', '', 'car-ac-repair-dubai', '', '', ''],
  ['ar', 'تصليح عادم السيارة دبي', '', '', 'exhaust-repair-dubai', 'العادم', '', ''],
  ['ar', 'تصليح فرامل السيارة القوز', '', '', 'brake-repair-dubai', 'الفرامل', '', ''],
  ['ar', 'ورشة سيارات القوز', '', '', '', '', '', ''],
  ['ar', 'مكيف السيارة ما يبرد', '', '', 'car-ac-repair-dubai', '', '', 'مكيف السيارة لا يبرد'],
  ['ar', 'الهاند بريك ما يمسك', '', '', 'brake-repair-dubai', 'فرامل التوقف', '', 'فرامل التوقف لا تعمل'],
  ['ar', 'رجة الجير عند تبديل السرعة', '', '', 'transmission-repair-dubai', 'ناقل الحركة', '', 'اهتزاز عند تبديل السرعة'],
  ['mixed', 'شاشة Cadillac CUE ما تشتغل', 'cadillac', '', 'cadillac-cue-screen-repair-dubai', 'شاشة اللمس', 'CUE', 'الشاشة لا تعمل'],
  ['mixed', 'تصليح كوماند مرسيدس COMAND دبي', 'mercedes-benz', '', 'head-unit-repair-dubai', 'الوحدة الرئيسية', 'COMAND', ''],
  ['mixed', 'نتعة جير Porsche PDK', 'porsche', '', 'transmission-repair-dubai', 'ناقل الحركة', 'PDK', 'اهتزاز عند تبديل السرعة'],
  ['ar', 'تبديل زيت المكينة دبي', '', '', 'oil-change-dubai', 'زيت المحرك', '', ''],
  ['ar', 'صيانة دورية للسيارة دبي', '', '', 'car-service-dubai', '', '', ''],
  ['ar', 'شاشة السيارة تعلق', '', '', 'head-unit-repair-dubai', 'شاشة الترفيه', '', 'تجمد الشاشة'],
];

function researchRecord([language, exactQuery, brandId, model, serviceId, component, manufacturerSystem, symptom]) {
  const phrase = normalizeKeyword(exactQuery);
  const intent = symptom ? 'symptom-diagnosis' : manufacturerSystem ? 'manufacturer-system-repair'
    : !serviceId ? 'local-workshop-discovery' : ['oil-change-dubai', 'car-service-dubai'].includes(serviceId)
      ? 'maintenance' : component ? 'component-repair' : 'service-commercial';
  const exactGuide = existingDestination(exactProblemOwner(brandId, phrase), language);
  const dedicatedService = ['mercedes comand repair dubai', 'cadillac cue touchscreen replacement'].includes(phrase)
    ? existingDestination(servicePath(serviceId), language) : '';
  const knownEditor = exactGuide || dedicatedService;
  const canonicalOwner = knownEditor && routes.get(knownEditor).indexable ? knownEditor : '';
  const recommended = knownEditor || (serviceId ? existingDestination(servicePath(serviceId), language)
    : existingDestination('/services/car-garage-dubai', language));
  const family = [brandId, model, manufacturerSystem || component || serviceId, symptom, operation(phrase)];
  return {
    id: `research-${createHash('sha256').update(phrase).digest('hex').slice(0, 16)}`,
    source: 'research-variant', exactQuery, normalizedQuery: phrase, ...clusterFor(language, intent, family),
    language, alternativeSpelling: aliases(phrase) !== phrase ? aliases(phrase) : '', brandId, model, serviceId,
    component, manufacturerSystem, symptom, location: /\bdubai\b|دبي|القوز/u.test(phrase) ? 'Dubai / Al Quoz explicit' : '', intent,
    canonicalOwner, recommendedDestination: recommended, ownershipStatus: canonicalOwner
      ? 'existing route; editorial intent owner' : 'research only; editorial candidate',
    commercialRelevance: 'research hypothesis', capabilityStatus: 'pending workshop validation',
    coverageStatus: 'research phrase; no measured demand', priority: 'P2', publicationEligibility: 'research only',
    ctrValidation: '', nativeReview: language === 'en' ? '' : 'native terminology review', ...blankObs,
    evidenceSource: 'L2 brief sections 13 and 17; terminology review', sourceRow: '', upliftEvidence: '',
    capabilityPrerequisite: 'Confirm workshop scope and applicable vehicle configuration.',
    nextAction: 'Review local intent, observed Search Console landings and existing coverage before deciding ownership.',
  };
}

const keywords = [
  ...queryRows.map(queryRecord),
  ...audit.map(auditRecord),
  ...research.map(researchRecord),
];

const ownersByCluster = new Map();
for (const row of keywords) {
  if (!row.canonicalOwner) continue;
  const alternatives = ownersByCluster.get(row.clusterId) ?? new Set();
  alternatives.add(row.canonicalOwner);
  ownersByCluster.set(row.clusterId, alternatives);
}
const conflicts = new Set([...ownersByCluster].filter(([, owners]) => owners.size > 1).map(([id]) => id));
for (const row of keywords) {
  if (!conflicts.has(row.clusterId) || !row.canonicalOwner) continue;
  row.canonicalOwner = '';
  row.ownershipStatus = 'conflicting editorial candidates; retain existing route ownership';
  row.nextAction = 'Compare the distinct candidate routes with a query-filtered Pages export and review canonical intent.';
}

const queryOpportunities = keywords.filter((row) => row.source === 'search-console-query' &&
  (row.priority !== 'P3' || curated.has(`Queries::${row.exactQuery}`))).map((row) => ({
  id: row.id, grain: 'query', subject: row.exactQuery, observedPageUrl: '',
  editorialDestination: row.recommendedDestination, brandId: row.brandId, serviceId: row.serviceId, priority: row.priority,
  capabilityStatus: row.capabilityStatus, ctrValidation: row.ctrValidation,
  period: periodId(row.period), startDate: row.startDate, endDate: row.endDate, clicks: row.clicks,
  impressions: row.impressions, ctr: row.ctr, position: row.position, positionBand: row.positionBand,
  evidenceSource: row.evidenceSource, sourceRow: row.sourceRow, opportunitySignal: row.upliftEvidence,
  capabilityPrerequisite: row.capabilityPrerequisite, nextAction: row.nextAction,
  attributionBoundary: 'Queries sheet only. Any destination is editorial; no measured query-to-page association.',
}));

const mercedesSymptoms = pageRows.filter((row) => row['Reporting window'] === '28d' &&
  /^https:\/\/digitecme\.com\/mercedes\/problems\/[^/?#]+$/u.test(row['Landing page exact URL']));

function pageOpportunity(row) {
  const observedPageUrl = row['Landing page exact URL'];
  const curatedRow = curated.get(`Pages::${observedPageUrl}`);
  const classification = row['Route classification'];
  const owner = existingDestination(observedPageUrl) || existingDestination(curatedRow?.['Suggested editorial destination'] ?? '') ||
    existingDestination(row['L1.2 local redirect destination (unpublished)']);
  const identity = pathIdentity(owner);
  const impressions = Number(row.Impressions);
  const ctr = Number(row['CTR percent']) / 100;
  return {
    id: `page-${row['Reporting window']}-${row['Source row']}`, grain: 'page', subject: observedPageUrl, observedPageUrl,
    editorialDestination: owner, ...identity, priority: curatedRow?.Priority ?? row.Priority,
    capabilityStatus: classification.startsWith('Retired') ? 'unsupported'
      : owner ? 'existing publication; capability confirmation required' : 'route and relevance review',
    ctrValidation: row['CTR validation flag'] || (observedPageUrl.endsWith('/brake-repair-dubai') && ctr > 0.05
      ? 'Validate click concentration, CTR and joined query data.' : ''),
    period: row['Reporting window'], startDate: row['Period start'], endDate: row['Period end'], clicks: row.Clicks,
    impressions: row.Impressions, ctr: impressions ? ctr.toFixed(6) : '', position: row['Average position'], positionBand: row['Position band'],
    evidenceSource: row['Source workbook'], sourceRow: `Pages row ${row['Source row']}`,
    opportunitySignal: row['Page topic'], capabilityPrerequisite: curatedRow?.['Capability / fitment / data prerequisite'] ?? '',
    nextAction: curatedRow?.['Recommended next step'] ?? row['Next verification or opportunity'],
    attributionBoundary: 'Pages sheet only. The exact URL observation has no measured query attribution.',
  };
}

const pageOpportunities = pageRows.filter((row) => row.Priority !== 'P3' ||
  curated.has(`Pages::${row['Landing page exact URL']}`) || mercedesSymptoms.includes(row)).map(pageOpportunity);

const symptomTotals = mercedesSymptoms.reduce((total, row) => ({
  clicks: total.clicks + Number(row.Clicks), impressions: total.impressions + Number(row.Impressions),
  position: total.position + Number(row.Impressions) * Number(row['Average position']),
}), { clicks: 0, impressions: 0, position: 0 });
const summaryOpportunities = [
  {
    id: 'page-cohort-mercedes-symptoms-28d', grain: 'page-cohort', subject: 'Mercedes symptom detail pages',
    observedPageUrl: '', editorialDestination: '', brandId: 'mercedes-benz', serviceId: '',
    priority: 'P1', capabilityStatus: 'existing educational publications', ctrValidation: '',
    period: '28d', startDate: '2026-11-05', endDate: '2026-12-02', clicks: symptomTotals.clicks, impressions: symptomTotals.impressions,
    ctr: symptomTotals.clicks / symptomTotals.impressions, position: (symptomTotals.position / symptomTotals.impressions).toFixed(2), positionBand: '',
    evidenceSource: 'digitecme.com-Performance-on-Search-2026-12-04 (1).xlsx',
    sourceRow: `Pages rows ${mercedesSymptoms.map((row) => row['Source row']).join(', ')}`,
    opportunitySignal: `${mercedesSymptoms.length} distinct URLs; preserve existing symptom owners`, capabilityPrerequisite: '',
    nextAction: 'Protect the curated detail pages and learn from their information architecture.',
    attributionBoundary: 'Exact Pages URLs summed within a single period; no measured query attribution.',
  },
  {
    id: 'property-day-2026-11-02', grain: 'property-day', subject: '2 November sitewide click outlier',
    observedPageUrl: '', editorialDestination: '', brandId: '', serviceId: '', priority: 'P1',
    capabilityStatus: 'performance validation only', ctrValidation: 'Validate date, devices, countries and joined query/landing data.',
    period: 'day', startDate: '2026-11-02', endDate: '2026-11-02', clicks: '108', impressions: '1510',
    ctr: '0.0715', position: '21.80', positionBand: '21–40',
    evidenceSource: 'digitecme.com-Performance-on-Search-2026-12-04 (2).xlsx | 14-search-console-dec-04-analysis.md',
    sourceRow: 'Chart row 62', opportunitySignal: 'Reporting anomaly; exclude from acquisition forecasting.', capabilityPrerequisite: '',
    nextAction: 'Retain the exported value and investigate the concentration before benchmarking.',
    attributionBoundary: 'Property Chart aggregate; no measured query or page attribution.',
  },
];

const windowOrder = { '28d': 0, '3mo': 1, '7d': 2, day: 3 };
const opportunities = [...queryOpportunities, ...pageOpportunities, ...summaryOpportunities].sort((left, right) =>
  left.priority.localeCompare(right.priority) || Number(Boolean(right.ctrValidation)) - Number(Boolean(left.ctrValidation)) ||
  Number(Boolean(right.editorialDestination)) - Number(Boolean(left.editorialDestination)) ||
  windowOrder[left.period] - windowOrder[right.period] || Number(right.impressions) - Number(left.impressions) || left.id.localeCompare(right.id));

function csv(records, extraColumns = []) {
  const columns = [...extraColumns, ...Object.keys(records[0])];
  const field = (value) => /[",\r\n]/u.test(String(value)) ? `"${String(value).replaceAll('"', '""')}"` : value;
  return '\uFEFF' + [columns.join(','), ...records.map((row, index) =>
    columns.map((column) => field(column === 'rank' ? index + 1 : row[column] ?? '')).join(',')), ''].join('\r\n');
}

await mkdir(args['out-dir'], { recursive: true });
const fullUrl = (path) => path ? new URL(path, site).href : '';
await Promise.all([
  writeFile(resolve(args['out-dir'], '10-master-keyword-register.csv'), csv(keywords.map((row) => ({ ...row,
    canonicalOwner: fullUrl(row.canonicalOwner), recommendedDestination: fullUrl(row.recommendedDestination),
  })))),
  writeFile(resolve(args['out-dir'], '15-search-console-priority-register.csv'), csv(opportunities.map((row) => ({ ...row,
    editorialDestination: fullUrl(row.editorialDestination),
  })), ['rank'])),
]);

console.log(JSON.stringify({
  observations: queryRows.length, distinctExactQueries: new Set(queryRows.map((row) => row.Query)).size,
  requestedTaxonomy: keywords.filter((row) => row.source === 'requested-taxonomy').length,
  auditedRows: audit.length, researchVariants: research.length, keywordRecords: keywords.length,
  keywordClusters: new Set(keywords.map((row) => row.clusterId)).size,
  keywordClusterConflicts: conflicts.size, pageObservations: pageRows.length, rankedOpportunities: opportunities.length,
}));
