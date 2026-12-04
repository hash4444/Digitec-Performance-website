# Existing data architecture

The L2 registry reads the same source catalogs used by the site. `src/lib/seo-registry/inventory.ts` adapts their identities and routes to a common shape. Stable brand IDs come from existing brand slugs, service IDs from existing service slugs, and model IDs combine the brand ID and a normalized model key. Existing pages continue to read their original sources.

## Sources and responsibilities

| Source | Existing responsibility | Registry use |
| --- | --- | --- |
| `src/data/brands.ts`, `src/data/brandServices.ts` | Brand directory, model examples, brand-service availability, route copy and enquiry labels | Derive 38 supported identifiers and 424 existing commercial relationships. A page and the models named on it describe published coverage, with actual work and fitment subject to workshop review. |
| `src/data/services.ts`, `src/data/mercedesServices.ts`, `src/data/electronicsServices.ts`, `src/data/localGaragePages.ts` | Existing service, specialist and local landing definitions | Recognize actual manifest destinations, exclude redirected aliases, and preserve separate generic, Mercedes, Cadillac CUE, head-unit and audio-upgrade intents. Source labels remain intact. |
| `src/data/electrifiedServiceCopy.ts`, `src/data/mercedesServiceScope.ts` and manufacturer-specific copy | Fitted-system, drivetrain and operation qualifications | Retain the vehicle-specific boundaries. A brand-level template does not approve every motor, model, procedure, or programming function. |
| `src/data/*ModelPages.ts`, `src/data/*ProblemGuides.ts`, `src/data/porscheSystemGuides.ts`, `src/data/porscheOwnershipGuides.ts`, `src/data/brandWorkshopArticles.ts` | Curated model, generation, symptom, system and workshop education pages | Preserve authored routes and their actual links. Keep structured model-generation evidence and prose coverage notes distinguishable. |
| `src/data/tuningCars.ts`, `src/data/tuningModelPages.ts`, `src/data/tuningPublication.ts` | GAD performance data, model pages and package eligibility | Reconcile nine model owners and 16 tuning configurations; retain the source publication control rather than converting every configuration into a claim. |
| `src/i18n/ar-home.ts`, `src/i18n/ar-brands.ts`, Arabic service and model datasets | Existing Arabic cards, labels, content and language routing | Reuse available translations, record Arabic mirrors only when present in the manifest, and mark added transliterations and research terminology for editorial review. |
| `src/lib/route-manifest.ts`, `src/lib/route-policy.ts`, `src/entry-server.tsx`, `src/hooks/use-seo.ts` | Valid paths, indexability, SSR, canonical metadata and alternate languages | Read the route manifest as the URL inventory. Existing runtime policies keep ownership of canonicals, robots and hreflang. Existing language and slash-variant decisions remain intact. |
| `src/lib/schema.ts`, `index.html` | Shared business identifiers and visible-page JSON-LD | Reuse the existing stable `@id` references and keep homepage markup unchanged. Future outputs should use validated relationships and the existing graph helpers. |
| `src/lib/mcp/tools/list-brands.ts`, `list-services.ts`, `get-contact-info.ts`, `build-booking-link.ts` | Curated assistant catalogue, public contact and customer-initiated WhatsApp links | The public tools keep their current behavior. A future projection can resolve existing allowlisted IDs to registry owners and compare output before replacing any source list. |

## Reconciliation with retained L1 evidence

The development baseline contains L1.2 commit `73e84a6e1fc8abcd4d7f189ca134923d5c1a4388`. L1.1 input files were read from the sibling `Digitec-Performance-website-latest/docs/seo/L1/phase-01-audit/` audit worktree, and the L1.2 technical stabilization record from `Digitec-Performance-L1.2/docs/seo/L1/phase-02-stabilization/`. The older audit working tree provides historical observations. The current manifest and retained upstream audit columns establish the current URL set.

| Comparison | Current inventory | Evidence |
| --- | ---: | --- |
| Distinct valid content paths | 1,256 | Current `publicRoutes`; 1,005 indexable and 251 valid noindex paths. |
| Supported brand hubs | 38 | Exact EN path set matches L1 `05-brand-page-audit.csv`, with zero additions or omissions. |
| Core service destinations | 37 EN, 33 AR | Exact EN set matches L1 `04-service-keyword-coverage.csv` individual-page audit. Four English-only services retain their existing locale policy. |
| Additional existing destinations | 6 | Three local/roadside pages match L1 `04` by exact path. Also retain the ROX 01 installation-only owner, GAD tuning hub and VRX program hub. Together with core services this yields 43 destination records. |
| Commercial brand-service relationships | 424 | Both the English and Arabic path sets match L1 `06-brand-service-symptom-matrix.csv` exactly. This includes Mercedes's 14 established service destinations and all current nonindexing decisions. |
| Dedicated specialist relationships | 110 audited; 137 represented | The 110 audited EN paths match exactly. The inventory also records 27 existing authored legacy-model and workshop guide owners already present in the manifest. |
| Brand model records | 267 | 259 existing profile and authored references, including Cadillac SRX and XTS from the CUE page, plus eight manufacturer-sourced technical references. The latter carry explicit market/variant limits and no page ownership or workshop claim. Model IDs are deduplicated by brand and model key. |
| Audited service terms and Search Console | 164 source taxonomy rows; 3,000 query-window rows | Reconciled in separate registry data from L1 `04` and `14`–`17`. A search metric can prioritize review, while a selected destination is editorial ownership unless validated with a joined provider report. |

The L1 matrix also contains 82 superseded unsupported relationships and 36 targeted compatibility assessments. Superseded pages remain historical context. Targeted proposals carry their evidence and remain subject to fitment and workshop checks.

## Integration path for later phases

Start with read-only future lookups for the service and brand directories, then component and symptom suggestions within an existing page. Resolve every link through the current indexable route inventory, require an actual localized counterpart, and retain curated links and copy on specialist routes. For future metadata or schema, pair the existing URL owner with content approved for the exact operation. Review the assistant tool projection, visibility and build/test parity independently before any external integration.
