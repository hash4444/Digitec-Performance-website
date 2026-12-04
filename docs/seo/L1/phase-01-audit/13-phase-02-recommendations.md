# L1.1 Phase 2 implementation recommendations

**Decision requested after audit review.** Approve a staged protection and registry project. The registry should make current routes and confirmed relationships explicit, preserve historical search destinations and give each new intent a reason to exist.

## December Search Console priority update

This supplement guides future work. The L1.2 stabilization authorization covers routing and verified fact corrections. New keyword expansion remains a separate decision. Start with [the December analysis](14-search-console-dec-04-analysis.md) and [measured priority list](17-brand-service-symptom-priority.csv).

| Sequence | Existing destinations or intent | Evidence and checkpoint |
| --- | --- | --- |
| P0 | Historical tuning alias, Mercedes hub and symptom URLs, live specialist/model pages | Tuning slash alias 37 clicks / 508 impressions over three months, and currently needs intended edge routing. No-start 49 / 4,886 and overheating 16 / 1,876 in the 28-day Pages tab. Use approved local routing and validate exact production responses after authorized activation. |
| P1 | Mercedes audio upgrade, COMAND/MBUX and Cadillac CUE/SRX/XTS assessment | 28-day Pages rows show 2 clicks / 2,083 for Mercedes audio and 2 / 912 for Cadillac CUE. Query rows independently have low-click model and system terms. Get joined query × page and confirm unit, model and capability before revising existing destination copy. |
| P1 | Brake and handbrake, transmission, suspension | Brake page 78 / 773 and handbrake query 16 / 19 in separate 28-day tabs. Capture dates and devices and validate unusually high CTR. Transmission and suspension merit fitment-led review on their existing owners. |
| P1/P2 | BMW, Porsche, Range Rover, Land Rover, exhaust, oil and maintenance | BMW, Porsche and Land Rover hubs have opportunity in the 11–20 band on the 28-day Pages tab. Range Rover is in 21–40. Keep parent/family and oil/maintenance intents distinct. Use relevance filters and capability evidence for each proposed edit. |

The search registers preserve the independent query and page grain. Impressions describe recorded visibility. Fitment, capability and prioritization require workshop evidence and realistic landing attribution. Check query × page × date, country, device and current Google-selected canonical before consolidating a URL or changing established metadata.

## 1. Establish the deployment baseline

1. Record the verified production artifact match to upstream `cadfaf6` and obtain the active edge-rule configuration. Reconcile the production sitemap, source manifest, verified HTTP routes and the historical Search Console Pages list. Preserve a URL/content snapshot for Mercedes, Porsche, GAD and revenue-driving services before release work.
2. Review a per-URL decision list with commercial and technical owners. Serve working destinations with their current URL and successful response. Assign an intentional permanent HTTP redirect only where a genuinely equivalent replacement is approved. Return an actual not-found status for unknown routes. Verify redirect chains, final status, HTML canonical and hreflang. Retain query parameters needed for attribution under a documented policy.
3. Split source and live validation. Build in CI and compare build output to staging, then to the controlled deployment. No homepage or existing Mercedes/GAD template rewrite is required for the first workstream. Add checks for historic URLs and deployed-only families before one-time compatibility changes.

## 2. Registry design

Use the existing upstream records as the foundation. Reuse `src/lib/route-manifest.ts`, `src/lib/route-policy.ts` and versioned historical path handling as URL/policy inputs. Map `g4-sitewide-capability-register.csv`, `g1-service-capability-matrix.csv` and brand/service specialist scope files into typed data with dated evidence and workshop approval. Use `mercedesServiceScope.ts`, `porscheArchitecture.ts`, `priorityBrandSeo.ts`, `tuningPublication.ts` and their current consumers as migration exemplars. Keep the upstream protected route/module boundaries during the migration.

Use stable IDs and source-provenance fields. Keep content copy, URL ownership and vehicle rules independently editable and joined by ID.

| Record | Minimum fields | Reason |
| --- | --- | --- |
| Business location | `id`, display and legal names, address, contacts, Map identifier, coordinates, hours, service area, approval evidence | One verified workshop entity per service area or actual location |
| Manufacturer / vehicle family | `id`, `parentBrandId?`, display names and aliases by locale, public coverage status | Model Maybach, Range Rover, Defender and Corvette relationships and keep their independent approved intents |
| Platform | `id`, brand and model IDs, generation, model-year ranges and market, powertrain, engine and gearbox IDs, equipment flags | Determine applicability to exact vehicles, including generation splits and optional systems |
| Service | `id`, category, EN/AR terms, scope boundaries, `capabilityState`, in-house/referral status, approval evidence | Connect one reviewed workshop offering to pages and GBP |
| Component / system | `id`, parent subsystem, synonyms, OEM terminology and supported platform IDs, tools/permissions | Distinguish e.g. gearbox/differential and brand system names |
| Symptom | `id`, EN/AR customer phrases, possible affected systems, urgency or diagnostic evidence | One symptom may point to several causes and should lead to inspection |
| Capability / applicability | `id`, brand/platform/service and optional component/system/symptom refs, allow or exclude rule, market/years, intake conditions, evidence, owner/check date | Represent a narrow approved, conditional, pending, referral or denied combination |
| Search destination | `id`, canonical path and locale, primary intent, route family, entity IDs, content owner, index policy, aliases, checked release, historical traffic and evidence | One nominated page for an intent. Several related intents can use one strong route. |
| Evidence | `id`, source type, record or link, observed date, reviewer, outcome and recheck date | Distinguish site claims, engineering compatibility, signed-off services, search exposure and proposed changes |

