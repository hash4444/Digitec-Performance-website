# DIGI-TEC L1.1 — Technical SEO audit and performance baseline

**4 December 2026 GST. Audit complete. Phase 2 awaits approval.** DIGI-TEC has substantial technically sound, prerendered commercial and educational coverage. The most urgent problem is production HTTP routing. Known historical destinations, withdrawn brand pages and invented URLs can all return the homepage with a success status, even though the source has explicit redirect and error rules. Resolve the hosting behavior against the deployment-matching upstream source before changing page content or expanding the site.

## Search Console update through 2 December 2026

The 4 December exports verify **119 clicks / 17,837 impressions over 7 days**, **380 / 57,507 over 28 days** and **910 / 146,314 over three months**. The 28-day UAE report shows **269 clicks / 44,609 impressions**. Current evidence increases the priority of existing Mercedes audio, head unit and Cadillac CUE pages, transmission and suspension, and make-specific hubs. Preserve the tuning alias and Mercedes symptom paths. Validate the 2 November spike and high brake CTR before forecasting or attributing clicks. [December analysis](14-search-console-dec-04-analysis.md), [Query opportunities](15-search-query-opportunities.csv), [Landing-page opportunities](16-landing-page-opportunities.csv), [Compatibility priorities](17-brand-service-symptom-priority.csv)

## Coverage at a glance

| Measure | Audited result |
| --- | ---: |
| Exact URLs in inventory, all requested | 1,846 |
| Public content-path union across both builds and live | 1,450 |
| Distinct live content routes, excluding fallback responses | 1,256 (685 EN, 571 AR) |
| Live technically indexable and in the XML sitemap | 1,005 |
| Live noindex content routes | 251 |
| Individual commercial service destinations | 37 English + 33 Arabic equivalents, 70 localized URLs |
| Separate local and roadside pages | 3 English + 3 Arabic |
| Approved brand/vehicle-family hubs | 38 English + 38 Arabic |
| Model-service and model-tuning pages audited individually | 39 model-service + 9 model-tuning |
| Requested service keyword entries | 164 across 13 categories, 163 distinct labels |
| Incorrect current unsupported-brand placements | 36 across 18 live pages, involving Zeekr and Hongqi |
| Current commercial brand–service mappings | 424 live paths (410 nested + 14 historical Mercedes commercial URLs) |
| Live dedicated model, symptom, component, guide and tuning relationships in the matrix | 110 |
| Historically inspected URLs | 14 checked by Search Console in October, 10 indexed at capture and four excluded |

The inventory includes 356 finite aliases, 22 historical variants, 12 synthetic diagnostic URLs and six technical/document targets in addition to the content-path union. It records HTTP results and source/live/index evidence independently. The older checkout had 359 incorrect English route–brand placements or 718 including Arabic. Current main and the live directory agree on all 38 approved names. The 194 withdrawn unsupported route URLs still return homepage fallback HTML with HTTP 200.

Current site coverage already includes dedicated Cadillac CUE and Mercedes COMAND/MBUX repair, BMW iDrive electrical coverage, Porsche PDK diagnostics and warning content, Mercedes model service and symptom education, and nine model-specific tuning pages. 83 requested keyword entries are fully covered, 67 partially, six primarily require capability validation, five are duplicate coverage, two have mention-only coverage, and one is missing. The matrix records specific technical boundaries and unsupported associations. Public copy and route eligibility alone cannot authorize a repair type.

## Critical findings

