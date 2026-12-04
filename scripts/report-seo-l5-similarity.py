#!/usr/bin/env python3
"""Compare L4 and L5 initial brand-service HTML for content repetition by language."""

from argparse import ArgumentParser
from collections import defaultdict
from dataclasses import dataclass, field
from html.parser import HTMLParser
from itertools import combinations
import json
from pathlib import Path
import os
import re
import unicodedata
from urllib.parse import urlsplit

VOID_TAGS = frozenset('area base br col embed hr img input link meta param source track wbr'.split())
EDITORIAL = ('data-service-optimization', 'data-brand-service-optimization')
SCORE_LIMIT = 0.80
MIN_WORDS = 6
SHINGLE_WIDTH = 3
TEXT_FIELDS = {
    'title': 'Title',
    'description': 'Meta description',
    'h1': 'Primary H1',
    'hero': 'Introduction',
    'faq': 'FAQ questions and answers',
    'symptoms': 'Symptom list',
    'process_parts': 'Diagnostic steps and component/parts text',
    'specialist': 'Inherited specialist sections',
    'authored': 'New L5 editorial sections',
}


@dataclass
class Node:
    tag: str
    attrs: dict = field(default_factory=dict)
    children: list = field(default_factory=list)

    def walk(self, omit_attr=None):
        if omit_attr and self.attrs.get(omit_attr) == 'true':
            return
        yield self
        for child in self.children:
            if isinstance(child, Node):
                yield from child.walk(omit_attr)

    def text(self):
        if self.tag in ('script', 'style', 'svg', 'noscript'):
            return ''
        return ''.join(child if isinstance(child, str) else child.text() for child in self.children)


