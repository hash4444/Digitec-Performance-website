import { brands as sourceBrands } from '@/data/brands';
import { BRAND_PROFILES, getAvailableServiceKeys, getBrandServiceCombo, type ServiceKey } from '@/data/brandServices';
import { arBrandServiceNames, localizeBrandToArabic } from '@/i18n/ar-brands';
import { arServiceCards } from '@/i18n/ar-home';
import { MERCEDES_ARABIC_SERVICE_CONTENT } from '@/data/mercedesArabicServiceContent';
import { allServices, englishOnlyServices } from '@/data/services';
import { electronicsServices } from '@/data/electronicsServices';
import { localGaragePages } from '@/data/localGaragePages';
import { mercedesModelPages } from '@/data/mercedesModelPages';
import { MERCEDES_PROBLEMS_PATH, mercedesProblemGuides } from '@/data/mercedesProblemGuides';
import { bmwModelPages, getBmwModelPath } from '@/data/bmwModelPages';
import { audiModelPages, audiModelPath } from '@/data/audiModelPages';
import { ferrariModelPages } from '@/data/ferrariModelPages';
import { porscheModelPages } from '@/data/porscheModelPages';
import { PORSCHE_PROBLEMS_PATH, porscheProblemGuides } from '@/data/porscheProblemGuides';
import { PORSCHE_SYSTEMS_PATH, porscheSystemGuides } from '@/data/porscheSystemGuides';
import { PORSCHE_GUIDES_PATH, porscheOwnershipGuides } from '@/data/porscheOwnershipGuides';
import { tuningModelPages } from '@/data/tuningModelPages';
import { tuningCars } from '@/data/tuningCars';
import { hasPublishedTuningPackage } from '@/data/tuningPublication';
import { brandWorkshopArticles } from '@/data/brandWorkshopArticles';
import { publicRoutes } from '@/lib/route-manifest';

export const routes = publicRoutes.map(route => ({ ...route }));
const routesByPath = new Map(routes.map(route => [route.path, route]));

export function existingRoute(path: string) {
  const route = routesByPath.get(path);
  if (!route) throw new Error(`SEO registry source has no content route for ${path}`);
  return route;
}

function routeOwnership(path: string) {
  const route = existingRoute(path);
  const arabicPath = path.startsWith('/ar/') ? undefined : routesByPath.get(path === '/' ? '/ar' : `/ar${path}`);
  return {
    canonicalPath: route.path,
    arabicPath: arabicPath?.path ?? null,
    indexable: route.indexable,
    arabicIndexable: arabicPath?.indexable ?? null,
  };
}

export const brandIdFromSlug = (slug: string) => slug.replace(/-service-dubai$/, '');
const modelKey = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const serviceIdByBrandServiceKey = {
  'oil-change': 'oil-change-dubai',
  'brake-repair': 'brake-repair-dubai',
  'transmission-repair': 'transmission-repair-dubai',
  'ac-repair': 'car-ac-repair-dubai',
  'suspension-repair': 'suspension-repair-dubai',
  'engine-diagnostics': 'car-diagnostics-dubai',
  'mechanical-repair': 'mechanical-repair-dubai',
  'steering-repair': 'steering-repair-dubai',
  'battery-replacement': 'battery-replacement-dubai',
  'electrical-repair': 'auto-electrical-repair-dubai',
  'exhaust-repair': 'exhaust-repair-dubai',
  'fuel-system-repair': 'fuel-system-repair-dubai',
  'body-repair': 'car-body-repair-dubai',
  'tire-repair': 'tire-repair-dubai',
  'soft-close-door-installation': 'soft-close-door-installation',
} satisfies Record<ServiceKey, string>;

const mercedesServiceSlugOverrides: Partial<Record<ServiceKey, string>> = {
  'engine-diagnostics': 'mercedes-diagnostics-dubai',
};

function brandServicePath(brandId: string, brandSlug: string, key: ServiceKey) {
  return brandId === 'mercedes-benz'
    ? `/services/${mercedesServiceSlugOverrides[key] ?? `mercedes-${key}-dubai`}`
    : `/brands/${brandSlug}/${key}`;
}

