# L3 regression and validation report

Rebuilt exact L2 commit `50311971768ef9ca8f85ca46ea86ff82f7cc6f52` and the L3 candidate using the same pinned lockfile dependencies. macOS had evicted files from the shared dependency folder. An independent offline lockfile install restored builds without modifying the L2 or audit worktrees. Raw local evidence is in `release-qa.local/l3/`.

## Route and rendered comparisons

| Check | Verified result |
| --- | --- |
| Route manifest | 1,256 identical entries, including family, indexability and `lastmod`. |
| Sitemap, robots and indexability | XML sitemap and robots bytes match. All 1,005 sitemap URLs and 251 valid noindex policies are preserved. |
| Service pages | All 82 expected localized pages render exactly one L3 block in initial HTML and retain a single H1. The assigned title, description, heading, links and Arabic locale are checked. |
| Canonical and language | Preserved exact canonical, hreflang, document language and robots for all 1,256 routes, including Mercedes oil ownership and the existing nonindexing of Arabic ROX. |
| Protected pages | All 1,174 out-of-scope pages match initial HTML after normalizing the rebuilt shared entry asset filename. Includes EN/AR home, brand hubs, model and symptom guides and nonapproved brand-service pages. |
| Contacts and forms | Exact telephone, email and WhatsApp link destinations and CTA attributes match for all 1,256 routes. Form action and method match. No enquiry was submitted. |
| Browser checks | Passed all 82 mobile and 10 sampled desktop service views without overflow, runtime or hydration errors. Initial and hydrated metadata, JSON-LD and enquiry destinations agreed. The harness blocked 303 third-party requests. |
| Homepage design | All four EN/AR mobile and desktop screenshot pairs were byte-identical. The final loopback capture waited for decoded images and the logo transition, paused video and used software rendering to remove an earlier repeat-dependent blend-mode variation. |
| JSON-LD | Stable organization, business and website identifiers. Existing localized service entity IDs and providers match. Verified 25 service pages with descriptive schema changes and no added or changed offer, rating, review or service-area fields. |
| Relationship and publication guards | Every selected service, component, symptom and system resolves to L2; links are to existing indexable same-language routes. New examples carry no additional publication eligibility. |

SSR before-and-after records drive the metadata, inventory, component, symptom and contextual link CSVs. Every planned batch passed the corresponding localized checks in the integrated build. [Batch results](12-implementation-batch-report.md)

## Build and compatibility tests

- `npm run typecheck` and `npm run build` passed. Existing build validators covered SEO, PPF and paint care, accessibility-output checks, contact attribution, booking, oil, suspension, transmission, social metadata, discovery and evidence.
- Focused ESLint checks had zero errors and two Fast Refresh warnings about helpers exported from the component modules.
- Supplemental local checks passed for routing responses, master SEO, BMW hub and tuning. The tuning-model source guard permits only the two exact lines of L3 editorial wiring, verifies the remainder of the original tuning hub source against the unchanged fixture and retains the existing model, package, link and route assertions.
- The archived Porsche P2 validator lacks `outputs/porsche-p2-2026-11-04/baseline/rendered.json`. Current Porsche hub, models and specialist routes passed the independent all-route comparison.

## Performance and client data

Main CSS remains byte-identical. The shared homepage JavaScript entry has a new fingerprint from the rebuilt lazy import references. Its local gzip size is essentially unchanged at 152,501 bytes versus 152,502 before. The four authored content bundles are requested only by their service groups, about 3.4–14.8 kB gzip per group, plus about 1.4 kB for shared dispatch and rendering. Raw Search Console data, the full research registry and approval records are outside the client bundle. Asset sizes use local gzip of build output, independent of network or CDN performance.

## Reproduction

From the L3 worktree, run `node scripts/prepare-seo-l3-inventory.mjs`, `npm run typecheck` and `npm run build`. Export each build's `getPublicRoutes()` from `dist-server/entry-server.js` into a separate JSON file. Run `scripts/verify-seo-l3.py` with the independently built L2 and L3 `dist` folders, their route JSON files and `release-qa.local/l3/registry-selection.json`. Use its clean evidence JSON to generate `02`–`07` via `scripts/export-seo-l3-reports.py` and the retained L1 audit directory. Run `scripts/test-seo-l3-browser.cjs` against those same builds using two loopback servers. The browser harness blocks third-party requests. L3 has no production performance observations.
