# L4 regression and validation report

The L3 comparison uses the retained build for commit `4b943ca87ab80f65e9d93847ff15095e174d6cdc`. Local L4 candidate checks were run on 4 December 2026 in Dubai. [Rendered verification log](../../../release-qa.local/l4/route-verification.log) · [Browser evidence](../../../release-qa.local/l4/browser/browser-regression.json)

## Route, schema and contact checks

| Check | Result |
| --- | --- |
| Route manifest | 1,256 before and after, identical route data |
| Sitemap | 1,005 canonical URLs, identical XML and membership |
| Noindex | 251 existing policies, matching routes and directives |
| Protected L3 pages | 1,178 compared. No differences after normalizing shared entry JS and CSS filenames |
| L4 scope | 38 English and 38 Arabic hubs plus both directories |
| Titles, descriptions and primary headings | 78 distinct values for each field, one H1 per page |
| Language and linking | Identical canonicals, hreflang and language directions. All 200 authored contextual placements resolve to existing, indexable, same-language destinations, including checked fragments |
| Business entity graph | Existing organization, business and website IDs, entity types and providers preserved. Six unverified catalogs removed from the three preliminary-review marque pairs |
| Contacts and forms | Exact phone, WhatsApp, maps and form destinations and placement attributes preserved |
| Unsupported and incompatible claims | No unsupported-brand links in authored copy. Authored Tesla links avoid engine oil, fuel, exhaust and gearbox service. L2 guards rejected battery-electric combustion work and unapproved high-voltage claims |
| Current specialist routes | Protected Porsche, Mercedes, GAD, brand-service and L3 service outputs matched L3 HTML within the same asset-filename allowance |

The current Porsche evidence spans the two localized hubs and 99 protected URLs containing the Porsche identifier, including model and specialist routes. The hubs retain their existing metadata and contact destinations and show the added PDK, chassis and PCM or Taycan context before and after hydration. The historical `scripts/validate-porsche-p2.mjs` stops before assertions because `outputs/porsche-p2-2026-11-04/baseline/rendered.json` is missing. The older R1 and R11 scripts also lack `outputs/r1/baseline/routes.json` and `outputs/r11/baseline/routes.json`. Current Land Rover, Range Rover and Defender output was checked through the L4 route comparison and rendering on the local preview.

## Browser checks

Chromium checked the initial and hydrated document for all 78 candidate pages at 390 px, plus 20 representative pages at 1,440 px. Tests covered visible editorial content, destinations, canonicals, schema parity, booking links and forms, RTL, overflow and JavaScript errors. There were zero failures. All four EN/AR homepage screenshot pairs were pixel-identical. The harness blocked 318 third-party requests during local QA. [Browser evidence](../../../release-qa.local/l4/browser/browser-regression.json) · [English directory at desktop](../../../release-qa.local/l4/browser/brands-1440.png) · [Arabic directory at mobile](../../../release-qa.local/l4/browser/ar-brands-390.png)

## Build and validators

- TypeScript, the full Vite client and server build and static prerender passed. The integrated site, routing, contact attribution, protection, query, oil, transmission, suspension, social metadata, AI discovery and Mercedes evidence checks passed. [Build log](../../../release-qa.local/l4/build.log)
- The existing master SEO, BMW hub, tuning and tuning model validators passed. BMW's 11 aligned FAQs, model and service links and qualified booking paths passed their pinned contract.
- The 21-step local release wrapper and paint-care cluster passed. The paint audit checked 19 relevant pages, 90 local images and 14 permanent aliases. [Local release log](../../../release-qa.local/l4/release-wrapper.log) · [Paint-care validation](../../../release-qa.local/l4/paint-cluster.log)
- The shared browser harness also passed the L3 compatibility run with 82 mobile, 10 desktop and four matched homepage screenshot comparisons.
- Vite still reports large existing shared chunks, and React emits its existing `fetchPriority` DOM warning during server rendering. The browser reported zero runtime and hydration errors.

## Client performance

Gzip sizes below are build artifact measurements. Browser checks covered load and layout at the tested widths. No field performance or production timings were measured.

| Scope | L3 gzip bytes | L4 gzip bytes | Difference |
| --- | ---: | ---: | ---: |
| Shared entry JS and CSS | 190,999 | 191,029 | +30 |
| Shared brand-hub JS | 68,438 | 70,849 | +2,411 |
| All emitted JS and CSS | 1,101,105 | 1,173,719 | +72,614 |

Each hub loads one of 38 authored brand modules. These modules range from 1,246 to 2,613 gzip bytes and contain the two locale variants for that brand. The L4 capability and source review lives in offline tooling. The new chunks contain neither raw Search Console exports nor the L2 registry. The full asset total includes all lazy modules on disk.

## Reproduce locally

Run from the L4 worktree with the matching L3 build and route manifest present.

```sh
node scripts/prepare-seo-l4-inventory.mjs
npm run typecheck
npm run build
node --input-type=module -e "import('./dist-server/entry-server.js').then(m=>process.stdout.write(JSON.stringify(m.getPublicRoutes())))" > release-qa.local/l4/routes.json
python3 scripts/verify-seo-l4.py \
  --baseline ../Digitec-Performance-L3/dist --candidate dist \
  --baseline-routes ../Digitec-Performance-L3/release-qa.local/l3/routes.json \
  --candidate-routes release-qa.local/l4/routes.json \
  --inventory release-qa.local/l4/registry-selection.json \
  --output release-qa.local/l4/rendered-evidence.json
node scripts/test-seo-l3-browser.cjs --phase l4 --baseline-dist ../Digitec-Performance-L3/dist
```