const combustionKeys: ReadonlySet<ServiceKey> = new Set(['oil-change', 'exhaust-repair', 'fuel-system-repair']);
const standardCapability = 'existing-published-claim' as const;
export const brandServices = sourceBrands.flatMap(brand => {
  const brandId = brandIdFromSlug(brand.slug);
  return getAvailableServiceKeys(brand.slug).map(serviceKey => {
    const canonicalPath = brandServicePath(brandId, brand.slug, serviceKey);
    const combo = getBrandServiceCombo(brand.slug, serviceKey);
    if (!combo) throw new Error(`Published brand-service source missing for ${brand.slug}/${serviceKey}`);
    const isRoxInstallation = brandId === 'rox' && serviceKey === 'soft-close-door-installation';
    return {
      id: `${brandId}:${serviceKey}`,
      brandId,
      serviceId: serviceIdByBrandServiceKey[serviceKey],
      serviceKey,
      ...routeOwnership(canonicalPath),
      nameEn: combo.serviceName,
      nameAr: (brandId === 'mercedes-benz' ? MERCEDES_ARABIC_SERVICE_CONTENT[serviceKey]?.serviceName : undefined)
        ?? arBrandServiceNames[serviceKey] ?? combo.serviceName,
      publishedClaim: combo.metaDescription,
      capability: standardCapability,
      compatibility: combustionKeys.has(serviceKey) ? 'powertrain-dependent' : 'vin-verification-required',
      requiresCombustionEngine: combustionKeys.has(serviceKey),
      modelIds: isRoxInstallation ? ['rox:rox-01'] : [],
      applicabilityNote: isRoxInstallation
        ? 'ROX 01 only. Confirm individual doors, latch, wiring, parts and fitment. Existing fitted-system fault diagnosis belongs to the separate repair intent.'
        : 'Existing brand-level page. Check model, VIN, fitted systems and the exact operation before agreeing scope.',
      evidence: ['src/data/brandServices.ts', 'src/lib/route-manifest.ts'],
    };
  });
});

const nameArabic: Record<string, string> = {
  'mercedes-benz': 'مرسيدس بنز', maybach: 'مايباخ', bmw: 'بي إم دبليو', audi: 'أودي', porsche: 'بورشه',
  volkswagen: 'فولكس فاجن', mini: 'ميني', bentley: 'بنتلي', 'rolls-royce': 'رولز رويس',
  'aston-martin': 'أستون مارتن', mclaren: 'ماكلارين', jaguar: 'جاغوار', 'land-rover': 'لاند روفر',
  'range-rover': 'رينج روفر', defender: 'ديفندر', ferrari: 'فيراري', lamborghini: 'لامبورغيني',
  maserati: 'مازيراتي', pagani: 'باغاني', cadillac: 'كاديلاك', chevrolet: 'شيفروليه',
  corvette: 'كورفيت', chrysler: 'كرايسلر', dodge: 'دودج', ford: 'فورد', gmc: 'جي إم سي',
  hummer: 'هامر', jeep: 'جيب', lincoln: 'لينكولن', tesla: 'تسلا', byd: 'بي واي دي',
  jetour: 'جيتور', rox: 'روكس', subaru: 'سوبارو', genesis: 'جينيسيس', bugatti: 'بوغاتي',
  koenigsegg: 'كونيغسيغ', volvo: 'فولفو',
};

const regionGroups = {
  Germany: ['mercedes-benz', 'maybach', 'bmw', 'audi', 'porsche', 'volkswagen', 'mini'],
  'United Kingdom': ['bentley', 'rolls-royce', 'aston-martin', 'mclaren', 'jaguar', 'land-rover', 'range-rover', 'defender'],
  Italy: ['ferrari', 'lamborghini', 'maserati', 'pagani'],
  'United States': ['cadillac', 'chevrolet', 'corvette', 'chrysler', 'dodge', 'ford', 'gmc', 'hummer', 'jeep', 'lincoln', 'tesla'],
  China: ['byd', 'jetour', 'rox'], Japan: ['subaru'], 'South Korea': ['genesis'],
  'Other European': ['bugatti', 'koenigsegg', 'volvo'],
};
const originClassById = new Map(Object.entries(regionGroups).flatMap(([group, ids]) => ids.map(id => [id, group] as const)));

