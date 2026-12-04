# L1.2D production release record

**GitHub integration complete. Public rollout BLOCKED on 4 December 2026 GST.** The exact candidate was pushed to GitHub `main` at the owner's Git-only direction. The Lovable and Cloudflare sign-ins are still needed to verify both recovery paths before public rollout.

| Record | Verified state |
| --- | --- |
| Approved candidate | `73e84a6e1fc8abcd4d7f189ca134923d5c1a4388`, local tag `seo-l1-2d-rc1`. |
| GitHub production branch | Fast-forwarded `hash4444/Digitec-Performance-website` `main` from `cadfaf629a45897c5ed29ae84fe37206bd298801` to `73e84a6e1fc8abcd4d7f189ca134923d5c1a4388`. A separate remote ref read verified the result. The local documentation commit and local tag were outside the push. |
| Published Git source | At 16:20:32 GST after the push, both homepages referenced the existing `index-BqkFG-a3.js` bundle. Its hash and the sitemap hash still matched the `cadfaf629a45897c5ed29ae84fe37206bd298801` baseline. The live source association still needs the Lovable publication record. |
| Lovable publication and restore identifiers | Unavailable. The Lovable connector fails account, project and history reads. A direct visit to project `b8255283-fdd9-4c2d-8b46-ccb596f695e1` shows a private-project login prompt. The project UUID identifies the project only. |
| Cloudflare deployment, Worker version and route IDs | Unavailable. The Cloudflare dashboard requests sign-in, and Wrangler reports `not logged in`. The current Worker, or its absence on the production hosts, requires an authenticated read. |
| Hosting changes | None. Lovable publication, Worker activation and other hosting changes are pending. |
| Live release timestamp | None. The 16:04:23–16:04:53 GST sample was a baseline capture. The 16:20:32 GST check verified public fingerprints after the Git push. |

## Evidence

- [Local candidate tests, artifacts and parity](../release-readiness/04-final-test-results.md)
- [Cloudflare configuration before and after, and redirect requirements](02-cloudflare-configuration-and-redirects.md)
- [Public HTTP evidence and pending production regression](03-production-http-results.md)
- [Rollback record, browser and Search Console follow-up](04-rollback-and-follow-up.md)

## Remaining action and L2 readiness

Sign in to the existing Lovable project and the Cloudflare account that owns `digitecme.com`, using accounts with publication and recovery permissions, then return control. Verify the Lovable synced source, current publication and restore procedure, and verify how to restore the active Cloudflare rules and bindings before making any hosting changes. GitHub already has the pinned candidate. [Deployment checklist](../release-readiness/05-deployment-checklist.md), [sign-in and verification checklist](../release-readiness/07-owner-actions-required.md)

**L2 is on hold.** The end-to-end production matrix, browser and monitoring checks depend on publication and edge activation. The sampled production baseline continues to show homepage fallbacks on historical tuning, retired and unknown paths.
