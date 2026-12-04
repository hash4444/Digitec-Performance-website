# 03 Production HTTP verification

## Pre-release public baseline

The 4 December 2026 check collected 49 public responses from 16:04:23 to 16:04:53 GST, using at most two concurrent requests. The [sample CSV](03-production-http-baseline.csv) records the 48 GET and one HEAD observations. Responses were 41 HTTP 200, four 301, two 308, one 403 and one 404. All requests completed. The 47 samples also in the [retained production baseline](../release-readiness/02-production-baseline.md) matched on status, Location, content type, locale, canonical, title, H1, robots directives and application entry points where applicable. Raw response metadata and bodies are retained locally under `release-qa.local/production-verification/`.

## Production assets and sitemap

| Resource | HTTP | SHA-256 | Observation |
| --- | ---: | --- | --- |
| `/assets/index-BqkFG-a3.js` | 200 | `884b247671693fa9037bfab58e952f1e8450b2125c6be9698fa494831f032a0a` | The homepage references this retained production entry point. |
| `/assets/index-D0aJTkHa.css` | 200 | `0e60e60c1768d2b5140706132bfac22102ab713a639d4d92f0bcc1bd2f1f4ab3` | Both homepages reference the retained stylesheet. |
| `/sitemap.xml` | 200 | `d43cb82c56febc927f51e196a990fc44ad11f4f653c3ec5a76e6e4d415eb7470` | 1,005 URLs. The file matches the retained baseline byte for byte. |
| `/robots.txt` | 200 | `316fd139d32b29bacc68cc42203497b411b5ea1d4e146d5b504eade02a3390f6` | The file matches the retained baseline byte for byte. |

The candidate entry point `/assets/index-BnqDb-Sx.js` returned 404. These fingerprints establish the pre-release public serving state. The Lovable publication and Cloudflare deployment identifiers require authenticated provider evidence.

After GitHub `main` advanced to the candidate, four repeat requests at 16:20:32 GST verified that both homepages still referenced the retained production entry point and that its JS and the sitemap still matched the hashes above.

## Protected and noindex pages

The English and Arabic homepages returned direct 200 responses with their own titles, headings, canonicals and locale. The raw homepage HTML matched the retained captures after masking a dynamic script attribute and Cloudflare’s changing email-obfuscation values. The structured data, hreflang, visible text and enquiry targets agreed with the retained captures. This was an initial-HTML comparison.

The service and brand directories in both languages returned route-specific 200 responses. The sampled services included brake, transmission, Cadillac CUE and head unit repair. The sample also covered the Mercedes hubs, E63 model, gearbox jerking symptom and audio page, plus tuning in both languages, the AMG C63 tuning page and VRX. Two valid noindex pages, Tesla battery replacement and Arabic BYD transmission repair, returned route-specific 200 responses with `noindex, follow`.

## Historical tuning redirects

The HTTPS apex historical tuning path `/services/performance-tuning-dubai` returned 200 with homepage HTML and a homepage canonical. With a trailing slash, it did the same for the sampled query string. Its HEAD returned 200. The direct `/tuning` destination independently returned 200 with its own canonical.

The HTTP apex, HTTP WWW and HTTPS WWW tests each returned 301 to the same historical path on the HTTPS apex. All three preserved the complete test query, including repeated names, percent-encoding and an empty value. The matching apex request still returned the homepage. The 4 December deployment authorization permits retaining this first hop if it is the safest configuration. After release, the next hop must permanently redirect to `/tuning`, preserve the query and end at a direct 200. Confirm the responsible configuration and its order with authenticated evidence.

## Mercedes oil-change routing

Both historical Mercedes oil aliases returned direct 308 redirects to the corresponding English or Arabic destination. Both preserved the complete test query. The English `/services/mercedes-oil-change-dubai` and Arabic `/ar/services/mercedes-oil-change-dubai` each returned direct route-specific 200 responses with and without a trailing slash. Each pair used the corresponding locale’s slashless canonical. The sampled Mercedes repair alias independently returned 301 to the brand hub with its query intact.

## Retired and unknown paths

The sampled retired Nissan, Toyota and Lexus paths, an Arabic retired guide and the Arabic Toyota oil-change child returned 200 with the homepage canonical. Four unknown or invalid requests also returned the homepage with HTTP 200. These are the production defects the candidate is intended to correct with localized 410 and 404 responses, respectively. The separate `/wp-login.php` control returned Cloudflare HTTP 403 with `noindex, nofollow` in HTML and no canonical. Preserve the existing access control.

## Post-release matrix

The full public [1,861-row HTTP matrix](../04-url-response-matrix.csv) and production browser regression remain pending release. The retained local [final test results](../release-readiness/04-final-test-results.md) cover the pinned candidate. The local production verifier is `release-qa.local/production-verification/verify-response-matrix.py`. Its offline `--plan` check validated the 1,861 inputs, 1,256 canonical references and candidate asset fingerprints. The live run requires the publication and Worker deployment identifiers. It first checks the active application fingerprints, sitemap, tuning routes and a retired-path control. It then checks the full matrix at a paced rate, validates redirect queries and initial SEO metadata, and flags any live passthrough differences for review. Browser, analytics and enquiry-entry verification are separate post-release checks.
