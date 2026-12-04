# L1.1 Search performance baseline

Audit date 4 December 2026 GST. **Search Console 7-day, 28-day and three-month baselines verified through 2 December 2026.** Current 24-hour and six-month exports, current URL Inspection, GA4 and Google Business Profile baselines remain pending. Nine available local downloads were read in place. The file dates record export dates. The Chart and Filters tabs establish the periods below. The local scripts reference the November 25 workbook. The deployment-matching upstream repository preserves additional September and October Search Console extracts. The supplied 4 December exports provide the three current snapshots below. An authenticated owner session remains unavailable. Historical URL impressions establish prior search exposure. Stored October URL Inspect results establish status at capture for a small sample. Current indexing and Google-selected canonicals remain pending.

## 4 December 2026 export update

| Window | Exact Chart range | Clicks | Impressions | CTR | Weighted position | UAE clicks / impressions |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 7 days | 26 Nov–2 Dec 2026 | 119 | 17,837 | 0.667% | 17.46 | 79 / 12,937 |
| 28 days | 5 Nov–2 Dec 2026 | 380 | 57,507 | 0.661% | 16.71 | 269 / 44,609 |
| Three months | 3 Sep–2 Dec 2026 (91 dates) | 910 | 146,314 | 0.622% | 17.59 | 725 / 124,084 |

The 28-day UAE CTR is 0.60% at position 18.94. The 28-day Devices rows show 240 mobile clicks / 27,814 impressions, and 139 desktop clicks / 29,237 impressions. The two worksheets establish separate aggregation and do not provide a country-by-device join. Detailed segmentation, opportunities and anomaly checks appear in [14](14-search-console-dec-04-analysis.md), with complete [query rows](15-search-query-opportunities.csv), [page rows](16-landing-page-opportunities.csv) and [priority evidence](17-brand-service-symptom-priority.csv).

Three-month daily Chart data includes a 108-click day on 2 November (1,510 impressions and 7.15% CTR). Keep the source totals and validate this pattern with more granular reporting before attributing it to a URL, query or event. Exact persistent CTR flags are kept in the query and landing-page registers.

## Search Console historical performance

Google Web Search. Counts are sums of the Chart rows. CTR is clicks divided by impressions. Average position is weighted by impressions using the exported daily or hourly figures, so displayed rounding may differ from Google’s top-line average. The July preset covers 91 listed dates. The September six-month figures use the preserved Devices aggregation from the historical workbook because its raw Chart rows were unavailable in this workspace. The archive identifies that window as an unfiltered Web Search six-month preset and preserves 167 dates. Position is weighted from its three device rows. The two hourly samples retain the original reported timezone.

| Period requested | Available historical snapshot | Clicks | Impressions | CTR | Avg. position |
| --- | --- | ---: | ---: | ---: | ---: |
| 24 hours, unfiltered | 4 Aug 06:00 to 5 Aug 05:00, 2026 UTC+01 | 2 | 808 | 0.25% | 28.09 |
| 24 hours, Mercedes query-filtered | 9 Nov 09:00 to 10 Nov 08:00, 2026 GST | 4 | 122 | 3.28% | 22.31 |
| 7 days, unfiltered chart subset | 17–23 Nov 2026, final seven Chart rows from 25 Nov export | 104 | 14,464 | 0.72% | 15.07 |
| 7 days, Mercedes query-filtered | 2–8 Nov 2026 | 27 | 807 | 3.35% | 15.68 |
| 28 days, unfiltered | 27 Oct–23 Nov 2026 | 415 | 47,726 | 0.87% | 17.36 |
| 28 days, Mercedes query-filtered | 12 Oct–8 Nov 2026 | 39 | 3,423 | 1.14% | 14.09 |
| 90 days, closest unfiltered snapshot | 13 Apr–12 Jul 2026, “Last 3 months” preset | 249 | 50,092 | 0.50% | 23.51 |
| 6 months, unfiltered historical preset | 12 Apr–25 Sep 2026, 167 observed dates | 681 | 136,283 | 0.50% | 23.45 |

