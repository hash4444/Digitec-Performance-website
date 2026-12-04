# AI search entity architecture

DIGI-TEC Performance Center is one independent workshop at Al Quoz Industrial Area 3, Dubai, UAE. Reuse the evidence-backed business identity and contact details from the existing site. Keep `https://digitecme.com/#organization`, `https://digitecme.com/#business`, `https://digitecme.com/#website`, `https://digitecme.com/#logo` and `https://digitecme.com/#service-catalog` stable across languages, pages and future integrations. Existing `AutoRepair` represents the workshop and the established `provider` link identifies the same workshop from its service pages. [Schema.org AutoRepair](https://schema.org/AutoRepair) · [Google Local Business guidance](https://developers.google.com/search/docs/appearance/structured-data/local-business)

## Evidence translated into visible search content

| Relationship | Primary source | Future use |
| --- | --- | --- |
| Workshop → published service URL | Current service inventory, route manifest and existing page scope | Identify the exact page that explains the service and what the workshop assesses in Dubai. |
| Vehicle brand → model → generation → powertrain → optional system | Catalog or manufacturer technical evidence with an explicit fitment boundary | Show example models, state when generation, region or fitted equipment matters, and explain which details an owner should bring. |
| System → component → reported symptom | Reviewed technical taxonomy and curated symptom guides | Describe plausible causes and the decision path for inspection. Keep diagnostic uncertainty visible. |
| Symptom → diagnostic service → approved repair | Fitment decision plus workshop approval for the exact operation | Separate inspection, diagnosis, maintenance, repair, replacement, rebuild, programming and referral. Record scope, tools, approval, reviewer and date. |
| Service or symptom → guide, service page or repair evidence | Current canonical owner, internal links and verified workshop material | Use a short descriptive link to the dedicated source. Publish a case or measured result only when vehicle context, records, attribution and permission support it. |

For example, the Mercedes gearbox-jerking guide can explain why several conditions produce similar shift behavior and link to the existing Mercedes transmission service. A fitted 7G- or 9G-Tronic is evaluated for the exact vehicle. For Cadillac, CUE screen behavior and diagnosis belong on the existing Cadillac CUE page. The exact SRX or XTS configuration and replacement work remain claims that require workshop confirmation. Keep Mercedes audio upgrades separate from faults on a fitted COMAND system.

## Markup and language

Use `src/lib/schema.ts` and the visible approved content as the input to any later schema work. An approved commercial page can describe its service with `Service`, `name`, `serviceType`, `description`, `url` and the existing provider. A genuine explanatory guide can keep its page or article schema. Leave vehicle fitment, symptom uncertainty, and workshop qualifications in the readable content where the evidence supports them. Keep registry fields for internal linking and validation. Avoid minting types or properties for internal relationships. [Schema.org Service](https://schema.org/Service) · [Google structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)

Keep the same workshop identity in both languages. Localized metadata uses the existing English and Arabic owners, actual reciprocal language alternates and the established indexability policy. Use descriptive Arabic anchors and locally reviewed terminology so the exact service and system can be understood from prerendered HTML. [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)

## Assistant and local search projections

Treat `list_services` and `list_brands` as curated lists of published pages. Preserve their current URLs, order, labels, response fields, category/filter behavior and fitment note in any backward-compatible projection. Compare the projection against the current catalog and authorize any broader addition separately. A registry research candidate provides no new assistant recommendation or booking eligibility. Keep `get_contact_info` on the existing storefront facts and `build_booking_link` on its current customer-initiated link behavior.

The Google Maps service mapping is an editorial review queue. Use the existing Al Quoz storefront and actual workshop scope. Confirm the active listing category, service labels and verification status with the owner before a later Google Business Profile edit. Keep proposed search phrases and related components separate from approved services. [Google Business Profile services](https://support.google.com/business/answer/9455399) · [Google Business Profile categories](https://support.google.com/business/answer/7249669)

## Measurement boundaries

The L1.1 evidence establishes that representative canonical documents expose useful text, anchors and existing markup in initial HTML. Historical tuning, retired and unknown URL production behavior remains documented in L1.2. Use eligibility and document-quality checks separately from observed traffic and citations. Search Console impressions measure exposures in a reporting window and its separate Query and Page totals cannot establish which route was served for an individual query. Google recommends crawlable, helpful content and has no special schema requirement for generative AI search. OpenAI documents search crawling separately from model-training crawling. Inclusion, citations, local ranking and AI visibility require direct observation. [Google generative AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [OpenAI crawler roles](https://developers.openai.com/api/docs/bots) · [Perplexity crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)
