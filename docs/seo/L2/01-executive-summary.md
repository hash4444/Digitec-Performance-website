# L2 master SEO registry

L2 adds a local TypeScript registry for DIGI-TEC's existing brands, services, specialist pages and commercial ownership. It maps researched components, manufacturer systems and customer symptoms without changing the published site. The review branch, `feat/seo-l2-master-registry`, was created from verified GitHub `main` at `73e84a6e1fc8abcd4d7f189ca134923d5c1a4388`. That SHA is the approved L1.2 stabilization commit.

## Reconciled coverage

| Coverage | Count |
| --- | ---: |
| Supported brands and vehicle families | 38 |
| Service destinations | 43, including 37 core services, 3 local pages, 2 program hubs and 1 dedicated ROX installation owner |
| Existing Arabic equivalents among core service pages | 33 |
| Components / manufacturer systems / symptoms | 83 / 91 / 72 |
| Model records | 267, including 8 manufacturer-research-only references |
| Model-specific manufacturer fitment references | 61 |
| Existing brand-service relationships | 424, with their existing locale counterparts |
| Existing specialist relationships | 137, including all 110 audited L1 relationships |
| Audited service taxonomy | 164 entries and 163 distinct labels |
| Keyword register | 3,293 rows and 915 normalized intent clusters |
| Original Search Console coverage | 3,000 query observations, 1,444 exact queries and 1,665 independently aggregated page observations screened |
| Existing routes and indexability | 1,256 built routes, with 1,005 in the sitemap and 251 valid noindex routes |

The keyword register carries all 252 L1 keyword coverage rows, including the 164 requested taxonomy entries. It adds 41 unmeasured natural English, Arabic and mixed-script phrases. The Google Business Profile mapping has a draft row per destination. Native Arabic phrasing, live profile service names, categories and business verification still require editorial or account-owner review. [Architecture](02-existing-data-architecture.md), [keyword register](10-master-keyword-register.csv), [Google Maps mapping](13-google-maps-service-mapping.csv)

## Commercial decisions

The 460 evaluated brand-service and research relationships contain 1 explicitly applicable technical relationship, 450 with unresolved VIN, powertrain or fitted-system requirements, and 9 incompatible combinations. One of the unresolved fitments is also blocked by the high-voltage capability gate. An existing page or an OEM fitment reference does not establish an authorized operation. No new relationship qualifies for a commercial claim, booking, structured data or automated publication. The historical owner approvals for Cadillac CUE replacement, Mercedes audio upgrades and Bentley camera installation preserve the documented availability at that time. The 927-row workshop queue retains overlapping evidence at brand-service, component, symptom, system, service and audit scope. Exact fitment, authorized operation, provider, parts and operating scope need separate verification. [Relationship evidence](09-brand-service-component-symptom-matrix.csv), [workshop decisions](12-workshop-capability-validation.csv)

## Search priorities

The 28-day property baseline is 380 clicks and 57,507 impressions, with approximately 0.66% CTR and position 16.71. The UAE accounts for 269 clicks and 44,609 impressions. Across the other exported windows, the 7-day baseline is 119 clicks and 17,837 impressions, and the 91-observed-day baseline is 910 clicks and 146,314 impressions. Overlapping windows are measured independently.

- **Infotainment and head unit repair.** Five 28-day query rows recorded zero clicks despite impressions for head unit repairing Dubai (477, position 36.07), Cadillac CUE screen replacement (276, 27.10), Cadillac SRX screen replacement (234, 35.79), Cadillac XTS touchscreen replacement (189, 16.69), and a Mercedes COMAND repair query (254, 30.94). Keep fault diagnosis, screen replacement and audio upgrades distinct.
- **Brand hubs.** The 28-day Pages export records 1 click / 1,991 impressions for BMW, 1 / 1,323 for Porsche, 2 / 1,344 for Range Rover and 1 / 1,205 for Land Rover. Preserve each known owner and assess its snippet and landing intent separately.
- **Symptoms and drivetrain.** The ten Mercedes symptom detail pages account for 96 clicks and 10,560 impressions in the 28-day Pages cohort. Preserve them and use their triage structure when planning gearbox, suspension, steering, brake, exhaust, electrical and maintenance improvements.
- **CTR validation.** Handbrake recorded 16 clicks / 19 impressions and brake inspection 16 / 17 in the 28-day Queries export. The brake page independently recorded 78 / 773. Keep the anomalous rows in scope for validation before using them as a forecast or scope decision.

Impressions are exposure counts. Query and Pages observations have separate grains and the proposed destination remains an editorial ownership hypothesis. [Search Console priority register](15-search-console-priority-register.csv)

## Review status

Local builds preserve the published architecture, metadata, links, content and enquiry destinations bit for bit. The last documented live release still shows homepage fallbacks on historical tuning, retired and unknown URLs. The owner deferred that hosting work, and it does not block this local branch. L3 begins only after the owner reviews L2, starting with existing infotainment, diagnostics and drivetrain pages with explicit fitment and capability gates. [Regression and validation](16-regression-and-validation-report.md), [L3 plan](17-l3-service-page-implementation-plan.md)