const familyParents: Record<string, { brandId: string; relationship: string }> = {
  maybach: { brandId: 'mercedes-benz', relationship: 'Mercedes-Maybach sub-brand and site family' },
  'range-rover': { brandId: 'land-rover', relationship: 'Distinct Range Rover family and site intent' },
  defender: { brandId: 'land-rover', relationship: 'Distinct Defender family and site intent' },
  corvette: { brandId: 'chevrolet', relationship: 'Chevrolet model family' },
  hummer: { brandId: 'gmc', relationship: 'Applies to GMC Hummer EV only. Legacy H1/H2/H3 are separate platforms.' },
};

const brandAliases: Record<string, { en: string[]; ar: string[] }> = {
  'mercedes-benz': { en: ['Mercedes', 'Mercedes Benz', 'Merc'], ar: ['مرسيدس', 'مرسيدس-بنز', 'مرسدس'] },
  maybach: { en: ['Mercedes-Maybach', 'Mercedes Maybach'], ar: ['مايباك', 'مرسيدس مايباخ'] },
  bmw: { en: ['B.M.W.'], ar: ['بي ام دبليو', 'بي ام', 'بي إم'] },
  audi: { en: [], ar: ['اودي'] },
  porsche: { en: [], ar: ['بورش'] },
  volkswagen: { en: ['VW'], ar: ['فولكس واجن', 'فولكسفاغن', 'فولكس فاكن'] },
  'rolls-royce': { en: ['Rolls Royce'], ar: ['رولزرويس'] },
  'land-rover': { en: ['Landrover'], ar: ['لاندروفر'] },
  'range-rover': { en: ['Rangerover'], ar: ['رانج روفر', 'رنج روفر'] },
  chevrolet: { en: ['Chevy'], ar: ['شفروليه', 'شيفرولي'] },
  gmc: { en: ['G.M.C.'], ar: ['جي ام سي', 'جمس'] },
  rox: { en: ['ROX Auto'], ar: ['روكس أوتو'] },
};

const brandPowertrains: Record<string, string[]> = {
  'mercedes-benz': ['ice', 'bev', 'phev'], bmw: ['ice', 'bev', 'phev'], audi: ['ice', 'bev', 'phev'],
  porsche: ['ice', 'bev', 'phev'], volkswagen: ['ice', 'bev', 'phev'],
  'rolls-royce': ['ice', 'bev'], ferrari: ['ice', 'phev'], 'range-rover': ['ice', 'phev'],
  hummer: ['ice', 'bev'], tesla: ['bev'], byd: ['bev', 'phev'], rox: ['reev'],
};

type ModelGeneration = { code: string; detail: string; evidence: string };

export interface InventoryModel {
  id: string;
  brandId: string;
  nameEn: string;
  nameAr?: string;
  modelKey: string;
  modelSource: 'existing-site-data' | 'manufacturer-research-only';
  evidenceMarket?: string;
  generations: ModelGeneration[];
  generationNotes: string[];
  powertrains: string[];
  routePaths: string[];
  evidence: string[];
}

type SpecialistKind = 'model' | 'symptom' | 'system' | 'guide' | 'tuning' | 'case-study';
type LinkedPath = { path: string };
const vehiclesById = new Map<string, InventoryModel>();
const modelIdByRoute = new Map<string, string>();

function registerModel(brandId: string, name: string, source: string, input: {
  key?: string; path?: string; nameAr?: string; generations?: ModelGeneration[]; generationNotes?: string[]; powertrains?: string[];
  manufacturerResearchOnly?: boolean; evidenceMarket?: string; additionalEvidence?: string[];
} = {}) {
  const key = input.key ?? modelKey(name);
  const id = `${brandId}:${key}`;
  const previous = vehiclesById.get(id);
  const model: InventoryModel = {
    id,
    brandId,
    nameEn: previous?.nameEn ?? name,
    nameAr: previous?.nameAr ?? input.nameAr,
    modelKey: key,
    modelSource: previous?.modelSource ?? (input.manufacturerResearchOnly ? 'manufacturer-research-only' : 'existing-site-data'),
    evidenceMarket: input.evidenceMarket ?? previous?.evidenceMarket,
    generations: [...new Map([...(previous?.generations ?? []), ...(input.generations ?? [])]
      .map(generation => [generation.code.toLowerCase(), generation])).values()],
    generationNotes: [...new Set([...(previous?.generationNotes ?? []), ...(input.generationNotes ?? [])])],
    powertrains: [...new Set([...(previous?.powertrains ?? []), ...(input.powertrains ?? [])])],
    routePaths: [...new Set([...(previous?.routePaths ?? []), ...(input.path ? [input.path] : [])])],
    evidence: [...new Set([...(previous?.evidence ?? []), source, ...(input.additionalEvidence ?? [])])],
  };
  vehiclesById.set(id, model);
  if (input.path) modelIdByRoute.set(input.path, id);
  return id;
}

