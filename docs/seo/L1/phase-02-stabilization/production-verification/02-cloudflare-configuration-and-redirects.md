# Cloudflare configuration and redirect record

**Provider verification blocked on 4 December 2026 GST.** Public traffic was served through Cloudflare, and the dashboard opened at sign-in. No Cloudflare configuration mutation was made. The after column records rollout status only.

| Area | Before-release evidence | After-release evidence |
| --- | --- | --- |
| Account, zone and DNS proxy | Public DNS shows Cloudflare delivery. The current account, zone ID, proxied record targets, Lovable origin mapping and relevant DNS settings await authenticated review. | No rollout. |
| Worker, routes, bindings and versions | Current script ownership, route IDs, exclusions, overlapping routes, Custom Domains, bindings, deployment IDs, traffic weights and version IDs or confirmed unbound state await authenticated review. | No Worker was uploaded or deployed. Candidate route IDs and version ID do not exist for this rollout. |
| Redirects and order | Public responses confirm scheme or host normalization on tested tuning aliases and functioning Mercedes repair and oil redirects. Account/zone Single and Bulk Redirects, Page Rules, phase execution order, matching expressions and IDs await authenticated review. | No route or rule edits were made. |
| HTTPS, host and URL normalization | HTTP and www tuning tests returned 301 to the HTTPS apex alias. The responsible combination of HTTPS settings and host rules and current URL normalization settings await authenticated review and trace where available. | No settings were changed. |
| Cache and origin | Sample response headers are held in local evidence. Current cache rules, keys/TTLs, rewrites and origin overrides await authenticated review. | No cache invalidation or origin change. |
| WAF and security | The existing `/wp-login.php` control returned HTTP 403 with `noindex, nofollow`. Rule identity, WAF/Access settings and relevant trace or event evidence await authenticated review. | No security settings were changed. |

## Tuning redirect and oil preservation

The sampled HTTP apex, HTTP www and HTTPS www tuning alias requests returned 301 to the unchanged HTTPS apex alias. That apex alias currently returns 200 with homepage HTML and the homepage canonical for both slash forms. The public observation establishes the chain and its current failure, while the exact matching Cloudflare rule remains unidentified. The pinned Worker expects an apex redirect to `https://digitecme.com/tuning`. [Public HTTP evidence](03-production-http-results.md)

After authenticated inspection, prefer one permanent hop when a narrow, reversible adjustment preserves existing controls. The authorization allows the current HTTPS/WWW hop followed by the Worker’s permanent redirect if that is the safest path. Verify status, exact destination and query preservation at every hop, and confirm a direct route-specific 200 at `/tuning` with no loops or homepage fallback. Preserve HTTPS, WAF, the established DNS and unrelated redirects.

The tested English and Arabic oil aliases each returned a query-preserving 308. Both established slash forms in each locale returned 200 with their existing slashless canonicals. Record the exact active rule and any overlap before activation, and recheck all four direct destinations and the existing alias behavior after activation. [Detailed configuration review](../release-readiness/03-cloudflare-configuration-review.md)
