# Service-page performance measurement plan

L3 is a local candidate. Start post-release measurement from a separately approved publication and record the actual production date and verified release revision. Keep the 4 December 2026 Search Console export as historical context, and capture a fresh pre-release export for the same property, queries and exact owners when review permits. The local build date does not define an exposure window. [L2 Search Console priority register](../L2/15-search-console-priority-register.csv) · [L3 service inventory](02-service-page-inventory.csv)

## Verified historic baseline

| Source | Dates | Clicks | Impressions | CTR | Weighted average position |
| --- | --- | ---: | ---: | ---: | ---: |
| Property Web Chart, 7 days | 26 Nov–2 Dec 2026 | 119 | 17,837 | 0.667% | 17.46 |
| Property Web Chart, 28 days | 5 Nov–2 Dec 2026 | 380 | 57,507 | 0.661% | 16.71 |
| Property Web Chart, 91 observed days | 3 Sep–2 Dec 2026 | 910 | 146,314 | 0.622% | 17.59 |
| UAE Countries row, 28 days | 5 Nov–2 Dec 2026 | 269 | 44,609 | 0.60% | 18.94 |

Chart windows overlap. Retain denominators and grain. The December export's 28-day UAE and device rows come from separate tables. To study UAE mobile visibility, retrieve country and device together. Search Console impressions count appearances, and CTR is clicks divided by impressions. Compare exact sources, record the filters and dates, and disclose suppressed or absent rows. [Search Console performance metrics](https://support.google.com/webmasters/answer/7042828)

### Queries observed independently

| Exact Queries term | 28-day clicks / impressions | Average position |
| --- | ---: | ---: |
| `head unit repairing dubai` | 0 / 477 | 36.07 |
| `cadillac cue screen replacement in dubai` | 0 / 276 | 27.10 |
| `cadillac srx screen replacement in dubai` | 0 / 234 | 35.79 |
| `cadillac xts touch screen replacement in dubai` | 0 / 189 | 16.69 |
| `command unit repairing dubai` | 0 / 254 | 30.94 |
| `mercedes stereo upgrade in dubai` | 0 / 236 | 18.05 |
| `mercedes c class audio upgrade in dubai` | 0 / 167 | 6.94 |
| `transmission repair dubai` | 0 / 112 | 8.54 |
| `car suspension repair` | 0 / 133 | 15.06 |
| `oil change dubai` | 0 / 219 | 15.16 |

### Existing page owners observed independently

| Exact Pages owner | 28-day clicks / impressions | Average position |
| --- | ---: | ---: |
| `/services/head-unit-repair-dubai` | 2 / 629 | 23.62 |
| `/services/cadillac-cue-screen-repair-dubai` | 2 / 912 | 23.29 |
| `/services/mercedes-audio-upgrade-dubai` | 2 / 2,083 | 17.50 |
| `/services/transmission-repair-dubai` | 3 / 669 | 16.15 |
| `/services/suspension-repair-dubai` | 1 / 803 | 17.44 |
| `/services/brake-repair-dubai` | 78 / 773 | 18.90 |
| `/services/exhaust-repair-dubai` | 6 / 817 | 13.55 |
| `/services/oil-change-dubai` | 18 / 1,495 | 16.62 |
| `/services/car-service-dubai` | 0 / 389 | 36.10 |

Use the editorial owner to choose which query and route combination to investigate. Obtain a joined export or a query-filtered Pages view before describing observed attribution. Treat related service, symptom guide, brand hub and translated route as separate owners until measured otherwise. Include the ten Mercedes symptom pages, which together recorded 96 clicks and 10,560 impressions in the 28-day Pages cohort, as a protected reference set. Keep the historical tuning alias separate from `/tuning` and compare the established Mercedes oil variants individually. [L2 Search Console priority register](../L2/15-search-console-priority-register.csv) · [L2 canonical ownership](../L2/11-canonical-url-ownership.csv)

The 28-day handbrake query recorded 16 / 19 and the brake inspection query 16 / 17. Review the abrupt 2 November property spike and unusual brake CTR using date, country, device, exact query, exact page and search appearance. Report full and sensitivity views separately if one day materially changes the comparison. [L2 Search Console priority register](../L2/15-search-console-priority-register.csv)

## Cadence and decisions

| When | What to capture | Use |
| --- | --- | --- |
| Immediately before any approved release | Read-only baseline for exact service URLs, English/Arabic pairs, workshop enquiry paths, hydration and existing crawl/index states. Record Search Console property, search type, dates, filters and report timezone. | Confirm the production controls and route-specific baseline. Record contemporaneous changes before interpreting results. |
| Days 1–7 after a verified release | Sample initial HTML, public canonical, language alternates, robots, indexing, link destinations and analytics with legitimate traffic only. Compare 7 complete days with the matching previous weekdays when reporting becomes complete. | Escalate an unexpected canonical, robots or enquiry failure immediately. Treat early impressions and position as directional. |
| First full 28 days | Compare clicks, impressions, CTR and position using exact service URL, route group, UAE filter, device and language cohort. Use joined query-page observations for the priority terms. Track appointment funnel separately. | Compare changes in relevance and business outcomes. Use session- and impression-based denominators consistently. |
| Around 90 days | Recheck against matched prior periods where available. Annotate campaign activity, seasonal demand, material fleet or operating changes, ranking updates and reporting limitations. | Confirm durable service coverage and decide which verified L4 claims or links warrant expansion. |

## Enquiries, Maps and AI referrals

- In GA4, aggregate organic landing sessions by exact locale path and count sessions with one or more existing contact intents, using the current sanitized landing, `page_path` and `cta_placement` fields. Treat `whatsapp_chat_opened`, telephone, email and directions as distinct interactions. The code also emits `whatsapp_click` for the existing data layer, so check overlap before tallying a WhatsApp KPI. A chat open or phone tap measures an action. Count qualified enquiries, bookings and attended appointments separately using the workshop's aggregate records. Keep contact text, VINs, numbers and other identifying details out of exports. [Analytics implementation](../../../src/components/Analytics.tsx) · [Attribution safeguards](../../../src/lib/contact-attribution.ts)
- With authorized account access, capture Google Business Profile website clicks, calls and directions for the single verified Al Quoz profile. Preserve the baseline primary category and approved service names. Recommendations in L3 are proposals for owner review. Profile actions are measured at profile level unless existing attribution establishes a more specific source. [Service alignment](10-google-maps-service-alignment.csv) · [Google Business Profile performance](https://support.google.com/business/answer/9918094)
- Use sanitized `ai_referrer` and landing URL dimensions to observe detectable assistant referrals. For citation checks, log platform, language, date, exact prompt, cited URL and whether the response matches verified workshop scope. Keep independently observed citations separate from click/referral attribution and from conventional Google Search results. [AI search content review](11-ai-search-content-review.md)