function specialist(brandId: string, kind: SpecialistKind, path: string, nameEn: string, source: string, options: {
  modelIds?: string[]; linkedPaths?: readonly LinkedPath[]; l1Dedicated?: boolean;
} = {}) {
  return {
    id: `${brandId}:${path}`,
    brandId,
    kind,
    nameEn,
    ...routeOwnership(path),
    modelIds: options.modelIds ?? [],
    relatedPaths: [...new Set((options.linkedPaths ?? []).map(item => item.path).filter(path => routesByPath.has(path)))],
    l1Dedicated: options.l1Dedicated ?? true,
    evidence: [source],
  };
}

const bmwSource = 'src/data/bmwModelPages.ts';
const audiSource = 'src/data/audiModelPages.ts';
const ferrariSource = 'src/data/ferrariModelPages.ts';
const mercedesModelSource = 'src/data/mercedesModelPages.ts';
const porscheModelSource = 'src/data/porscheModelPages.ts';
const mercedesProblemSource = 'src/data/mercedesProblemGuides.ts';
const porscheProblemSource = 'src/data/porscheProblemGuides.ts';
const porscheSystemSource = 'src/data/porscheSystemGuides.ts';
const porscheOwnershipSource = 'src/data/porscheOwnershipGuides.ts';
const tuningModelSource = 'src/data/tuningModelPages.ts';

const modelRoutes = [
  ...bmwModelPages.map(model => {
    const path = getBmwModelPath(model.slug);
    const id = registerModel('bmw', model.name, bmwSource, { key: model.slug, path,
      generations: model.generations.map(generation => ({ ...generation, evidence: bmwSource })) });
    return specialist('bmw', 'model', path, model.name, bmwSource, { modelIds: [id], linkedPaths: model.services });
  }),
  ...audiModelPages.map(model => {
    const path = audiModelPath(model);
    const id = registerModel('audi', model.name, audiSource, { key: model.slug, path, generationNotes: [model.generations, model.engines] });
    return specialist('audi', 'model', path, model.name, audiSource, { modelIds: [id], linkedPaths: model.services });
  }),
  ...ferrariModelPages.map(model => {
    const id = registerModel('ferrari', model.name, ferrariSource, { key: model.slug, path: model.path, generationNotes: model.coverage });
    return specialist('ferrari', 'model', model.path, model.name, ferrariSource, { modelIds: [id], linkedPaths: [...model.services, ...model.guides] });
  }),
  ...mercedesModelPages.map(model => {
    const id = registerModel('mercedes-benz', model.shortName, mercedesModelSource, { path: model.path, generationNotes: model.coverage });
    return specialist('mercedes-benz', 'model', model.path, model.name, mercedesModelSource, {
      modelIds: [id], linkedPaths: [...model.services, ...model.relatedModels, ...model.symptoms.map(symptom => ({ path: symptom.guidePath }))],
      l1Dedicated: !model.path.startsWith('/blog/'),
    });
  }),
  ...porscheModelPages.map(model => {
    const generation = /^\/porsche\/911\/(\d+)$/.exec(model.path)?.[1];
    const id = registerModel('porsche', generation ? '911' : model.shortName, porscheModelSource, {
      path: model.path, generationNotes: model.coverage,
      generations: generation ? [{ code: generation, detail: model.name, evidence: porscheModelSource }] : [],
      powertrains: model.shortName.toLowerCase() === 'taycan' ? ['bev'] : [],
    });
    return specialist('porsche', 'model', model.path, model.name, porscheModelSource, {
      modelIds: [id], linkedPaths: [...model.services, ...model.symptoms], l1Dedicated: !model.path.startsWith('/blog/'),
    });
  }),
];

