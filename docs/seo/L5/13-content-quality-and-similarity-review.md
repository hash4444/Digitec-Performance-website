# L5 content quality and similarity review

The comparison covers all 848 initial HTML paths in the 424 L2 brand-service relationships. English and Arabic were compared independently. The previous L4 build is the baseline. The candidate includes authored L5 material and scope restrictions on existing routes. [Route inventory](02-brand-service-page-inventory.csv) · [Validation report](16-regression-and-validation-report.md)

## Comparison method

Extracted rendered titles, meta descriptions, primary H1s, the main service introduction, the real accordion questions and answers, symptom lists, diagnostic and parts copy, inherited editorial and guide sections, and marked L5 sections. Header, footer, SVG icons and booking controls are outside these text measurements. The inherited link check covers internal service and owner links inside the main content, including the existing related-service grid. The L5 link check covers only links inside its editorial marker.

Exact matches use token sequences after Unicode NFKC normalization, case folding, punctuation removal, Arabic letter and diacritic normalization and whitespace collapse. For high similarity, the current manufacturer and registered aliases are masked in each page to reveal brand-substituted prose. The score is set Jaccard similarity of contiguous three-token shingles, with a threshold of **0.80** and at least six tokens on each page. Exact pairs are counted separately from high-similarity pairs. The threshold is an editorial triage rule. It measures repeat wording, regardless of whether the information is factual or approved.

## Exact and high-similarity pairs

A pair is new when it crossed either threshold in the candidate and met neither threshold in L4. A previously exact pair moving to near similarity, or the reverse, is inherited. Candidate indexed pairs have two indexable URLs. The noindex-involved count includes mixed pairs. The scope guard column counts new pairs involving at least one route marked for preliminary review, fitted powertrain or assessment-only electrified scope.

| Locale and field | L4 exact / high | L5 exact / high | New pairs / with scope guard | Candidate indexed / noindex-involved |
| --- | ---: | ---: | ---: | ---: |
| EN · Title | 0 / 4,807 | 0 / 3,555 | 1 / 1 | 2,114 / 1,441 |
| EN · Meta description | 0 / 29,074 | 7 / 20,815 | 6 / 6 | 8,446 / 12,376 |
| EN · Primary H1 | 0 / 1 | 0 / 30 | 29 / 28 | 14 / 16 |
| EN · Introduction | 9 / 2,079 | 208 / 1,719 | 582 / 582 | 793 / 1,134 |
| EN · FAQ questions and answers | 8 / 3,085 | 573 / 2,397 | 541 / 541 | 1,445 / 1,525 |
| EN · Symptom list | 1,936 / 1,478 | 1,534 / 1,123 | 8 / 8 | 1,537 / 1,120 |
| EN · Diagnostic steps and component/parts text | 1,365 / 1,723 | 1,564 / 1,330 | 539 / 539 | 1,430 / 1,464 |
| EN · Inherited specialist sections | 1,540 / 0 | 1,540 / 0 | 0 / 0 | 1,540 / 0 |
| EN · New L5 editorial sections | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| AR · Title | 0 / 5,085 | 0 / 3,674 | 0 / 0 | 2,222 / 1,452 |
| AR · Meta description | 0 / 4,985 | 7 / 3,603 | 6 / 6 | 2,174 / 1,436 |
| AR · Primary H1 | 0 / 1,005 | 0 / 768 | 24 / 24 | 242 / 526 |
| AR · Introduction | 9 / 4,630 | 11 / 3,063 | 14 / 14 | 1,852 / 1,222 |
| AR · FAQ questions and answers | 8 / 4,587 | 573 / 3,709 | 539 / 539 | 2,318 / 1,964 |
| AR · Symptom list | 4,919 / 0 | 3,950 / 0 | 8 / 8 | 2,384 / 1,566 |
| AR · Diagnostic steps and component/parts text | 1,945 / 67,078 | 2,270 / 53,590 | 0 / 0 | 29,481 / 26,379 |
| AR · Inherited specialist sections | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| AR · New L5 editorial sections | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

