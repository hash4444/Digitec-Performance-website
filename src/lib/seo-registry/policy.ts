export const unsupportedBrandIds = [
  'toyota', 'nissan', 'lexus', 'infiniti', 'mazda', 'mitsubishi', 'alfa-romeo',
  'abarth', 'fiat', 'renault', 'lotus', 'zeekr', 'hongqi',
] as const;

export type Powertrain = 'petrol' | 'diesel' | 'hybrid' | 'plug-in-hybrid' | 'range-extender' | 'battery-electric' | 'unknown';
export type Transmission = 'manual' | 'torque-converter' | 'dual-clutch' | 'cvt' | 'hybrid-transaxle' | 'electric-drive' | 'unknown';
export type WorkOperation = 'unspecified' | 'inspect' | 'diagnose' | 'maintain' | 'repair' | 'replace' | 'rebuild' | 'program' | 'code' | 'upgrade';
export type Capability = 'confirmed-in-house' | 'confirmed-diagnostic-only' | 'confirmed-partner-or-referral' | 'existing-published-claim' | 'pending-workshop-validation' | 'unsupported';
export type Compatibility = 'applicable' | 'not-applicable' | 'model-dependent' | 'generation-dependent' | 'powertrain-dependent' | 'fitted-system-dependent' | 'vin-verification-required' | 'unknown';
export type Publication = 'existing-approved-publication' | 'eligible-for-future-optimization' | 'research-only' | 'pending-approval' | 'blocked';
export type EvidenceKind = 'published-site' | 'audit' | 'manufacturer' | 'workshop' | 'policy';

export interface Evidence {
  kind: EvidenceKind;
  source: string;
  note?: string;
}

/** A dated record, signed off for these exact operations and this relationship ID. */
export interface WorkshopDecision {
  relationshipId: string;
  capability: Extract<Capability, `confirmed-${string}`>;
  operations: readonly WorkOperation[];
  source: string;
  reviewer: string;
  reviewedOn: string;
}

export interface ApplicabilityInput {
  id: string;
  brandId: string;
  brandSupported: boolean;
  validReferences: boolean;
  operation: WorkOperation;
  existingCanonicalPath?: string;
  publishedClaim?: boolean;
  requiresCombustion?: boolean;
  powertrain?: Powertrain;
  combustionSystemVerified?: boolean;
  highVoltageWork?: boolean;
  highVoltageAuthorized?: boolean;
  requiredTransmission?: Transmission;
  fittedTransmission?: Transmission;
  systemBrandMatches?: boolean;
  fittedSystemVerified?: boolean;
  fitment?: Compatibility;
  workshopDecision?: WorkshopDecision;
}

export interface RelationshipDecision {
  compatibility: Compatibility;
  capability: Capability;
  publication: Publication;
  eligibleForNewClaims: boolean;
  reason: string;
}

const excludedBrands = new Set<string>(unsupportedBrandIds);
const diagnosticOperations = new Set<WorkOperation>(['inspect', 'diagnose']);

export function isUnsupportedBrand(brandId: string) {
  const normalizedId = brandId.normalize('NFKC').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return excludedBrands.has(normalizedId);
}

function assessFitment(input: ApplicabilityInput): [Compatibility, string] {
  const powertrain = input.brandId === 'tesla' ? 'battery-electric' : input.powertrain ?? 'unknown';
  if (!input.brandSupported || isUnsupportedBrand(input.brandId)) return ['not-applicable', 'Brand is outside the supported registry.'];
  if (!input.validReferences) return ['not-applicable', 'One or more entity references are invalid.'];
  if (input.systemBrandMatches === false) return ['not-applicable', 'Manufacturer system is outside this brand association.'];
  if (input.requiresCombustion && powertrain === 'battery-electric') return ['not-applicable', 'An electric-only vehicle has no combustion system for this operation.'];
  if (input.fitment === 'not-applicable') return ['not-applicable', 'Existing compatibility evidence excludes this combination.'];
  if (input.requiredTransmission && input.requiredTransmission !== 'unknown' && input.fittedTransmission && input.fittedTransmission !== 'unknown' && input.requiredTransmission !== input.fittedTransmission) {
    return ['not-applicable', 'The fitted transmission is incompatible with the requested technology.'];
  }
  if (input.requiresCombustion && (powertrain === 'unknown' || (powertrain !== 'petrol' && powertrain !== 'diesel' && !input.combustionSystemVerified))) {
    return ['powertrain-dependent', 'Identify the fitted engine, propulsion architecture and procedure.'];
  }
  if (input.requiredTransmission && input.requiredTransmission !== 'unknown' && (!input.fittedTransmission || input.fittedTransmission === 'unknown')) {
    return ['fitted-system-dependent', 'Identify the fitted gearbox and applicable procedure.'];
  }
  if (input.systemBrandMatches && !input.fittedSystemVerified) {
    return [input.fitment === 'model-dependent' || input.fitment === 'generation-dependent' ? input.fitment : 'fitted-system-dependent', 'Verify the manufacturer system on the exact vehicle.'];
  }
  return [input.fitment ?? 'vin-verification-required', 'Use the verified fitment or retain VIN-level review.'];
}

function isReviewDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}

export function evaluateRelationship(input: ApplicabilityInput): RelationshipDecision {
  const [compatibility, reason] = assessFitment(input);
  if (compatibility === 'not-applicable') {
    return { compatibility, capability: 'unsupported', publication: 'blocked', eligibleForNewClaims: false, reason };
  }
  if (input.highVoltageWork && !input.highVoltageAuthorized) {
    return { compatibility, capability: 'unsupported', publication: 'blocked', eligibleForNewClaims: false, reason: 'High-voltage work requires separately validated workshop authorization.' };
  }

  const review = input.workshopDecision;
  const operationVerified = review?.relationshipId === input.id && !!review.reviewer.trim() && !!review.source.trim()
    && isReviewDate(review.reviewedOn) && input.operation !== 'unspecified' && review.operations.includes(input.operation);
  const capability: Capability = operationVerified ? review.capability : input.publishedClaim ? 'existing-published-claim' : 'pending-workshop-validation';
  const eligibleForNewClaims = compatibility === 'applicable' && (capability === 'confirmed-in-house'
    || (capability === 'confirmed-diagnostic-only' && diagnosticOperations.has(input.operation)));
  const publication: Publication = input.existingCanonicalPath && input.publishedClaim ? 'existing-approved-publication'
    : eligibleForNewClaims ? 'eligible-for-future-optimization' : operationVerified ? 'pending-approval' : 'research-only';
  return { compatibility, capability, publication, eligibleForNewClaims, reason };
}