const modelsFromLinks = (links: readonly LinkedPath[]) => [...new Set(links.flatMap(link => {
  const id = modelIdByRoute.get(link.path);
  return id ? [id] : [];
}))];

const tuningModelKeys: Record<string, string> = {
  'mercedes-amg-gt': 'amg-gt', 'mercedes-amg-e63': 'amg-e63', 'mercedes-amg-g63': 'amg-g63',
  'mercedes-amg-gt63': 'amg-gt63', 'mercedes-amg-s65': 'amg-s65', 'mercedes-amg-c63': 'amg-c63',
  'mercedes-amg-glc63': 'amg-glc63', 'aston-martin-db11': 'db11', 'lamborghini-urus': 'urus',
};

const tuningRoutes = tuningModelPages.map(model => {
  const brandId = brandIdFromSlug(model.brandHub.path.split('/').pop() ?? '');
  const id = registerModel(brandId, model.shortName, tuningModelSource, { key: tuningModelKeys[model.slug],
    path: model.path, generationNotes: [model.generation, model.engine] });
  return specialist(brandId, 'tuning', model.path, model.name, tuningModelSource, { modelIds: [id], linkedPaths: model.relatedLinks });
});

export const tuningPackages = tuningCars.map(car => {
  const owner = tuningModelPages.find(model => model.carIds.includes(car.id));
  const brandId = car.brand === 'Mercedes' ? 'mercedes-benz' : modelKey(car.brand);
  const key = car.id === 's63' ? 'amg-s63' : undefined;
  const modelId = owner ? modelIdByRoute.get(owner.path) : registerModel(brandId, car.name, 'src/data/tuningCars.ts', { key });
  if (!modelId) throw new Error(`SEO registry tuning model not found for ${car.id}`);
  return {
    id: car.id,
    brandId,
    modelId,
    nameEn: car.name,
    publishedPackage: hasPublishedTuningPackage(car.id),
    sourceStages: [...car.availableStages],
    evidence: ['src/data/tuningCars.ts', 'src/data/tuningPublication.ts'],
  };
});

for (const brand of sourceBrands) {
  const brandId = brandIdFromSlug(brand.slug);
  for (const model of BRAND_PROFILES[brand.slug]?.models ?? []) {
    registerModel(brandId, model, 'src/data/brandServices.ts');
  }
}

const cueService = electronicsServices.find(service => service.slug === 'cadillac-cue-screen-repair-dubai');
for (const fitmentNote of cueService?.modelsSection?.models ?? []) {
  const model = /^(SRX|XTS):/.exec(fitmentNote)?.[1];
  if (model) registerModel('cadillac', model, 'src/data/electronicsServices.ts', { generationNotes: [fitmentNote] });
}

// These source profiles describe a specific electrified nameplate, not all models of the make.
for (const [brandId, name, type] of [
  ['tesla', 'Model S', 'bev'], ['tesla', 'Model 3', 'bev'], ['tesla', 'Model X', 'bev'], ['tesla', 'Model Y', 'bev'],
  ['rox', 'ROX 01', 'reev'],
] as const) registerModel(brandId, name, 'src/data/electrifiedServiceCopy.ts', { powertrains: [type] });