## Editorial review priorities

### EN

- **Authored L5 material.** 96 pages with marked body copy yielded 0 exact clusters and 0 high-similarity pairs.
- **Inherited specialist sections.** The largest exact cluster spans 56 pages, with 56 indexable. Examples include `/brands/bmw-service-dubai/ac-repair`, `/brands/bmw-service-dubai/battery-replacement`, `/brands/bmw-service-dubai/body-repair`.
- **FAQ questions and answers.** The largest exact cluster spans 34 pages, with 12 indexable. Examples include `/brands/bugatti-service-dubai/ac-repair`, `/brands/bugatti-service-dubai/battery-replacement`, `/brands/bugatti-service-dubai/body-repair`.
- **Diagnostic steps and component/parts text.** The largest exact cluster spans 34 pages, with 12 indexable. Examples include `/brands/bugatti-service-dubai/ac-repair`, `/brands/bugatti-service-dubai/battery-replacement`, `/brands/bugatti-service-dubai/body-repair`.
- **New indexed review example.** Primary H1 meets the threshold at `/brands/bugatti-service-dubai/ac-repair` ↔ `/brands/koenigsegg-service-dubai/ac-repair`.
- **Exact description clusters.** 5 clusters, of which 0 contain more than one indexable page.

### AR

- **Authored L5 material.** 96 pages with marked body copy yielded 0 exact clusters and 0 high-similarity pairs.
- **FAQ questions and answers.** The largest exact cluster spans 34 pages, with 12 indexable. Examples include `/ar/brands/bugatti-service-dubai/ac-repair`, `/ar/brands/bugatti-service-dubai/battery-replacement`, `/ar/brands/bugatti-service-dubai/body-repair`.
- **Diagnostic steps and component/parts text.** The largest exact cluster spans 34 pages, with 12 indexable. Examples include `/ar/brands/bugatti-service-dubai/ac-repair`, `/ar/brands/bugatti-service-dubai/battery-replacement`, `/ar/brands/bugatti-service-dubai/body-repair`.
- **Symptom list.** The largest exact cluster spans 32 pages, with 32 indexable. Examples include `/ar/brands/aston-martin-service-dubai/brake-repair`, `/ar/brands/audi-service-dubai/brake-repair`, `/ar/brands/bentley-service-dubai/brake-repair`.
- **New indexed review example.** Primary H1 meets the threshold at `/ar/brands/bugatti-service-dubai/ac-repair` ↔ `/ar/brands/koenigsegg-service-dubai/ac-repair`.
- **Exact description clusters.** 5 clusters, of which 0 contain more than one indexable page.

The shared preliminary-review language repeats deliberately across rare-brand services. This makes the scope clear while the operation, tooling or provider is unconfirmed. These clusters should stay framed as enquiries during the workshop review. Some assessment-only and powertrain notices also share wording. Legacy repetitive FAQs and process explanations remain an editorial review opportunity, especially for two indexable destinations serving similar intents. Preserve accurate shared symptom vocabulary and add specificity where approved fitment and operational evidence support it.

## Internal link patterns

| Locale | L4 repeated internal patterns | L5 repeated internal patterns | L5 repeated authored exact target sets |
| --- | ---: | ---: | ---: |
| EN | 22 | 23 | 22 |
| AR | 21 | 22 | 21 |

The inherited pattern comparison masks the manufacturer path segment and retains the actual service suffixes, guide paths and target fragments. The authored comparison retains exact destinations. A repeated link to the same supported generic owner or brand hub reflects shared canonical ownership. Review the contextual anchor and diagnostic step before treating repetition as a content issue.

The local evidence file contains all exact clusters, shingled pairs, threshold changes and repeated link patterns. [Similarity evidence](../../../release-qa.local/l5/content-similarity.json)

## Reproduce from the L5 worktree

```sh
python3 scripts/report-seo-l5-similarity.py
```
