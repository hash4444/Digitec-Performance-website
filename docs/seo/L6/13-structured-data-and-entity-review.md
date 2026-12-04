# L6 structured data and business entity review

The website describes one independent workshop in Al Quoz Industrial Area 3, Dubai, UAE. Google Maps displayed the same storefront and customer telephone. The public legal-style name is Digi-Tec Performance Center L.L.C. The owner still needs to check the actual trade licence, the physical customer entrance, the Google account location identifier and any category or hours discrepancies. Keep public contact facts distinct from registered details and unverified operations. [Business entity register](02-business-entity-register.csv) · [Public Business Profile audit](03-google-business-profile-audit.md)

## Existing architecture

| Node | Existing application | L6 result |
| --- | --- | --- |
| Organization | `https://digitecme.com/#organization` in the shared document graph, with the public name, current alternate names and contact relationships | Identity, names and homepage graph preserved. No extra organization or manufacturer affiliation. |
| AutoRepair and AutomotiveBusiness | `https://digitecme.com/#business` for the Al Quoz workshop, address, phone, email and existing general service relationship | Stable identity and historical markup retained. No added hours, coordinates, ratings, reviews or geographic areas. |
| WebSite | `https://digitecme.com/#website`, publisher and both language designations | ID, publisher and locales preserved. |
| AboutPage and WebPage | Existing route-specific canonical node with references to the shared workshop and publishing identities | Only the English/Arabic AboutPage descriptions and two significant links per locale changed. |
| Service and OfferCatalog | Existing canonical services and providers, with visibility and scope qualified during L3–L5 | Existing offers and provider markup preserved. No new service operation claims were derived from L2 technical associations. |
| Brand and BreadcrumbList | Existing manufacturer identities and route hierarchy | Same IDs, language choices and breadcrumbs retained. |
| Article and FAQPage | Existing guides, workshop articles and visible question/answer content | Kept existing article and FAQ schema and original editorial owners. |

The application now uses one safeguarded public identity constant for the About contact fields, the existing schema URL and entity ID references, and the assistant contact tool. The raw shared HTML publisher graph retains its original bytes to preserve the homepage and sitewide presentation. Local validation compares that shared graph with the verified public storefront record, including the name, origin, identifiers, business phone, email and address. [Schema source](../../../src/lib/schema.ts) · [Public contact source](../../../src/lib/public-workshop-identity.ts) · [Schema.org AutoRepair](https://schema.org/AutoRepair)

On both About pages, the visible lead identifies an independent multi-brand workshop and explains that the vehicle and fitted systems determine the assessment. The location rows display the confirmed Al Quoz locality and the existing public phone, WhatsApp and email. The visible service and brand anchors appear in the AboutPage `significantLink` property and target the existing page owners in each language. Canonicals, titles, metadescriptions, breadcrumb entries, business links and contact destinations are retained. [Schema.org AboutPage](https://schema.org/AboutPage) · [Schema.org significantLink](https://schema.org/significantLink) · [Local validation](19-regression-and-validation-report.md)

## Factual retrieval and evidence limits

BMW gearbox and Porsche suspension content already describes symptoms and the fitted systems in the initial document. The Cadillac CUE and Mercedes COMAND resources have compatible-workflow guidance. CUE, COMAND faults and Mercedes audio upgrades remain different intents, and the Arabic electrical link retains its broader assessment scope. The L5 powertrain gates establish appropriate electric and hybrid boundaries on the approved content. If an engine, calibration, rebuild or high-voltage query requires help beyond those published operations, the approved workshop register remains the source of the outstanding decision. [L5 compatibility review](../L5/12-powertrain-and-compatibility-review.csv) · [L6 workshop capability register](17-consolidated-workshop-capability-approval.csv)

The site’s existing photographs and cases remain attached to their original pages. New case material needs technical documentation and publication permission. Keep the verified local business type independent of program partnerships and third-party directory labels. A valid structured graph makes entities easier to interpret. Rich results and AI citations still require direct evidence. [Workshop evidence process](10-workshop-evidence-framework.md) · [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
