# 07 Regression report

**Local verification passed.** The current build and the captured `cadfaf629a45897c5ed29ae84fe37206bd298801` build were evaluated behind separate loopback HTTP listeners. The same hostname, URL and method were passed to `handleRequest` in the production Wrangler entry. The static origin served each generated page and deliberately reproduced the origin's HTTP 200 homepage fallback for missing files. The before column therefore represents a local execution of the old Worker, while the separately labelled historical column records L1.1 public HTTP observations. The current public edge remains unchanged.

## HTTP checks

All **1,861** URL rows passed the independent response checks. The corpus starts with the 1,846-row L1.1 inventory and adds 15 distinct controls. Each redirect required one permanent 308 hop to its known location, followed by 200 with its own expected canonical. Alias and normalization checks also exercised HEAD and encoded, repeated and empty query parameters. Error checks exercised GET and HEAD, preserved 404 versus 410, and required localized 404 H1, no canonical and a `noindex, follow` header. API, functions and CDN fixture responses were passed through. No test made an enquiry or contacted production.

| Decision verified | Local baseline | Local stabilized result |
| --- | --- | --- |
| 1,256 exact valid route URLs and one canonical-page query probe | 1,257 direct 200 | 1,257 direct 200. Every route served its exact generated HTML file, including 251 valid `noindex` routes. |
| 344 exact permanent aliases and 12 alias variants | 201 returned 308, 155 returned 200 | All 356 returned one 308 to the approved route. |
| 17 additional normalized URL variants | Five returned 308, 12 returned 200 | All 17 returned one 308. These cover HTTP/www, uppercase, slash and repeated-slash forms. |
| 194 exact retired URLs and one retired slash variant | 195 returned 404 under the local old response guard | All 195 returned 410 with no canonical and a noindex directive. The sitemap and raw canonical documents contain no links to the retired paths. |
| 12 old broad-pattern examples | All returned 200 | All returned 404. The L1.1 apparent destinations from browser regexes are kept as historical evidence only. |
| 15 unknown, invalid or direct error-document probes | All returned 404 in the local Worker fixture | All returned 404, independent of the origin's successful fallback. |
| Exact EN and AR Mercedes oil-change slash forms | Both returned 308 in the local Worker fixture | Both returned 200 with the existing slashless HTML canonical. Slashless URL and document ownership remain intact pending fresh Search Console evidence. |
| Four static technical resources and three passthrough endpoint fixtures | Four direct 200 and three fixture 404 | Same. Endpoint status reflects the fixture, with CDN/API/function behavior under its own origin control. |

The tested historical tuning path `/services/performance-tuning-dubai/` has a recorded public L1.1 200 homepage response. Both local Worker snapshots redirected it, and the stabilized Worker returned a single 308 to `/tuning` with query intact. This difference demonstrates why build or Worker results alone cannot establish that the public Cloudflare route is active. [Per-URL HTTP and regression matrix](04-url-response-matrix.csv)

## All public documents

| Attribute | Before → after |
| --- | --- |
| Public route identities and status | Same 1,256 paths and local direct 200 responses. 685 English and 571 Arabic. |
| Sitemap | Same 1,005 URLs, identical XML bytes. SHA-256 `d43cb82c56febc927f51e196a990fc44ad11f4f653c3ec5a76e6e4d415eb7470`. |
| Title, H1, canonical, robots, hreflang, locale | All unchanged. The 251 valid noindex paths remained outside the sitemap. |
| Meta description | Four scoped corrections, the English and Arabic BYD and ROX transmission pages. Other descriptions unchanged. |
| Initial text and body markup | 106 pages changed within the About, general service and scoped electrified vehicle corrections. Title, H1 and route ownership stayed stable. |
| Structured data | 1,037 pages changed solely through removal of `inLanguage` from general `Service` objects. Another 36 contain scoped schema content changes. All 1,256 retain the shared `#organization`, `#business` and `#website` IDs and appropriate page-level language. |
| Internal links and conversion CTAs | Raw link lists changed only on both Tesla hubs. 32 route-level CTA lists differed in scoped enquiry text carried in query parameters. The destination host/path and form targets were identical. |
| Unsupported names in visible static content | Scanned all 1,256 output documents. The after set contained zero hits for the 13 unsupported names in the checked Latin and Arabic forms. The rendered offer and link tests also confirmed no new retired targets. |

