import { infotainmentDrivetrain } from './infotainment-drivetrain';
import { mechanicalMaintenance } from './mechanical-maintenance';
import { electricalExterior } from './electrical-exterior';
import { programsLocal } from './programs-local';

export const serviceOptimizations = [
  ...infotainmentDrivetrain,
  ...mechanicalMaintenance,
  ...electricalExterior,
  ...programsLocal,
];
