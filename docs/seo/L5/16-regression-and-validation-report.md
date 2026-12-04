# L5 regression and validation report

The accepted L4 implementation was committed locally as `3832dd0cd7296e6575ebd4e52f255deef347bc5d`, rebuilt, and verified against the prior approved L4 route and browser evidence. L5 comparisons use that rebuilt exact route baseline and its local static output. [L4 baseline verification](../../../../Digitec-Performance-L4/release-qa.local/l5-baseline/verification.log) · [L5 static verification](../../../release-qa.local/l5/route-verification.log) · [L5 browser evidence](../../../release-qa.local/l5/browser/browser-regression.json)

## Route, content and safety checks

| Check | Result |
| --- | --- |
| Route, sitemap and robots | 1,256 routes, 1,005 byte-identical sitemap entries and 251 matching noindex policies. The stable route manifests and robots.txt match. |
| Brand-service scope | 424 relationships, 848 localized paths. Of these, 340 changed and 508 matched normalized L4 HTML. |
| Protected pages outside scope | All 408 matched normalized L4 HTML, including both homepages, L3 service owners, the 76 L4 hubs, both directories and specialist routes. |
| Protected pages within scope | All 28 Mercedes service pages and both ROX soft-close installation pages matched normalized L4 HTML. |
| Metadata and identity | One primary H1 for each of the 848 scoped pages. Canonicals, hreflang, locale, indexability, entity IDs, roles and providers match the baseline. |
| Contact and booking | Existing phone, WhatsApp, maps, forms and placement attributes are identical. Browser requests capable of sending data were blocked. |
| Authored copy | All 192 authored blocks are visible in initial HTML. All 204 authored links lead to existing, indexable, same-language canonical destinations. Referenced fragments exist. |
| Fitment and pending claims | L2 guards enforce incompatible powertrains and transmission types, unsupported brands and unconfirmed high-voltage operations. The candidate retains no Tesla combustion service URLs and uses preliminary enquiry scope on 68 rare-marque pages. No new commercial offers or workshop capability grants were added. |
| Structured data | IDs, types and offers were compared to L4. Scope and FAQ changes reflect visible content. Browser captures matched initial and hydrated JSON-LD. |
| Duplication | Initial-HTML similarity measured on all 848 paths. No exact or high-similarity L5-authored content pairs. The report records inherited repetition and intentionally shared assessment wording. |

Normalized comparisons strip differences in the shared entry asset filenames. The development build initially shifted generated accordion IDs on otherwise unchanged pages. Reusing an existing JSX slot preserved those IDs in the final build, so no ID allowance was required. Current Porsche PDK, Ferrari brakes, BMW transmission and Land Rover-family service changes are included in the 848 audited owners and representative rendered evidence. Adjacent model, specialist and symptom routes remain protected. [Content similarity review](13-content-quality-and-similarity-review.md) · [Compatibility register](12-powertrain-and-compatibility-review.csv)

## Browser and visual checks

Chromium exercised 203 mobile pages at 390 px, including all 192 authored paths plus 11 protected or scope-only samples. It exercised 23 pages at 1,440 px. All 226 checks passed for hydration, visible sections, language direction, contact links, form attributes, metadata and layout. All four English and Arabic homepage screenshot pairs were pixel-identical. The local harness blocked 810 third-party or mutating requests. No enquiries were sent. [Browser evidence](../../../release-qa.local/l5/browser/browser-regression.json) · [BMW transmission, mobile](../../../release-qa.local/l5/browser/brands-bmw-service-dubai-transmission-repair-390.png) · [Cadillac electrical, mobile](../../../release-qa.local/l5/browser/brands-cadillac-service-dubai-electrical-repair-390.png)

The L3 compatibility run passed 82 mobile checks, 10 desktop checks and four homepage screenshot comparisons. The L4 compatibility run passed 78 mobile, 20 desktop and four homepage comparisons. The L5 static comparison covers every valid localized owner, including the as-rendered contents of retained noindex routes.

## Local performance

These are compressed build artifacts and uncompressed decoded bytes from loopback testing. No production timings or field Web Vitals were measured.

| Artifact | L4 gzip bytes | L5 gzip bytes | Difference |
| --- | ---: | ---: | ---: |
| Shared entry JS | 152,773 | 152,791 | +18 |
| Shared entry CSS | 38,256 | 38,256 | 0 |
| Brand-service template JS | 90,019 | 96,219 | +6,200 |
| All emitted JS and CSS | 1,173,719 | 1,273,842 | +100,123 |

The 96 lazy owner modules range from 671 to 1,582 gzip bytes. An authored page requests only its own module. The files contain public locale copy. Raw queries, L2 bulk research and workshop decision metadata stay in offline files. The full emitted total includes all modules on disk.

Across 18 representative routes at both widths, local asset measurements showed 0–1 extra JavaScript requests, 26,094–29,412 additional decoded JS bytes and unchanged CSS. The median JS increase was 27,651 bytes. Initial HTML changed by −25,922 to +1,575 bytes in that sample, with a median of +974 bytes. For BMW transmission on mobile, the JavaScript request count increased from 26 to 27 and initial HTML grew from 62,568 to 63,906 bytes. For the preliminary Bugatti suspension route, HTML fell from 64,163 to 38,241 bytes and the JS request count was unchanged. Across all 192 authored pages, the median per-page initial HTML increase was approximately 1,122 bytes. [Measured browser evidence](../../../release-qa.local/l5/browser/browser-regression.json)

## Existing validators and archived fixtures

- TypeScript, the complete client/server build, prerender, local routing, SEO validation, query release, contact attribution, paint/protection, oil, suspension, transmission, social metadata, AI discovery and Mercedes evidence checks passed. Master SEO, BMW hub, tuning and tuning-model validators also passed. [Build log](../../../release-qa.local/l5/build.log)
- The 21-step local release wrapper and paint-care cluster passed. The paint audit inspected 19 relevant pages, 90 images and 14 permanent aliases. [Release wrapper](../../../release-qa.local/l5/release-wrapper.log) · [Paint checks](../../../release-qa.local/l5/paint-cluster.log)
- The archived Porsche P2 validator stops before assertions because `outputs/porsche-p2-2026-11-04/baseline/rendered.json` is missing. R1 and R11 lack their original `outputs/r1/baseline/routes.json` and `outputs/r11/baseline/routes.json`. Local L4/L5 route comparisons and browser checks supply independent evidence for current Porsche and the Land Rover family.
- Existing Vite large-chunk and React `fetchPriority` warnings still appear. The browser checks recorded zero runtime or hydration errors.

## Reproduction

Run from the L5 worktree with the rebuilt L4 baseline present.

```sh
node scripts/prepare-seo-l5-inventory.mjs
npm run typecheck
npm run build
node --input-type=module -e "import('./dist-server/entry-server.js').then(m=>process.stdout.write(JSON.stringify(m.getPublicRoutes())))" > release-qa.local/l5/routes.json
python3 scripts/verify-seo-l5.py \
  --baseline ../Digitec-Performance-L4/dist --candidate dist \
  --baseline-routes ../Digitec-Performance-L4/release-qa.local/l5-baseline/routes.json \
  --candidate-routes release-qa.local/l5/routes.json \
  --inventory release-qa.local/l5/registry-selection.json \
  --output release-qa.local/l5/rendered-evidence.json
node scripts/test-seo-l3-browser.cjs --phase l5 --baseline-dist ../Digitec-Performance-L4/dist
python3 scripts/report-seo-l5-similarity.py
```