const mercedesModelGenerationSource = 'https://developer.mercedes-benz.com/products/vehicle_status/details';
registerModel('mercedes-benz', 'A-Class', 'https://media.mercedes-benz.com/en/article/079bcf51-c20a-41df-98d0-7563a8d8c9e1', {
  nameAr: 'مرسيدس الفئة A', manufacturerResearchOnly: true, evidenceMarket: '2018 Amsterdam launch and manufacturer model reference',
  generations: [{ code: 'W177', detail: 'Hatchback. Confirm the MBUX hardware and specification on the vehicle.', evidence: mercedesModelGenerationSource }],
  additionalEvidence: [mercedesModelGenerationSource],
});
registerModel('volkswagen', 'Polo', 'https://www.volkswagen-newsroom.com/en/the-new-polo-gti-driving-presentation-2512/key-technologies-explained-in-brief-2570', {
  nameAr: 'فولكس فاجن بولو', manufacturerResearchOnly: true, evidenceMarket: 'European Polo GTI launch material',
  generationNotes: ['The DSG reference is confined to the documented Polo GTI. Confirm market and exact transmission.'],
});
registerModel('byd', 'SEAL U DM-i', 'https://media.byd.com/byd-presents-seal-u-dm-i-ideal-for-eco-conscious-mobility-and-long-range-journeys/?lang=eng', {
  nameAr: 'بي واي دي سيل يو DM-i', manufacturerResearchOnly: true, evidenceMarket: 'European introduction and UK model listing',
  powertrains: ['phev'], generationNotes: ['Evidence applies to the named SEAL U DM-i model. Confirm the local nameplate and specification independently.'],
  additionalEvidence: ['https://www.byd.com/uk/hybrid-cars/seal-u-dm-i'],
});
registerModel('jetour', 'T2 i-DM', 'https://www.jetouruae.com/static/pdfs/jetour-t2idm-2026.pdf#page=2', {
  nameAr: 'جيتور T2 i-DM', manufacturerResearchOnly: true, evidenceMarket: 'UAE 2026 model-year brochure, listed 2WD configuration',
  powertrains: ['phev'], generationNotes: ['The listed model uses a dedicated hybrid transmission. Verify regional equipment and drivetrain before applying the example.'],
  additionalEvidence: ['https://jetourglobal.com/T2iDM/specification/'],
});
registerModel('maybach', 'S-Class', 'https://media.mercedes-benz.com/en/article/880466b3-bed4-41fa-bda2-6041b45c53c3', {
  nameAr: 'مايباخ إس كلاس', manufacturerResearchOnly: true, evidenceMarket: '2020 Stuttgart launch technology briefing and 2017 US variant guide',
  generationNotes: ['Application differs between the 2020 launch vehicle and the separate 2017 U.S. S 550 and S 600 configurations.'],
  additionalEvidence: ['https://media.mbusa.com/news/2017-s-class-sedan-quick-reference-guide'],
});
const audiQ3F3Evidence = 'https://media.audi.com/is/content/audi/country/nz/assets/specifications/2025/Q3-MY25-Specifications-0.1.pdf#page=1';
registerModel('audi', 'Q3', 'https://www.audi.com/en/audi-q3-until-2025-16682', {
  nameAr: 'أودي كيو 3', manufacturerResearchOnly: true, evidenceMarket: 'European second-generation archive and manufacturer New Zealand MY25 specifications',
  generations: [{ code: 'F3', detail: 'Prefix in the documented MY25 model codes. Confirm fitted MMI and transmission on individual vehicles.', evidence: audiQ3F3Evidence }],
  additionalEvidence: [audiQ3F3Evidence, 'https://www.audi-mediacenter.com/en/press-releases/successful-model-with-new-strengths-the-second-generation-of-the-audi-q3-10490/download#page=6'],
});
registerModel('lamborghini', 'Huracán', 'https://www.lamborghini.com/en-en/history/huracan', {
  key: 'huracan', nameAr: 'لامبورغيني هوراكان', manufacturerResearchOnly: true, evidenceMarket: 'Manufacturer archive, documented Huracán Coupé variant',
  generationNotes: ['The seven-speed LDF reference concerns the documented Huracán Coupé. Confirm individual equipment before planning repair.'],
});
registerModel('lamborghini', 'Aventador', 'https://www.lamborghini.com/en-en/history/aventador', {
  nameAr: 'لامبورغيني أفينتادور', manufacturerResearchOnly: true, evidenceMarket: 'Manufacturer archive, including documented Aventador S configuration',
  generationNotes: ['Confirm the actual ISR configuration and optional front lift equipment against the model and vehicle.'],
  additionalEvidence: ['https://www.lamborghini.com/en-en/history/aventador-s'],
});

export const models = [...vehiclesById.values()];