- **P0 — HTTP 200 fallback on invalid and historical URLs.** 553 exact requested URL rows produced a homepage fallback across the audit, including aliases, retired routes and test controls. The historical `/services/performance-tuning-dubai/` reported 36 Search Console clicks and 218 impressions from 27 October to 23 November. Today it serves the home canonical and relies on JS to navigate to `/tuning`; an unknown test path showed an HTTP 200 and then a client error page. Upstream tests passed for permanent redirects and genuine error handling. Validate the active public edge configuration first. [Live historical tuning](https://digitecme.com/services/performance-tuning-dubai/), [Technical audit](02-technical-architecture-audit.md)
- **P0 — Preserve deployment-matching source.** The older workspace branch cannot safely become the deployment baseline. The remote `main` copy at `cadfaf6` reproduced all 1,256 live identified content routes, the identical 1,005-entry sitemap and the same hashed browser bundle. Protect live Mercedes, GAD and other model/system routes and existing useful commercial copy in every subsequent change. [URL inventory](03-url-inventory.csv)
- **P1 — Remove pending capability contradictions after review.** Live About and certain generic service model lists mention two unsupported makes. The Tesla hub still advertises a Tesla oil change in visible copy and an engine repair offer in schema. BYD and Tesla child content includes generic phrases that need drivetrain or low-voltage boundaries. Source route policy is necessary and insufficient for accurate headings, structured data and booking language. [Unsupported brands](07-unsupported-brand-audit.md), [Relationship matrix](06-brand-service-symptom-matrix.csv)
- **Strengths to preserve.** Every genuine live content page has one title, description, primary H1 and self-canonical in initial HTML. The crawl found zero exact duplicate titles/descriptions on those pages, zero JSON-LD parse errors, zero image elements missing the alt attribute and zero raw-anchor orphans with sitemap links included. Upstream rendering and specialist validators passed. Historical Google-selected canonical evidence for the Mercedes oil alias warrants current verification. [Architecture and health](02-technical-architecture-audit.md), [Intent audit](08-keyword-cannibalization-audit.md)

## Top 10 commercial opportunities

Judgments below are based on observed routes and recorded query/landing evidence. “High” organic opportunity describes qualitative priority. Workshop approval remains specific to the vehicle, fitted system and requested task.

| Priority and opportunity | Organic / commercial / local | AI retrieval and existing ranking protection | Capability / effort / evidence |
| --- | --- | --- | --- |
| 1 · P0 Recover HTTP routing for historical tuning | High / High / High | Gives crawlers the intended tuning page and protects historical landing exposure | Routing-only / Medium / Raw and JS live responses, 36 historical clicks |
| 2 · P1 Improve brake repair, handbrake and inspection intent | High / High / High | Distinguish parking brakes, pads, rotors and actual diagnostic process on existing route | Confirm EPB/carbon-ceramic scope / Medium / 60 clicks on brake page, measured terms |
| 3 · P1 Strengthen transmission repair by fitted gearbox and symptoms | High / High / High | Link DSG/DCT/PDK and jerking/slipping with verified owner paths; preserve Mercedes and Porsche guides | Confirm rebuild/repair and model compatibility / Medium / Current service and 157 query impressions |
| 4 · P1 Build on Cadillac CUE and existing head-unit repair | High / High / High | Keep existing Cadillac CUE and Mercedes COMAND/MBUX owners; strengthen exact symptoms, intake and EN/AR discovery | Prior approval for selected work, unit/parts scope still required / Medium / Live content and CUE query impressions |
| 5 · P1 Preserve and clarify Mercedes repair and maintenance ownership | High / High / High | Tie model and symptom guides to the correct commercial service and preserve the hub | Model/VIN-specific approval still applies / Medium / Exact joined historical queries and tracked live structure |
| 6 · P1 Improve suspension and air-suspension intent | High / High / High | Clarify AIRMATIC, ride-height, compressor and JLR comparisons with eligible vehicles | Confirm system and calibration boundaries / Medium / Existing pages and archived impressions |
| 7 · P1 Refine electronics diagnostics before specialist claims | High / High / High | Connect wiring, ECU/TCU coding, CAN and iDrive systems to approved diagnostics, with visible explanations | Confirm tools, licensed access and programming scope / Medium / Current data, live same-intent pages and existing system references |
| 8 · P1 Strengthen separate oil and scheduled-maintenance destinations | High / High / High | Distinguish owner pages, normalize verified variants and retain Mercedes oil history | Confirm service by engine/schedule / Medium / Observed dual slash URLs, 14 oil query clicks, historical joined audit |
| 9 · P1 Clarify paint care, PPF, ceramic and correction ownership | High / High / High | Point comparison to the broad owner and booking to correct live specialty page, with original case evidence | Verify options and job records / Medium / Live distinct pages and historic paint protection query impressions |
| 10 · P2 Improve AC cooling and electrical comfort symptom paths | Medium / High / High | Deepen no-cooling/leak/airflow and comfort diagnosis in existing scopes and bilingual public text | Confirm HVAC variants and smaller component repair scope / Medium / Live service routes and visible historical symptom queries |

## Local and AI next steps

Use one owner-verified entrance pin and profile link, reconcile the Al Quoz address and hours with citations, and align approved GBP services and trackable booking/directions links. Keep the existing AutoRepair entity ID and confirm legal/public name, entrance, opening hours and claimed review numbers with the owner. [Local SEO audit](09-local-seo-google-maps-audit.md)

Build on initial HTML and factual business relationships. Link verified vehicle models, symptoms and manufacturer systems to the right existing service. Surface decision text outside JS-dependent configurations where it affects the customer, and add dated workshop cases and named reviewers where approved. Verify crawler reach from logs and record AI referral signals without assuming attribution completeness. [AI search audit](10-ai-search-entity-audit.md)

## Data and decisions still needed

- **Current search** — The historical sitewide 28-day export (27 October–23 November) shows **415 clicks, 47,726 impressions, 0.87% CTR, average position 17.36**. The historic September six-month preset has 681 clicks and 136,283 impressions across 167 observed dates. The current 24h and six-month exports are pending, alongside an exact 90-day cut if required and exact query/page/country/device evidence, Page Indexing, URL Inspection and Core Web Vitals evidence. Obtain GA4 acquisition, engagement, contact and booked-outcome data and GBP Performance. [Performance baseline](11-performance-baseline.md)
- **Workshop scope** — Confirm powertrain, generation and fitted-system limits, in-house versus referral boundaries for transmission/mechatronics and engine rebuilds, licensed module access and screen/digitizer work, EV low-voltage and high-voltage permissions, performance/partner claims, parts policy, actual hours and roadside/pickup support.
- **Hosting and publication** — Confirm the active edge rules and publishing owner for `digitecme.com`. The read-only hosting connector metadata query returned an internal error; the matching published assets and raw HTTP results were independently verified. No implementation or deployment took place.

## Phase 2 scope

After approval, reconcile active edge behavior and preserve the current URL families, then extend the existing route and compatibility data with approved brand, model, generation, powertrain, service, system, component and symptom records. Start with existing high-value landing pages, add verified contextual links and evidence, and pilot only genuinely distinct opportunities. Validate URL status, raw/hydrated behavior, schema, locale and current search before rollout. [Phase 2 design](13-phase-02-recommendations.md), [Issue register](12-seo-issue-register.csv)

## Audit integrity

Documentation lives under `docs/seo/L1/phase-01-audit/` in the clean audit worktree on `feat/seo-ai-discovery-foundation` at `9eaa1ef`. An isolated upstream build used pre-existing dependencies. The audit leaves the homepage, production code, source metadata, routes, redirects, sitemap and robots untouched. No dependency was installed. Existing worktree edits in the alternate repository were preserved.
