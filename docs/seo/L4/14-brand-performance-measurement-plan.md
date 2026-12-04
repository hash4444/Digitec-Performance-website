# Brand-hub performance measurement plan

Monitor all 38 existing brands and vehicle families through their 76 exact canonical hub URLs. Start with BMW, Porsche, Range Rover and Land Rover for commercial intent. Keep the English and Arabic routes visible as separate locale cohorts. Use the documented 4 December 2026 baseline as historical evidence and capture a fresh comparable baseline before any separately authorized release. Date the comparison from the verified production release, with the revision and deployment time recorded. L4 prepares the measurement plan locally. [L4 brand inventory](02-brand-page-inventory.csv) · [L3 measurement plan](../L3/14-performance-measurement-plan.md)

## Historic Search Console baseline

The supplied workbooks cover Web search across all countries and devices unless marked UAE. CTR is clicks divided by impressions. Property position is impression-weighted across exported Chart days. Country position comes from the Countries row. Windows overlap and each keeps its own denominator. [L2 executive summary](../L2/01-executive-summary.md) · [L2 Search Console priority register](../L2/15-search-console-priority-register.csv)

| Scope | Dates | Clicks | Impressions | CTR | Avg. position |
| --- | --- | ---: | ---: | ---: | ---: |
| Property · 7 days | 26 Nov–2 Dec 2026 | 119 | 17,837 | 0.667% | 17.46 |
| Property · 28 days | 5 Nov–2 Dec 2026 | 380 | 57,507 | 0.661% | 16.71 |
| Property · 91 observed days | 3 Sep–2 Dec 2026 | 910 | 146,314 | 0.622% | 17.59 |
| UAE · 28 days | 5 Nov–2 Dec 2026 | 269 | 44,609 | 0.603% | 18.94 |

### Priority commercial queries

These are exact queries from the 28-day Queries worksheet. They can guide segmentation and the next Search Console export. Each measured query-to-page relationship needs a query-filtered Pages report or a provider export with both dimensions.

| Exact query | Clicks / impressions | Avg. position | First analysis |
| --- | ---: | ---: | --- |
| `bmw repair dubai` | 1 / 198 | 12.71 | Identify the landing distribution and device mix. Review the BMW hub alongside the existing BMW model and service owners. |
| `porsche service dubai` | 0 / 215 | 18.13 | Check whether service and scheduled maintenance queries reach the established Porsche owners. |
| `range rover repair dubai` | 0 / 134 | 24.09 | Check the distribution among broad service and more specific Range Rover work, including fitted air-suspension enquiries. |
| `land rover service dubai` | 0 / 76 | 14.28 | Review Land Rover intent and its distinct distribution across Land Rover, Defender and Range Rover owners. |

### Exact hub landing pages

These independent 28-day Pages rows are from `digitecme.com-Performance-on-Search-2026-12-04 (1).xlsx`. Every metric cell is **clicks / impressions / average position**. Each Arabic owner is the displayed English path with the existing `/ar` prefix. A dash indicates that the exact URL did not appear in the supplied Pages worksheet. Keep that status as missing in future comparisons where appropriate. [L2 canonical ownership](../L2/11-canonical-url-ownership.csv)

| Brand or family | Exact English path | English baseline | Arabic baseline |
| --- | --- | ---: | ---: |
| **BMW** | `/brands/bmw-service-dubai` | 1 / 1,991 / 16.74 | 0 / 12 / 15.33 |
| **Porsche** | `/brands/porsche-service-dubai` | 1 / 1,323 / 16.84 | — |
| **Range Rover** | `/brands/range-rover-service-dubai` | 2 / 1,344 / 33.07 | — |
| **Land Rover** | `/brands/land-rover-service-dubai` | 1 / 1,205 / 20.93 | — |
| Aston Martin | `/brands/aston-martin-service-dubai` | 1 / 489 / 23.26 | — |
| Audi | `/brands/audi-service-dubai` | 0 / 588 / 26.08 | — |
| Bentley | `/brands/bentley-service-dubai` | 0 / 150 / 21.97 | 0 / 60 / 14.75 |
| Bugatti | `/brands/bugatti-service-dubai` | 0 / 205 / 16.43 | — |
| BYD | `/brands/byd-service-dubai` | 0 / 301 / 9.45 | 0 / 20 / 8.15 |
| Cadillac | `/brands/cadillac-service-dubai` | 0 / 852 / 23.02 | — |
| Chevrolet | `/brands/chevrolet-service-dubai` | 1 / 705 / 15.82 | — |
| Chrysler | `/brands/chrysler-service-dubai` | 0 / 248 / 26.38 | — |
| Corvette | `/brands/corvette-service-dubai` | 0 / 70 / 10.29 | — |
| Defender | `/brands/defender-service-dubai` | 1 / 208 / 16.07 | 3 / 98 / 7.58 |
| Dodge | `/brands/dodge-service-dubai` | 0 / 376 / 25.88 | — |
| Ferrari | `/brands/ferrari-service-dubai` | 2 / 733 / 19.95 | — |
| Ford | `/brands/ford-service-dubai` | 1 / 829 / 32.22 | 0 / 1 / 7.00 |
| Genesis | `/brands/genesis-service-dubai` | 0 / 146 / 14.53 | 0 / 1 / 10.00 |
| GMC | `/brands/gmc-service-dubai` | 0 / 671 / 26.17 | 0 / 1 / 10.00 |
| Hummer | `/brands/hummer-service-dubai` | 0 / 394 / 13.67 | 0 / 1 / 14.00 |
| Jaguar | `/brands/jaguar-service-dubai` | 0 / 421 / 28.08 | — |
| Jeep | `/brands/jeep-service-dubai` | 0 / 528 / 46.63 | — |
| Jetour | `/brands/jetour-service-dubai` | 4 / 1,235 / 11.21 | 0 / 40 / 12.30 |
| Koenigsegg | `/brands/koenigsegg-service-dubai` | 0 / 72 / 5.74 | — |
| Lamborghini | `/brands/lamborghini-service-dubai` | 0 / 858 / 10.97 | 0 / 2 / 2.50 |
| Lincoln | `/brands/lincoln-service-dubai` | 0 / 610 / 25.00 | 0 / 2 / 20.00 |
| Maserati | `/brands/maserati-service-dubai` | 0 / 19 / 17.79 | — |
| Maybach | `/brands/maybach-service-dubai` | 0 / 126 / 10.80 | — |
| McLaren | `/brands/mclaren-service-dubai` | 0 / 543 / 11.47 | — |
| Mercedes-Benz | `/brands/mercedes-benz-service-dubai` | 45 / 3,476 / 17.06 | 0 / 1 / 7.00 |
| MINI | `/brands/mini-service-dubai` | 0 / 324 / 29.04 | — |
| Pagani | `/brands/pagani-service-dubai` | 0 / 111 / 6.32 | — |
| Rolls-Royce | `/brands/rolls-royce-service-dubai` | 9 / 748 / 10.12 | — |
| ROX | `/brands/rox-service-dubai` | 4 / 413 / 7.75 | 0 / 3 / 4.67 |
| Subaru | `/brands/subaru-service-dubai` | 1 / 398 / 7.34 | — |
| Tesla | `/brands/tesla-service-dubai` | 0 / 114 / 16.46 | — |
| Volkswagen | `/brands/volkswagen-service-dubai` | 1 / 576 / 23.73 | — |
| Volvo | `/brands/volvo-service-dubai` | 3 / 445 / 20.28 | — |

