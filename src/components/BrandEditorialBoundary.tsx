import { lazy, type ReactNode } from 'react';
import { useLocale } from '@/i18n/use-locale';
import type { BrandOptimization, BrandLocaleCopy } from '@/data/brand-optimization/types';

type Copy = Pick<BrandOptimization, 'en' | 'ar'>;
type EditorialChildren = (copy?: BrandLocaleCopy) => ReactNode;

const loaders = import.meta.glob<Copy>('/src/data/brand-optimization/hubs/*.ts', { import: 'default' });
const hubs = new Map(Object.entries(loaders).map(([path, load]) => [
  path.slice(path.lastIndexOf('/') + 1, -3),
  lazy(async () => {
    const copy = await load();
    return {
      default: function LocalizedBrandEditorial({ children }: { children: EditorialChildren }) {
        const { isArabic } = useLocale();
        return <>{children(isArabic ? copy.ar : copy.en)}</>;
      },
    };
  }),
] as const));

export function BrandEditorialBoundary({ slug, children }: { slug?: string; children: EditorialChildren }) {
  const id = slug?.replace(/-service-dubai$/, '');
  const Editorial = id ? hubs.get(id) : undefined;
  return Editorial ? <Editorial>{children}</Editorial> : <>{children()}</>;
}
