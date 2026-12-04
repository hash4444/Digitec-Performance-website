# Regression and validation report

**Baseline.** GitHub `main` was verified at `73e84a6e1fc8abcd4d7f189ca134923d5c1a4388` on 4 December 2026 GST. Built a fresh detached checkout of that SHA before implementation. L2 was developed in an isolated worktree on `feat/seo-l2-master-registry` and built locally against the same installed dependencies. The L1.1 audit and L1.2 release worktrees were retained.

## Public-output comparison

| Check | Baseline | L2 |
| --- | --- | --- |
| Valid route inventory | 1,256 | Same manifest entries and route attributes |
| Indexability | 1,005 sitemap URLs and 251 valid noindex pages | Same exact URL sets and policies |
| Initial HTML | Captured all 1,256 pages, including EN and AR home | All 1,256 files match byte for byte |
| SEO metadata | Compared title, description, H1, language, canonical, robots, hreflang and JSON-LD for each page | Zero differences |
| Internal links and enquiries | Compared relative and same-site links, telephone, email and WhatsApp targets and form attributes | Zero differences |
| HTML sitemap source and XML sitemap | Existing compiled output | Unchanged; XML SHA-256 `d43cb82c56febc927f51e196a990fc44ad11f4f653c3ec5a76e6e4d415eb7470` |
| Shared CSS, JS and robots | Baseline payloads | Byte-identical assets and robots |
| EN homepage initial HTML | SHA-256 `33ca42e5f0150805f6cf8b7a61644c5f9637bf1842f73b5e3755e5d2d4274c9c` | Identical |
| AR homepage initial HTML | SHA-256 `21af633ca2dde465666ef28c82054265187769cbf5d6a3eb7b4b959ed7f8ae63` | Identical |
| Chrome rendering | 99 positive checks at mobile and desktop sizes, including JavaScript-disabled controls | All 99 positive and 6 candidate error checks passed. The four desktop/mobile screenshots across EN and AR home match byte for byte. |

The first trial build matched all parsed SEO and enquiry fields, but Tailwind interpreted a TypeScript filter expression in the non-UI registry as a CSS class and changed the public asset hashes. The Tailwind source scan now excludes only `src/lib/seo-registry`. The rebuilt CSS, JavaScript and page HTML match the baseline exactly.

## Automated results

- `npm run build` completed the local production build and its existing hosting, SEO, paint/protection, enquiry, oil, transmission, suspension, social and evidence validators.
- `npm run typecheck` passed. The L2 registry and keyword tests reconcile identifiers, referenced routes, existing brand/service and specialist URL sets, Arabic labels, canonical ownership, verified operations and the workshop publication boundary.
- The existing local routing response suite passed 1,256 valid pages, 344 aliases, 99 Mercedes aliases, 94 localized checks, 37 negative GET/HEAD paths and six passthrough checks. The standalone master SEO, BMW hub, tuning and tuning-model validators also passed.
- The archived Porsche P2 validator could not start because `outputs/porsche-p2-2026-11-04/baseline/rendered.json` is absent. The independent all-route test verified unchanged Porsche hub, model, guide and symptom HTML, metadata, links and structured data from the pinned baseline, along with the unchanged public bundles.
- The keyword suite reconciled all 3,000 Query observations and screened all 1,665 source Page observations without joining their attribution. It checked unsupported-brand blocking, Arabic terms, brake CTR flags and existing canonical-owner lookups.

Development retained the original generated backend source and historical tracked validation reports. The local build plugin regenerated a Supabase import revision while building; that generated difference was excluded from the L2 changes. No public page, MCP tool, booking entry point or deployment configuration was changed.

## Reproduction and evidence

From the L2 worktree, build with `npm run build`. Use the retained L1 audit directory for source reconciliation and generated docs.

```sh
AUDIT_DIR=../Digitec-Performance-website-latest/docs/seo/L1/phase-01-audit
node --disable-warning=ExperimentalWarning --experimental-strip-types scripts/generate-seo-l2-keywords.mjs --audit-dir "$AUDIT_DIR"
node --disable-warning=ExperimentalWarning --experimental-strip-types scripts/export-seo-l2-registry.mjs --audit-dir "$AUDIT_DIR"
node --disable-warning=ExperimentalWarning --experimental-strip-types scripts/test-seo-l2-registry.mjs --audit-dir "$AUDIT_DIR"
node --disable-warning=ExperimentalWarning --experimental-strip-types scripts/test-seo-l2-keywords.mjs --audit-dir "$AUDIT_DIR"
```

Compare the independent builds with `scripts/compare-seo-l2-builds.py`, using each `dist/` and a JSON snapshot of its `getPublicRoutes()` export from `dist-server/entry-server.js`. Working evidence is under the ignored `release-qa.local/l2/` directory. The published site was outside L2. Its last recorded historical tuning, retired and unknown URL fallbacks remain a separate deferred hosting issue. Workshop capability verification, exact vehicle fitment, Gulf Arabic review and Business Profile account verification remain prerequisites for the corresponding future changes.
