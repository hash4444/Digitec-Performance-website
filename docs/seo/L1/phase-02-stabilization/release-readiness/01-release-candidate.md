# L1.2D Release candidate

**Frozen locally on 4 December 2026 GST. Production status is BLOCKED.** The 4 December authorization covers the application and Worker release and its documented rollback once the required account, configuration and recovery checks pass. The intended production source is commit `73e84a6e1fc8abcd4d7f189ca134923d5c1a4388`, pinned by the local tag `seo-l1-2d-rc1`. Release documentation is tracked separately on the local worktree branch. Use the pinned commit for the application and Worker artifacts. [Production release record](../production-verification/01-production-release-record.md)

| Item | Verified value |
| --- | --- |
| Repository | `hash4444/Digitec-Performance-website` |
| Local worktree branch | `feat/seo-l1-2-technical-stabilization` |
| Exact release candidate | `73e84a6e1fc8abcd4d7f189ca134923d5c1a4388` |
| Direct parent and previous upstream main | `cadfaf629a45897c5ed29ae84fe37206bd298801`. |
| Baseline match | Same previous production JS and sitemap bytes, with fresh sample origin verification in [02](02-production-baseline.md). |
| Candidate contents | 27 files. Runtime and compatibility changes, relevant validators and the five generated routing outputs listed below. |
| Review evidence | [L1.2 regression report](../07-regression-report.md) and [exact candidate tests and artifacts](04-final-test-results.md). |
| Candidate state | GitHub `main` was fast-forwarded to the exact candidate on 4 December 2026 GST. The live site still serves the previous application snapshot. |

On starting L1.2D, the worktree had no staged changes and contained 25 tracked modifications and 13 untracked files. The local release commit stages only the 27 reviewed implementation or routing files. The eleven pre-existing documentation changes and the seven release-readiness documents are outside that code commit. The older `9eaa1ef` audit feature branch is outside the release ancestry. The worktree shares neither uncommitted application work nor deployment state with the alternate repository.

## Candidate diff by role

| Role | Files |
| --- | --- |
| Existing edge policy and adapters | `cloudflare/production-seo-router.js`, `cloudflare/routing-response-guard.js`, `cloudflare/digitec-seo-router.js` |
| Browser route recognition | `src/components/LegacyRedirectHandler.tsx`, `src/components/RouteBoundary.tsx`, `src/lib/browser-route-policy.ts`, `src/lib/historical-paths.js` |
| Commercial scope and schema | `src/data/brandServices.ts`, `src/data/electrifiedServiceCopy.ts`, `src/data/services.ts`, `src/i18n/ar-brands.ts`, `src/i18n/ar-services.ts`, `src/lib/schema.ts`, `src/pages/AboutUs.tsx`, `src/pages/BrandPage.tsx`, `src/pages/BrandServicePage.tsx`, `src/pages/ServicePage.tsx` |
| Generation and validation | `scripts/generate-hosting-rules.mjs`, `scripts/test-hosting-rules.mjs`, `scripts/test-production-seo-router.mjs`, `scripts/test-routing-response.mjs`, `scripts/validate-seo.mjs` |
| Generated routing records | `cloudflare/hosting-route-policy.js`, `cloudflare/mercedes-seo-router.js`, `cloudflare/routing-response-data.js`, `docs/seo/mercedes-permanent-redirects.csv`, `docs/seo/permanent-redirects.csv` |
| Documentation outside candidate | The accepted L1.2 deliverables, the historical routing-deployment document's pointer update, and the seven files in this release-readiness directory. |

Reviewed protected boundaries include identical homepage source, route ownership, robots and sitemap data. Scoped application edits remove unsupported commercial references and correct vehicle compatibility and the matching Service vocabulary. The 38-brand universe and existing commercial routes are retained. The frozen tree does not add services, models or commercial landing pages. The EN and AR Mercedes oil-change slash variants and existing HTML canonicals remain in scope for preservation.

## Verify before publication

Verify that the existing Lovable publish workflow uses the exact candidate and that the hosted preview matches the reviewed assets and route output. The detached build updates a generated import in `supabase/functions/mcp/index.ts` from `0.20.0` to the installed `0.20.1`. The frozen Git candidate retains the prior function and the rebuilt app asset hashes match. Confirm that Lovable publishes only the frontend and leaves Supabase functions and other backend resources in their existing state.

Reconfirm remote `main`, live JavaScript and CSS fingerprints, and the sitemap hash before release. Use the authenticated Cloudflare and Lovable sessions to capture the active configuration and the restorable application, Worker version and routes, or the confirmed prior unbound Worker state. [Configuration review](03-cloudflare-configuration-review.md), [Access needed](07-owner-actions-required.md)

The local candidate build and Worker dry run establish local release integrity. Complete the mandatory 1,861-row public HTTP matrix and the protected route, asset and browser checks after deployment. [Deployment checklist](05-deployment-checklist.md)
