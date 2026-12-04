import { brands, services, brandServices, specialistRoutes, models, routes } from './inventory';
import { components, symptoms, manufacturerSystems, type ManufacturerFitment } from './taxonomy';
import { evaluateRelationship, isUnsupportedBrand, type ApplicabilityInput, type Evidence, type RelationshipDecision, type WorkOperation } from './policy';
import { researchIntents } from './research-intents';

export { brands, services, brandServices, specialistRoutes, models, routes, tuningPackages } from './inventory';
export { components, symptoms, manufacturerSystems } from './taxonomy';
export { evaluateRelationship, isUnsupportedBrand, unsupportedBrandIds } from './policy';
export type { Capability, Compatibility, Evidence, Powertrain, Publication, Transmission, WorkOperation, WorkshopDecision } from './policy';

export interface RegistryRelationship extends RelationshipDecision {
  id: string;
  sourceKind: 'brand-service' | 'researched-intent';
  brandId: string;
  serviceId: string;
  operation: WorkOperation;
  canonicalPath?: string;
  arabicPath?: string;
  referencePath?: string;
  modelId?: string;
  modelHint?: string;
  generation?: string;
  powertrain?: ApplicabilityInput['powertrain'];
  systemId?: string;
  componentId?: string;
  symptomId?: string;
  evidence: readonly Evidence[];
  requiredConfirmation: string;
}

const supportedBrandIds = new Set(brands.map(brand => brand.id));
const servicesById = new Map(services.map(service => [service.id, service]));
const componentsById = new Map(components.map(component => [component.id, component]));
const symptomsById = new Map(symptoms.map(symptom => [symptom.id, symptom]));
const systemsById = new Map(manufacturerSystems.map(system => [system.id, system]));
const routesByPath = new Map(routes.map(route => [route.path, route]));