export const specialistRoutes = [
  ...modelRoutes,
  specialist('mercedes-benz', 'symptom', MERCEDES_PROBLEMS_PATH, 'Mercedes-Benz symptom library', mercedesProblemSource),
  ...mercedesProblemGuides.map(guide => specialist('mercedes-benz', 'symptom', guide.path, guide.title, mercedesProblemSource, {
    modelIds: modelsFromLinks(guide.relatedModels), linkedPaths: [...guide.relatedModels, ...guide.relatedServices],
  })),
  specialist('porsche', 'symptom', PORSCHE_PROBLEMS_PATH, 'Porsche symptom library', porscheProblemSource),
  ...porscheProblemGuides.map(guide => specialist('porsche', 'symptom', `${PORSCHE_PROBLEMS_PATH}/${guide.slug}`, guide.name, porscheProblemSource, {
    modelIds: modelsFromLinks(guide.models), linkedPaths: [...guide.models, guide.service, ...(guide.system ? [guide.system] : [])],
  })),
  specialist('porsche', 'system', PORSCHE_SYSTEMS_PATH, 'Porsche systems library', porscheSystemSource),
  ...porscheSystemGuides.map(guide => specialist('porsche', 'system', `${PORSCHE_SYSTEMS_PATH}/${guide.slug}`, guide.name, porscheSystemSource, {
    modelIds: modelsFromLinks(guide.modelLinks), linkedPaths: [...guide.modelLinks, { path: guide.servicePath }],
  })),
  ...porscheOwnershipGuides.map(guide => specialist('porsche', 'guide', `${PORSCHE_GUIDES_PATH}/${guide.slug}`, guide.name, porscheOwnershipSource, {
    modelIds: modelsFromLinks(guide.related), linkedPaths: guide.related,
  })),
  ...tuningRoutes,
  ...brandWorkshopArticles.flatMap(article => {
    const brand = sourceBrands.find(brand => brand.name.toLowerCase() === article.brand.toLowerCase());
    const path = `/blog/${article.slug}`;
    return brand && routesByPath.has(path) ? [specialist(brandIdFromSlug(brand.slug), 'guide', path, article.title,
      'src/data/brandWorkshopArticles.ts', { l1Dedicated: false })] : [];
  }),
];

export const brands = sourceBrands.map(brand => {
  const id = brandIdFromSlug(brand.slug);
  const translated = localizeBrandToArabic(brand).name;
  const nameAr = translated === brand.name ? nameArabic[id] : translated;
  const originClass = originClassById.get(id);
  if (!nameAr || !originClass) throw new Error(`SEO registry brand identity and Arabic terminology must be reviewed for ${id}`);
  return {
    id,
    nameEn: brand.name,
    nameAr,
    alternativeNames: brandAliases[id]?.en ?? [],
    arabicAliases: brandAliases[id]?.ar ?? [],
    arabicEditorialReview: translated === brand.name,
    originClass,
    originNote: id === 'mini' ? 'German grouping follows the audit’s BMW group classification. MINI is British in origin.' : null,
    parentBrandId: familyParents[id]?.brandId ?? null,
    vehicleFamily: familyParents[id]?.relationship ?? null,
    ...routeOwnership(`/brands/${brand.slug}`),
    modelIds: models.filter(model => model.brandId === id).map(model => model.id),
    serviceIds: [...new Set([...brandServices.filter(item => item.brandId === id).map(item => item.serviceId), ...brand.relatedServices])],
    specialistPaths: specialistRoutes.filter(item => item.brandId === id).map(item => item.canonicalPath),
    powertrains: brandPowertrains[id] ?? [],
    capability: standardCapability,
    evidence: ['src/data/brands.ts', 'src/data/brandServices.ts', 'src/i18n/ar-brands.ts', 'L1 05-brand-page-audit.csv'],
  };
});

const arabicServiceFallbacks: Record<string, string> = {
  'cadillac-cue-screen-repair-dubai': 'إصلاح شاشة كاديلاك CUE',
  'head-unit-repair-dubai': 'إصلاح وحدة الشاشة والترفيه',
  'mercedes-audio-upgrade-dubai': 'ترقية نظام الصوت في مرسيدس',
  'car-polishing-dubai': 'تلميع وتصحيح طلاء السيارة',
  'garage-near-me-dubai': 'ورشة سيارات قريبة في دبي',
  'car-garage-dubai': 'ورشة سيارات في القوز دبي',
  'roadside-assistance-dubai': 'المساعدة على الطريق في دبي',
  'soft-close-door-installation': 'تقييم تركيب الإغلاق الناعم لأبواب روكس 01',
  tuning: 'تعديل أداء السيارات',
  vrx: 'تعديلات السيارات للطرق الوعرة',
};