class Document(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.root = Node('root')
        self.parents = [self.root]
        self.feed(source)
        self.close()

    def handle_starttag(self, tag, attrs):
        node = Node(tag, dict(attrs))
        self.parents[-1].children.append(node)
        if tag not in VOID_TAGS:
            self.parents.append(node)

    def handle_endtag(self, tag):
        for index in range(len(self.parents) - 1, 0, -1):
            if self.parents[index].tag == tag:
                del self.parents[index:]
                return

    def handle_data(self, data):
        self.parents[-1].children.append(data)


def visible(nodes):
    return ' '.join(node.text().strip() for node in nodes if node.text().strip())


def find(nodes, predicate):
    return next((node for node in nodes if predicate(node)), Node('missing'))


def include_link(value):
    path = urlsplit(value)
    return not path.netloc and bool(re.match(r'^/(?:ar/)?(?:brands/|services/|blog/|porsche/|mercedes/|tuning(?:/|$)|vrx(?:/|$))', path.path))


def unique_links(node, omit_attr=None):
    return tuple(sorted({item.attrs['href'] for item in node.walk(omit_attr)
                         if item.tag == 'a' and include_link(item.attrs.get('href', ''))}))


def extract(html):
    root = Document(html).root
    title = find(root.walk(), lambda n: n.tag == 'title')
    description = find(root.walk(), lambda n: n.tag == 'meta' and n.attrs.get('name') == 'description')
    main = find(root.walk(), lambda n: n.tag == 'main')
    if main.tag == 'missing':
        raise ValueError('Missing main element in a brand-service owner')
    nodes = list(main.walk())
    hero = find((n for n in nodes if n.tag == 'section'), lambda n: any(c.tag == 'h1' for c in n.walk()))
    intro = find(hero.walk(), lambda n: n.tag == 'p' and n.attrs.get('class', '').startswith('mb-8 max-w-2xl'))
    by_id = {n.attrs['id']: n for n in nodes if 'id' in n.attrs}

    def section(node_id):
        return by_id.get(node_id, Node('missing'))

    faq = section('service-faqs')
    faq_nodes = (n for n in faq.walk() if n.tag == 'button' or n.attrs.get('role') == 'region')
    symptoms = (n for n in section('service-symptoms').walk() if n.tag == 'span'
                and n.attrs.get('class', '').startswith('text-gray-300'))
    process = [n for n in section('service-process').walk() if n.tag in ('h3', 'p')]
    sections = [n for n in nodes if n.tag == 'section']
    parts = find((n for n in sections if n is not hero),
                 lambda n: any('lucide-shield-check' in c.attrs.get('class', '') for c in n.walk()))
    process.extend(n for n in parts.walk() if n.tag == 'p')
    specialist = [section('service-scope'), section('service-guides')]
    specialist.extend(n for n in nodes if n.attrs.get(EDITORIAL[0]) == 'true')
    authored = find(nodes, lambda n: n.attrs.get(EDITORIAL[1]) == 'true')

    def copy_blocks(groups):
        return visible(n for group in groups for n in group.walk() if n.tag in ('h2', 'h3', 'p'))

    return {
        'title': title.text(),
        'description': description.attrs.get('content', ''),
        'h1': find(main.walk(), lambda n: n.tag == 'h1').text(),
        'hero': intro.text(),
        'faq': visible(faq_nodes),
        'symptoms': visible(symptoms),
        'process_parts': visible(process),
        'specialist': copy_blocks(specialist),
        'authored': copy_blocks([authored]),
        'main_links': unique_links(main, EDITORIAL[1]),
        'authored_links': unique_links(authored),
        'guarded': (main.attrs.get('data-l5-preliminary') == 'true' or main.attrs.get('data-l5-electrified') == 'true'
                    or any('data-l5-fitment' in n.attrs for n in nodes)),
    }


def tokens(text):
    normalized = unicodedata.normalize('NFKC', text).casefold().translate(str.maketrans('أإآٱى', 'ااااي'))
    normalized = ''.join(c for c in normalized if c != 'ـ' and not unicodedata.combining(c))
    return tuple(re.findall(r'[^\W_]+', normalized))


def brand_pattern(brand):
    names = {brand['id'], brand['nameEn'], brand['nameAr'], *brand.get('alternativeNames', []), *brand.get('arabicAliases', [])}
    normalized = sorted({' '.join(tokens(name)) for name in names if name}, key=lambda item: (-len(item), item))
    pattern = '|'.join(re.escape(value) for value in normalized if value)
    return re.compile(r'(?<!\S)(?:' + pattern + r')(?!\S)')


def word_forms(source, pattern):
    exact = tokens(source)
    masked = pattern.sub('_brand_', ' '.join(exact)).split()
    return exact, tuple(zip(*(masked[i:] for i in range(SHINGLE_WIDTH)))) if len(masked) >= MIN_WORDS else ()


def exact_groups(forms):
    grouped = defaultdict(list)
    for key, value in forms.items():
        if value:
            grouped[value].append(key)
    return sorted((sorted(group) for group in grouped.values() if len(group) > 1),
                  key=lambda group: (-len(group), group))


def comparisons(documents, key, patterns, by_path):
    exact, shingles = {}, {}
    for path, doc in documents.items():
        value = doc[key]
        exact[path], triples = word_forms(value, patterns[by_path[path]['brandId']])
        shingles[path] = set(triples)
    clusters = exact_groups(exact)
    duplicates = {tuple(pair) for cluster in clusters for pair in combinations(cluster, 2)}
    # Threshold requires each pair to share at least this fraction of the larger set.
    # Skip different-sized texts that could not reach the limit even with complete overlap.
    eligible = sorted(((p, s) for p, s in shingles.items() if s), key=lambda item: (len(item[1]), item[0]))
    near = {}
    for index, (left, a) in enumerate(eligible):
        length = len(a)
        for right, b in eligible[index + 1:]:
            if length < SCORE_LIMIT * len(b):
                break
            pair = tuple(sorted((left, right)))
            if pair in duplicates:
                continue
            overlap = len(a & b)
            score = overlap / (len(a) + len(b) - overlap)
            if score >= SCORE_LIMIT:
                near[pair] = round(score, 4)
    return clusters, duplicates, near


def isolated_counts(pairs, records):
    return {
        'indexable_pairs': sum(records[a]['indexable'] and records[b]['indexable'] for a, b in pairs),
        'noindex_involved_pairs': sum(not (records[a]['indexable'] and records[b]['indexable']) for a, b in pairs),
    }


def link_groups(documents, field, collapse_brand=False):
    def steps(urls):
        if not collapse_brand:
            return urls
        # Collapse the brand slug but retain distinct service destinations and fragments.
        return tuple(sorted(re.sub(r'(?<=/brands/)[a-z0-9-]+-service-dubai(?=/|$)', '_brand_', url) for url in urls))

    return exact_groups({path: steps(doc[field]) for path, doc in documents.items()})


def summarize_links(documents):
    return {
        'inherited_patterns': link_groups(documents, 'main_links', collapse_brand=True),
        'authored_exact_urls': link_groups(documents, 'authored_links'),
    }


def path_pair(pair):
    return ' ↔ '.join(f'`{path}`' for path in pair)


def report(summary, paths, details, evidence_link):
    out = [
        '# L5 content quality and similarity review',
        '',
        'The comparison covers all 848 initial HTML paths in the 424 L2 brand-service relationships. English and Arabic were compared independently. The previous L4 build is the baseline. The candidate includes authored L5 material and scope restrictions on existing routes. [Route inventory](02-brand-service-page-inventory.csv) · [Validation report](16-regression-and-validation-report.md)',
        '',
        '## Comparison method',
        '',
        'Extracted rendered titles, meta descriptions, primary H1s, the main service introduction, the real accordion questions and answers, symptom lists, diagnostic and parts copy, inherited editorial and guide sections, and marked L5 sections. Header, footer, SVG icons and booking controls are outside these text measurements. The inherited link check covers internal service and owner links inside the main content, including the existing related-service grid. The L5 link check covers only links inside its editorial marker.',
        '',
        'Exact matches use token sequences after Unicode NFKC normalization, case folding, punctuation removal, Arabic letter and diacritic normalization and whitespace collapse. For high similarity, the current manufacturer and registered aliases are masked in each page to reveal brand-substituted prose. The score is set Jaccard similarity of contiguous three-token shingles, with a threshold of **0.80** and at least six tokens on each page. Exact pairs are counted separately from high-similarity pairs. The threshold is an editorial triage rule. It measures repeat wording, regardless of whether the information is factual or approved.',
        '',
        '## Exact and high-similarity pairs',
        '',
        'A pair is new when it crossed either threshold in the candidate and met neither threshold in L4. A previously exact pair moving to near similarity, or the reverse, is inherited. Candidate indexed pairs have two indexable URLs. The noindex-involved count includes mixed pairs. The scope guard column counts new pairs involving at least one route marked for preliminary review, fitted powertrain or assessment-only electrified scope.',
        '',
        '| Locale and field | L4 exact / high | L5 exact / high | New pairs / with scope guard | Candidate indexed / noindex-involved |',
        '| --- | ---: | ---: | ---: | ---: |',
    ]
    for language, fields in summary.items():
        for key, stat in fields.items():
            out.append(f"| {language.upper()} · {TEXT_FIELDS[key]} | {stat['before_exact']:,} / {stat['before_near']:,} | {stat['after_exact']:,} / {stat['after_near']:,} | {stat['new']:,} / {stat['scope_guard_involved']:,} | {stat['indexable_pairs']:,} / {stat['noindex_involved_pairs']:,} |")
    out.extend(['', '## Editorial review priorities', ''])
    for language, fields in details.items():
        out.append(f'### {language.upper()}')
        out.append('')
        authored = fields['text']['authored']
        out.append(f"- **Authored L5 material.** {fields['authored_paths']} pages with marked body copy yielded {len(authored['after_clusters'])} exact clusters and {len(authored['after_near'])} high-similarity pairs.")
        candidates = [(key, fields['text'][key]['after_clusters'][0]) for key in TEXT_FIELDS
                      if key != 'authored' and fields['text'][key]['after_clusters']]
        for key, group in sorted(candidates, key=lambda item: (-len(item[1]), item[0]))[:3]:
            location = sum(paths[path]['indexable'] for path in group)
            examples = ', '.join(f'`{path}`' for path in group[:3])
            out.append(f'- **{TEXT_FIELDS[key]}.** The largest exact cluster spans {len(group)} pages, with {location} indexable. Examples include {examples}.')
        flags = [(field, pair) for field, data in fields['text'].items() for pair in data['new']
                 if all(paths[path]['indexable'] for path in pair)]
        if flags:
            field, pair = flags[0]
            out.append(f'- **New indexed review example.** {TEXT_FIELDS[field]} meets the threshold at {path_pair(pair)}.')
        meta_clusters = fields['text']['description']['after_clusters']
        exact_indexed_descriptions = sum(sum(paths[path]['indexable'] for path in cluster) >= 2 for cluster in meta_clusters)
        if meta_clusters:
            out.append(f'- **Exact description clusters.** {len(meta_clusters)} clusters, of which {exact_indexed_descriptions} contain more than one indexable page.')
        out.append('')
    out.extend([
        'The shared preliminary-review language repeats deliberately across rare-brand services. This makes the scope clear while the operation, tooling or provider is unconfirmed. These clusters should stay framed as enquiries during the workshop review. Some assessment-only and powertrain notices also share wording. Legacy repetitive FAQs and process explanations remain an editorial review opportunity, especially for two indexable destinations serving similar intents. Preserve accurate shared symptom vocabulary and add specificity where approved fitment and operational evidence support it.',
        '',
        '## Internal link patterns',
        '',
        '| Locale | L4 repeated internal patterns | L5 repeated internal patterns | L5 repeated authored exact target sets |',
        '| --- | ---: | ---: | ---: |',
    ])
    for language, fields in details.items():
        links = fields['links']
        out.append(f"| {language.upper()} | {len(links['before']['inherited_patterns'])} | {len(links['after']['inherited_patterns'])} | {len(links['after']['authored_exact_urls'])} |")
    out.extend([
        '',
        'The inherited pattern comparison masks the manufacturer path segment and retains the actual service suffixes, guide paths and target fragments. The authored comparison retains exact destinations. A repeated link to the same supported generic owner or brand hub reflects shared canonical ownership. Review the contextual anchor and diagnostic step before treating repetition as a content issue.',
        '',
        f'The local evidence file contains all exact clusters, shingled pairs, threshold changes and repeated link patterns. [Similarity evidence]({evidence_link})',
        '',
        '## Reproduce from the L5 worktree',
        '',
        '```sh',
        'python3 scripts/report-seo-l5-similarity.py',
        '```',
        '',
    ])
    return '\n'.join(out)


def run(options):
    manifest = json.loads(options.inventory.read_text())
    by_path = {record['path']: record for record in manifest['records']}
    assert len(by_path) == 848
    patterns = {brand['id']: brand_pattern(brand) for brand in manifest['brands']}
    data = {}
    for stage, root in (('before', options.baseline), ('after', options.candidate)):
        data[stage] = {path: extract((root / path.lstrip('/') / 'index.html').read_text()) for path in by_path}
    summary, details = {}, {}
    for language in ('en', 'ar'):
        documents = {stage: {path: doc for path, doc in values.items() if by_path[path]['language'] == language}
                     for stage, values in data.items()}
        summary[language], text = {}, {}
        for key in TEXT_FIELDS:
            prior_groups, prior_duplicates, prior_near = comparisons(documents['before'], key, patterns, by_path)
            now_groups, now_duplicates, now_near = comparisons(documents['after'], key, patterns, by_path)
            after_pairs = now_duplicates | set(now_near)
            new = sorted(after_pairs - prior_duplicates - set(prior_near))
            summary[language][key] = {
                'before_exact': len(prior_duplicates),
                'before_near': len(prior_near),
                'after_exact': len(now_duplicates),
                'after_near': len(now_near),
                'new': len(new),
                'scope_guard_involved': sum(any(documents['after'][path]['guarded'] for path in pair) for pair in new),
                **isolated_counts(after_pairs, by_path),
            }
            text[key] = {
                'before_clusters': prior_groups, 'after_clusters': now_groups,
                'before_near': [[*pair, score] for pair, score in sorted(prior_near.items())],
                'after_near': [[*pair, score] for pair, score in sorted(now_near.items())],
                'new': new,
            }
        details[language] = {
            'text': text,
            'authored_paths': sum(bool(doc['authored']) for doc in documents['after'].values()),
            'links': {stage: summarize_links(docs) for stage, docs in documents.items()},
        }
    options.details.parent.mkdir(parents=True, exist_ok=True)
    options.details.write_text(json.dumps({'summary': summary, 'languages': details}, ensure_ascii=False) + '\n')
    options.report.parent.mkdir(parents=True, exist_ok=True)
    options.report.write_text(report(summary, by_path, details, os.path.relpath(options.details, options.report.parent)), encoding='utf-8')
    print(f'Analysed {len(by_path)} before-and-after paths and wrote {options.report}.')


if __name__ == '__main__':
    parser = ArgumentParser(description=__doc__)
    parser.add_argument('--baseline', type=Path, default=Path('../Digitec-Performance-L4/dist'))
    parser.add_argument('--candidate', type=Path, default=Path('dist'))
    parser.add_argument('--inventory', type=Path, default=Path('release-qa.local/l5/registry-selection.json'))
    parser.add_argument('--report', type=Path, default=Path('docs/seo/L5/13-content-quality-and-similarity-review.md'))
    parser.add_argument('--details', type=Path, default=Path('release-qa.local/l5/content-similarity.json'))
    args = parser.parse_args()
    run(args)