## Reporting cadence

| Timing | Capture and compare | Decision |
| --- | --- | --- |
| Immediately before an approved release | Record a current 28-day Web baseline, prior matching weekdays, the 90-day context where available, and each hub's existing canonical/index status. Save exact dates, search type, filters, reporting completeness and build revision. Record current measurement availability. | Confirm that the baseline and production controls can be compared after release. |
| First complete 7 days following verified publication | Track canonical, robots, hreflang, index status, selected snippets, top internal paths and existing contact interactions. Compare matched weekdays. Check priority hubs and protected related pages first. | Investigate a broken route, wrong locale, missing navigation or contact regression promptly. Treat early search movements as directional. |
| First complete 28 days and subsequent monthly reviews | Compare exact hub pages, query clusters and geographic and device segments. Retain separate brand rows and cohorts by locale. Read UAE × device only where supplied by a report containing both dimensions. | Review 4–10 positions for snippet/landing alignment, 11–20 for relevant coverage and internal discovery, and 21–40 for intent and existing ownership before expanding scope. |
| Around 90 days | Compare like-for-like windows while annotating campaign, seasonality, reporting gaps, index movement and workshop availability. Read contact intentions and qualified outcomes alongside traffic. | Retain changes supported by sustained relevance and enquiries, and record individual follow-ups for low-volume or inconclusive brands. |

Use click/impression counts with CTR and average position. Track DIGI-TEC-branded, make-plus-service, model or system, and relevant generic queries individually. Preserve unavailable, suppressed and zero-observed states. Impressions count appearances and can include repeated searches. Use joined query-page data for attribution and workshop decisions for capability. Compare the exact Mercedes symptom URLs, existing specialist model routes, `/tuning` and its historical alias as controls. Validate the historic 2 November spike, above-expected brake and handbrake CTR, and the small Arabic page denominators before attributing changes or using them as targets. Report any sensitivity comparison beside the full-window result. [L2 opportunities](../L2/15-search-console-priority-register.csv) · [L3 measurement plan](../L3/14-performance-measurement-plan.md)

## Engagement and workshop enquiries

- Where GA4 access is authorized, report organic landing sessions and engaged sessions per exact locale path. Define engagement rate as engaged sessions divided by organic landing sessions in that cohort. Track sessions with at least one contact interaction per organic landing session. A session can land on a brand hub and enquire from a service page. Retain landing and interaction-page dimensions where the current data supports both. [Existing Analytics component](../../../src/components/Analytics.tsx)
- Inspect existing `whatsapp_chat_opened`, `whatsapp_draft_opened`, `telephone_link_clicked`, `email_link_clicked` and `directions_clicked` data as distinct actions. Deduplicate overlapping WhatsApp data-layer clicks before reporting a KPI. Use `page_path` and `cta_placement` where reported. Separately count qualified messages or calls, bookings and attended appointments from authorized workshop aggregates. A chat opening, draft or phone tap records intent at that step. [Brand booking form](../../../src/components/BrandBookingForm.tsx) · [WhatsApp tracking](../../../src/lib/whatsapp-tracking.ts)
- Review the rate of qualified enquiries among recorded enquiries and the booking rate among qualified enquiries where denominators are available. Workshop dispositions can distinguish unrelated traffic, outside-market requests and unconfirmed fitment or capability. Keep identifying customer data, VINs, message contents and phone numbers outside SEO reports. Label analytics availability and tool limitations alongside results. [Attribution safeguards](../../../src/lib/contact-attribution.ts)
- Keep authorized Google Business Profile interactions and identifiable AI referral sessions as supporting channels. Interpret traffic spikes or missing referrals with the available attribution evidence. Continue monitoring lower-volume brands and Arabic owners through longer matched windows. [Local and AI review](11-google-maps-and-ai-brand-review.md)
