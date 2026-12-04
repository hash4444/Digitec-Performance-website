# L1.2D Final release tests and artifacts

**Local verification passed on 4 December 2026 GST.** Built and tested the exact detached checkout at `73e84a6e1fc8abcd4d7f189ca134923d5c1a4388` before the separate documentation commit. The checkout was clean before building. The verification reused the installed dependency tree without installation. Toolchain used Node 22.15.0, npm 10.9.2 and Wrangler 4.110.0. The bundle and the static archive remain local.

## Preflight rerun after production authorization

- The pinned detached checkout rebuilt and typechecked successfully. All 1,644 packaged static file checksums and five generated routing source/CSV inputs matched the frozen artifact. The build refreshed generated reports and bumped a generated Supabase function import from `0.20.0` to the installed `0.20.1` in the detached build workspace only. The approved commit does not carry that change. Verify the Lovable publish path preserves the existing Supabase deployment before integrating the candidate.
- The origin route suite passed again. The repeat loopback matrix passed all 1,861 rows and preserved 1,256 valid routes, 251 valid noindex routes and identical sitemap bytes for 1,005 URLs. Compiled Worker tests passed again with 16,512 redirect cases, 388 retired cases, four oil forms and 266 passthrough cases. Fresh bundled and no-bundle dry runs produced the same frozen Worker module and matching metadata for its entry, compatibility, observability and bindings. No upload occurred.
- The browser rerun reported 99 positive and six error checks with zero recorded runtime or hydration regressions. A per-viewport SHA-256 check confirmed all four homepage PNGs matched byte for byte after aligning the run-specific filenames. One mobile English sample read the explicit `dir` attribute before the shared hydration effect set it. In 30 paired follow-up visits, both builds showed the same timing behavior, with computed direction correct throughout and explicit direction correct by the 180 ms check.

Rerun evidence is retained locally under `release-qa.local/l12d-authorized/`. The live HTTP and browser checks remain pending provider authentication, rollback verification and activation. [Production release record](../production-verification/01-production-release-record.md)

## Candidate checks

