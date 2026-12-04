# L1.1 Search Console baseline update — 4 December 2026

The supplied Web Search workbooks report **119 clicks / 17,837 impressions over 7 days**, **380 / 57,507 over 28 days**, and **910 / 146,314 over three months**. The new evidence strengthens the case for protecting the tuning alias and Mercedes symptom URLs, then reviewing existing infotainment, gearbox, suspension and brand pages. Brake pages and queries warrant click-pattern validation before they become performance benchmarks.

## Verified property baseline

| Source workbook suffix | Exported period | Chart dates | Clicks | Impressions | CTR | Impression-weighted position |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| `.xlsx` | Last 7 days | 26 Nov–2 Dec 2026 | 119 | 17,837 | 0.667% | 17.46 |
| ` (1).xlsx` | Last 28 days | 5 Nov–2 Dec 2026 | 380 | 57,507 | 0.661% | 16.71 |
| ` (2).xlsx` | Last 3 months | 3 Sep–2 Dec 2026 (91 observed days) | 910 | 146,314 | 0.622% | 17.59 |

All filenames start with `digitecme.com-Performance-on-Search-2026-12-04`. The Filters sheet records Web (text-based) and the named date preset. Chart cells were read as typed data. Clicks and impressions are sums of Chart rows, CTR is clicks ÷ impressions, and position is weighted by the exported daily impressions. Rounded daily positions make the computed position approximate.

| Window | UAE clicks / impressions | UAE CTR / position | Mobile clicks / impressions | Desktop clicks / impressions |
| --- | ---: | ---: | ---: | ---: |
| 7 days | 79 / 12,937 | 0.61% / 20.17 | 80 / 8,660 | 39 / 9,027 |
| 28 days | 269 / 44,609 | 0.60% / 18.94 | 240 / 27,814 | 139 / 29,237 |
| Three months | 725 / 124,084 | 0.58% / 18.99 | 564 / 62,550 | 341 / 82,903 |

The 28-day UAE row accounts for 70.8% of reported clicks and 77.6% of impressions. The 28-day mobile row recorded 0.86% CTR and position 11.40. Desktop recorded 0.48% and position 21.83. These are separate Countries and Devices tables. The exports lack an UAE × device split. The 28-day appearance tab reports 340 Product snippets impressions and zero clicks in that appearance row.

### Contiguous date comparisons

| Slice, derived within the three-month Chart | Clicks | Impressions | CTR | Weighted position |
| --- | ---: | ---: | ---: | ---: |
| 19–25 Nov | 85 | 15,348 | 0.554% | 16.77 |
| 26 Nov–2 Dec | 119 | 17,837 | 0.667% | 17.46 |
| 8 Oct–4 Nov | 311 | 40,667 | 0.765% | 18.44 |
| 5 Nov–2 Dec | 380 | 57,507 | 0.661% | 16.71 |

The latest week gained clicks and impressions against the preceding week. The latest full 28 days gained both against its preceding 28 days, while the blended CTR declined and average position improved. The older 28-day comparison includes an unusually high-click day. The windows in the three supplied exports overlap and should each be read independently.

## Scope and data quality

[15 Query opportunities](15-search-query-opportunities.csv) contains every one of **3,000 exported query-window rows** (1,444 distinct exact queries across the three files). [16 Landing page opportunities](16-landing-page-opportunities.csv) contains every one of **1,665 exported page-window rows** (942 distinct exact URLs). Both retain the file, source row, dates and original metric grain. [17 Brand–service–symptom priorities](17-brand-service-symptom-priority.csv) is a curated decision list. Its query-side URLs are proposed editorial matches and do not represent measured landings.

| Window | Queries rows | Queries clicks / impressions | Pages rows | Pages clicks / impressions |
| --- | ---: | ---: | ---: | ---: |
| 7 days | 1,000 | 54 / 9,874 | 291 | 119 / 18,338 |
| 28 days | 1,000 | 178 / 31,978 | 432 | 380 / 59,208 |
| Three months | 1,000 | 391 / 80,011 | 942 | 930 / 153,593 |

