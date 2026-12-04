# L6 regression and validation report

L6 uses the isolated branch `feat/seo-l6-local-ai-discovery` from the verified L5 checkpoint `161ec5f8ae9d07c19192a4770f371b16a527fb42`. The completed L5 source was committed locally after its successful build and L5 regression. GitHub main was verified at `73e84a6e1fc8abcd4d7f189ca134923d5c1a4388`. That source history contains the L1.2 preparation commit. It does not contain the local L2–L6 development commits.

macOS made two shared Git metadata files unreadable during setup. They were restored from the verified local branch pointer and known main ref while retaining the original placeholders. The worktree's ordinary Git checkout then failed during reset. The new worktree was materialized from the clean, exact L5 tracked files and index, and Git showed no staged or baseline working-tree differences before L6 edits. The original worktrees were preserved. Git status showed the expected L6 files and an empty staged diff. A conventional object-backed whitespace diff exited with SIGBUS. A direct L5-to-L6 file comparison passed whitespace checks on all nine changed tracked files.

## Production observation

Anonymous public HTTP responses shared the deployment family `psr2.e7ad6945-a58e-4bcd-bc50-e3f092fdc3ab` and served `/assets/index-BqkFG-a3.js` for the sampled application pages. The public host did not expose a verifiable Git commit, and the observed JavaScript entry differs from the local L5 build. The reviewed live garage, Volkswagen, BMW transmission and Cadillac electrical pages lack the corresponding local L3–L5 editorial markers. The historical tuning alias returned a homepage canonical with HTTP 200. These observations verify a difference in published behavior, with release plumbing left to a separate owner decision. [Public HTTP evidence](../../../release-qa.local/l6/production-observations.json)

## Build, route and identity checks

| Check | Result |
| --- | --- |
| TypeScript and complete production-style local build | Passed. 1,256 application routes prerendered. |
| Routes and SEO controls | Exact L5 route manifest, 1,005 identical sitemap entries, 251 noindex policies and identical robots.txt. Canonical URLs, hreflang, language and robots metadata match on every route. |
| Static HTML | Two About documents changed. The other 1,254 documents match L5 after normalizing shared entry JS and CSS filenames. This includes the homepages, both directories, L3 services, L4 hubs, L5 brand-service content and specialist pages. |
| Shared identity | One of each stable organization, business and website ID per HTML document. Their complete nodes match L5 on all routes. Existing Service providers reference the same workshop. |
| About schema | The two existing AboutPage nodes have the multi-brand description and two same-language significant links that also appear in the document. No commercial offer, partner, review, hours or coordinate claims were added. |
| User contact and analytics | The prior phone, WhatsApp, map, email and form destinations and placement attributes match. The existing contact-attribution validator passed. |
| Discovery | All 45 original links retained. The 17 added links are existing indexable canonical URLs. The full directory has 62 unique valid links. |
| Assistant and private data | Existing four tools and 44 published catalogue URLs verified, including the in-process Supabase REST and MCP JSON-RPC routes. Positive enquiry drafts use the same public number and can carry reviewed catalogue labels. Arbitrary private notes and unsupported scope cannot enter the drafts. No research data or approval records were found in browser JS. |

The integrated release build also passed the routing, SEO, query release, PPF, paint correction, protection, oil, suspension, transmission, social metadata, and discovery checks. The separate master SEO, BMW hub, tuning and tuning-model checks passed. The 21-step release wrapper and standalone paint-care cluster checks also passed. The paint audit inspected 19 relevant pages, 90 local images, and 14 permanent aliases. The historical Porsche P2 validator lacks `outputs/porsche-p2-2026-11-04/baseline/rendered.json`. R1 and R11 lack `outputs/r1/baseline/routes.json` and `outputs/r11/baseline/routes.json`. Current Porsche and Land Rover-family routes passed local checks against the accepted L5 output. [Build log](../../../release-qa.local/l6/build.log) · [Static regression](../../../release-qa.local/l6/regression.json) · [Assistant checks](../../../release-qa.local/l6/assistant.log)

## Browser results and performance

All 16 route and viewport checks passed, covering both About pages at 390 px and 1,440 px and 12 protected mobile service, brand, brand-service and specialist routes. All four English and Arabic homepage screenshot pairs were pixel-identical. There were zero runtime or hydration errors and 84 blocked external or mutation requests. The browser uses only local previews and blocks third-party and mutation requests. Website tests do not submit enquiries. The structured data, visible links, canonical and contact controls are compared before and after hydration. [Browser evidence](../../../release-qa.local/l6/browser/browser-regression.json) · [Arabic About mobile](../../../release-qa.local/l6/browser/candidate-about-ar-390.png) · [English About desktop](../../../release-qa.local/l6/browser/candidate-about-en-1440.png)

| Compressed build output | L5 gzip bytes | L6 gzip bytes | Change |
| --- | ---: | ---: | ---: |
| Shared entry JS and CSS | 191,047 | 191,297 | +250 |
| About JS | 9,064 | 9,341 | +277 |
| All emitted JS and CSS | 1,273,842 | 1,274,389 | +547 |

The build reports 263 JS/CSS artifacts before and after. These are local build artifact sizes. Production timings and field Core Web Vitals require a separate measurement window.

## Reproduce from L6

```sh
npm run typecheck
npm run build
node --input-type=module -e "import('./dist-server/entry-server.js').then(m=>process.stdout.write(JSON.stringify(m.getPublicRoutes())))" > release-qa.local/l6/routes.json
python3 scripts/verify-seo-l6.py \
  --baseline ../Digitec-Performance-L5/dist --candidate dist \
  --baseline-routes ../Digitec-Performance-L5/release-qa.local/l5/routes.json \
  --candidate-routes release-qa.local/l6/routes.json \
  --output release-qa.local/l6/regression.json
node scripts/validate-assistant-facing.mjs
node scripts/test-seo-l6-browser.cjs
```
