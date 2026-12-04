# L1.2 Baseline verification

**Verified 4 December 2026 GST.** Remote `main` for `hash4444/Digitec-Performance-website` and the current public site match the build of `cadfaf629a45897c5ed29ae84fe37206bd298801`. The development branch is `feat/seo-l1-2-technical-stabilization`. [Verified source commit](https://github.com/hash4444/Digitec-Performance-website/commit/cadfaf629a45897c5ed29ae84fe37206bd298801)

## Repository and worktree checks

| Check | Result |
| --- | --- |
| Remote main, fresh read-only lookup | `git ls-remote --heads origin main feat/seo-l1-2-technical-stabilization` returned only `refs/heads/main` at `cadfaf629a45897c5ed29ae84fe37206bd298801`. |
| Source revision | Commit dated 5 November 2026 GST, subject “SEO: implement Porsche Phase P2 service and enquiry improvements.” |
| Isolated development | Linked Git worktree `Digitec-Performance-L1.2` on the local stabilization branch. It uses a durable local bare mirror `.digitec-l12.git`, seeded from the previously verified shallow checkout. Its origin is the upstream GitHub repository. The worktree was clean at branch creation. |
| Prior audit | The older feature checkout remains at `9eaa1ef72d3d37b0044daab2dddb685547bd13a7`. Its 13 L1.1 deliverables remain in the original checkout's `docs/seo/L1/phase-01-audit/`. The branch is outside the stabilization history. |
| Alternate repository | `DIGI-TEC WEB` began at `8f3ee16a6770c39c5ac61cac253e6813aac68e20` with pre-existing tracked and untracked changes. Its initial state is the preservation baseline. |
| Local dependencies | The isolated checkout reuses the installed dependency tree from the existing audit checkout. The symlink is ignored. |

## Deployment comparison

| Signal | Observed before implementation |
| --- | --- |
| Browser entrypoint | Public homepage and build both reference `/assets/index-BqkFG-a3.js`. Direct GET and the isolated build asset have the identical SHA-256 `884b247671693fa9037bfab58e952f1e8450b2125c6be9698fa494831f032a0a`. |
| XML sitemap | Public GET and the isolated build both return exactly 1,005 canonical locations. Both files have SHA-256 `d43cb82c56febc927f51e196a990fc44ad11f4f653c3ec5a76e6e4d415eb7470`. |
| Specialist content | Live GET gave HTTP 200 and the same initial H1, declared canonical and bundle reference as the matching build for the Mercedes brand hub, Mercedes C63 tuning, Porsche PDK symptom guide and Arabic homepage. Both locale home documents were checked. [Mercedes hub](https://digitecme.com/brands/mercedes-benz-service-dubai), [C63 tuning](https://digitecme.com/tuning/mercedes-amg-c63), [Porsche PDK guide](https://digitecme.com/porsche/problems/pdk-jerking), [Arabic home](https://digitecme.com/ar) |
| Runtime route manifest | The complete captured build contains 1,256 routes (685 English, 571 Arabic), 1,005 indexable and 251 intentionally noindex. Runtime manifest SHA-256 `3f017ab63474dd8498508a5dd1672a397caa431c4a7b81e4c0a7ff0299dff49d`. |
| Deployment targets | Live content delivery identifies Cloudflare and Lovable. The existing repository documents the Lovable custom domain, alongside a separate Sites mirror in `.openai/hosting.json`. The public asset and sitemap comparison establishes the content release. Active Cloudflare dashboard bindings and the Lovable publish record remain owner-verification items. [HTTP routing diagnosis](02-http-routing-root-cause.md) |

The pre-change static HTTP corpus is the retained isolated `cadfaf6` build whose validators passed during L1.1. The baseline comparison revalidated its identity before development. All 1,256 valid routes are the comparison set for [regression testing](07-regression-report.md), alongside the audited legacy and retired paths.

## Protected routes and ownership

- The English and Arabic homepages are frozen, including main content, visible presentation, title, description, H1 and structured data.
- Preserve the canonical `/tuning`, the nine live model tuning destinations and `/vrx`. The old tuning service path is an approved-equivalent alias candidate with historical traffic and existing routing intent. Confirm the exact redirect behavior with query preservation.
- Preserve the Mercedes hub, its 14 canonical commercial service destinations, every existing model and symptom page, `/vrx` and all established Arabic equivalents. Current Search Console canonical evidence for the Mercedes oil-change slash and slashless forms is still required before an ownership change.
- Protect currently live Porsche, BMW, Audi and Ferrari model, problem, system and other specialist pages. Preserve intentional noindex pages with HTTP 200 and their current robots policy.
- Use [the URL response matrix](04-url-response-matrix.csv) to distinguish valid content, approved permanent aliases, withdrawn content and invalid requests. A locally successful routing test leaves the public edge outcome pending deployment.
