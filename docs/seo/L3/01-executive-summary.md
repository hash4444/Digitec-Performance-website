# L3 service-page SEO optimization

L3 is a local review candidate on `feat/seo-l3-service-optimization`, based on the approved L2 registry commit `50311971768ef9ca8f85ca46ea86ff82f7cc6f52`. It adds service-specific initial HTML to existing pages. Production publication and L4 remain separate review decisions.

## Implementation coverage

| Measure | Result |
| --- | ---: |
| Service destinations reconciled | 43, including 37 core services, 3 local destinations, 2 programs and 1 ROX installation owner |
| Existing English and Arabic pages optimized | 43 English and 39 Arabic, including all 33 core Arabic counterparts |
| Metadata and H1 changes | 83 fields on 50 pages, comprising 24 titles, 50 descriptions and 9 H1s |
| Audited service terms and normalized intent clusters reviewed | 164 and 915 |
| Component, symptom and manufacturer-system associations | 142, 120 and 25, counted once per service owner across languages |
| Contextual links | 135 reviewed placements, including 62 new source-to-destination pairs |
| Workshop approval questions | 34 questions consolidate all 927 L2 source records |

The service pages now explain what to report, what the workshop can initially assess and which fitted equipment or findings determine the next step. Related pages are linked from initial HTML in the matching language. The general service renderer uses a neutral brand-directory link where it previously displayed a broad all-brand grid. Existing specialist navigation, content and conversion destinations remain available. [Service inventory](02-service-page-inventory.csv) · [Metadata comparison](03-metadata-before-after.csv) · [Batch report](12-implementation-batch-report.md)

## Search opportunities addressed

- **Infotainment.** The general head-unit page addresses black screens, restarts, connection issues and audio faults while keeping Cadillac CUE replacement and Mercedes audio upgrades on their existing owners. The December 28-day Queries export recorded 477 impressions and zero clicks for the head-unit term, 276 for CUE replacement, 234 for the SRX term, 189 for the XTS term and 254 for the COMAND term.
- **Drivetrain and braking.** Transmission pages distinguish jerking, slipping and delayed engagement and route appropriate readers to existing manufacturer and symptom guides. Brake copy distinguishes inspection, hydraulic and friction concerns, handbrakes and electronic parking brakes. Unusually high brake and handbrake CTR remains a validation item.
- **Maintenance and repair.** Scheduled servicing and oil change retain separate owners. Suspension, engine, fuel, AC, exhaust and electrical pages clarify component relationships and scope. Paint protection, PPF, ceramic coating and paint correction remain distinct.

Query observations and independently aggregated Pages metrics remain in their original grains. Suggested page assignments are editorial, and impressions measure exposure during the exported window. [Keyword coverage](04-service-keyword-coverage.csv) · [Measurement plan](14-performance-measurement-plan.md)

## Review gates

The questionnaire separates diagnostic, repair, replacement, rebuilding, programming, in-house and referral decisions. Cadillac CUE replacement, Mercedes audio upgrades and Bentley camera installation retain only their historically confirmed availability and fitment limits. Generic legacy claims were narrowed for engine rebuilding, brake-caliper rebuilding, torque converter work and DPF servicing. Performance exhaust enquiries stay distinct from the exhaust-fault page. [Workshop approval register](08-workshop-capability-approval-register.csv)

All 43 destination mappings are ready for Google Business Profile review. Actual service categories, operator/partner scope and profile settings still require account-owner validation. New Arabic terminology awaits native editorial review. Service answers, limitations and internal links are present in initial HTML for AI/search retrieval, with the established schema identifiers and provider relationships. [Maps alignment](10-google-maps-service-alignment.csv) · [Arabic review](09-arabic-seo-review.md) · [AI content review](11-ai-search-content-review.md)

The full comparison covers all 1,256 valid routes and protects the 1,005 sitemap entries, 251 valid noindex routes, existing enquiry destinations and the English and Arabic homepages. The planned L4 review starts with high-exposure BMW, Porsche, Range Rover and Land Rover hubs, then continues across all 38 approved identities. [Validation report](13-regression-and-validation-report.md) · [L4 plan](15-l4-brand-page-implementation-plan.md)

The authored service variants live under `src/data/service-optimization/`. The shared service renderer, targeted brand-service opt-ins and dedicated owner pages consume the new content. L2's registry remains the source for route, fitment and relationship validation. [Editorial loading](../../../src/components/ServiceEditorialBoundary.tsx) · [Visible HTML renderer](../../../src/components/ServiceOptimizationContent.tsx) · [Validation harness](../../../scripts/verify-seo-l3.py)
