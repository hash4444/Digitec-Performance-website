# L1.2 Readiness for the master SEO registry

Local stabilization passed 1,861 HTTP checks and all 1,256 existing routes retained their ownership. L2 implementation awaits the owner’s stabilization review and explicit approval. The deployment-matching source and protected-route baseline provide a starting point for L2. Production routing and the outstanding evidence below determine release sequencing.

## Release gates

| Gate | Decision or evidence needed | Effect on L2 |
| --- | --- | --- |
| L1.2 approval | Review [the local routing resolution](03-routing-resolution.md), [claim corrections](05-unsupported-brand-corrections.md), [compatibility corrections](06-vehicle-compatibility-corrections.md) and [regression results](07-regression-report.md). | Required before any master registry implementation. |
| Production HTTP routing | Approve a separate Cloudflare activation, identify which active redirect and Worker rules already own matching paths, rehearse on the actual hosting path, and verify the [response matrix](04-url-response-matrix.csv) on the public domain after activation. | A stable production routing record lowers risk when L2 starts consuming shared route and eligibility data. |
| Mercedes oil-change canonical evidence | Obtain current Search Console stored and live tests for exact EN and AR slash and slashless paths, record Google-selected and declared canonical, and compare page/query history. | Keep the current URL ownership and response behavior. A later ownership change requires explicit evidence and approval. |
| Workshop capability sign-off | Confirm the 38 approved makes, fitted powertrain eligibility, model/generation support, service scope and exclusions, licensed diagnostics/software access, high-voltage boundaries, component rebuild/referral policy and tuning claims. | Required for expanding coverage or asserting capability. Existing scoped wording is the safe source boundary. |
| Local business facts | Sign the [business information proposal](08-google-maps-owner-verification.md), including storefront name and address, verified direction target, entrance, hours, appointment policy and service areas. | Required before registry fields feed public local entities, directions, hours or Business Profile changes. |
| Measurement | The 4 December L1.1 supplement establishes the latest available 7-day, 28-day and three-month search baselines. Capture fresh post-release HTTP and indexing evidence, current URL Inspection and joined Search Console slices, GA4 verified conversions, and the Business Profile export. | Align L2 opportunity decisions with measured destinations and preserve existing signals. |

## Recommended transition

Carry forward the current canonical route manifest, explicit aliases, withdrawn route list, established entity IDs and the L1.1 relationship evidence as the starting data. Build new eligibility records only after L2 approval. Require exact vehicle and fitted system for commercial eligibility, preserve contextual educational links, and make owner evidence and review date explicit. The first L2 pilot can use existing URLs and a narrow set of confirmed services after the release gates relevant to those claims clear.

Production activation and rollback steps are in the [deployment runbook](09-production-deployment-runbook.md).