| Check | Result |
| --- | --- |
| Source and generated policy | A five-file exact comparison of regenerated routing sources and CSVs against the candidate commit passed. No generated routing input is missing. Normal test-report and plugin output was confined to the detached build workspace. |
| Type check | `npm run typecheck` exited 0 for the application and Node configurations. |
| Production build | `npm run build` exited 0. Vite, SSR, prerender, hosting and SEO validators passed. It emitted 1,256 routes and the same 1,005 sitemap entries. The React `fetchPriority` warning was also present in the L1.2 baseline. |
| Production build validators | Routing, structural SEO and locale consistency, PPF and paint care, protection, query ownership, contact attribution, PPF enquiry, oil and suspension, transmission, social imagery, AI discovery and Mercedes evidence all passed. |
| Origin response checks | `node scripts/test-routing-response.mjs` passed 1,256 valid routes, 344 exact aliases including 94 locale fallback checks, 99 Mercedes alias probes, 37 negative GET/HEAD paths and six origin passthrough cases. |
| Master SEO and BMW | Master passed 12 owners, 783 links and 16 tyre redirect scenarios. BMW hub validation passed the existing metadata, 11 FAQ answers, 14 commercial links, seven model links and enquiry checks. |
| Tuning and model validators | Both passed. The tuning source records 16 vehicles, 67 source packages, 62 public packages and nine model owners. All nine model pages and 92 links passed. |
| Archived Porsche P2 validator | Could not execute because `outputs/porsche-p2-2026-11-04/baseline/rendered.json` is absent. The failure was ENOENT. The independent before/after routing and rendering comparison below covers the current Porsche hub and its model, component and problem routes. |
| Every-route regression | 1,861 of 1,861 loopback HTTP checks passed against baseline and candidate Worker entries, each on its own static-origin fixture. All 194 exact retired paths returned 410 and approved aliases mapped directly. All 1,256 route IDs, sitemap bytes, title, H1, canonical, locale, hreflang and robots policy remained stable. Existing 251 noindex routes served 200. Four approved BYD/ROX localized descriptions changed. The localized Tesla, BYD and ROX claims and general Service vocabulary changes match the accepted scope. |
| Protected content and enquiry | Mercedes hub, service, model and symptom routes, GAD/VRX, Porsche, BMW, Audi and Ferrari initial content, metadata, link and CTA destination checks passed. The only protected-family schema change is removal of the invalid general `Service.inLanguage` property. The approved 36 unsupported-make placements are absent. Outbound enquiries were exercised through fixtures or href inspection. |
| Browser and home | Candidate Chrome checks passed on 99 positive and six error cases, with external browser traffic blocked. No captured runtime or hydration failures. Four EN/AR mobile and desktop homepage screenshots matched baseline bytes. Initial markup, schema, H1, title and enabled services on both homepages match baseline. The regenerated global JavaScript filename is the expected shared build change. |
| Worker dry runs | Bundled and prebuilt `--no-bundle` dry runs both exited 0 with no upload. Parsed multipart bodies contained the same 107,158-byte JS module. The module name, compatibility date and flags, observability, and bindings matched. The prebuilt payload adds package dependency metadata only. |
| Independent compiled Worker tests | Tested the module bytes that match both multipart payloads. Passed 16,512 alias permutations, 388 retired GET/HEAD checks, four oil slash-hold checks, 266 passthrough cases, and noindex/error and origin controls. |
| Worker/static compatibility | The compiled Worker returned localized 404 and 410 bodies byte for byte equal to `dist/404.html` and `dist/404-ar.html`. The generated HTML references the exact current shared JS and CSS, both present with the fingerprints below. The archive was checked file by file against the static output. |

Test harness and raw summaries are retained under `release-qa.local/l12d/checks/`. Existing release comparison inputs and criteria are recorded in [07 L1.2 regression report](../07-regression-report.md).

## Local release artifacts

The artifact root is the ignored `release-qa.local/l12d/` directory under the attached worktree. It holds the artifact manifest, full static file checksum list, tests and prepared payloads. The no-bundle dry run and tests matched the module at `worker/production-seo-router.js`.

| Relative file or public asset | SHA-256 |
| --- | --- |
| `app-dist-73e84a6.tar.gz` — 1,644 packaged static files | `d992264274e9c1af45b4e171d9462c0a91f55bdafa8529007459220e9fd4eb79` |
| `worker/production-seo-router.js` | `30027e714d4655e551a863ad87520d0edf8206f4bfb2772aae91a102f1adaa3c` |
| `/assets/index-BnqDb-Sx.js` | `f4a937eab83d0ceed1a9dc4abde6c1984fe5e9dd3976eb58d193f421226e34bd` |
| `/assets/index-D0aJTkHa.css` | `0e60e60c1768d2b5140706132bfac22102ab713a639d4d92f0bcc1bd2f1f4ab3` |
| `/sitemap.xml` | `d43cb82c56febc927f51e196a990fc44ad11f4f653c3ec5a76e6e4d415eb7470` |
| `/robots.txt` | `316fd139d32b29bacc68cc42203497b411b5ea1d4e146d5b504eade02a3390f6` |
| English error HTML `404.html` | `521dea74847b5325a637939df555df04ae3af6c8c7b75b9786908430c85b0cc4` |
| Arabic error HTML `404-ar.html` | `58a64f9faf0a5b0f02c065d4522f2c8e30166c12ab21aa35c3c105c5295e2779` |

The public edge remains at the state shown in [02](02-production-baseline.md). The verified bundle and hashes establish the local release. The [Cloudflare review](03-cloudflare-configuration-review.md) and [owner actions](07-owner-actions-required.md) record the pending production checks.
