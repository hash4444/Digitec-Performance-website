# L5 brand-service and symptom implementation plan

L5 is a proposed review of every existing brand-service relationship, its paired routes and the relevant symptom links. Begin from the locally validated L4 revision after separate authorization. The L5 plan records a review batch for all 424 relationships. Publication decisions remain governed by the existing canonical and noindex policies and operation-level workshop evidence. [L2 relationship matrix](../L2/09-brand-service-component-symptom-matrix.csv) · [L2 canonical ownership](../L2/11-canonical-url-ownership.csv) · [L4 capability review](09-workshop-capability-review.csv)

## Existing scope reconciliation

The L2 matrix has 424 rows with `record_kind=brand-service`, 424 distinct English owners and 424 distinct Arabic counterparts. Matching exact canonical URLs to the L2 ownership inventory yields 410 English and 410 Arabic routes in the `brand-service` family. Fourteen Mercedes service pairs sit under `/services/mercedes-…-dubai` and `/ar/services/mercedes-…-dubai` in the existing service family. Together they account for **848 paths**. The ROX 01 soft-close installation pair is the single asymmetric case. The English route is indexable, and the Arabic route is valid with noindex. There are 300 indexable pairs and 123 pairs with noindex in both locales. Keep the original directives for both kinds of owner. [L2 inventory criteria](../L2/02-existing-data-architecture.md) · [L2 canonical ownership](../L2/11-canonical-url-ownership.csv)

| Batch | Mutually exclusive L2 relationship group | EN / AR paths | EN / AR indexable | EN / AR noindex |
| --- | --- | ---: | ---: | ---: |
| L5.1 | Mercedes-Benz's 14 established commercial service pairs | 14 / 14 | 14 / 14 | 0 / 0 |
| L5.2 | Other brands' brakes, transmission, suspension and steering | 134 / 134 | 79 / 79 | 55 / 55 |
| L5.3 | Other brands' diagnostic, AC, electrical, battery and ROX installation owners | 122 / 122 | 102 / 101 | 20 / 21 |
| L5.4 | Other brands' scheduled engine oil, mechanical, exhaust and fuel-system work | 106 / 106 | 78 / 78 | 28 / 28 |
| L5.5 | Other brands' body and tyre service pairs | 48 / 48 | 28 / 28 | 20 / 20 |
| **Total** | **424 relationship pairs** | **424 / 424** | **301 / 300** | **123 / 124** |

Assign each row by its L2 relationship ID. Apply the Mercedes-Benz brand test first, then use the service ID to select its group. Review every row. Record whether to retain the current wording, refine the existing owner or defer a change pending operational evidence. Work within existing valid canonical routes and their original language relationships. Keep the distinct functions of the brand hub, commercial service, model page and educational symptom guide in the review notes. [L2 brand register](../L2/04-master-brand-register.csv) · [L3 service links](../L3/07-brand-service-internal-links.csv)

## Where to start inside the batches

| Batch | Priority route and intent decisions |
| --- | --- |
| L5.1 · Protected Mercedes service owners | Review existing diagnostics, transmission, electrical, suspension and braking with the established Mercedes symptom archive as educational context. Preserve the separate COMAND and audio-upgrade ownership and the GAD tuning ecosystem. Review the established Mercedes oil variants individually. Preserve routes, observed entry points, editorial ownership, and the current contact behavior. |
| L5.2 · Drivetrain, brakes and suspension | Review the BMW, Porsche, Range Rover and Land Rover route sets first, alongside brake and parking-brake patterns. Use fitted PDK, transfer-case, air-suspension and other system distinctions from L2. Differentiate assessment, fluid service, adaptation, internal repair and rebuild. Check conventional cable and electronic parking-brake symptoms separately. |
| L5.3 · Diagnostics, infotainment and comfort | Prioritize head-unit black screens, restarts and touch faults, vehicle-specific COMAND/MBUX and Cadillac CUE/SRX/XTS enquiries, and diagnostic access. Keep existing English-only infotainment owners and documented language routing. Review relevant contextual links to those owners within the applicable locale policy. Verify battery, camera, display, HVAC and coding scope by vehicle. Review ROX door fault diagnosis and installation as distinct operations. |
| L5.4 · Maintenance and mechanical | Separate scheduled maintenance from a single oil service. Review exhaust repair intent separately from upgrades and tuning. Qualify ROX 01 oil work as range-extender engine work and identify the fitted combustion engine on an eligible hybrid. Keep battery-electric vehicles out of combustion-only offers. Check symptoms such as coolant loss and overheating against fitment and documented workshop scope. |
| L5.5 · Body and tyres | Use exact existing owners for paint/body and wheel or tyre symptoms. Distinguish inspection, consumables and approved repairs. Review exotic structural and carbon work separately with the workshop before any public capability claim. |

