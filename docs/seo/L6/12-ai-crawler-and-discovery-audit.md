# L6 AI crawler and discovery audit

Anonymous HTTPS requests on 4 December 2026 returned HTTP 200 for the live robots.txt, llms.txt and XML sitemap. The live sitemap has 1,005 URL entries. The sampled public pages include initial text, normal links, shared entity markup and their expected canonical URLs. The tested historical tuning alias returned HTTP 200 with the homepage canonical, so it is a production routing observation for future authorized review. All crawler rules and route policies remained the same in the L6 local build. [Public robots.txt](https://digitecme.com/robots.txt) · [Public sitemap](https://digitecme.com/sitemap.xml) · [Public HTTP observations](../../../release-qa.local/l6/production-observations.json)

## Crawler and product roles

| Token or surface | Existing rule on the site | Interpretation |
| --- | --- | --- |
| Googlebot | Explicit public allow; legacy administration paths excluded | Supports conventional indexing and eligibility for Search previews. Search generative AI features also depend on Google's separate Search Console setting and content-level preview controls. |
| Google-Extended | Explicit public allow; existing exclusions retained | An independent control for certain model-training and Gemini grounding uses. Google documents separate Search generative AI settings. |
| GoogleOther | Existing wildcard public policy | Generic Google crawler for some non-Search uses. This token has no L6 policy change. |
| bingbot | Explicit public allow; legacy administration paths excluded | Bing can crawl eligible public pages for its search index. Copilot result appearance requires actual product observation. |
| OAI-SearchBot | Explicit public allow; legacy administration paths excluded | ChatGPT Search discovery and retrieval. Treat appearance and citation as observed product outcomes. |
| GPTBot | Explicit public allow; legacy administration paths excluded | Existing owner training preference, maintained independently of ChatGPT Search eligibility. |
| ChatGPT-User | Explicit public allow; legacy administration paths excluded | User-triggered fetch behavior. The crawler document distinguishes it from automated indexing and describes product-specific handling of robots. |
| PerplexityBot | Existing wildcard public policy | Perplexity documents search result discovery for this crawler. The currently published list contains no special named group. |
| Perplexity-User | Existing wildcard public policy | User-requested page retrieval. Perplexity documents how these requests may handle robots independently of search crawling. |
| Assistant MCP | Existing application interface | Four local tools expose curated public facts and reviewed links. This is a separate surface from web crawler access or rankings. |

The legacy path exclusions are `/wp-admin` and `/wp-login`. Ordinary HTTP success does not establish access from a verified crawler network. This check did not test bot-specific origin permissions, any authenticated Search generative AI control, model training ingestion or indexing status for a specific page. [Google crawl and AI controls](https://developers.google.com/search/docs/fundamentals/gen-ai-controls) · [OpenAI crawler roles](https://developers.openai.com/api/docs/bots) · [Microsoft Bing search guidance](https://support.microsoft.com/en-us/bing/how-bing-delivers-search-results) · [Perplexity crawler roles](https://docs.perplexity.ai/docs/resources/perplexity-crawlers)

## Site discovery and the local change

The XML sitemap, existing HTML sitemap, 251 noindex policies, canonical ownership and hreflang are preserved. Text and navigable links are available in initial HTML on the service, hub, specialist and About routes checked. The site can answer model, fitted equipment, symptom and enquiry questions from the approved L3–L5 content. Diagnosis and referral boundaries remain in the published technical guidance.

The local llms.txt now introduces DIGI-TEC as an independent multi-brand workshop and adds a small selection of exact, indexable owners for Al Quoz, vehicle service, electrical and infotainment work, BMW transmission, Porsche and Range Rover suspension, and Arabic information. All existing links remain. The supplemental directory links to existing canonical sources and records uncertainty on vehicle fitment or pending work. It does not change sitemap or browser index directives. The proposed llms.txt convention is a supplemental directory format. Google states its existing Search best practices apply to generative features. [llms.txt format](https://llmstxt.org/) · [Google generative AI optimization guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) · [Assistant tool review](14-assistant-facing-tools-review.md)

## Visibility evidence

Two completed Google Search observations exposed conventional official-site results. Neither had an AI Overview in the reviewed render. A third initial render for a COMAND symptom was inconclusive. Automatic approval review stopped deeper inspection in the signed-in browser because that session also exposed private Business Profile controls. Google AI Mode, ChatGPT Search, Gemini, Perplexity and Bing/Copilot were prepared as repeatable product tests. The benchmark labels every unperformed test separately. No observed AI visibility or citation rate is calculated. [Benchmark register](15-ai-search-benchmark.csv) · [Measurement plan](16-analytics-and-conversion-measurement-plan.md)
