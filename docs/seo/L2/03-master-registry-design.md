# Master registry design

The registry lives in `src/lib/seo-registry`. Pages, translations, schema, sitemap and MCP routes still use their existing sources. The L2 code supplies a typed, local projection and lookup interface. Search Console rows are loaded only by the Node entry point in `keywords.ts`.

## Identity and relationships

| Entity | Identity and source |
| --- | --- |
| Brand or family | Existing brand slug without `-service-dubai`. Parent manufacturer and family links retain distinct site ownership. |
| Service | Existing authoritative service slug. A program or installation record has its own ID and existing owner. Audited research terms remain distinct from published services. |
| Model, generation and powertrain | Model ID is `brand-id:model-key`. Structured source generations retain their existing code and evidence. OEM model labels, scoped years and trim conditions require source evidence. Text-only configurations remain qualified notes. |
| Manufacturer system | Manufacturer plus stable system slug. A brand association identifies the manufacturer or family. The fitment row controls which models, years, generations and equipment are referenced. |
| Component and symptom | Stable separate slugs with English and Arabic terminology. Symptoms link to possible components and diagnostic routes with uncertainty and urgency. |
| Canonical and locale | Exact paths from the current route manifest and declared canonical from prerendered HTML. Arabic links are present only when the current route exists. Existing noindex eligibility remains independent. |
| Keyword and priority | Stable evidence row ID and normalized intent cluster. The registry retains source worksheet, exact measurement window, observed confidence, locale and editorial destination. |

`inventory.ts` projects authoritative route and content records. `taxonomy.ts` adds reviewed research evidence, naming, aliases and candidate fitments. `research-intents.ts` connects narrowly scoped research requests to those records. `audit-terms.ts` supplies draft Arabic labels for the separately retained English service-taxonomy entries. The relationship CSV retains current site links, sourced fitment references with resolved model IDs, and dated L1 evidence, with their respective record kinds. Historical L1 rows marked superseded do not become current relationships. The CSV is regenerated from the code, completed audit inputs and local built HTML.

## Eligibility

`policy.ts` evaluates vehicle compatibility, capability and publication independently. A VIN, fitment, generation or powertrain dependency remains visible even where a site owner already exists. A verified technical association can coexist with pending workshop capability. Commercial approval requires matching relationship ID, the exact covered operation, a valid review date, a reviewer and an evidence reference. Partner or referral status stays separately scoped. Diagnostic-only approval covers inspection and diagnosis; replacement, rebuild, programming and other work remain operation-specific.

Unsupported brands are blocked before ownership or commercial consideration. Oil, conventional exhaust and combustion fuel work require a fitted combustion application. Electrified architectures are evaluated per vehicle and procedure. Transmission checks reject incompatible equipment. Unsupported high-voltage work is blocked separately from compatibility. Symptoms always leave open alternative causes and never establish that a component has failed. Pending and unsupported records have no publication path for new claims. Existing approved pages retain their route ownership.

## Lookup interfaces

- `getPublishedServicesForBrand` returns the existing navigation owners. `getApprovedServicesForBrand` is a stricter gate for new scope and currently returns an empty list until the workshop provides verified decisions.
- `getApplicableBrandsForService` returns brand records with technically applicable decisions, optionally narrowed to the requested operation. Each decision includes its capability and publication state. `getComponentsForService` and `getSymptomsForComponent` return related evidence at their respective scopes.
- `getManufacturerSystemsForBrand` returns brand-level associations. `getApplicableSystemsForModel` narrows by sourced model and provided generation, year and powertrain; callers still verify fitted equipment.
- `getExistingSymptomPages`, `getExistingCommercialDestinationsForSymptom` and `getEligibleContextualLinks` expose current destinations. Contextual links respect locale, indexability and the exact source page.
- `getBilingualTerminology` returns the existing or research label. `getPendingWorkshopDecisions` exposes the unresolved typed scope. Use the workshop CSV for the wider supervisor queue.
- `readKeywordRegistry`, `getCanonicalOwnerForKeyword` and `getPrioritizedOpportunities` are Node-only. A unique agreed owner resolves to its local route, while unresolved clusters require editorial review. Search Console Queries and Pages metrics stay separate.

## Future consumers

Use the existing content path to introduce approved contextual summaries per page during L3 or later review. Keep exact commercial, educational and symptom owners, and choose approved links for each locale. The same gate controls structured-data `Service` or catalogue claims, Google Business Profile proposals, and the existing assistant tool response contracts. Public templates must receive validated projections with only their required fields. Workshop decisions, search metrics, draft notes and unapproved model references remain in the local research context. [AI entity design](14-ai-search-entity-architecture.md), [L3 review sequence](17-l3-service-page-implementation-plan.md)