### Historic evidence to validate

The 28-day Queries worksheet independently recorded **0 / 477** for `head unit repairing dubai` at position **36.07**, **0 / 276** for `cadillac cue screen replacement in dubai` at **27.10**, **0 / 254** for `command unit repairing dubai` at **30.94**, **0 / 112** for `transmission repair dubai` at **8.54**, **0 / 133** for `car suspension repair` at **15.06**, and **0 / 219** for `oil change dubai` at **15.16**. The handbrake query recorded **16 / 19** at **6.42**. Treat its CTR and the high brake CTR as validation items. Query filters or a joined report must confirm any measured relationship to a particular owner. [Search Console priority register](../L2/15-search-console-priority-register.csv)

The 28-day Pages worksheet separately showed the following exact commercial URLs. Numbers are clicks / impressions at exported average position. The first five are existing brand-service pages. The Cadillac CUE page is an adjacent existing service owner and serves as a control for the brand-service review.

| Exact Pages observation | Clicks / impressions | Avg. position | Review focus |
| --- | ---: | ---: | --- |
| `/brands/range-rover-service-dubai/suspension-repair` | 0 / 47 | 6.34 | Verify snippet alignment, suspension fitment and symptom links. |
| `/brands/ferrari-service-dubai/brake-repair` | 0 / 40 | 5.75 | Check steel versus carbon-ceramic language and scoped measurement claims. |
| `/brands/bmw-service-dubai/ac-repair` | 0 / 61 | 19.64 | Review vehicle-specific assessment steps and applicable electrical/AC relationships. |
| `/brands/porsche-service-dubai/engine-diagnostics` | 0 / 38 | 22.39 | Review supported assessment by engine or electric platform, and the existing Porsche service paths. |
| `/brands/rox-service-dubai/oil-change` | 4 / 225 | 5.84 | Protect the route and verify generator-engine language and supported scope. |
| `/services/cadillac-cue-screen-repair-dubai` | 2 / 912 | 23.29 | Preserve the CUE owner and review its specific screen, digitizer and fitment evidence. |

## Evidence and validation before release review

1. Snapshot every existing owner, language counterpart, index state, sitemap membership, heading, metadata, initial HTML, CTA destination and relevant structured data. Record the L4 revision, route manifest and current Search Console evidence, using the exact query and page dimensions separately.
2. For each relationship, record the actual symptom, relevant component and fitted system, applicable model/years, supported inspection or service operation, and approved existing destination. Require evidence for VIN and market fitment and technical access where relevant. Mark availability and specialist referral decisions explicitly. [L2 manufacturer systems](../L2/07-manufacturer-system-register.csv) · [L2 symptoms](../L2/08-master-symptom-register.csv) · [L3 scope decisions](../L3/08-workshop-capability-approval-register.csv)
3. Author natural paired copy where the reviewed owner needs a change. Validate cross-links to eligible existing brand, service, model, symptom and program owners. Preserve the allowed routes for Mercedes, Cadillac CUE, legacy tuning, special model guides and all existing names. Leave the local audit record for any existing noindex page under review.
4. Compare route, canonical, robots, hreflang, sitemap and initial-HTML behavior across all 848 paths and the protected remainder. Check representative desktop/mobile and Arabic RTL rendering, language selector, existing phone/WhatsApp actions, structured data and link destinations. Repeat the release build and existing regressions. Record workshop and native Arabic review before any separately authorized release. [L4 regression report](13-regression-and-validation-report.md) · [L4 Arabic review](10-arabic-brand-seo-review.md)

L4 delivers this plan and the source reconciliation. L5 implementation awaits separate authorization.