function normalizeFitmentLabel(value: string) {
  return value.normalize('NFKD').toLowerCase().replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const modelsById = new Map(models.map(model => [model.id, model]));

function resolveModelId(brandId: string, label?: string) {
  if (!label) return undefined;
  if (modelsById.get(label)?.brandId === brandId) return label;
  const normalized = normalizeFitmentLabel(label);
  const modelId = `${brandId}:${normalized.replace(/ /g, '-')}`;
  if (modelsById.has(modelId)) return modelId;
  return models.find(model => model.brandId === brandId && normalizeFitmentLabel(model.nameEn) === normalized)?.id;
}

function ownedPath(path?: string) {
  return path && routesByPath.has(path) ? path : undefined;
}

const publishedRelationships: RegistryRelationship[] = brandServices.map(link => {
  const { id } = link;
  const operation = 'unspecified';
  const canonicalPath = ownedPath(link.canonicalPath);
  const decision = evaluateRelationship({
    id, brandId: link.brandId, operation, brandSupported: supportedBrandIds.has(link.brandId),
    existingCanonicalPath: canonicalPath, publishedClaim: true,
    validReferences: !!canonicalPath && servicesById.has(link.serviceId),
    requiresCombustion: link.requiresCombustionEngine,
  });
  return {
    id, sourceKind: 'brand-service', brandId: link.brandId, serviceId: link.serviceId, operation,
    canonicalPath, arabicPath: ownedPath(link.arabicPath), ...decision,
    evidence: [{ kind: 'published-site', source: link.canonicalPath, note: link.publishedClaim }],
    requiredConfirmation: link.applicabilityNote,
  };
});

const researchedRelationships: RegistryRelationship[] = researchIntents.map(intent => {
  const system = intent.systemId ? systemsById.get(intent.systemId) : undefined;
  const referencePath = ownedPath(intent.referencePath);
  const decision = evaluateRelationship({
    ...intent,
    brandSupported: supportedBrandIds.has(intent.brandId),
    validReferences: servicesById.has(intent.serviceId)
      && (!intent.systemId || !!system)
      && (!intent.componentId || componentsById.has(intent.componentId))
      && (!intent.symptomId || symptomsById.has(intent.symptomId)),
    systemBrandMatches: system ? system.brandIds.some(id => id === intent.brandId) : undefined,
    requiresCombustion: intent.requiresCombustion ?? servicesById.get(intent.serviceId)?.requiresCombustionEngine,
  });
  const { id, brandId, serviceId, operation, model, generation, powertrain, systemId, componentId, symptomId, requiredConfirmation } = intent;
  const source = 'L1.1 06-brand-service-symptom-matrix.csv and L2 relationship research brief';
  return {
    id, sourceKind: 'researched-intent', brandId, serviceId, operation,
    modelId: resolveModelId(brandId, model), modelHint: model, generation, powertrain,
    systemId, componentId, symptomId, referencePath, ...decision,
    evidence: [{ kind: 'audit', source }, ...(intent.source ? [{ kind: 'manufacturer' as const, source: intent.source }] : [])], requiredConfirmation,
  };
});

export const relationships: readonly RegistryRelationship[] = [...publishedRelationships, ...researchedRelationships];

export const manufacturerFitments = manufacturerSystems.flatMap(system => system.fitments.map(fitment => {
  const modelId = resolveModelId(fitment.brandId, fitment.model);
  const yearKey = fitment.years ? `${fitment.years.from}-${fitment.years.to}` : 'year-unspecified';
  const fitmentKey = [system.id, modelId ?? normalizeFitmentLabel(fitment.model), fitment.generation ?? 'generation-unspecified', yearKey, fitment.powertrain ?? 'powertrain-unspecified'];
  return { ...fitment, modelId, systemId: system.id, id: fitmentKey.join(':') };
}));

export function getPublishedServicesForBrand(brandId: string) {
  return publishedRelationships.filter(link => link.brandId === brandId && link.publication === 'existing-approved-publication');
}

/** Approval of the exact work and fitment. Use the published lookup for current navigation. */
export function getApprovedServicesForBrand(brandId: string) {
  return relationships.filter(link => link.brandId === brandId && link.eligibleForNewClaims);
}

export function getApplicableBrandsForService(serviceId: string, operation?: WorkOperation) {
  const matches = relationships.filter(link => link.serviceId === serviceId && link.compatibility === 'applicable'
    && (!operation || link.operation === operation));
  return brands.flatMap(brand => {
    const decisions = matches.filter(link => link.brandId === brand.id);
    return decisions.length ? [{ brand, decisions }] : [];
  });
}

export function getComponentsForService(serviceId: string) {
  const path = servicesById.get(serviceId)?.canonicalPath;
  return path ? components.filter(component => component.servicePaths.some(servicePath => servicePath === path)) : [];
}

export function getSymptomsForComponent(componentId: string) {
  if (!componentsById.has(componentId)) return [];
  return symptoms.filter(symptom => symptom.componentIds.some(id => id === componentId));
}

export function getManufacturerSystemsForBrand(brandId: string) {
  if (!supportedBrandIds.has(brandId) || isUnsupportedBrand(brandId)) return [];
  return manufacturerSystems.filter(system => system.brandIds.some(id => id === brandId));
}

export interface VehicleFitmentQuery {
  brandId: string;
  model: string;
  generation?: string;
  productionYear?: number;
  powertrain?: ManufacturerFitment['powertrain'];
}

export function getApplicableSystemsForModel(query: VehicleFitmentQuery) {
  const modelId = resolveModelId(query.brandId, query.model);
  if (!modelId) return [];
  return getManufacturerSystemsForBrand(query.brandId).flatMap(system => {
    const matchedFitments = manufacturerFitments.filter(fitment =>
      fitment.brandId === query.brandId && fitment.systemId === system.id && fitment.modelId === modelId
      && (!fitment.generation || !!query.generation && normalizeFitmentLabel(fitment.generation) === normalizeFitmentLabel(query.generation))
      && (!fitment.years || query.productionYear === undefined || query.productionYear >= fitment.years.from && query.productionYear <= fitment.years.to)
      && (!fitment.powertrain || !query.powertrain || fitment.powertrain === query.powertrain));
    return matchedFitments.length ? [{ systemId: system.id, matchedFitments, eligibility: 'verify-fitted-equipment' as const }] : [];
  });
}

export function getExistingCommercialDestinationsForSymptom(symptomId: string) {
  const symptom = symptomsById.get(symptomId);
  if (!symptom) return [];
  const destinationPaths = new Set<string>(symptom.servicePaths);
  for (const link of researchedRelationships) {
    if (link.symptomId === symptomId && link.referencePath && link.publication !== 'blocked') destinationPaths.add(link.referencePath);
  }
  const commercialPaths = new Set([...services.map(service => service.canonicalPath), ...brandServices.map(link => link.canonicalPath)]);
  return [...destinationPaths].filter(path => commercialPaths.has(path) && routesByPath.has(path));
}

export function getExistingSymptomPages(symptomId: string) {
  const symptom = symptomsById.get(symptomId);
  return symptom ? symptom.educationalPaths.filter(path => routesByPath.has(path)) : [];
}

/** Select only current indexable owners for future links. Existing runtime links are unchanged. */
export function getEligibleContextualLinks(options: { brandId?: string; serviceId?: string; symptomId?: string; locale: 'en' | 'ar'; fromPath?: string }) {
  if (options.brandId && !supportedBrandIds.has(options.brandId)) return [];
  const paths = new Set<string>();
  const addPath = (path?: string) => { if (path) paths.add(path); };
  if (options.brandId && !options.symptomId) {
    for (const link of getPublishedServicesForBrand(options.brandId)) {
      if (!options.serviceId || link.serviceId === options.serviceId) addPath(options.locale === 'ar' ? link.arabicPath : link.canonicalPath);
    }
  }
  const service = options.serviceId && servicesById.get(options.serviceId);
  if (service && !options.brandId) addPath(options.locale === 'ar' ? service.arabicPath : service.canonicalPath);
  if (options.symptomId) {
    for (const path of getExistingSymptomPages(options.symptomId)) {
      if (options.brandId && !specialistRoutes.some(item => item.brandId === options.brandId && item.canonicalPath === path)) continue;
      addPath(options.locale === 'ar' ? `/ar${path}` : path);
    }
    for (const path of getExistingCommercialDestinationsForSymptom(options.symptomId)) {
      const matchingService = services.find(entry => entry.canonicalPath === path);
      const brandService = options.brandId && brandServices.find(link => link.brandId === options.brandId && link.canonicalPath === path);
      const dedicatedOwner = matchingService?.brandIds.length === 1 && matchingService.brandIds[0] === options.brandId;
      if (options.brandId && !brandService && !dedicatedOwner) continue;
      const serviceId = brandService ? brandService.serviceId : matchingService?.id;
      const arabicPath = brandService ? brandService.arabicPath : matchingService?.arabicPath;
      if (!options.serviceId || serviceId === options.serviceId) addPath(options.locale === 'ar' ? arabicPath : path);
    }
  }
  return [...paths].filter(path => path !== options.fromPath && routesByPath.get(path)?.indexable);
}

export function getPendingWorkshopDecisions() {
  return relationships.filter(link => link.publication !== 'blocked' && !link.eligibleForNewClaims);
}

export function getBilingualTerminology(id: string) {
  const entry = brands.find(brand => brand.id === id) ?? servicesById.get(id)
    ?? componentsById.get(id) ?? symptomsById.get(id) ?? systemsById.get(id);
  return entry ? { nameEn: entry.nameEn, nameAr: entry.nameAr } : undefined;
}