Queries is a limited view of visible top rows. Pages is grouped by URL. The Chart remains the property-level source. Different aggregation and suppressed or capped query rows account for differences, so page and query subtotals should keep their own denominators. Impressions measure recorded appearances, with possible repeats from the same person. They do not establish unique search demand, exact bookings, service capacity or Google indexation. An exact query-to-URL relationship requires a joined Search Console export or a query-filtered Pages report. [Search Console performance data](https://support.google.com/webmasters/answer/7042828), [Query-filtered Pages workflow](https://support.google.com/webmasters/answer/17010961)

### Query classifications

The query register uses literal and normalized terminology in English and Arabic. It records business branding, make, model, service, component, manufacturer-specific system, symptom, local signal, intent, script and relevance. Multiple topic or system tags can apply. Inferred makes are marked as inferred from a model or system; bare names and uncertain strings remain review candidates. The Latin-script grouping is an English proxy. The Arabic and mixed groups are script-based. OEM customer-support terms, unsupported marques and different named markets are kept visible with separate relevance labels.

| Visible query segment | 7 days clicks / impressions | 28 days clicks / impressions | Three months clicks / impressions |
| --- | ---: | ---: | ---: |
| DIGI-TEC branded, strong match | 1 / 56 | 8 / 192 | 38 / 575 |
| DIGI-TEC possible spelling, pending review | 0 / 48 | 0 / 174 | 1 / 374 |
| Vehicle make, outside DIGI-TEC branding | 20 / 7,125 | 57 / 23,624 | 141 / 57,460 |
| Generic non-branded | 33 / 2,633 | 113 / 7,951 | 210 / 21,418 |
| Arabic script | 1 / 197 | 1 / 570 | 2 / 1,240 |
| Mixed Arabic/Latin script | 0 / 10 | 0 / 36 | 0 / 23 |

The visible 28-day Queries tab also includes 512 impressions across two OEM customer-service terms, 55 on unsupported-make terms and 425 on queries classified as another named market. These rows explain visibility outside useful acquisition intent. For example, a Deira reference is a user location signal, not evidence of a second DIGI-TEC workshop.

### Position bands and screening

The following counts refer to export rows and use half-open intervals `[4,11)`, `[11,21)` and `[21,41)`. The registers retain the original decimal position. Opportunity thresholds are operational screening rules, with no traffic forecast implied.

| Window | Query rows 4–10 / 11–20 / 21–40 | Page rows 4–10 / 11–20 / 21–40 | High-impression/low-click or CTR query rows | High-impression/low-click or CTR page rows |
| --- | ---: | ---: | ---: | ---: |
| 7 days | 282 / 317 / 253 | 129 / 76 / 52 | 101 | 43 |
| 28 days | 245 / 360 / 273 | 219 / 101 / 51 | 152 | 44 |
| Three months | 169 / 345 / 361 | 487 / 216 / 121 | 210 | 44 |

Query signals use impression minima of 20, 50 and 100 by period with zero clicks or CTR below 1%. Page screening uses impression minima of 100, 250 and 500 with ≤2 clicks or CTR ≤0.50%. Eligibility and priority are separate labels. For positions 4–10, check landing alignment and snippet first. For 11–20, inspect commercial depth and internal links to the existing owner. For 21–40, verify scope, language and SERP intent before any larger effort.

## Query-side signals

These selected rows are measured in Queries. Each pair below is clicks / impressions at the exported average position.

| Query | 28 days | Three months | Follow-up |
| --- | ---: | ---: | --- |
| head unit repairing dubai | 0 / 477 at 36.07 | 0 / 725 at 28.33 | Review repair-intent language, diagnostic evidence and supported unit families. |
| cadillac cue screen replacement in dubai | 0 / 276 at 27.10 | 0 / 372 at 23.05 | Test Cadillac CUE repair, display/digitizer replacement and parts availability distinctions. |
| cadillac srx screen replacement in dubai | 0 / 234 at 35.79 | 0 / 421 at 30.87 | Require exact year, unit and installed system before extending model copy. |
| cadillac xts touch screen replacement in dubai | 0 / 189 at 16.69 | 0 / 367 at 19.81 | Validate fitted CUE generation on the existing Cadillac service. |
| command unit repairing dubai | 0 / 254 at 30.94 | 0 / 473 at 24.66 | Test exact COMAND spelling, NTG and repair versus replacement scope. |
| mercedes stereo upgrade in dubai | 0 / 236 at 18.05 | 0 / 478 at 16.45 | Keep stereo upgrades distinct from fault repair. |
| mercedes c class audio upgrade in dubai | 0 / 167 at 6.94 | 0 / 273 at 4.90 | Retrieve query-filtered landing rows and validate model-specific phrasing. |
| handbrake repair service | 16 / 19 at 6.42 | 20 / 42 at 7.00 | Recheck the unusually high CTR and qualify mechanical vs EPB scope. |
| bmw repair dubai | 1 / 198 at 12.71 | 4 / 428 at 11.93 | Review manufacturer-specific evidence on the existing BMW hub. |
| porsche service dubai | 0 / 215 at 18.13 | 0 / 270 at 16.77 | Preserve the Porsche ecosystem and refine internal commercial paths after query-page validation. |
| range rover repair dubai | 0 / 134 at 24.09 | 0 / 275 at 30.03 | Preserve family ownership and separate broad service from air-suspension work. |
| land rover service dubai | 0 / 76 at 14.28 | 0 / 112 at 18.57 | Maintain a separate parent-brand intent. |
| transmission repair dubai | 0 / 112 at 8.54 | 0 / 319 at 13.08 | Check generic service ownership. Use fitted-gearbox terminology and scope limits. |
| car suspension repair | 0 / 133 at 15.06 | 0 / 255 at 16.97 | Test exact repair and inspection intent, components and brand-system links. |
| mercedes wont start | 0 / 33 at 5.42 | 1 / 46 at 5.89 | Preserve symptom-guide intent and validate clicks across spelling variants. |
| exhaust repair dubai | 1 / 31 at 7.19 | 1 / 57 at 6.72 | Verify intent across leak repair, emissions diagnostics and current workshop scope. |
| oil change dubai | 0 / 219 at 15.16 | 0 / 525 at 16.52 | Improve commercial discovery of the existing oil service after validating landings. |
| car oil change dubai | 0 / 197 at 8.02 | 1 / 518 at 11.51 | Compare the exact query across devices and country before changing snippets. |
| car servicing dubai | 0 / 39 at 46.54 | 0 / 107 at 46.72 | Keep scheduled maintenance distinct from basic oil work and broader garage discovery. |

## Page-side signals

These are exact Pages URLs, with separate metrics by window. See the full register for row source references, preserved spelling and route-policy status.

| Exact path | 28 days clicks / impressions at position | Three months clicks / impressions at position |
| --- | ---: | ---: |
| `/services/head-unit-repair-dubai` | 2 / 629 at 23.62 | 9 / 1,189 at 16.14 |
| `/services/cadillac-cue-screen-repair-dubai` | 2 / 912 at 23.29 | 2 / 1,308 at 17.31 |
| `/services/mercedes-audio-upgrade-dubai` | 2 / 2,083 at 17.50 | 3 / 4,045 at 15.55 |
| `/services/brake-repair-dubai` | 78 / 773 at 18.90 | 92 / 2,016 at 19.70 |
| `/brands/bmw-service-dubai` | 1 / 1,991 at 16.74 | 9 / 3,899 at 17.27 |
| `/brands/porsche-service-dubai` | 1 / 1,323 at 16.84 | 3 / 2,133 at 22.18 |
| `/brands/range-rover-service-dubai` | 2 / 1,344 at 33.07 | 3 / 1,925 at 33.73 |
| `/brands/land-rover-service-dubai` | 1 / 1,205 at 20.93 | 1 / 1,346 at 21.44 |
| `/services/transmission-repair-dubai` | 3 / 669 at 16.15 | 6 / 1,713 at 16.49 |
| `/services/suspension-repair-dubai` | 1 / 803 at 17.44 | 2 / 1,792 at 20.98 |
| `/mercedes/problems/wont-start` | 49 / 4,886 at 5.94 | 52 / 5,515 at 6.08 |
| `/mercedes/problems/engine-overheating` | 16 / 1,876 at 5.70 | 38 / 3,935 at 5.46 |
| `/mercedes/problems/gearbox-jerking` | 15 / 973 at 5.43 | 15 / 1,047 at 6.07 |
| `/mercedes/problems/transmission-slipping` | 8 / 758 at 4.92 | 8 / 779 at 5.51 |
| `/tuning` | 8 / 883 at 10.88 | 70 / 3,390 at 15.58 |
| `/services/performance-tuning-dubai/` | 0 / 11 at 8.09 | 37 / 508 at 40.69 |
| `/services/exhaust-repair-dubai` | 6 / 817 at 13.55 | 10 / 2,087 at 12.45 |
| `/services/oil-change-dubai` | 18 / 1,495 at 16.62 | 26 / 3,590 at 18.96 |
| `/services/car-service-dubai` | 0 / 389 at 36.10 | 1 / 1,243 at 39.36 |

The ten exact Mercedes symptom detail paths sum to 96 clicks and 10,560 impressions within the 28-day Pages tab. Preserve their explanatory purpose and direct 200 responses. The tuning alias is absent in the 7-day exported Pages rows and retains substantial three-month history. Also preserve both exact Mercedes oil page variants while awaiting current Google-selected canonical evidence. The slashless path appears in all three exports, while the slash form appears in the three-month Pages tab with 3 clicks and 387 impressions.

## Patterns to validate before using as benchmarks

- **2 November sitewide outlier.** Chart row 62 in the three-month workbook shows 108 clicks from 1,510 impressions, 7.15% CTR and position 21.80. It accounts for 11.9% of all clicks in that window. The next-largest day had 31 clicks. Review date, device, country, page, query and search appearance with joined or filtered reports. Retain the published export totals. The workbook alone cannot attribute this spike to a page or query.
- **Brake performance.** The brake page shows 25/247 at position 20.91 in 7 days (10.12% CTR) and 78/773 at position 18.90 in 28 days (10.09%). Handbrake is 6/6 at position 5.50 in 7 days and 16/19 at position 6.42 in 28 days. Brake inspection service is 16/17 in 28 days. Denominators are especially small for these query rows. Validate the exact query/landing split, click concentration by date, segments and conversions.
- **Historical tuning.** The slash alias shows 7.28% CTR across 508 impressions at average position 40.69 over three months, then zero clicks from 11 impressions over 28 days. Protect its routing because it has real historical clicks. Do not forecast current CTR or assume a link to the 2 November spike.
- **Retired routes and irrelevant terms.** The three-month Pages sheet includes 109 retired URLs, totaling 10 clicks and 2,351 impressions in that sheet; six show up in 28 days with 9 impressions and zero clicks. Review post-activation status and current indexing in Search Console. Avoid promoting unsupported brands or OEM support queries.

## Evidence-led order for future work

1. **P0 — Preserve existing URLs and correct routing after approval.** Prioritize the historical tuning alias, Mercedes hub/aliases and symptom guides, specialist models, language equivalents, and correct retirement status. Inspect both Mercedes oil variants before any change to ownership.
2. **P1 — Query × page validation for infotainment and CTR.** Start with the existing Mercedes audio and head-unit owners, Cadillac CUE/SRX/XTS and brake/handbrake. Separate current measured URL behavior from editorial hypotheses. Confirm exactly which components, generations and functions the workshop can support.
3. **P1 — Transmission, suspension and brand hubs.** Prioritize positions 4–20 with low clicks, validate landing distribution, and improve the fit of the existing BMW, Porsche and Land Rover hubs. Range Rover's weaker position band calls for distinct intent and system evidence before copy changes.
4. **P1/P2 — Exhaust, oil change and maintenance.** Keep repair vs upgrades and scheduled maintenance vs oil service distinct. Protect existing owner pages and technical variants. Use workshop-approved evidence for emissions and engine-specific services.
5. **P2 — Arabic and entity review.** Use Arabic and mixed-script lookups to check exact matching language variants and actual fitment/capability. Preserve English-only specialist behavior where there is no equivalent native page.

See [the updated baseline](11-performance-baseline.md) and [Phase 2 recommendations](13-phase-02-recommendations.md). This supplement changes audit documentation only.
