# L5 performance and conversion measurement plan

Begin measurement from a separately authorized production release. Record the exact revision, release date and time in Dubai, and the first complete reporting day. Capture a fresh baseline before that release using the same filters and canonical URL sets. The supplied 4 December 2026 workbooks provide historical context. [L5 route inventory](02-brand-service-page-inventory.csv) · [L4 brand measurement plan](../L4/14-brand-performance-measurement-plan.md)

## Search Console baseline

The December exports cover Web search. Keep the four aggregates independent and retain the same date windows in any reproduction. CTR is clicks divided by impressions. Position is an average, weighted by impressions when recomputing from comparable rows. Impressions are search appearances. [L2 Search Console priority register](../L2/15-search-console-priority-register.csv) · [Search Console metrics](https://support.google.com/webmasters/answer/7042828)

| Aggregate | Inclusive dates in 2026 | Clicks | Impressions | CTR | Average position |
| --- | --- | ---: | ---: | ---: | ---: |
| Property, 7 days | 26 Nov–2 Dec | 119 | 17,837 | 0.67% | 17.46 |
| Property, 28 days | 5 Nov–2 Dec | 380 | 57,507 | 0.66% | 16.71 |
| Property, 91 observed days | 3 Sep–2 Dec | 910 | 146,314 | 0.62% | 17.59 |
| UAE country row, 28 days | 5 Nov–2 Dec | 269 | 44,609 | 0.60% | 18.94 |

### Exact landing-page observations

These independently observed URLs come from the Pages worksheet in the 28-day workbook, `digitecme.com-Performance-on-Search-2026-12-04 (1).xlsx`. The adjacent specialist and generic pages are comparison owners. The release manifest determines each URL’s intended indexability. A page observed in a historical export can now have a valid noindex policy. [L4 L5 implementation plan](../L4/15-l5-brand-service-symptom-implementation-plan.md) · [L5 ownership review](10-canonical-ownership-and-cannibalization-review.csv)

| Exact canonical page | Clicks | Impressions | Position | Measure alongside |
| --- | ---: | ---: | ---: | --- |
| `/brands/range-rover-service-dubai/suspension-repair` | 0 | 47 | 6.34 | Range Rover hub, L4 symptom context and generic suspension owner |
| `/brands/ferrari-service-dubai/brake-repair` | 0 | 40 | 5.75 | Brake fitment wording and protected generic brake owner |
| `/brands/bmw-service-dubai/ac-repair` | 0 | 61 | 19.64 | BMW hub, current service and generic AC owner |
| `/brands/porsche-service-dubai/engine-diagnostics` | 0 | 38 | 22.39 | Porsche mechanical, model and specialist symptom owners |
| `/brands/rox-service-dubai/oil-change` | 4 | 225 | 5.84 | Exact generator-engine scope on the current ROX page |
| `/services/cadillac-cue-screen-repair-dubai` | 2 | 912 | 23.29 | Protected English CUE owner alongside brand electrical pages |
| `/services/transmission-repair-dubai` | 3 | 669 | 16.15 | Protected generic owner alongside manufacturer gearbox pages |
| `/services/brake-repair-dubai` | 78 | 773 | 18.90 | Protected generic owner and anomalous CTR review |
| Ten Mercedes symptom owners, summed from exact URL rows | 96 | 10,560 | — | Protected educational cohort |

### Exact query observations

These rows come from the independently aggregated 28-day Queries worksheet. Use them to choose questions for a joint-dimension report. The numbers do not establish which page received the impressions or clicks. [L2 priority register](../L2/15-search-console-priority-register.csv) · [L5 keyword coverage](04-brand-service-keyword-coverage.csv)

| Exact query | Clicks | Impressions | Position |
| --- | ---: | ---: | ---: |
| `head unit repairing dubai` | 0 | 477 | 36.07 |
| `cadillac cue screen replacement in dubai` | 0 | 276 | 27.10 |
| `cadillac srx screen replacement in dubai` | 0 | 234 | 35.79 |
| `cadillac xts touch screen replacement in dubai` | 0 | 189 | 16.69 |
| `command unit repairing dubai` | 0 | 254 | 30.94 |
| `mercedes stereo upgrade in dubai` | 0 | 236 | 18.05 |
| `land rover transmission repair dubai` | 0 | 37 | 12.73 |
| `bmw transmission repair dubai` | 0 | 21 | 9.00 |
| `porsche transmission repair dubai` | 0 | 21 | 12.14 |
| `handbrake repair service` | 16 | 19 | 6.42 |
| `oil change dubai` | 0 | 219 | 15.16 |

Validate the handbrake row, other high-CTR brake terms and the generic brake page with exact date, query, page, UAE, device and search appearance data. Report both the full window and a clearly labelled sensitivity window if one date drives the signal. For joined evidence, use authorized Search Console exports grouped by page and query or inspect Pages with an exact-query filter. Track absent, anonymized and truncated data as unavailable. Separate the all-country cohort from a UAE-only view and request a country and device intersection for UAE mobile. [Search Analytics search dimensions and limits](https://developers.google.com/webmaster-tools/v1/searchanalytics/query)

## Route cohorts and cadence

| Cohort | How to track |
| --- | --- |
| L5 service relationships | Use all 424 IDs with their 848 path owners and group by the L5 batch, manufacturer, service and implementation disposition. Maintain separate EN and AR filters. |
| Search acquisition | Use the 601 existing indexable paths within scope as the search cohort. Split active L5 improvements and preserved pages when comparing direction. |
| Noindex safeguards | Track the 247 existing noindex paths separately for policy and unexpected indexing. In particular, track the English-only indexability of the ROX soft-close installation pair. |
| Protected comparison | Maintain exact owner lists for the two homepages, L3 generic and specialist services, L4 brand hubs and directories, Porsche and Land Rover-family specialist pages, and Mercedes and GAD Motors content. These peers help interpret other site changes. |

| Time relative to approved publication | Measurement |
| --- | --- |
| Before release | Export at least one complete comparable 28-day baseline. Record the property, Web search type, period, country, device, URL set and any existing tracking or index gaps. Capture mobile rendering and page response evidence for the QA sample. |
| First complete 7 days | Validate crawling, canonical and hreflang, index directives and configured contacts on representative EN and AR owners. Inspect logs and confirm usable mobile layouts. Compare equivalent weekdays and annotate reporting lag. |
| First complete 28 days | Compare impressions, clicks, CTR and position for the same route cohorts, UAE and devices. Review joint page/query data for priorities and route ownership conflicts. Compare session and enquiry funnel measures over the same intervals. |
| Around 90 days | Recheck durable trends, with device, locale and brand-service breakout where the sample permits. Note holidays, workshop availability and campaigns that affect comparison. Review operation approvals and any content corrections. |

## Contact signals and business outcomes

Use GA4 organic landing sessions by original canonical locale path as the denominator for the rate of sessions with a contact-intent event. Attribute the action separately to `page_path` and `cta_placement` to distinguish where visitors began and where they clicked. Keep WhatsApp, phone, email and directions separate. Each event measures an interaction. Use `whatsapp_chat_opened` for the current GA4 view and reconcile the legacy `whatsapp_click` data-layer event before counting. Form actions that prepare a WhatsApp message can also emit existing events. Verify implementation against the local code and capture blocked or declined analytics consent as a measurement limitation. [Contact event code](../../../src/components/Analytics.tsx) · [WhatsApp tracking](../../../src/lib/whatsapp-tracking.ts)

Report qualified enquiries, scheduled bookings and attended appointments from de-identified workshop totals. Use qualified enquiries as the denominator for booking rate and scheduled bookings as the denominator for attendance rate. Keep channel-level figures where attribution is available and report the remainder as unknown. Record the source and whether data are complete for each count. Keep personal details, VINs, message text and arbitrary query strings out of SEO and analytics exports. Use synthetic input and intercepted handlers when exercising the local form or contact controls. [Attribution sanitization](../../../src/lib/contact-attribution.ts) · [L5 validation](16-regression-and-validation-report.md)

Track Maps profile actions and identifiable AI referral sessions alongside organic search as separate series. Capture live Maps metrics only with later authorized access. Treat recognizable AI attribution as a lower bound. Save any sampled citation with its question, locale, date, cited page and supporting passage before claiming factual retrieval. [L6 plan](18-l6-google-maps-and-ai-search-implementation-plan.md)