const arabicGenericServiceSlug = (slug: string) => {
  if (!slug.startsWith('mercedes-')) return slug;
  const key = slug.replace(/^mercedes-/, '').replace(/-dubai$/, '');
  if (key === 'diagnostics') return 'car-diagnostics-dubai';
  return serviceIdByBrandServiceKey[key as ServiceKey] ?? slug;
};

function serviceRecord(input: { id: string; path: string; name: string; category: string; evidence: string; pageType: string }) {
  const owner = routeOwnership(input.path);
  const arabicGeneric = arServiceCards[arabicGenericServiceSlug(input.id)]?.title;
  const existingArabic = arServiceCards[input.id]?.title;
  const nameAr = existingArabic ?? arabicServiceFallbacks[input.id] ?? (arabicGeneric ? `${arabicGeneric} لسيارات مرسيدس` : null);
  if (!nameAr) throw new Error(`SEO registry Arabic service terminology missing for ${input.id}`);
  const ownerRelationships = brandServices.filter(item => item.serviceId === input.id || item.canonicalPath === input.path);
  const scopeBrandIds = input.id.startsWith('mercedes-') ? ['mercedes-benz'] : input.id.startsWith('cadillac-') ? ['cadillac'] : [];
  return {
    id: input.id,
    nameEn: input.name,
    nameAr,
    category: input.category,
    pageType: input.pageType,
    ...owner,
    arabicEditorialReview: !existingArabic,
    brandIds: [...new Set([...scopeBrandIds, ...ownerRelationships.map(item => item.brandId)])],
    commercialPaths: ownerRelationships.map(item => item.canonicalPath).filter(path => path !== input.path),
    educationalPaths: specialistRoutes.filter(item => item.kind !== 'model' && item.kind !== 'tuning' && item.relatedPaths.includes(input.path))
      .map(item => item.canonicalPath),
    requiresCombustionEngine: ['oil-change-dubai', 'exhaust-repair-dubai', 'fuel-system-repair-dubai'].includes(arabicGenericServiceSlug(input.id)),
    capability: standardCapability,
    evidence: [input.evidence, 'src/lib/route-manifest.ts'],
  };
}

const commercialDestinations = [...allServices, ...englishOnlyServices].filter(service => routesByPath.has(`/services/${service.slug}`));

export const services = [
  ...commercialDestinations.map(service => serviceRecord({ id: service.slug, path: `/services/${service.slug}`, name: service.title,
    category: service.category, evidence: englishOnlyServices.includes(service) && service.slug !== 'car-polishing-dubai'
      ? 'src/data/electronicsServices.ts' : service.slug.startsWith('mercedes-') && service.slug !== 'mercedes-oil-change-dubai'
        ? 'src/data/mercedesServices.ts' : 'src/data/services.ts', pageType: 'commercial-service' })),
  ...localGaragePages.map(page => serviceRecord({ id: page.slug, path: `/services/${page.slug}`, name: page.title,
    category: 'Local workshop and assistance', evidence: 'src/data/localGaragePages.ts', pageType: 'local-service' })),
  serviceRecord({ id: 'soft-close-door-installation', path: '/brands/rox-service-dubai/soft-close-door-installation',
    name: 'ROX 01 soft-close door installation assessment', category: 'Comfort Systems', evidence: 'src/data/brandServices.ts', pageType: 'brand-service' }),
  serviceRecord({ id: 'tuning', path: '/tuning', name: 'GAD Motors performance tuning', category: 'Performance and upgrades',
    evidence: 'src/data/tuningPublication.ts', pageType: 'program' }),
  serviceRecord({ id: 'vrx', path: '/vrx', name: 'VRX off-road and styling projects', category: 'Performance and upgrades',
    evidence: 'src/lib/route-manifest.ts', pageType: 'program' }),
];
