import { Link } from 'react-router-dom';
import type { ServiceLocaleCopy } from '@/data/service-optimization/types';
import { useSeo, type SeoProps } from '@/hooks/use-seo';

interface Props {
  copy?: ServiceLocaleCopy;
  standalone?: boolean;
  brand?: boolean;
  brandService?: boolean;
}

/** Renders authored guidance in initial HTML. Existing booking controls remain separate. */
export function ServiceOptimizationContent({ copy, standalone, brand, brandService }: Props) {
  if (!copy) return null;

  return (
    <div
      data-service-optimization={brand || brandService ? undefined : 'true'}
      data-brand-optimization={brand ? 'true' : undefined}
      data-brand-service-optimization={brandService ? 'true' : undefined}
      className={standalone ? 'mx-auto max-w-5xl space-y-8 px-5 py-12 sm:px-8 sm:py-16' : 'space-y-8'}
    >
      {copy.intro && <p className="text-lg leading-relaxed">{copy.intro}</p>}
      {copy.sections.map(section => (
        <section key={section.heading} className="space-y-4">
          <h2 className="text-2xl font-bold sm:text-3xl">{section.heading}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph} className="leading-relaxed">{paragraph}</p>)}
          {!!section.links?.length && (
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {section.links.map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="text-burnt-orange underline">{link.label}</Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
      {copy.enquiry && <p className="border-t border-white/10 pt-5 leading-relaxed">{copy.enquiry}</p>}
    </div>
  );
}

/** Page titles can change without changing commercial Service or OfferCatalog claims. */
export function useOptimizedServiceSeo(base: SeoProps, copy?: ServiceLocaleCopy) {
  const { title, description } = copy ?? {};
  const jsonLd = title && base.jsonLd && !Array.isArray(base.jsonLd) && Array.isArray(base.jsonLd['@graph'])
    ? {
        ...base.jsonLd,
        '@graph': base.jsonLd['@graph'].map(node => node?.['@type'] === 'WebPage' ? { ...node, name: title } : node),
      }
    : base.jsonLd;
  useSeo({
    ...base,
    title: title ?? base.title,
    description: description ?? base.description,
    ogTitle: title ?? base.ogTitle,
    ogDescription: description ?? base.ogDescription,
    twitterTitle: title ?? base.twitterTitle,
    twitterDescription: description ?? base.twitterDescription,
    jsonLd,
  });
}
