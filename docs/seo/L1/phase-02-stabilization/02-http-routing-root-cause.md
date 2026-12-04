# HTTP routing root cause

**Production still returns homepage HTML with HTTP 200 for the historical tuning URL, unknown URLs and retired brand pages.** The application can change browser navigation after JavaScript loads. The correct HTTP status and initial document require a host or edge response before the React app runs.

## Public evidence

Fresh GET without following redirects on 4 December 2026, 15:19–15:23 GST. Redirect probes used `utm_source=l12-check` where indicated. The full L1.1 sample covered 553 homepage fallbacks. See [the L1.1 technical architecture audit](../../../../../Digitec-Performance-website-latest/docs/seo/L1/phase-01-audit/02-technical-architecture-audit.md) and [L1.2 response matrix](04-url-response-matrix.csv).

| Request | Live initial response | Evidence |
| --- | --- | --- |
| `/services/performance-tuning-dubai/?utm_source=l12-check` | 200 | English homepage title and root canonical. No Location header. |
| `/seo-l12-unknown-20261204` | 200 | Same homepage title and canonical. |
| `/brands/nissan-service-dubai` | 200 | Same homepage title and canonical for a documented permanent removal. |
| `/services/mercedes-repair-dubai?utm_source=l12-check` | 301 | Direct Location to the Mercedes hub with the query intact. |
| `/brands/mercedes-benz-service-dubai/oil-change/?utm_source=l12-check` | 308 | Direct Location to the Mercedes oil service with the query intact. |
| Exact English and Arabic Mercedes oil service URLs, with and without trailing slash | 200 on all four | Each locale shows its actual oil page and declares its own slashless canonical. |
| `/_worker.js` and `/_redirects` | 200 | The public response returned Worker JavaScript and the static redirect file as downloadable bodies. |
| Published `dubai-performance-art.lovable.app` address at the synthetic unknown path | 301 | Redirect to the same path on the custom domain. This path rebinding gives no independent authenticated origin view. |

Public headers identify Cloudflare. Repository records from the 21 October oil-alias activation document proxied apex and www CNAMEs pointed to the Lovable project, three ordered Single Redirects, and no attached zone Worker at that time. The current public probe confirms two of the exact Rules behaviors and cannot establish the complete active rule order, Worker routes, or origin settings. The `.openai/hosting.json` static `dist` configuration belongs to a separate publishing target recorded in the repository. Treat it as supporting context for the mirror. [Prior oil activation record](../../mercedes-oil-alias-redirect-2026-10-21.md), [Lovable custom domains](https://docs.lovable.dev/features/custom-domain)

## Where the issue occurs

| Layer | Baseline behavior at `cadfaf6` | Responsibility |
| --- | --- | --- |
| Build and prerender | The production manifest emits route-specific HTML, sitemap and localized error documents. Fresh live sitemap and entry bundle match this baseline. | Source proved ready for valid routes. The actual origin must serve the route document from the matching release. |
| Static host | Public requests for the checked invalid, retired and historical tuning paths return the homepage with 200. Edge artifact URLs supply files as static bodies. | An effective Worker or equivalent host configuration must handle the request before this fallback. The exact current activation state requires owner access. |
| Exact live edge Rules | A subset of known redirects already returns a direct 301 or 308 and retains the query. | Preserve the working Rules and verify their conditions and order with the owner. Earlier Rules can terminate requests before they reach the Worker. [Cloudflare redirect behavior](https://developers.cloudflare.com/rules/url-forwarding/), [Ruleset phases](https://developers.cloudflare.com/ruleset-engine/reference/phases-list/) |
| Existing Wrangler entry | `cloudflare/wrangler.production-seo.jsonc` points to `cloudflare/production-seo-router.js`. It previously ran scoped Porsche, Mercedes, tyre and protection adapters before the response guard. The guard then forwarded other known aliases to the origin and lacked explicit 410 handling. | Source defect. A previously unhandled exact alias such as `/about-us` could still receive a 200 fallback even with that baseline entry active. Retired known paths would receive a generic 404 through that guard. |
| Generated static Worker | `scripts/generate-hosting-rules.mjs` produced a separate runtime with broad redirects, broad retired-brand prefixes and separate normalization logic. The generic CSV also included ten literal `:slug` placeholders from React patterns. | Source defect. Local tests for the static artifact and Wrangler entry exercised different policies. Its unconditional slash normalization would also override the still-open Mercedes oil canonical decision. |
| Browser router | `src/App.tsx` uses React Router and finite route manifests. `LegacyRedirectHandler` handled frontend normalization and used broad WordPress and feed redirects. | React navigation could move the browser to a valid URL after the original 200. It could also turn a server error into a hydrated visit to a general destination for an unknown WordPress-like path. |

Production has two distinct prerequisites. First, activate and verify one tested request policy on the live path. Second, ensure that policy gets the matching prerendered application and assets for valid requests. Routing tests in an isolated branch prove the policy logic when it receives a request. They cannot establish how a live proxy, Rules phase, cache, Worker route or origin handles an actual request. [Cloudflare Worker Routes](https://developers.cloudflare.com/workers/configuration/routing/routes/), [Google Search Central HTTP redirects](https://developers.google.com/search/docs/crawling-indexing/301-redirects)