The three 10 November workbooks apply the exported `+mercedes` query filter. The unfiltered November seven-day subset supports totals alone because the supporting tabs aggregate the full 28 days. Query pages are separate marginal tables. Counts for the same date range can differ by aggregation. In the 25 November export, the 1,000 visible query rows represent 244 clicks and 26,894 impressions, while the 452 Pages rows total 434 clicks and 49,426 impressions. Use the Chart totals for the site, and use the exact Pages and Queries rows for their own claims. Source guidance covers privacy limits, data aggregation and query-to-page analysis. [Search Console measurement](https://support.google.com/webmasters/answer/7042828), [Performance report tasks](https://support.google.com/webmasters/answer/17010961)

| Historical window | Top query by exported click order | Top landing URL by exported click order | UAE clicks / impressions | Mobile clicks / impressions | Desktop clicks / impressions |
| --- | --- | --- | ---: | ---: | ---: |
| July 3 months | digitec performance center (24 / 111) | `/` (73 / 3,423) | 196 / 45,496 | 137 / 15,422 | 111 / 34,471 |
| August 24h | range rover workshop (1 / 2) | `/best-range-rover-workshop-dubai` (1 / 12) | 2 / 768 | 1 / 287 | 1 / 511 |
| November 24h +mercedes | mercedes repair in dubai (2 / 5) | `/brands/mercedes-benz-service-dubai` (4 / 82) | 4 / 106 | 2 / 37 | 2 / 85 |
| November 7d +mercedes | mercedes tuning near me (3 / 5) | `/services/performance-tuning-dubai/` (13 / 29) | 27 / 711 | 15 / 327 | 12 / 478 |
| November 28d +mercedes | mercedes repair in dubai (4 / 64) | `/services/performance-tuning-dubai/` (13 / 41) | 38 / 3,177 | 17 / 958 | 22 / 2,442 |
| September 6 months, unfiltered | digitec performance center (45 / 215) | `/` (187 / 6,955) | Pending preserved country tab | 388 / 44,111 | 290 / 91,414 |
| November 28d unfiltered | mercedes repair in dubai (14 / 94) | `/services/brake-repair-dubai` (60 / 694) | 335 / 38,882 | 246 / 21,903 | 167 / 25,476 |

For the unfiltered November snapshot, UAE CTR was 0.86% and average position 19.33. Mobile was 1.12% and 11.05; desktop was 0.66% and 22.85. Tablet had 2 clicks and 347 impressions. Country and device rows are separate marginal groups. An export grouped by both dimensions is needed to isolate UAE mobile performance.

### November 28-day landing pages and query segments

| Exported page, exact path | Clicks | Impressions | CTR | Avg. position |
| --- | ---: | ---: | ---: | ---: |
| `/services/brake-repair-dubai` | 60 | 694 | 8.65% | 16.35 |
| `/tuning` | 43 | 932 | 4.61% | 13.57 |
| `/services/performance-tuning-dubai/` | 36 | 218 | 16.51% | 16.50 |
| `/` | 35 | 1,638 | 2.14% | 10.26 |
| `/mercedes/problems/engine-overheating` | 22 | 1,963 | 1.12% | 5.58 |
| `/mercedes/problems/wont-start` | 19 | 2,258 | 0.84% | 6.15 |
| `/mercedes/problems/gearbox-jerking` | 13 | 656 | 1.98% | 5.42 |

Early repair and preservation work should use URL-level history for those landing pages. Visible query rows also show `engine oil change service` (14 clicks, 22 impressions), `repair mercedes in uae` (14, 18), `handbrake repair service` (13, 18), `car brake repairs near me` (13, 17), `transmission repair dubai` (0, 157), `cadillac cue screen replacement in dubai` (0, 183), `cue screen replacement in dubai` (0, 139), `car paint protection` (0, 186) and `stage 2 tuning near me` (2, 9). Separate Page and Query tables cannot associate a query directly with one of those landing paths.

| Heuristic segment within the 1,000 visible queries | Rows | Clicks | Impressions | Example |
| --- | ---: | ---: | ---: | --- |
| Business-branded (DIGI-TEC name variants) | 8 | 9 | 306 | digitec performance center |
| Non-business-branded | 992 | 235 | 26,588 | mercedes repair in dubai |
| Latin script (English-language proxy) | 961 | 244 | 26,331 | engine oil change service |
| Contains Arabic script | 38 | 0 | 553 | صيانة جاكوار في الامارات |
| Other (numeric) | 1 | 0 | 10 | 992 |
| Vehicle brand | 641 | 76 | 18,276 | repair mercedes in uae |
| Service | 839 | 209 | 22,848 | brake inspection service |
| Component | 179 | 83 | 4,267 | handbrake repair service |
| Symptom | 8 | 0 | 81 | car ac leak repair dubai |

Term and script matching creates approximate segments. Make, service, component and symptom segments overlap. Latin script includes model identifiers and can include languages other than English. The workbook cap and privacy omissions leave query coverage incomplete. The current baseline requires equivalent query cuts per period, plus human review of transliteration and mixed-script terms.

### Other historical query slices

Clicks / impressions among visible exported query rows. A zero indicates no matching visible rows or events in that particular archived slice. Device totals and query slices use their own tab aggregations. Six-month top entries and device metrics were preserved in committed source extracts, while a current and complete joined export remains pending.

| Archived period | Business-branded | Non-business-branded | Latin-script | Arabic-script | Vehicle brand | Service | Component | Symptom |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| July 3 months | 36 / 1,082 | 34 / 33,640 | 70 / 34,542 | 0 / 180 | 15 / 11,637 | 28 / 27,130 | 9 / 11,074 | 0 / 110 |
| August 24h | 0 / 15 | 1 / 599 | 1 / 597 | 0 / 17 | 1 / 356 | 1 / 486 | 0 / 136 | 0 / 1 |
| November 24h +mercedes | 0 / 0 | 4 / 122 | 4 / 122 | 0 / 0 | 4 / 122 | 4 / 87 | 0 / 7 | 0 / 2 |
| November 7d +mercedes | 0 / 0 | 27 / 807 | 27 / 807 | 0 / 0 | 27 / 807 | 25 / 610 | 4 / 130 | 0 / 13 |
| November 28d +mercedes | 0 / 0 | 39 / 3,423 | 39 / 3,423 | 0 / 0 | 39 / 3,423 | 37 / 2,304 | 5 / 424 | 0 / 36 |

## Historical indexing and paired query evidence

The upstream `reports/mercedes-phase-2/search-console/indexed-inspection-summary.csv` preserves 11 authenticated October 26 stored Search Console URL observations with a contemporaneous repeat capture. It documents the broad Mercedes hub as indexed and self-selected; its Arabic oil commercial target was also indexed. It documents the English slash oil variant as indexed and Google-selected despite the slashless user-declared canonical. The English slashless oil URL and EN body-repair destination then showed crawled, currently not indexed. The exact-case row evidence in [03](03-url-inventory.csv) includes additional October captures where available.

The saved joined report `reports/mercedes-phase-3/search-console/paired-query-page-rows.csv` supplies October 7/28/90-day UAE/device and all-country cuts for six exact Mercedes queries. The findings in [08](08-keyword-cannibalization-audit.md) use exact corresponding dimensions. These snapshots support traffic-preservation decisions without asserting today's index status.

## Owner exports still required

1. **Search Console** — For the domain property `sc-domain:digitecme.com`, export Web > Search results for 24h, 7d, 28d, 90d (exact dated range), and 6 calendar months. Include all four chart metrics, Chart, Queries, Pages, Countries, Devices, Search appearance and Filters. Record exact dates, timezone, last complete interval and any property/query/country/device filters. Keep provisional 24h separate. The 4 December set already covers sitewide 7d, 28d and three months through 2 December. Supply 24h, an exact 90-day window if needed, and a current six-month window. For each requested cut, export UAE-only and UAE-by-device, then Query × Page × Date × Country × Device data by API where available. For hourly API data use the hour dimension and `hourly_all`. Include export snapshots or any report made available for Google's generative AI features. [Search Analytics extraction](https://developers.google.com/webmaster-tools/v1/how-tos/search_analytics), [Hourly data](https://developers.google.com/search/blog/2025/04/san-hourly-data)
2. **Search Console indexing and protection** — Export Page indexing by reason with sample URLs, Sitemap submitted/read dates and counts, Crawl stats host/status/response samples, and mobile/desktop Core Web Vitals URL groups. Record URL Inspection values for the home, Mercedes hub, Mercedes repair/service aliases, 14 legacy services, representative Mercedes models and problems, GAD tuning and model paths, top commercial services, sampled unsupported paths and bilingual pairs. Capture index verdict, Google-selected and user-declared canonical, last crawl, fetch/access state and tested live HTML. Export linked top pages and exact query × page data for the overlap tests in [08](08-keyword-cannibalization-audit.md).
3. **GA4** — Export Traffic acquisition and Landing page Exploration with date, landing page + query string, session default channel group, source/medium, country and device. Filter Organic Search and include sessions, engaged sessions, engagement rate, average engagement time per session, key events and session key-event rate. Share same 7/28/90-day and six-month ranges and latest available 24h as provisional when practical. Export `generate_lead` with method, page path, link target type and landing page where registered, plus any confirmed booking event or validated business outcome. Include stream/timezone, custom dimensions, event/key-event definitions and consent settings. Segment existing service and brand route families; report historical aliases before normalization. Share observed booking completion counts only where an accepted appointment is measured.
4. **Business Profile** — Provide the verified listing and location ID, admin Performance export for last six months and latest 28/90 days where supported, daily Search/Maps views (desktop/mobile where available), calls, website clicks and directions, plus monthly search terms, rating and review count with capture date. Identify metric definition and location, and disclose any paid campaign overlap. See [09](09-local-seo-google-maps-audit.md) for listing and operating details. [Google Business Profile performance](https://support.google.com/business/answer/9918094)

## Conversion measurement readout

The older checkout uses direct Google tagging (`index.html:176–181`) with route `page_view` and delegated click/form `generate_lead` (`src/components/Analytics.tsx:58–111`). The same implementation records phone/email/maps/WhatsApp anchor interactions, while `BrandBookingForm.tsx:21–41` opens a prefilled WhatsApp conversation through JavaScript and reaches the generic `method=form` handler. A form submit or outbound tap indicates intent. Confirm actual event mappings, blocked/consent cases, history page-view duplication, link method grouping and completed bookings with GA4 DebugView, Tag Assistant and booking records. Restrict export of customer-message details and confirm lead-event payloads omit form field data. Current upstream plus live HTML include GTM and direct GA4. Upstream `src/components/Analytics.tsx:21–100` wires `telephone_link_clicked`, `email_link_clicked`, `whatsapp_chat_opened` and `directions_clicked`; the WhatsApp helper tracks an outbound click and page-specific forms have their own handoff routines. Include both current event names and older `generate_lead` where observed in the data. No authenticated GA4 sessions, engagement, booking results or admin GBP metrics were available.

## Source files for reproducibility

All exports remain in their original Downloads location. File names beginning `digitecme.com-Performance-on-Search-2026-` end with `07-14.zip`, `08-05.zip`, `11-10.xlsx`, `11-10 (1).xlsx`, `11-10 (2).xlsx` and `11-25.xlsx`. Dates span 2026 only. The three current inputs have the basename `digitecme.com-Performance-on-Search-2026-12-04` and suffixes `.xlsx`, ` (1).xlsx` and ` (2).xlsx`, corresponding to 7 days, 28 days and three months. No downloadable customer exports were copied into the repository. The 27 September six-month preservation inputs are upstream `outputs/g1/source-inventory.json`, `outputs/g1/gsc-six-month-pages.json`, original query records in `outputs/g1/all-keyword-observations.json` and `outputs/five-brand-service-2026-10-19/gsc/sitewide-device-baselines.csv`.
