# Unsupported-brand commercial corrections

L1.2 removes the 36 confirmed Zeekr and Hongqi brand–page associations from the 18 active EN and AR pages identified in L1.1. Both names appeared on each page. The 38 approved brand hubs retain their published routes. These are local build corrections pending authorized publication.

| Active path | Locales with the original claim | Removed placements | Corrected source |
| --- | --- | ---: | --- |
| `/about` | EN, AR | 4 | `src/pages/AboutUs.tsx:298` |
| `/services/mechanical-repair-dubai` | EN, AR | 4 | `src/data/services.ts:177` |
| `/services/transmission-repair-dubai` | AR | 2 | `src/data/services.ts:217` |
| `/services/suspension-repair-dubai` | AR | 2 | `src/data/services.ts:259` |
| `/services/steering-repair-dubai` | EN, AR | 4 | `src/data/services.ts:307` |
| `/services/brake-repair-dubai` | EN, AR | 4 | `src/data/services.ts:355` |
| `/services/car-service-dubai` | EN, AR | 4 | `src/data/services.ts:395` |
| `/services/tire-repair-dubai` | EN, AR | 4 | `src/data/services.ts:570` |
| `/services/battery-replacement-dubai` | EN, AR | 4 | `src/data/services.ts:634` |
| `/services/exhaust-repair-dubai` | EN, AR | 4 | `src/data/services.ts:682` |
| **Total** | **8 EN, 10 AR** | **36** | |

The EN transmission and suspension templates already use separate copy. Their shared source examples were cleaned because the AR template uses those data. The generic conventional transmission and exhaust examples also omit BYD and ROX as blanket make examples. Their dedicated routes can describe a specific electric drive, hybrid system or generator where applicable. See [Vehicle compatibility corrections](06-vehicle-compatibility-corrections.md).

The Arabic generic service model list now describes examples and the vehicle-fitment check with the exact vehicle-fitment check. Its service detail brand strip presents brand hubs for discovery and qualifies the requested scope by vehicle and equipment. The English brand strip already uses equivalent fitment language. [Model-list localization](../../../../src/i18n/ar-services.ts), [Service detail](../../../../src/pages/ServicePage.tsx)

## Scope and validation

Source review covered the brand index, service catalogue, generic and per-brand templates, localizations, About, booking and schema, route manifest and root sitemap, MCP list tools and legacy generation scripts. The commercial data corrections were required in About and service model examples. Historical routing lists retain the withdrawn brand identities so the intended retirement status can be delivered and verified. Plain occurrences in audit documents, archive or exact routing data do not represent an offer.

Local validation matched all 36 baseline placements and found zero occurrences of the 13 unsupported names in the initial visible text, link destinations, route JSON-LD or sitemap across 1,256 built content routes. The active SEO validator now detects recurrence in commercial model examples and Service labels. The 194 retired routes are tracked under HTTP policy. [Routing resolution](03-routing-resolution.md), [URL response matrix](04-url-response-matrix.csv)

Pending production validation after separate approval. Run the same locale/content checks against the public origin and confirm the 194 status outcomes on the live edge.
