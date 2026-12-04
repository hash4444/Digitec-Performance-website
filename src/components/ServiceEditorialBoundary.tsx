import { lazy, type ComponentType, type ReactNode } from 'react';
import { useLocale } from '@/i18n/use-locale';
import type { ServiceLocaleCopy, ServiceOptimization } from '@/data/service-optimization/types';
import { ServiceOptimizationContent } from '@/components/ServiceOptimizationContent';

interface Props {
  id: string;
  children: (copy?: ServiceLocaleCopy) => ReactNode;
}

export interface ServiceEditorialProps {
  optimization?: ServiceLocaleCopy;
}

// These groups keep the review datasets out of browser code and fetch at most
// one authored content chunk for an existing service destination.
const groups: { ids: readonly string[]; load: () => Promise<readonly ServiceOptimization[]> }[] = [
  {
    ids: ['head-unit-repair-dubai', 'cadillac-cue-screen-repair-dubai', 'mercedes-audio-upgrade-dubai',
      'transmission-repair-dubai', 'mercedes-transmission-repair-dubai', 'brake-repair-dubai',
      'mercedes-brake-repair-dubai', 'suspension-repair-dubai', 'mercedes-suspension-repair-dubai',
      'steering-repair-dubai', 'mercedes-steering-repair-dubai'],
    load: () => import('@/data/service-optimization/infotainment-drivetrain').then(module => module.infotainmentDrivetrain),
  },
  {
    ids: ['mechanical-repair-dubai', 'mercedes-mechanical-repair-dubai', 'exhaust-repair-dubai',
      'mercedes-exhaust-repair-dubai', 'fuel-system-repair-dubai', 'mercedes-fuel-system-repair-dubai',
      'car-service-dubai', 'oil-change-dubai', 'mercedes-oil-change-dubai', 'tire-repair-dubai', 'mercedes-tire-repair-dubai'],
    load: () => import('@/data/service-optimization/mechanical-maintenance').then(module => module.mechanicalMaintenance),
  },
  {
    ids: ['battery-replacement-dubai', 'mercedes-battery-replacement-dubai', 'car-diagnostics-dubai',
      'mercedes-diagnostics-dubai', 'auto-electrical-repair-dubai', 'mercedes-electrical-repair-dubai',
      'car-ac-repair-dubai', 'mercedes-ac-repair-dubai', 'soft-close-door-repair-dubai', 'soft-close-door-installation',
      'car-body-repair-dubai', 'mercedes-body-repair-dubai', 'paint-protection-dubai', 'paint-protection-film',
      'ceramic-coating', 'car-polishing-dubai'],
    load: () => import('@/data/service-optimization/electrical-exterior').then(module => module.electricalExterior),
  },
  {
    ids: ['garage-near-me-dubai', 'roadside-assistance-dubai', 'car-garage-dubai', 'tuning', 'vrx'],
    load: () => import('@/data/service-optimization/programs-local').then(module => module.programsLocal),
  },
];

const byService = new Map(groups.flatMap(group => {
  const GroupContent = lazy(async () => {
    const records = await group.load();
    const byId = new Map(records.map(record => [record.id, record]));
    return {
      default: function EditorialGroup({ id, children }: Props) {
        const { isArabic } = useLocale();
        const record = byId.get(id);
        return <>{children(isArabic ? record?.ar : record?.en)}</>;
      },
    };
  });
  return group.ids.map(id => [id, GroupContent] as const);
}));

export function ServiceEditorialBoundary({ id, children }: { id?: string; children: Props['children'] }) {
  const GroupContent = id ? byService.get(id) : undefined;
  return GroupContent ? <GroupContent id={id}>{children}</GroupContent> : <>{children()}</>;
}

export function withServiceOptimization(id: string, Page: ComponentType<ServiceEditorialProps>) {
  return function EditorialServicePage() {
    return <ServiceEditorialBoundary id={id}>{optimization => <Page optimization={optimization} />}</ServiceEditorialBoundary>;
  };
}

export function ExistingServiceEditorial({ id }: { id: string }) {
  return <ServiceEditorialBoundary id={id}>{copy => <ServiceOptimizationContent copy={copy} standalone />}</ServiceEditorialBoundary>;
}
