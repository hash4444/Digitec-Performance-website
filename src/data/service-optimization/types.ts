export interface ServiceEditorialLink {
  path: string;
  label: string;
}

export interface ServiceEditorialSection {
  heading: string;
  paragraphs: readonly string[];
  links?: readonly ServiceEditorialLink[];
}

export interface ServiceLocaleCopy {
  title?: string;
  description?: string;
  heading?: string;
  intro?: string;
  sections: readonly ServiceEditorialSection[];
  enquiry?: string;
}

export interface ServiceOptimization {
  id: string;
  batch: `L3.${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}`;
  en: ServiceLocaleCopy;
  ar?: ServiceLocaleCopy;
  componentIds?: readonly string[];
  symptomIds?: readonly string[];
  systemIds?: readonly string[];
  evidence: readonly string[];
}
