import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

export type BrandLocaleCopy = ServiceLocaleCopy;

export interface BrandOptimization {
  id: string;
  batch: `L4.${1 | 2 | 3 | 4 | 5 | 6 | 7}`;
  en: BrandLocaleCopy;
  ar: BrandLocaleCopy;
  modelIds?: readonly string[];
  componentIds?: readonly string[];
  systemIds?: readonly string[];
  symptomIds?: readonly string[];
  evidence: readonly string[];
}