Use opposing explicit rules where needed. A supported brand does not confer all service permissions. Unknown platform data defaults to eligibility review. Public claims require approval for both the service and the platform. EV-only models generally lack ICE service items such as engine oil, exhaust, spark plugs, fuel injectors and DPF. Distinguish a reduction drive or low-voltage battery from automatic gearbox, ICE starting systems and traction battery work. A hybrid still needs exact engine and electrical-safety details. Require platform matches for DSG/DCT/CVT/PDK/torque-converter assertions, model-specific infotainment families, carbon-ceramic brakes, and air suspension. Record VIN, year, region, installed option, module identifiers and tool access as intake requirements where applicable. Suppress unsupported makes from commercial recommendations and triage existing inbound/legacy pages by traffic and equivalent intent.

## 3. Adopt through existing routes

| Stage | Proposed work / code owners | Release and risk controls |
| --- | --- | --- |
| A. Protect traffic | Reconcile hosting redirects and robots/canonicals; map manifests, `src/App.tsx`, `src/lib/route-policy.ts`, `src/lib/route-manifest.ts`, prerender/validator scripts, sitemap and anchor graph | Critical risk. Protect verified live-only paths and previously visited aliases. Compare raw HTML, hydrated main content, HTTP, sitemap and consented analytics before and after. Keep an immediate rollback. |
| B. Add a validated data layer | Define typed registries adjacent to `src/data/brands.ts`, `services.ts`, `brandServices.ts` and `mercedesServices.ts`. Join the deployment-matching model, problem and tuning datasets by stable IDs. | Start with ownership and reports. Keep existing serializers and content independent while joining on stable IDs. Use tests for orphaned IDs and powertrain rule violations. |
| C. Migrate consumers incrementally | Replace all-brand service grids and default brand profiles with compatible links. Read from the same approved subset for service/brand pages, editorial link selection, sitemap policy and `src/lib/mcp/tools/list-brands.ts` / `list-services.ts` and fact endpoints where deployed. | Validate each branded commercial/make claim with owners. Stage high-risk URL decisions independently. Check translation, query intent, noindex parity and analytics by family. |
| D. Enrich current destinations | Pilot transmission, brake, diagnostics and suspension on existing URLs, then approved component or symptom pages if intent requires it. Add reviewed callouts, process and genuine case evidence. Link service to problem and model resources. | Existing URL first. New page requires owner-confirmed capability, a genuinely distinct query and task, adequate original content, accessible links and a clear conversion action. |
| E. Monitor | Report GSC exact query/page pairs, indexing and canonical changes, audited conversions, Maps Performance, render parity and crawl errors. | Watch historical top pages and newly enriched ones together. Keep page-level before/after snapshots, filterable date ranges and one rollout log. |

Release tests should cover direct requests and SPA navigation, aliases that retain search attribution, correct 404 status, unknown slug and unsupported pair handling, noindex stability, paths differing by host or slash, bilingual links and reciprocal hreflang, schema reference integrity, visibility of important answers in HTML, mobile nav keyboard access, and unsent measurement checks. Use verified capability decisions to drive pilot edits. Publish no new combination by default.

## 4. Priority decision criteria

| Workstream | Priority | Organic and commercial | Local and AI usefulness | Ranking protection | Capability confidence | Complexity | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Production provenance and URL parity | P0 | High for existing traffic | High for reliable page retrieval | Critical | Technical decision | High | Live HTML/HTTP, source and historical GSC |
| HTTP fallback, redirects and variant consistency | P0/P1 | High for historical destinations and navigation | High | Critical | Technical decision | Medium to high | HTTP + HTML and historical GSC |
| Unsupported brand and compatibility governance | P1 | Protects enquiry quality | High for reliable service facts | High during migration | Unsupported list confirmed, service scope pending | Medium to high | Business brief, source, live samples |
| Enrich existing brake, transmission, suspension and diagnostics intent | P1 | High for measured or visibly targeted intent | High | High with existing URLs | Fine-grained scope pending | Medium | GSC snapshots, rendered content and taxonomy |
| Approved entity and measurement alignment | P1/P2 | Direct enquiry value | High | Medium | GBP and owner confirmation pending | Medium | Live NAP/links, source and historical export |
| Expand query-tested component and symptom content | P2/P3 | Selective | High with original evidence | Medium | Depends on each system | Medium to high | Current HTML, technical review and GSC validation pending |
