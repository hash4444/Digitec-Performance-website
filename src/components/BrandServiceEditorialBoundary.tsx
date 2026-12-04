import { lazy, type ReactNode } from 'react';
import type { ServiceLocaleCopy } from '@/data/service-optimization/types';
import { useLocale } from '@/i18n/use-locale';

type Copy = Record<'en' | 'ar', ServiceLocaleCopy>;
type EditorialChildren = (copy?: ServiceLocaleCopy) => ReactNode;

const loaders = import.meta.glob<Copy>('/src/data/brand-service-optimization/pages/*.ts', { import: 'default' });
const pages = new Map(Object.entries(loaders).map(([file, load]) => [
  file.slice(file.lastIndexOf('/') + 1, -3),
  lazy(async () => {
    const copy = await load();
    return {
      default: function LocalizedBrandServiceEditorial({ children }: { children: EditorialChildren }) {
        const { isArabic } = useLocale();
        return <>{children(isArabic ? copy.ar : copy.en)}</>;
      },
    };
  }),
] as const));

export function BrandServiceEditorialBoundary(
  { brandSlug, serviceSlug, children }: { brandSlug?: string; serviceSlug?: string; children: EditorialChildren },
) {
  const Editorial = pages.get(`${brandSlug?.replace(/-service-dubai$/, '')}--${serviceSlug}`);
  return Editorial ? <Editorial>{children}</Editorial> : <>{children()}</>;
}