Across the protected Mercedes hub, model and symptom families, existing 14 Mercedes commercial services and localized counterparts, GAD/model tuning, VRX, and Porsche, BMW, Audi and Ferrari specialist families, the initial body text, markup, canonical metadata, links and CTA snapshots were unchanged. Applicable shared vocabulary normalization is the only protected-family graph change. No new family or route exists. [Scope of brand changes](05-unsupported-brand-corrections.md), [Scope of vehicle and schema changes](06-vehicle-compatibility-corrections.md)

## Homepage and browser verification

The English and Arabic homepage `body` bytes, title, description, H1, canonical, robots, hreflang, schema, link and CTA snapshots all match. The common CSS asset remains `index-D0aJTkHa.css`. The generated global browser entry reference changed from `index-BqkFG-a3.js` to `index-BnqDb-Sx.js`, as expected after implementation changes outside home content. Four English and Arabic screenshots, at 390 × 844 and 1440 × 900, match their before images byte for byte.

Headless Chrome ran 99 positive checks per build. The sample covers 46 routes across all manifest families, including both locales where available. It includes JavaScript-disabled initial HTML and hydrated checks at 390px, and seven hydrated desktop checks at 1440px. The stabilized build's pairs matched on title, description, canonical, H1, robots, hreflang, language and JSON-LD, with zero runtime or hydration errors and zero horizontal overflow. The C63 model tuning page retained its existing interactive anchor behavior. Six additional 404/410 browser checks preserved the status, requested path, localized error heading, noindex and absent canonical after hydration. Analytics, WhatsApp and all other external requests were blocked in these browser runs.

## Repository checks

- `npm run typecheck` and targeted ESLint on all changed application source passed.
- `npm run build` passed the prerender, both hosting adapters, structural SEO, PPF, paint correction, protection, query ownership, attribution, PPF enquiry, oil, suspension, transmission, social metadata, AI discovery and Mercedes evidence checks. Its prerender warning about React's `fetchPriority` property also appears in the baseline build.
- `node scripts/test-routing-response.mjs` passed all 1,256 valid routes, 344 finite aliases, 94 Arabic fallbacks, 99 Mercedes alias cases, 37 negative GET/HEAD pairs and six passthrough cases.
- `npm run validate:master-seo`, `node scripts/validate-bmw-hub.mjs`, `node scripts/validate-tuning.mjs` and `node scripts/validate-tuning-models.mjs` passed. These cover 12 specialist owners, 783 links, 16 tyre redirects, BMW hub relationships, 16 source tuning vehicles, 67 source and 62 public packages, and nine model-tuning pages with 92 links.

The archived standalone Porsche P2 phase-specific validator requires a prior rendered baseline file that is missing in this checkout. The new route-level comparison and sampled browser checks independently verify the current Porsche pages against the deployment-matching baseline.

## Worktree changes

- Edge modules and generated inputs: `cloudflare/digitec-seo-router.js`, `mercedes-seo-router.js`, `production-seo-router.js`, `routing-response-data.js`, `routing-response-guard.js`, `hosting-route-policy.js`.
- Hosting documentation/policy outputs: `docs/seo/http-routing-deployment.md`, `docs/seo/mercedes-permanent-redirects.csv`, `docs/seo/permanent-redirects.csv`.
- Build and regression checks: `scripts/generate-hosting-rules.mjs`, `scripts/test-hosting-rules.mjs`, `scripts/test-production-seo-router.mjs`, `scripts/test-routing-response.mjs`, `scripts/validate-seo.mjs`.
- Client route handling and structured data: `src/components/LegacyRedirectHandler.tsx`, `src/components/RouteBoundary.tsx`, `src/lib/browser-route-policy.ts`, `src/lib/historical-paths.js`, `src/lib/schema.ts`.
- Service compatibility and localized content: `src/data/brandServices.ts`, `src/data/electrifiedServiceCopy.ts`, `src/data/services.ts`, `src/i18n/ar-brands.ts`, `src/i18n/ar-services.ts`, `src/pages/AboutUs.tsx`, `src/pages/BrandPage.tsx`, `src/pages/BrandServicePage.tsx`, `src/pages/ServicePage.tsx`.
- Ten new L1.2 deliverables reside alongside this report. The local change set contains 25 tracked modifications and 13 new files. Generated test report drift and the incidental MCP plugin rebundle were cleaned up.

Current production equivalence after publication, Cloudflare route priority and cached edge responses remain pending separately authorized deployment and direct validation. Preserve the oil-change variants until Search Console supplies current evidence. [Deployment and rollback procedure](09-production-deployment-runbook.md)
