import React from 'react';
import { porscheEnquiryHref } from '@/data/porscheEnquiry';
import { getElectrifiedServiceLabel } from '@/data/electrifiedServiceCopy';
import { useParams, Navigate } from 'react-router-dom';
import { Phone, MessageCircle, CheckCircle2, ArrowRight, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useSeo } from '@/hooks/use-seo';
import { BrandEditorialBoundary } from '@/components/BrandEditorialBoundary';
import { ServiceOptimizationContent } from '@/components/ServiceOptimizationContent';
import type { BrandLocaleCopy } from '@/data/brand-optimization/types';
import { brands, getBrandBySlug } from '@/data/brands';
import { getServiceBySlug } from '@/data/services';
import {
  BRAND_OFFER_CATALOG,
  buildBrand,
  buildBreadcrumb,
  buildFAQ,
  buildService,
  buildWebPage,
  pageGraph,
} from '@/lib/schema';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import BrandBookingForm from '@/components/BrandBookingForm';
import MercedesServiceBookingForm from '@/components/MercedesServiceBookingForm';
import { mercedesServiceCampaign } from '@/data/mercedesServiceCampaign';
import { BrandServiceScope } from '@/components/BrandServiceScope';
import { getServiceSprintBrand, getSprintServices, VOLKSWAGEN_SERVICE_OWNERS } from '@/data/brandServiceSprint';
import BrandPaintCareLinks from '@/components/BrandPaintCareLinks';
import MercedesMaintenanceScope from '@/components/MercedesMaintenanceScope';
import { GoogleReviews } from '@/components/GoogleReviews';
import { BRAND_PROFILES, getServicesForBrand } from '@/data/brandServices';
import { getPriorityBrandSeo, PRIORITY_BRAND_SLUGS } from '@/data/priorityBrandSeo';
import { audiModelPages, audiModelPath } from '@/data/audiModelPages';
import { CtaAssurance } from '@/components/TrustBar';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { useLocale } from '@/i18n/use-locale';
import { arBrandServices, arBrandServiceNames, localizeBrandToArabic } from '@/i18n/ar-brands';
import { localizeServiceToArabic } from '@/i18n/ar-services';
import ferrariEngineWorkshop from '@/assets/ferrari-engine-workshop-dubai.jpg';
import rangeRoverWorkshop from '@/assets/range-rover-workshop-dubai.png';
import defenderWorkshop from '@/assets/defender-workshop-dubai.jpg';
import lamborghiniWorkshop from '@/assets/lamborghini-workshop-dubai.jpg';
import lamborghiniUrusWorkshop from '@/assets/lamborghini-urus-workshop-dubai.jpg';
import porscheWorkshop from '@/assets/porsche-workshop-dubai.jpg';
import porscheGt3rsWorkshop from '@/assets/porsche-gt3rs-workshop-dubai.jpg';
import maybachWorkshop from '@/assets/maybach-workshop-dubai.jpg';
const mercedesAmgEngine = '/images/seo/mercedes-engine-repair-1086.webp';
import g63BrabusFinishedFront from '@/assets/g63-brabus-g800-finished-front.jpg';
import { mercedesModelPages } from '@/data/mercedesModelPages';
import { MERCEDES_PROBLEMS_PATH } from '@/data/mercedesProblemGuides';
import { MercedesRepairResources } from '@/components/MercedesRepairResources';
import { MercedesCaseStudyLinks } from '@/components/MercedesCaseStudyLinks';
import { mercedesCaseStudies } from '@/data/mercedesCaseStudies';
import { PORSCHE_HUB_INTRO, PORSCHE_HUB_FAQS, PORSCHE_HUB_SERVICES, PORSCHE_WHATSAPP_HREF } from '@/data/porscheHubContent';
import { BMW_CORE_SERVICES, BMW_ADDITIONAL_SERVICES, BMW_HUB_FAQS, BMW_HUB_INTRO, BMW_WHATSAPP_HREF } from '@/data/bmwHubContent';
import { MCLAREN_FAQS, MCLAREN_HUB_INTRO, MCLAREN_SERVICES, MCLAREN_WHATSAPP_HREF } from '@/data/mclarenHubContent';
import { FERRARI_HUB_SERVICES } from '@/data/ferrariHubContent';
import { LAMBORGHINI_FAQS, LAMBORGHINI_HUB_INTRO, LAMBORGHINI_SERVICES, LAMBORGHINI_WHATSAPP_HREF } from '@/data/lamborghiniHubContent';
import { ROLLS_ROYCE_FAQS, ROLLS_ROYCE_HUB_INTRO, ROLLS_ROYCE_SERVICES, ROLLS_ROYCE_WHATSAPP_HREF } from '@/data/rollsRoyceHubContent';
import { AUDI_FAQS, AUDI_HUB_INTRO, AUDI_SERVICES, AUDI_WHATSAPP_HREF } from '@/data/audiHubContent';
import { BENTLEY_FAQS, BENTLEY_HUB_INTRO, BENTLEY_SERVICES, BENTLEY_WHATSAPP_HREF } from '@/data/bentleyHubContent';
import { ROX_HUB_FAQS, ROX_HUB_INTRO } from '@/data/roxHubContent';
import { ASTON_HUB_INTRO, ASTON_FAQS, ASTON_SERVICES, ASTON_WHATSAPP_HREF } from '@/data/astonMartinHubContent';
import { LamborghiniWorkshopPhoto } from '@/components/LamborghiniWorkshopPhoto';
import R1HubPage from '@/components/R1HubPage';
import { applyR1BrandContent, getR1HubContent, getR1ParentContent, r1WhatsAppHref } from '@/data/r1HubContent';

const PorscheHubSections = React.lazy(() => import('@/components/PorscheHubSections'));
const PorscheKnowledgeCentre = React.lazy(() => import('@/components/PorscheKnowledgeCentre'));
const BmwKnowledgeHub = React.lazy(() => import('@/components/BmwKnowledgeHub'));
const BmwBookingActions = React.lazy(() => import('@/components/BmwHubSections').then((module) => ({ default: module.BmwBookingActions })));
const BmwBookingChecklist = React.lazy(() => import('@/components/BmwHubSections').then((module) => ({ default: module.BmwBookingChecklist })));
const BmwCoreServices = React.lazy(() => import('@/components/BmwHubSections').then((module) => ({ default: module.BmwCoreServices })));
const BmwWorkshopProof = React.lazy(() => import('@/components/BmwHubSections').then((module) => ({ default: module.BmwWorkshopProof })));
const FerrariKnowledgeCentre = React.lazy(() => import('@/components/FerrariKnowledgeCentre'));
const MclarenHubSections = React.lazy(() => import('@/components/MclarenHubSections').then((module) => ({ default: module.MclarenHubSections })));
const LamborghiniHubSections = React.lazy(() => import('@/components/LamborghiniHubSections').then((module) => ({ default: module.LamborghiniHubSections })));
const RollsRoyceHubSections = React.lazy(() => import('@/components/RollsRoyceHubSections').then((module) => ({ default: module.RollsRoyceHubSections })));
const AudiHubSections = React.lazy(() => import('@/components/AudiHubSections').then((module) => ({ default: module.AudiHubSections })));
const BentleyHubSections = React.lazy(() => import('@/components/BentleyHubSections').then((module) => ({ default: module.BentleyHubSections })));
const RoxHubSections = React.lazy(() => import('@/components/RoxHubSections').then((module) => ({ default: module.RoxHubSections })));
const AstonMartinHubSections = React.lazy(() => import('@/components/AstonMartinHubSections').then((module) => ({ default: module.AstonMartinHubSections })));

const mercedesWorkshop = '/images/mercedes-repair-dubai-hero.jpg';
const MERCEDES_META_TITLE = mercedesServiceCampaign.en.title;
const MERCEDES_META_DESCRIPTION = mercedesServiceCampaign.en.description;

type BrandPageDesign = {
  art: string;
  rhythm: 'precision' | 'editorial' | 'performance' | 'terrain' | 'technical';
  accent: string;
  accentRgb: string;
  heroPosition: string;
};

const DEFAULT_BRAND_PAGE_DESIGN: BrandPageDesign = {
  art: 'workshop',
  rhythm: 'technical',
  accent: '#ff6638',
  accentRgb: '255, 102, 56',
  heroPosition: 'center',
};

const BRAND_PAGE_DESIGNS: Record<string, BrandPageDesign> = {
  'mercedes-benz-service-dubai': { art: 'stuttgart', rhythm: 'precision', accent: '#c7ced6', accentRgb: '199, 206, 214', heroPosition: 'center 52%' },
  'maybach-service-dubai': { art: 'couture', rhythm: 'editorial', accent: '#d7bd82', accentRgb: '215, 189, 130', heroPosition: 'center 48%' },
  'porsche-service-dubai': { art: 'velocity', rhythm: 'performance', accent: '#ef5a43', accentRgb: '239, 90, 67', heroPosition: 'center 54%' },
  'audi-service-dubai': { art: 'quattro', rhythm: 'precision', accent: '#d24b50', accentRgb: '210, 75, 80', heroPosition: 'center' },
  'bmw-service-dubai': { art: 'bavaria', rhythm: 'technical', accent: '#4d9be8', accentRgb: '77, 155, 232', heroPosition: 'center' },
  'lamborghini-service-dubai': { art: 'wedge', rhythm: 'performance', accent: '#d8c44b', accentRgb: '216, 196, 75', heroPosition: 'center 46%' },
  'bentley-service-dubai': { art: 'coachbuilt', rhythm: 'editorial', accent: '#95b4a2', accentRgb: '149, 180, 162', heroPosition: 'center 46%' },
  'mclaren-service-dubai': { art: 'apex', rhythm: 'performance', accent: '#ff8a32', accentRgb: '255, 138, 50', heroPosition: 'center' },
  'ferrari-service-dubai': { art: 'scuderia', rhythm: 'performance', accent: '#ef4b3f', accentRgb: '239, 75, 63', heroPosition: 'center 44%' },
  'bugatti-service-dubai': { art: 'vitesse', rhythm: 'editorial', accent: '#77a7d2', accentRgb: '119, 167, 210', heroPosition: 'center' },
  'land-rover-service-dubai': { art: 'expedition', rhythm: 'terrain', accent: '#97aa91', accentRgb: '151, 170, 145', heroPosition: 'center' },
  'rolls-royce-service-dubai': { art: 'gallery', rhythm: 'editorial', accent: '#c9bca5', accentRgb: '201, 188, 165', heroPosition: 'center' },
  'aston-martin-service-dubai': { art: 'grand-tourer', rhythm: 'editorial', accent: '#8eb39f', accentRgb: '142, 179, 159', heroPosition: 'center 48%' },
  'maserati-service-dubai': { art: 'trident', rhythm: 'editorial', accent: '#6689b3', accentRgb: '102, 137, 179', heroPosition: 'center 48%' },
  'cadillac-service-dubai': { art: 'modernist', rhythm: 'technical', accent: '#d6b66f', accentRgb: '214, 182, 111', heroPosition: 'center' },
  'range-rover-service-dubai': { art: 'horizon', rhythm: 'terrain', accent: '#a5b49a', accentRgb: '165, 180, 154', heroPosition: 'center 52%' },
  'defender-service-dubai': { art: 'utility', rhythm: 'terrain', accent: '#a8b0a4', accentRgb: '168, 176, 164', heroPosition: 'center 48%' },
};

const RANGE_ROVER_META_TITLE = 'Range Rover Workshop Dubai | Repair & Service';
const RANGE_ROVER_META_DESCRIPTION = 'Range Rover workshop in Al Quoz, Dubai for Vogue, Sport, Velar and Evoque repair and service. JLR diagnostics, air suspension, cooling and ZF expertise.';
const DEFENDER_META_TITLE = 'Defender Repair Dubai | Land Rover Specialists | Digi-Tec';
const DEFENDER_META_DESCRIPTION = 'Land Rover Defender repair and service in Dubai for Defender 90, 110, 130, V8 and OCTA. JLR diagnostics, air suspension and 4x4 care in Al Quoz.';

const MERCEDES_SEO_COPY = {
  intro: 'Digi-Tec Performance Centre in Al Quoz provides Mercedes-Benz repair, scheduled maintenance and diagnostics for daily drivers, luxury models, G-Class and AMG vehicles. We begin with the reported symptom, scan data and a physical inspection, then explain the recommended scope before repair work starts.',
  dubai: 'Dubai heat, traffic and fine dust place extra load on Mercedes cooling systems, engine oil, batteries, rubber components and air conditioning. Our inspections account for the vehicle model, mileage and actual use rather than applying one generic schedule. Cooling performance, fluid condition, battery health, suspension wear and AC output receive particular attention.',
  expertise: 'Digi-Tec has Mercedes XENTRY diagnostic capability for fault tracing, live data and guided tests. Service resets, adaptations, coding and programming depend on the exact vehicle, module and available access. We identify the fitted engine, gearbox and suspension system before agreeing the scope; AIRMATIC air suspension, ABC hydraulic suspension and E-ACTIVE BODY CONTROL require different checks.',
  parts: 'Each estimate identifies the proposed parts and fluids before approval. Depending on the repair and owner preference, this can include genuine Mercedes-Benz parts, established OE-supplier components or a suitable customer-approved alternative. The correct Mercedes fluid specification, fitting procedure and post-repair checks matter more than a one-size-fits-all parts claim.',
  cta: 'For Mercedes repair, maintenance or a second-opinion inspection in Dubai, call +971 4 340 2223, message Digi-Tec on WhatsApp or use the booking form below. Include the model, year, mileage, warning message and symptoms so the workshop can prepare for the right first inspection.',
};

const MERCEDES_ARABIC_SEO_COPY = {
  intro: 'ديجي-تك ورشة مستقلة لصيانة وإصلاح مرسيدس بنز في القوز الصناعية 3 بدبي. نبدأ بوصف المشكلة وبيانات السيارة وسجل صيانتها، ثم نوضح نتائج الفحص والأعمال المقترحة قبل الموافقة على الإصلاح.',
  dubai: 'تؤخذ حرارة دبي والازدحام والغبار وطريقة الاستخدام في الاعتبار عند فحص التبريد والتكييف والبطارية والسوائل. تعتمد الصيانة المستحقة على تعليمات الطراز ومؤشر ASSYST والسجل والحالة الفعلية؛ ولا تُفرض فترة واحدة على جميع سيارات مرسيدس.',
  expertise: 'يتوفر لدينا تشخيص مرسيدس باستخدام XENTRY لقراءة الأعطال والبيانات وإجراء الفحوص الموجهة. تتوقف وظائف إعادة الضبط والتكييف والبرمجة على الطراز والوحدة والصلاحيات المتاحة، ويُؤكد نطاقها قبل إدراجها في العمل.',
  parts: 'يوضح عرض السعر القطع والسوائل المقترحة ومطابقتها لرقم الهيكل، إلى جانب أجرة العمل والفحوص المطلوبة. يمكن مناقشة القطع الأصلية أو خيارات الموردين المناسبة بحسب الإصلاح والتوفر وموافقة المالك.',
  cta: 'لحجز فحص مرسيدس في القوز، اتصل على ‎+971 4 340 2223 أو أرسل رسالة واتساب تتضمن الطراز وسنة الصنع والمسافة المقطوعة ونص التحذير أو الأعراض. تساعد هذه التفاصيل في تحديد الفحص الأول المناسب.',
};

const RANGE_ROVER_SEO_COPY = {
  intro: 'Digi-Tec Performance Centre in Al Quoz provides specialist Range Rover repair, scheduled maintenance and diagnostics for Range Rover, Range Rover Sport, Velar and Evoque models. We start with the reported symptom, diagnostic data and a physical inspection, then explain the recommended work and parts options before any repair begins.',
  dubai: 'Dubai heat, traffic and dust put extra demand on Range Rover cooling systems, air conditioning, batteries, air suspension and rubber components. Our inspection considers the exact model, mileage, service history and how the vehicle is used, with close attention to cooling performance, air-system leaks, brake wear and battery health.',
  expertise: 'Range Rover work starts with the VIN, reported concern and vehicle condition. Compatible diagnostic access, live data, service functions and any calibration are confirmed for the exact model, module and required scope before they are quoted. Relevant systems may include Ingenium engines, V8 platforms, ZF transmissions, Terrain Response and electronic air suspension.',
  parts: 'The estimate identifies proposed parts, fluids and any supported calibration before approval. Genuine JLR, established OE-supplier or suitable customer-approved alternatives may be quoted depending on the repair, availability and owner preference.',
  cta: 'For Range Rover repair, service or an air-suspension inspection in Dubai, call +971 4 340 2223, send Digi-Tec a WhatsApp message or use the booking form below. Include your model, year, mileage, warning message and symptoms so we can prepare for the right first inspection.',
};

const DEFENDER_SEO_COPY = {
  intro: 'Digi-Tec Performance Centre in Al Quoz provides specialist Land Rover Defender repair, scheduled maintenance and diagnostics for Defender 90, Defender 110, Defender 130, Defender V8 and Defender OCTA models. We combine the reported symptom with JLR diagnostic data, a physical inspection and a road test where appropriate before recommending repairs.',
  dubai: 'Defenders in Dubai deal with heat, stop-start traffic, sand and off-road use. We pay particular attention to cooling, air conditioning, battery condition, brakes, wheel and tyre condition, suspension, underbody and driveline systems—then tailor the work to the vehicle’s actual use rather than applying a generic schedule.',
  expertise: 'Defender diagnosis starts with the VIN, reported concern and vehicle condition. Compatible diagnostic access, live data, service functions and any calibration are confirmed for the exact model, module and required scope before they are quoted. Relevant systems may include Ingenium, P400 or V8 powertrains, eight-speed transmissions, Terrain Response, four-wheel drive, air suspension and electrical systems.',
  parts: 'Before approved work starts, the estimate identifies proposed parts and fluids. Genuine JLR, established OE-supplier or suitable customer-approved alternatives may be quoted depending on the repair, availability and owner preference; relevant post-repair checks depend on the system repaired.',
  cta: 'For Defender repair, service, diagnostics or a pre-trip inspection in Dubai, call +971 4 340 2223, message Digi-Tec on WhatsApp or use the booking form below. Send the Defender model, year, mileage, warning message and symptoms for the most useful first inspection.',
};

const RANGE_ROVER_COMMON_ISSUES = [
  { title: 'Suspension Fault, low corner or slow lifting', description: 'Electronic air suspension symptoms can come from an air strut, compressor, valve block, air leak, height sensor or electrical fault. We test the system before recommending parts.', path: 'suspension-repair', label: 'Range Rover air suspension repair' },
  { title: 'Cooling warning, coolant loss or overheating', description: 'Cooling-system concerns can involve a leak, thermostat, water pump, radiator, fan or another engine-management issue. We identify the cause before replacing components.', path: 'mechanical-repair', label: 'Range Rover mechanical repair' },
  { title: 'Transmission warning, harsh shift or driveline noise', description: 'ZF 8HP and four-wheel-drive symptoms require scan data, fluid and leak checks, a physical inspection and a road test where appropriate before repair scope is defined.', path: 'transmission-repair', label: 'Range Rover transmission repair' },
  { title: 'Weak AC or poor cabin cooling', description: 'Dubai temperatures expose weak compressors, leaks, condensers, cooling fans and climate-control issues. A proper diagnosis checks performance before refrigerant or parts are added.', path: 'ac-repair', label: 'Range Rover AC repair' },
  { title: 'Warning lights or electrical concerns', description: 'Battery voltage, charging faults, wiring, sensors and module communication can create several warning messages. We use diagnostic data together with electrical tests.', path: 'electrical-repair', label: 'Range Rover electrical diagnostics' },
  { title: 'Brake vibration, warning or reduced confidence', description: 'Brake checks cover pads, discs, sensors, calipers, fluid, hydraulic operation and the source of vibration before the parts route is agreed.', path: 'brake-repair', label: 'Range Rover brake repair' },
];

const DEFENDER_COMMON_ISSUES = [
  { title: 'Suspension Fault or vehicle sitting unevenly', description: 'Defender air-suspension symptoms can involve an air spring, compressor, valve block, air leak, height sensor or electrical issue. Diagnosis comes before parts replacement.', path: 'suspension-repair', label: 'Defender suspension repair' },
  { title: '4x4, Terrain Response or driveline warning', description: 'A four-wheel-drive warning needs diagnostic data, transfer-case and differential checks, wheel-speed information and a physical inspection before a repair plan is made.', path: 'mechanical-repair', label: 'Defender 4x4 diagnostics' },
  { title: 'Cooling, AC or engine warning', description: 'Heat places high demand on cooling and climate systems. We inspect the reported warning or symptom, data and the physical system instead of treating the code alone as the cause.', path: 'engine-diagnostics', label: 'Defender diagnostics' },
  { title: 'Battery, camera, sensor or electrical fault', description: 'Modern Defender systems rely on stable voltage, communication networks and correctly calibrated cameras and sensors. Testing establishes the affected system before repair.', path: 'electrical-repair', label: 'Defender electrical repair' },
  { title: 'Brake wear, vibration or warning light', description: 'Inspection covers pads, discs, sensors, calipers, brake fluid and the cause of vibration, including the demands of towing, off-road driving and Dubai traffic.', path: 'brake-repair', label: 'Defender brake repair' },
  { title: 'Steering, tyre or underbody concern', description: 'After kerb impacts or off-road use, steering, tyre condition, wheel alignment and underbody components deserve a documented inspection before further work is planned.', path: 'steering-repair', label: 'Defender steering repair' },
];

const RANGE_ROVER_MODEL_GROUPS = [
  { title: 'Range Rover', models: 'Range Rover, Autobiography and SV', description: 'Flagship Range Rover service, diagnostics, air suspension, cooling, brakes, electrical systems and powertrain work, confirmed against the vehicle’s exact specification.' },
  { title: 'Range Rover Sport', models: 'Range Rover Sport, SV and SVR', description: 'Maintenance and diagnosis for performance-oriented SUV systems, including brakes, cooling, driveline, ZF transmission and electronic air suspension.' },
  { title: 'Range Rover Velar', models: 'Velar petrol, diesel and PHEV variants', description: 'Model-aware servicing for engine, electrical, climate, steering, suspension and warning-light concerns, with the correct diagnostic functions used where applicable.' },
  { title: 'Range Rover Evoque', models: 'Evoque petrol, diesel and PHEV variants', description: 'Routine service, cooling, brakes, AC, electrical and drivetrain diagnosis for urban and UAE-driven Evoque models.' },
];

const DEFENDER_MODEL_GROUPS = [
  { title: 'Defender 90', models: 'Three-door Defender 90', description: 'Service, diagnostics, brakes, suspension, steering and four-wheel-drive checks tailored to the compact Defender platform.' },
  { title: 'Defender 110', models: 'Five-door Defender 110', description: 'Maintenance and repair for daily-driven, family and expedition Defender 110 vehicles, including cooling, driveline and electrical systems.' },
  { title: 'Defender 130', models: 'Extended Defender 130', description: 'Inspection and maintenance for the longer Defender platform, including braking, suspension, cooling and load-related drivetrain requirements.' },
  { title: 'Defender V8 & OCTA', models: 'Defender V8 and Defender OCTA', description: 'Model-aware diagnostic, mechanical, brake, suspension and cooling support for high-output Defender platforms.' },
];

const getBrandSeoCopy = (brand: { name: string; specialization: string; whyChoose: { title: string }[] }) => {
  const focusAreas = brand.whyChoose.map((w) => w.title).slice(0, 4);
  return {
    intro: `Digi-Tec Performance Center is an independent multi-brand workshop in Al Quoz, Dubai, established in 2002. This page explains the inspection, maintenance and repair topics owners can discuss for a ${brand.name}; the team confirms the exact model and requested work before booking.`,
    dubai: `Dubai heat, traffic and dust can add load to cooling, battery, brake, tyre and air-conditioning systems. A ${brand.name} inspection can account for those conditions, while the correct maintenance plan still depends on the exact model, recorded history, mileage and how the vehicle is used.`,
    expertise: `Common ${brand.name} enquiries include ${focusAreas.join(', ')}. The available inspection and repair scope depends on the vehicle and concern, so diagnostic findings are reviewed before parts or additional work are recommended.`,
    parts: `Each estimate should identify the proposed parts and fluids before approval. Depending on the repair, availability and owner preference, this may include genuine ${brand.name} parts, established OE-supplier components or another suitable customer-approved option.`,
    cta: `To discuss ${brand.specialization.toLowerCase()} or another ${brand.name} request, call +971 4 340 2223, send a WhatsApp enquiry or use the booking form. Include the model, year, mileage and concern so the team can confirm the appropriate next step and appointment availability.`,
  };
};

const SERVICES = [
  {
    title: 'Vehicle Maintenance',
    description:
      'Scheduled servicing, fluid changes, brake work and preventive inspections based on the vehicle and approved scope.',
  },
  {
    title: 'Mechanical Repairs',
    description:
      'Inspection and repair planning for engine, transmission, suspension and drivetrain concerns.',
  },
  {
    title: 'Auto Body & Painting',
    description:
      'Collision assessment, panel work and refinishing options based on the vehicle inspection.',
  },
  {
    title: 'Detailing',
    description:
      'Paint correction, ceramic coating, PPF, and full interior detailing tailored to luxury finishes.',
  },
  {
    title: 'Electrical & Diagnostics',
    description:
      'Fault-code review, physical testing and electrical repair planning for modern vehicle systems.',
  },
];

const MERCEDES_SERVICE_PATHS: Record<string, string> = {
  'oil-change': '/services/mercedes-oil-change-dubai',
  'brake-repair': '/services/mercedes-brake-repair-dubai',
  'transmission-repair': '/services/mercedes-transmission-repair-dubai',
  'ac-repair': '/services/mercedes-ac-repair-dubai',
  'suspension-repair': '/services/mercedes-suspension-repair-dubai',
  'engine-diagnostics': '/services/mercedes-diagnostics-dubai',
  'mechanical-repair': '/services/mercedes-mechanical-repair-dubai',
  'steering-repair': '/services/mercedes-steering-repair-dubai',
  'battery-replacement': '/services/mercedes-battery-replacement-dubai',
  'electrical-repair': '/services/mercedes-electrical-repair-dubai',
  'exhaust-repair': '/services/mercedes-exhaust-repair-dubai',
  'fuel-system-repair': '/services/mercedes-fuel-system-repair-dubai',
  'body-repair': '/services/mercedes-body-repair-dubai',
  'tire-repair': '/services/mercedes-tire-repair-dubai',
};

const MERCEDES_SERVICE_LABELS: Record<string, string> = {
  'oil-change': 'Mercedes-Benz Engine Oil and Filter Change in Dubai',
  'brake-repair': 'Mercedes-Benz Brake Repair in Dubai',
  'transmission-repair': 'Mercedes-Benz Transmission Repair in Dubai',
  'ac-repair': 'Mercedes-Benz AC Repair in Dubai',
  'suspension-repair': 'Mercedes-Benz Suspension Repair in Dubai',
  'engine-diagnostics': 'Mercedes-Benz XENTRY Diagnostics in Dubai',
  'mechanical-repair': 'Mercedes-Benz Mechanical Repair in Dubai',
  'steering-repair': 'Mercedes-Benz Steering Repair in Dubai',
  'battery-replacement': 'Mercedes-Benz Battery Replacement in Dubai',
  'electrical-repair': 'Mercedes-Benz Electrical Repair in Dubai',
  'exhaust-repair': 'Mercedes-Benz Exhaust Repair in Dubai',
  'fuel-system-repair': 'Mercedes-Benz Fuel System Repair in Dubai',
  'body-repair': 'Mercedes-Benz Body Repair in Dubai',
  'tire-repair': 'Mercedes-Benz Tyre Repair in Dubai',
};

const MERCEDES_CORE_SERVICES = [
  {
    title: 'Mercedes Service A, Service B & Maintenance',
    description: 'Compare minor and major service scope, due oil and filter work, inspections, exclusions and the details needed for an itemized quote.',
    path: '/brands/mercedes-benz-service-dubai#mercedes-maintenance-scope',
  },
  {
    title: 'XENTRY Diagnostics & Warning Lights',
    description: 'Fault-code analysis, live data and guided testing for engine, transmission, suspension, safety, comfort and electrical systems.',
    path: MERCEDES_SERVICE_PATHS['engine-diagnostics'],
  },
  {
    title: '7G-Tronic & 9G-Tronic Transmission Repair',
    description: 'Diagnosis for delayed engagement, rough shifting, slipping, leaks and transmission warnings before parts are recommended.',
    path: MERCEDES_SERVICE_PATHS['transmission-repair'],
  },
  {
    title: 'AIRMATIC, ABC & Suspension Repair',
    description: 'Testing for a low corner, slow lifting, compressor noise, harsh ride or a Mercedes suspension warning message.',
    path: MERCEDES_SERVICE_PATHS['suspension-repair'],
  },
  {
    title: 'Mercedes Engine, Cooling & Mechanical Repair',
    description: 'Assessment of overheating, coolant loss, oil leaks, misfires, engine vibration and repair-versus-replacement options.',
    path: MERCEDES_SERVICE_PATHS['mechanical-repair'],
  },
  {
    title: 'Mercedes AC & Air Conditioning Repair',
    description: 'Weak or uneven cooling, airflow and leak checks, with recharge, compressor and evaporator work scoped after diagnosis.',
    path: MERCEDES_SERVICE_PATHS['ac-repair'],
  },
];

const MERCEDES_COMMON_ISSUES = [
  {
    title: 'No power, no crank or the engine will not start',
    description: 'A Mercedes no-start can involve the 12-volt supply, starter circuit, key authorisation, fuel, ignition, engine-speed input or another control fault. The first step is to identify whether the car has no power, will not crank or cranks without starting.',
    path: `${MERCEDES_PROBLEMS_PATH}/wont-start`,
    label: 'Read the Mercedes no-start guide',
  },
  {
    title: 'Suspension Fault or one side sitting low',
    description: 'On a Mercedes fitted with AIRMATIC, a low corner or warning can involve an air spring, compressor, valve block, leak, sensor or electrical fault. Confirm the fitted system before testing; ABC and E-ACTIVE BODY CONTROL use different procedures.',
    path: `${MERCEDES_PROBLEMS_PATH}/airmatic-malfunction`,
    label: 'Understand the AIRMATIC warning',
  },
  {
    title: 'Jerking, slipping or delayed gear engagement',
    description: '7G-Tronic, 9G-Tronic and AMG SpeedShift symptoms may relate to fluid condition, adaptations, sensors, a conductor plate, mechatronics or internal wear. A scan and road test help define the repair scope.',
    path: `${MERCEDES_PROBLEMS_PATH}/gearbox-jerking`,
    label: 'Read the gearbox symptom guide',
  },
  {
    title: 'Engine light, rough idle or loss of power',
    description: 'The cause can sit in ignition, air metering, boost, fuel delivery, emissions or cooling—not just the component named by a stored code. XENTRY data and physical testing are used together.',
    path: `${MERCEDES_PROBLEMS_PATH}/check-engine-light`,
    label: 'Read the check-engine guide',
  },
  {
    title: 'Weak AC, warm air or uneven cabin cooling',
    description: 'Poor cabin cooling needs airflow, refrigerant-pressure, leak and climate-control checks. A recharge is appropriate only after the cause and correct refrigerant specification are established.',
    path: `${MERCEDES_PROBLEMS_PATH}/ac-not-cooling`,
    label: 'Read the weak-AC guide',
  },
  {
    title: 'Overheating or repeated coolant loss',
    description: 'A rising temperature warning concerns engine cooling. Stop safely if overheating is indicated, allow the system to cool and arrange assessment; do not open a hot coolant cap or keep driving to test the warning.',
    path: `${MERCEDES_PROBLEMS_PATH}/engine-overheating`,
    label: 'Read the engine-overheating guide',
  },
  {
    title: 'Battery warning or intermittent electrical faults',
    description: 'A weak main or auxiliary battery, charging fault, voltage drop, wiring concern or control-module communication issue can create several warning messages at once. Any required battery registration or coding is confirmed for compatibility and quoted where supported.',
    path: `${MERCEDES_PROBLEMS_PATH}/battery-warning`,
    label: 'Read the battery-warning guide',
  },
  {
    title: 'Brake warning, vibration or reduced confidence',
    description: 'Mercedes and AMG brake checks cover pad and disc condition, sensors, calipers, fluid, hydraulic operation and the cause of vibration. The correct parts route depends on the fitted brake package.',
    path: MERCEDES_SERVICE_PATHS['brake-repair'],
    label: 'Mercedes brake repair',
  },
];

const MERCEDES_MODEL_GROUPS = [
  {
    title: 'C-Class, CLA & compact models',
    models: 'A-Class, B-Class, CLA, C-Class and CLE',
    description: 'Scheduled service, warning-light diagnosis, brakes, AC, cooling, steering and suspension support for compact Mercedes saloons, hatchbacks, estates and coupes.',
    links: [
      { label: 'Oil service', path: MERCEDES_SERVICE_PATHS['oil-change'] },
      { label: 'Diagnostics', path: MERCEDES_SERVICE_PATHS['engine-diagnostics'] },
      { label: 'Brake repair', path: MERCEDES_SERVICE_PATHS['brake-repair'] },
    ],
  },
  {
    title: 'E-Class, CLS & executive models',
    models: 'E-Class, CLS and earlier CLK platforms',
    description: 'Diagnosis and repair for 7G-Tronic and 9G-Tronic behaviour, electrical warnings, selected AIRMATIC systems, cooling, oil leaks, brakes and climate-control concerns.',
    links: [
      { label: 'Transmission repair', path: MERCEDES_SERVICE_PATHS['transmission-repair'] },
      { label: 'Electrical repair', path: MERCEDES_SERVICE_PATHS['electrical-repair'] },
      { label: 'AC repair', path: MERCEDES_SERVICE_PATHS['ac-repair'] },
    ],
  },
  {
    title: 'S-Class & flagship Mercedes',
    models: 'S-Class W221, W222 and W223, plus earlier flagship platforms',
    description: 'Inspection of the fitted ride system, comfort electronics, engine, cooling and module warnings. S-Class generation and options determine whether AIRMATIC, ABC, E-ACTIVE BODY CONTROL or another system is present.',
    links: [
      { label: 'Suspension repair', path: MERCEDES_SERVICE_PATHS['suspension-repair'] },
      { label: 'Mechanical repair', path: MERCEDES_SERVICE_PATHS['mechanical-repair'] },
      { label: 'Electrical repair', path: MERCEDES_SERVICE_PATHS['electrical-repair'] },
    ],
  },
  {
    title: 'GLC, GLE, GLS & Mercedes SUVs',
    models: 'GLA, GLB, GLC, GLE, GLS, ML, GL and GLK',
    description: 'Dubai-focused maintenance and repair for SUV cooling, AC, 4MATIC driveline, transmission, brakes and air suspension, with model-specific inspection before quoting.',
    links: [
      { label: 'Suspension repair', path: MERCEDES_SERVICE_PATHS['suspension-repair'] },
      { label: 'Transmission repair', path: MERCEDES_SERVICE_PATHS['transmission-repair'] },
      { label: 'Mechanical repair', path: MERCEDES_SERVICE_PATHS['mechanical-repair'] },
    ],
  },
  {
    title: 'G-Class, G-Wagon & Mercedes-AMG',
    models: 'G500, G550, G63, C43, C63, E53, E63, S63, SL and AMG GT',
    description: 'AMG-aware engine, transmission, brake, suspension and diagnostic work for high-output Mercedes platforms, plus planned support for G-Class body and performance projects.',
    links: [
      { label: 'AMG mechanical repair', path: MERCEDES_SERVICE_PATHS['mechanical-repair'] },
      { label: 'AMG diagnostics', path: MERCEDES_SERVICE_PATHS['engine-diagnostics'] },
      { label: 'G63 case study', path: '/blog/g63-to-brabus-g800-conversion-dubai' },
    ],
  },
  {
    title: 'EQ, V-Class & specialist Mercedes platforms',
    models: 'EQB, EQE, EQS, EQE SUV, EQS SUV, V-Class and Vito',
    description: 'Diagnostic inspection, low-voltage electrical support, brakes, tyres, suspension and climate-system checks, with high-voltage work confirmed against the exact model and requested scope before booking.',
    links: [
      { label: 'Electrical repair', path: MERCEDES_SERVICE_PATHS['electrical-repair'] },
      { label: 'Diagnostics', path: MERCEDES_SERVICE_PATHS['engine-diagnostics'] },
      { label: 'Tyre service', path: MERCEDES_SERVICE_PATHS['tire-repair'] },
    ],
  },
];

const MERCEDES_SCHEMA_OFFERS = [...Object.entries(MERCEDES_SERVICE_PATHS).map(([serviceSlug, path]) => ({
  name: MERCEDES_SERVICE_LABELS[serviceSlug],
  path,
})),
  { name: 'Mercedes COMAND and MBUX head-unit fault assessment', path: '/services/head-unit-repair-dubai' },
  { name: 'Mercedes audio upgrade consultation', path: '/services/mercedes-audio-upgrade-dubai' },
];

// Models help search engines and AI systems understand the vehicles covered by
// each brand hub. Detailed profiles provide the fallback for newer brands.
const BRAND_MODELS: Record<string, string[]> = {
  'mercedes-benz-service-dubai': ['A-Class','B-Class','CLA','C-Class','CLE','E-Class','CLS','S-Class','GLA','GLB','GLC','GLE','GLS','G-Class','G63','AMG GT','SL','EQB','EQE','EQS','V-Class'],
  'maybach-service-dubai': ['Maybach S-Class','Maybach GLS','Maybach S680','Maybach S580'],
  'porsche-service-dubai': ['911','718 Cayman','718 Boxster','Panamera','Macan','Cayenne','Taycan'],
  'audi-service-dubai': ['A3','A4','A5','A6','A7','A8','Q3','Q5','Q7','Q8','RS Range','R8','e-tron'],
  'bmw-service-dubai': ['1 Series','3 Series','4 Series','5 Series','7 Series','8 Series','X1','X3','X5','X6','X7','M Range','i Range'],
  'lamborghini-service-dubai': ['Huracán','Urus','Revuelto','Aventador'],
  'bentley-service-dubai': ['Continental GT','Flying Spur','Bentayga'],
  'mclaren-service-dubai': ['720S','765LT','Artura','GT','750S'],
  'ferrari-service-dubai': ['Roma','Portofino','296','SF90','812','Purosangue'],
  'bugatti-service-dubai': ['Chiron','Divo','Mistral'],
  'land-rover-service-dubai': ['Range Rover','Range Rover Sport','Range Rover Velar','Range Rover Evoque','Defender','Discovery'],
  'range-rover-service-dubai': ['Range Rover','Range Rover Sport','Range Rover Velar','Range Rover Evoque'],
  'defender-service-dubai': ['Defender 90','Defender 110','Defender 130','Defender V8','Defender OCTA'],
  'rolls-royce-service-dubai': ['Phantom','Ghost','Cullinan','Spectre','Wraith','Dawn'],
  'aston-martin-service-dubai': ['DB12','Vantage','DBX','DBS'],
  'maserati-service-dubai': ['Ghibli','Quattroporte','Levante','Grecale','GranTurismo','MC20'],
  'cadillac-service-dubai': ['Escalade','CT4','CT5','XT4','XT5','XT6','Lyriq'],
};

const getServiceProfileSlug = (brandSlug: string) => brandSlug;

const mixedPowertrainBrands = new Set([
  'audi-service-dubai', 'bmw-service-dubai', 'cadillac-service-dubai', 'chevrolet-service-dubai',
  'chrysler-service-dubai', 'corvette-service-dubai', 'dodge-service-dubai', 'ford-service-dubai',
  'genesis-service-dubai', 'gmc-service-dubai', 'hummer-service-dubai', 'jaguar-service-dubai',
  'jeep-service-dubai', 'jetour-service-dubai', 'lincoln-service-dubai', 'mercedes-benz-service-dubai', 'mini-service-dubai', 'porsche-service-dubai',
  'rolls-royce-service-dubai', 'volkswagen-service-dubai', 'volvo-service-dubai',
]);
const platformAccessReviewBrands = new Set(['genesis-service-dubai', 'subaru-service-dubai', 'volvo-service-dubai']);
const preliminaryReviewBrands = new Set([
  'bugatti-service-dubai', 'koenigsegg-service-dubai', 'pagani-service-dubai',
]);

const BrandHub = ({ slug, optimization }: { slug?: string; optimization?: BrandLocaleCopy }) => {
  const { isArabic, localizedPath } = useLocale();
  const sourceBrand = slug ? getBrandBySlug(slug) : undefined;
  const mercedesCampaign = mercedesServiceCampaign[isArabic ? 'ar' : 'en'];
  const serviceSprintBrand = getServiceSprintBrand(sourceBrand?.slug);
  const isTeslaHub = sourceBrand?.slug === 'tesla-service-dubai';
  const isBydHub = sourceBrand?.slug === 'byd-service-dubai';
  const isElectrifiedHub = isTeslaHub || isBydHub;
  const isRoxHub = sourceBrand?.slug === 'rox-service-dubai';
  const hasMixedPowertrains = mixedPowertrainBrands.has(sourceBrand?.slug ?? '');
  const isPreliminaryReview = preliminaryReviewBrands.has(sourceBrand?.slug ?? '');
  const platformAccessNeedsReview = platformAccessReviewBrands.has(sourceBrand?.slug ?? '');
  const mixedPowertrainScope = isArabic
    ? 'نعتمد على نوع منظومة الدفع والتجهيزات الفعلية لتحديد نطاق الفحص. تخص خدمات زيت المحرك والوقود والعادم الطرازات التي تحتوي على محرك احتراق. تُراجع أعمال الجهد العالي والشحن بصورة منفصلة قبل قبولها.'
    : 'Inspection scope depends on the fitted powertrain and equipment. Engine oil, fuel and exhaust service apply to models with a combustion engine. High-voltage and charging work needs a separate scope confirmation.';
  const rangeExtenderScope = isArabic
    ? 'تتعلق صيانة زيت المحرك بمولد مدى روكس 01 بحسب مواصفة السيارة. يُحدد نطاق فحص الفرامل والتكييف والجهد المنخفض حسب التجهيزات. تتطلب منظومة الجر والبطارية عالية الجهد والشحن مراجعة منفصلة.'
    : 'ROX 01 engine oil service applies to the range-extender generator engine as specified for the vehicle. Brake, climate and low-voltage inspection depends on the equipment. Traction drive, high-voltage battery and charging enquiries need separate review.';
  const variantScope = isRoxHub ? rangeExtenderScope : hasMixedPowertrains ? mixedPowertrainScope : undefined;
  const preliminaryScope = isArabic
    ? 'أرسل الطراز والسنة ورقم الهيكل وتفاصيل الطلب لمراجعة الإمكانية قبل الحجز. يُحدد قبول العمل بعد التحقق من الأدوات والإجراءات والقطع والدعم المطلوب.'
    : 'Send the model, year, VIN and requested work for a preliminary review. Acceptance depends on the required tooling, procedures, parts and specialist support.';
  const powertrainScope = isTeslaHub
    ? (isArabic ? 'نحدد الفحص المتاح للشاسيه والفرامل والتكييف والأنظمة منخفضة الجهد من الطراز والتجهيزات. تتطلب أعمال بطارية الجر أو وحدة الدفع أو الشحن تأكيداً منفصلاً.' : 'Chassis, brake, climate and low-voltage inspection scope depends on the model and fitted equipment. Traction-battery, drive-unit and charging work require separate confirmation.')
    : (isArabic ? 'نحدد أولاً ما إذا كانت السيارة كهربائية أو هجينة. تنطبق خدمة زيت محرك الاحتراق والعادم والوقود على الطراز الهجين المتوافق فقط بعد التأكد من نطاق العمل.' : 'We first identify the battery-electric or hybrid powertrain. Combustion-engine oil, exhaust and fuel-system work applies only to compatible hybrids after confirming the requested scope.');
  const isEnglishPorscheHub = !isArabic && sourceBrand?.slug === 'porsche-service-dubai';
  const isEnglishBmwHub = !isArabic && sourceBrand?.slug === 'bmw-service-dubai';
  const isEnglishFerrariHub = !isArabic && sourceBrand?.slug === 'ferrari-service-dubai';
  const isEnglishMclarenHub = !isArabic && sourceBrand?.slug === 'mclaren-service-dubai';
  const isEnglishLamborghiniHub = !isArabic && sourceBrand?.slug === 'lamborghini-service-dubai';
  const isEnglishRollsRoyceHub = !isArabic && sourceBrand?.slug === 'rolls-royce-service-dubai';
  const isEnglishAudiHub = !isArabic && sourceBrand?.slug === 'audi-service-dubai';
  const isEnglishBentleyHub = !isArabic && sourceBrand?.slug === 'bentley-service-dubai';
  const isEnglishRoxHub = !isArabic && sourceBrand?.slug === 'rox-service-dubai';
  const isEnglishJetourHub = !isArabic && sourceBrand?.slug === 'jetour-service-dubai';
  const isB9Brand = sourceBrand?.slug === 'jetour-service-dubai' || sourceBrand?.slug === 'rox-service-dubai';
  const isEnglishAstonHub = !isArabic && sourceBrand?.slug === 'aston-martin-service-dubai';
  const r1Content = getR1HubContent(sourceBrand?.slug, isArabic);
  const parentContent = sourceBrand?.slug === 'land-rover-service-dubai' ? getR1ParentContent(isArabic) : undefined;
  const baseBrand = sourceBrand?.slug === 'mercedes-benz-service-dubai' ? { ...(isArabic ? localizeBrandToArabic(sourceBrand) : sourceBrand), intro: mercedesCampaign.intro, specialization: mercedesCampaign.specialization, faqs: mercedesCampaign.faqs } : sourceBrand && isArabic ? localizeBrandToArabic(sourceBrand) : isEnglishPorscheHub ? { ...sourceBrand, intro: PORSCHE_HUB_INTRO, faqs: PORSCHE_HUB_FAQS, specialization: 'Service • Repairs • PIWIS 3 Diagnostics' } : isEnglishBmwHub ? { ...sourceBrand, intro: BMW_HUB_INTRO, faqs: BMW_HUB_FAQS } : isEnglishMclarenHub ? { ...sourceBrand, intro: MCLAREN_HUB_INTRO, faqs: MCLAREN_FAQS, specialization: 'Service • Maintenance • Diagnostics • Repairs' } : isEnglishLamborghiniHub ? { ...sourceBrand, intro: LAMBORGHINI_HUB_INTRO, faqs: [...LAMBORGHINI_FAQS], specialization: 'Service • Maintenance • Diagnostics • Repairs' } : isEnglishRollsRoyceHub ? { ...sourceBrand, intro: ROLLS_ROYCE_HUB_INTRO, faqs: [...ROLLS_ROYCE_FAQS], specialization: 'Service • Maintenance • Diagnostics • Repairs' } : isEnglishAudiHub ? { ...sourceBrand, intro: AUDI_HUB_INTRO, faqs: [...AUDI_FAQS], specialization: 'Service • Maintenance • Diagnostics • Repairs' } : isEnglishBentleyHub ? { ...sourceBrand, intro: BENTLEY_HUB_INTRO, faqs: [...BENTLEY_FAQS], specialization: 'Service • Maintenance • Diagnostics • Repairs' } : isEnglishRoxHub ? { ...sourceBrand, intro: ROX_HUB_INTRO, faqs: [...ROX_HUB_FAQS], specialization: 'ROX 01 Service • Diagnostics • Comfort Systems' } : isEnglishAstonHub ? { ...sourceBrand, intro: ASTON_HUB_INTRO, faqs: ASTON_FAQS, specialization: 'Maintenance • Diagnostics • Repairs' } : sourceBrand;
  const brand = applyR1BrandContent(baseBrand, r1Content, parentContent);
  const serviceProfileSlug = brand ? getServiceProfileSlug(brand.slug) : '';
  const priorityBrandSeo = getPriorityBrandSeo(sourceBrand?.slug);
  const prioritySeo = isArabic ? undefined : priorityBrandSeo;

  const brandJsonLd = React.useMemo(() => {
    if (!brand) return undefined;
    const url = `https://digitecme.com${isArabic ? '/ar' : ''}/brands/${brand.slug}`;
    const isMercedes = brand.slug === 'mercedes-benz-service-dubai';
    const isRangeRoverHub = brand.slug === 'range-rover-service-dubai';
    const isDefenderHub = brand.slug === 'defender-service-dubai';
    const entityName = r1Content?.h1 ?? (isMercedes ? mercedesCampaign.h1 : isArabic
      ? `صيانة وإصلاح ${brand.name} في دبي`
      : `${brand.name} Service & Repair in Dubai`);
    const schemaDescription = r1Content?.description ?? parentContent?.description ?? (isMercedes ? mercedesCampaign.description : isArabic
      ? `خدمة وفحص سيارات ${brand.name} لدى ورشة ديجي-تك في القوز، دبي. تواصل مع الفريق لتأكيد نطاق الخدمة المناسب لطراز سيارتك.`
      : priorityBrandSeo?.description ?? `${brand.name} vehicle inspection, maintenance and repair at Digi-Tec Performance Center in Al Quoz, Dubai. Contact the team to confirm the appropriate service scope for your model.`);
    const schemaImage = priorityBrandSeo?.heroImage
      ?? (isMercedes ? mercedesAmgEngine : isRangeRoverHub ? rangeRoverWorkshop : isDefenderHub ? defenderWorkshop : brand.logo || undefined);
    const breadcrumb = buildBreadcrumb(url, [
      { name: isArabic ? 'الرئيسية' : 'Home', url: `https://digitecme.com${isArabic ? '/ar' : '/'}` },
      { name: isArabic ? 'العلامات' : 'Brands', url: `https://digitecme.com${isArabic ? '/ar' : ''}/brands` },
      { name: brand.name, url },
    ]);
    const webPage = buildWebPage({
      url,
      name: optimization?.heading ?? entityName,
      description: optimization?.description ?? schemaDescription,
      breadcrumbId: `${url}#breadcrumb`,
      primaryImage: schemaImage,
      mainEntityId: `${url}#service`,
    });
    const brandEntity = buildBrand({
      name: sourceBrand?.name ?? brand.name,
      logo: brand.logo || undefined,
    });
    const schemaOffers = isPreliminaryReview ? undefined : isElectrifiedHub
      ? getServicesForBrand(serviceProfileSlug).map(({ serviceSlug, label }) => `${brand.name} ${getElectrifiedServiceLabel(brand.slug, serviceSlug, isArabic) ?? (isArabic ? arBrandServiceNames[serviceSlug] ?? label : label)}`)
      : r1Content ? r1Content.services.map((service) => service.title) : serviceSprintBrand && (isArabic || brand.slug === 'volkswagen-service-dubai')
      ? getSprintServices(brand.slug, isArabic).map((service) => service.title)
      : isMercedes && !isArabic
      ? MERCEDES_SCHEMA_OFFERS.map((offer) => offer.name)
      : isEnglishPorscheHub ? PORSCHE_HUB_SERVICES.map((service) => service.title)
      : isEnglishBmwHub ? [...BMW_CORE_SERVICES.map((service) => service.title), ...BMW_ADDITIONAL_SERVICES.map((service) => service.label)]
      : isEnglishFerrariHub ? FERRARI_HUB_SERVICES.map((service) => service.title)
      : isEnglishMclarenHub ? MCLAREN_SERVICES.map((service) => service.title)
      : isEnglishLamborghiniHub ? LAMBORGHINI_SERVICES.map((service) => service.title)
      : isEnglishRollsRoyceHub ? ROLLS_ROYCE_SERVICES.map((service) => service.title)
      : isEnglishAudiHub ? AUDI_SERVICES.map((service) => service.title)
      : isEnglishBentleyHub ? BENTLEY_SERVICES.map((service) => service.title)
      : isEnglishRoxHub ? ['ROX 01 diagnostics', 'ROX 01 AC repair', 'ROX 01 brake repair', 'ROX 01 oil change', 'ROX 01 soft-close door installation']
      : isEnglishAstonHub ? ASTON_SERVICES.map(s => s.title)
      : (isArabic ? arBrandServices.map((service) => service.title) : BRAND_OFFER_CATALOG)
        .map((offer) => `${brand.name} ${offer}`);
    const svc = buildService({
      url,
      name: entityName,
      serviceType: isArabic ? `خدمة سيارات ${brand.name}` : `${brand.name} vehicle service`,
      description: schemaDescription,
      image: schemaImage,
      brand: sourceBrand?.name ?? brand.name,
      offers: schemaOffers,
      areaServed: [isArabic ? 'دبي' : 'Dubai'],
    });
    const faq = buildFAQ(
      url,
      brand.faqs.map((f) => ({ question: f.q, answer: f.a })),
    );
    return pageGraph([webPage, breadcrumb, brandEntity, svc, ...(faq ? [faq] : [])]);
  }, [brand, isArabic, isEnglishPorscheHub, isEnglishAstonHub, isEnglishAudiHub, isEnglishBentleyHub, isEnglishBmwHub, isEnglishFerrariHub, isEnglishLamborghiniHub, isEnglishMclarenHub, isEnglishRollsRoyceHub, isEnglishRoxHub, priorityBrandSeo, serviceSprintBrand, sourceBrand, mercedesCampaign, r1Content, parentContent, isElectrifiedHub, isPreliminaryReview, optimization, serviceProfileSlug]);

  const isMercedesServiceHub = brand?.slug === 'mercedes-benz-service-dubai';
  const isPorscheServiceHub = brand?.slug === 'porsche-service-dubai';
  const isBmwServiceHub = brand?.slug === 'bmw-service-dubai';
  const isPriorityLeadBrand = Boolean(serviceSprintBrand) || isEnglishAstonHub || isMercedesServiceHub || isPorscheServiceHub || isBmwServiceHub || isEnglishAudiHub || isEnglishLamborghiniHub || isEnglishRollsRoyceHub || isEnglishBentleyHub || isEnglishAstonHub || isEnglishRoxHub;
  const isRangeRoverServiceHub = brand?.slug === 'range-rover-service-dubai';
  const isDefenderServiceHub = brand?.slug === 'defender-service-dubai';
  const specialistHubTitle = r1Content?.title ?? parentContent?.title ?? prioritySeo?.title ?? (isMercedesServiceHub ? MERCEDES_META_TITLE : isRangeRoverServiceHub ? RANGE_ROVER_META_TITLE : isDefenderServiceHub ? DEFENDER_META_TITLE : undefined);
  const specialistHubDescription = r1Content?.description ?? parentContent?.description ?? prioritySeo?.description ?? (isMercedesServiceHub ? MERCEDES_META_DESCRIPTION : isRangeRoverServiceHub ? RANGE_ROVER_META_DESCRIPTION : isDefenderServiceHub ? DEFENDER_META_DESCRIPTION : undefined);

  useSeo({
    title: optimization?.title ?? (brand
      ? r1Content?.title ?? parentContent?.title ?? (isArabic ? isPorscheServiceHub ? 'صيانة وإصلاح بورشه في دبي | ديجي-تك القوز' : isMercedesServiceHub ? mercedesCampaign.title : `إصلاح وصيانة ${serviceSprintBrand?.arabicName ?? brand.name} في دبي | مركز ديجي-تك` : specialistHubTitle ?? `${brand.name} Repair Dubai | Digi-Tec`)
      : 'Brand Service in Dubai | Digi-Tec Performance Centre'),
    description: optimization?.description ?? (brand
      ? r1Content?.description ?? parentContent?.description ?? (isArabic ? isPorscheServiceHub ? 'صيانة وإصلاح بورشه في القوز، دبي. ناقش الصيانة وتشخيص PIWIS 3 وناقل الحركة والفرامل والتعليق. تُؤكد الوظائف ونطاق الفحص حسب السيارة.' : isMercedesServiceHub ? mercedesCampaign.description : serviceSprintBrand ? `صيانة وإصلاح ${serviceSprintBrand.arabicName} في القوز، دبي. ناقش الصيانة والتشخيص والأعطال الميكانيكية والكهربائية مع ديجي-تك لتأكيد نطاق الفحص وطلب موعد.` : `إصلاح وصيانة ${brand.name} في دبي: تشخيص وصيانة وفرامل وناقل حركة وتعليق وتكييف مع قطع بالمواصفات المناسبة لدى مركز ديجي-تك.` : specialistHubDescription ?? `Specialist ${brand.name} repair and service in Dubai: diagnostics, maintenance, brakes, transmission, suspension and AC at Digi-Tec, Al Quoz.`)
      : 'Expert luxury car maintenance, diagnostics, and performance tuning in Dubai at Digi-Tec Performance Centre.'),
    canonical: brand ? `https://digitecme.com${isArabic ? '/ar' : ''}/brands/${brand.slug}` : `https://digitecme.com${isArabic ? '/ar' : '/'}`,
    ogImage: priorityBrandSeo?.heroImage
      ? `https://digitecme.com${priorityBrandSeo.heroImage}`
      : isMercedesServiceHub ? `https://digitecme.com${mercedesAmgEngine}` : isRangeRoverServiceHub ? `https://digitecme.com${rangeRoverWorkshop}` : isDefenderServiceHub ? `https://digitecme.com${defenderWorkshop}` : undefined,
    ogImageAlt: priorityBrandSeo?.heroImageAlt ?? (isMercedesServiceHub ? 'Mercedes-AMG engine bay' : undefined),
    ogImageWidth: priorityBrandSeo?.heroImageWidth,
    ogImageHeight: priorityBrandSeo?.heroImageHeight,
    ogTitle: optimization?.title ?? (isArabic && isMercedesServiceHub ? undefined : specialistHubTitle),
    ogDescription: optimization?.description ?? (isArabic && isMercedesServiceHub ? undefined : specialistHubDescription),
    noindex: !brand,
    jsonLd: brandJsonLd,
  });

  if (!brand) {
    return <Navigate to={localizedPath('/')} replace />;
  }

  const whatsappHref = r1Content ? r1WhatsAppHref(r1Content) : isMercedesServiceHub ? `https://wa.me/97143402223?text=${encodeURIComponent(mercedesCampaign.message)}` : isPorscheServiceHub ? isArabic ? porscheEnquiryHref('صيانة أو إصلاح بورشه', true) : PORSCHE_WHATSAPP_HREF : isEnglishAstonHub ? ASTON_WHATSAPP_HREF : isEnglishBmwHub ? BMW_WHATSAPP_HREF : isEnglishMclarenHub ? MCLAREN_WHATSAPP_HREF : isEnglishLamborghiniHub ? LAMBORGHINI_WHATSAPP_HREF : isEnglishRollsRoyceHub ? ROLLS_ROYCE_WHATSAPP_HREF : isEnglishAudiHub ? AUDI_WHATSAPP_HREF : isEnglishBentleyHub ? BENTLEY_WHATSAPP_HREF : `https://wa.me/97143402223?text=${encodeURIComponent(
    isArabic
      ? `مرحباً، أود الاستفسار عن خدمة ${brand.name} لدى مركز ديجي-تك بيرفورمانس. طراز السيارة وسنتها: `
      : `Hi Digi-Tec, I am enquiring from your ${brand.name} service page and would like to arrange an inspection.\n\nModel and year: \nService, warning or symptom: `,
  )}`;

  const otherBrands = (priorityBrandSeo
    ? PRIORITY_BRAND_SLUGS
        .map((prioritySlug) => getBrandBySlug(prioritySlug))
        .filter((item): item is NonNullable<ReturnType<typeof getBrandBySlug>> => Boolean(item))
    : brands)
    .filter((b) => b.slug !== brand.slug)
    .slice(0, 12);
  const relatedServices = (isPreliminaryReview ? [] : isTeslaHub ? brand.relatedServices.filter((service) => service === 'brake-repair-dubai' || service === 'car-ac-repair-dubai') : brand.relatedServices)
    .map((s) => getServiceBySlug(s))
    .filter((s): s is NonNullable<ReturnType<typeof getServiceBySlug>> => Boolean(s));
  const seoCopy = parentContent ? {
    intro: parentContent.intro,
    dubai: isArabic ? 'تؤخذ حرارة دبي والازدحام والغبار وطريقة الاستخدام في الاعتبار عند فحص التبريد والتكييف والبطارية والسوائل. تتبع الصيانة تعليمات الطراز والسجل والحالة الفعلية.' : 'Dubai heat, traffic, dust and actual use inform checks of cooling, AC, batteries and fluids. Maintenance follows the model instructions, service history and condition.',
    expertise: isArabic ? 'أرسل الطراز والسنة ورقم الهيكل والمشكلة لتحديد الفحص المتاح. تُؤكد وظائف قراءة الأعطال والبيانات وإعادة الضبط أو البرمجة أو المعايرة للسيارة والوحدة قبل تضمينها في عرض العمل.' : 'Send the model, year, VIN and concern to establish the available assessment. Fault-reading, live-data, reset, programming and calibration functions are confirmed for the vehicle and module before inclusion in a quotation.',
    parts: isArabic ? 'يوضح عرض السعر القطع والسوائل المقترحة ومواصفاتها وأجرة العمل قبل الموافقة. تعتمد الخيارات والتوفر على السيارة والإصلاح المطلوب.' : 'The quotation explains proposed parts, fluid specifications and labour before approval. Options and availability depend on the vehicle and required repair.',
    cta: isArabic ? 'للاستفسارات العامة عن لاند روفر، اتصل على ‎+971 4 340 2223 أو أرسل بيانات سيارتك عبر واتساب لتأكيد نطاق الخدمة وطلب موعد في القوز الصناعية 3.' : 'For general Land Rover enquiries, call +971 4 340 2223 or send the vehicle details on WhatsApp to confirm the service scope and request an appointment in Al Quoz Industrial Area 3.',
  } : isArabic && isMercedesServiceHub ? MERCEDES_ARABIC_SEO_COPY : isArabic ? {
    intro: `ديجي-تك مركز مستقل ومتخصص في خدمة ${brand.name} في دبي. نجمع بين التشخيص المتقدم والقطع المناسبة والفنيين ذوي الخبرة لتقديم صيانة وإصلاح واضحين من ورشتنا في القوز.`,
    dubai: `تضع حرارة الإمارات ضغطاً إضافياً على التبريد والزيوت والبطارية والمطاط والتكييف. لذلك نفحص سيارات ${brand.name} مع مراعاة ظروف دبي وطريقة الاستخدام الفعلية.`,
    expertise: isElectrifiedHub ? powertrainScope : variantScope ?? (isPreliminaryReview ? preliminaryScope : serviceSprintBrand ? `يُحدد نطاق فحص سيارات ${brand.name} من الطراز وسنة الصنع والتجهيزات والأعراض. تُؤكد إجراءات الإصلاح ووظائف إعادة الضبط أو المعايرة أو البرمجة المتاحة للسيارة قبل عرض السعر؛ ويُشرح العمل المقترح قبل الموافقة.` : `تشمل خبرتنا بسيارات ${brand.name} الصيانة والتشخيص والمحرك وناقل الحركة والتعليق والفرامل والكهرباء والتكييف، وتختلف الفحوص المتاحة حسب التجهيزات.`),
    parts: `يحدد عرض السعر القطع والسوائل المقترحة قبل الموافقة. قد تشمل الخيارات قطعاً أصلية أو من مورّد مطابق أو بديلاً مناسباً يوافق عليه المالك بحسب الإصلاح والتوفر.`,
    cta: `لحجز خدمة ${brand.name} في دبي، اتصل على +971 4 340 2223 أو أرسل رسالة واتساب أو استخدم نموذج الحجز في هذه الصفحة.`,
  } : isMercedesServiceHub ? MERCEDES_SEO_COPY : isRangeRoverServiceHub ? RANGE_ROVER_SEO_COPY : isDefenderServiceHub ? DEFENDER_SEO_COPY : getBrandSeoCopy(brand);
  const standardServices = isArabic ? arBrandServices.map((service, index) => index === 4 ? {
    ...service,
    description: 'نراجع نتائج قراءة الأعطال والفحص الكهربائي. يتوقف توفر وظائف البرمجة أو التهيئة على رقم الهيكل والوحدة.',
  } : service) : SERVICES;
  const mechanicalScope = isElectrifiedHub ? powertrainScope : variantScope;
  const displayedServices = mechanicalScope
    ? standardServices.map((service, index) => index === 1 ? { ...service, description: mechanicalScope } : service)
    : standardServices;
  const brandServices = isPreliminaryReview ? [] : getServicesForBrand(serviceProfileSlug);
  const profile = BRAND_PROFILES[serviceProfileSlug];
  const models = BRAND_MODELS[brand.slug] ?? profile?.models ?? [];
  const getServicePath = (serviceSlug: string) =>
    brand.slug === 'mercedes-benz-service-dubai'
      ? MERCEDES_SERVICE_PATHS[serviceSlug] ?? `/brands/${serviceProfileSlug}/${serviceSlug}`
      : brand.slug === 'volkswagen-service-dubai'
      ? VOLKSWAGEN_SERVICE_OWNERS[serviceSlug] ?? `/brands/${serviceProfileSlug}/${serviceSlug}`
      : `/brands/${serviceProfileSlug}/${serviceSlug}`;
  const isFerrari = brand.slug === 'ferrari-service-dubai';
  const isRangeRover = brand.slug === 'range-rover-service-dubai';
  const isDefender = brand.slug === 'defender-service-dubai' || brand.name === 'Defender';
  const isLamborghini = brand.slug === 'lamborghini-service-dubai';
  const isPorsche = brand.slug === 'porsche-service-dubai';
  const isMaybach = brand.slug === 'maybach-service-dubai';
  const heroImage = priorityBrandSeo?.heroImage ?? (isMercedesServiceHub
    ? mercedesWorkshop
    : isMaybach
      ? maybachWorkshop
      : isPorsche
        ? porscheGt3rsWorkshop
        : isLamborghini
          ? lamborghiniWorkshop
          : isDefender
              ? defenderWorkshop
              : isRangeRover
                ? rangeRoverWorkshop
                : isFerrari
                  ? ferrariEngineWorkshop
                  : undefined);
  const heroImageAlt = priorityBrandSeo?.heroImageAlt
    ?? (isMercedesServiceHub ? 'Mercedes-Benz and AMG vehicles inside the Digi-Tec specialist workshop in Dubai' : '');
  const brandPageDesign = BRAND_PAGE_DESIGNS[brand.slug] ?? DEFAULT_BRAND_PAGE_DESIGN;
  const brandPageStyle = {
    '--brand-accent': brandPageDesign.accent,
    '--brand-accent-rgb': brandPageDesign.accentRgb,
    '--brand-hero-position': brandPageDesign.heroPosition,
  } as React.CSSProperties;

  // These two existing hubs share SEO plumbing while retaining their own
  // bilingual content, service directory and visual treatment.
  const editorial = optimization && (
    <ServiceOptimizationContent copy={{ ...optimization, intro: undefined }} standalone brand />
  );
  if (r1Content) {
    return (
      <R1HubPage
        content={r1Content}
        isArabic={isArabic}
        heading={optimization?.heading}
        intro={optimization?.intro}
        editorial={editorial}
      />
    );
  }

  return (
    <div
      className={`brand-experience site-page min-h-screen bg-black text-off-white ${isPriorityLeadBrand ? 'pb-20 md:pb-0' : ''}`}
      data-brand-art={brandPageDesign.art}
      data-brand-rhythm={brandPageDesign.rhythm}
      style={brandPageStyle}
    >
      <Header overlay />
      <main id="main-content" className="brand-page-main">

        <nav aria-label={isArabic ? 'مسار التنقل' : 'Breadcrumb'} className="brand-breadcrumb max-w-7xl mx-auto px-4 sm:px-6 pt-6 text-xs sm:text-sm text-gray-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li><Link to="/" className="hover:text-burnt-orange">{isArabic ? 'الرئيسية' : 'Home'}</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/brands" className="hover:text-burnt-orange">{isArabic ? 'العلامات' : 'Brands'}</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-off-white font-semibold" aria-current="page">
              {isMercedesServiceHub ? mercedesCampaign.h1 : isArabic ? `إصلاح وصيانة ${brand.name} في دبي` : isEnglishBmwHub ? 'BMW Service & Repair Dubai' : isFerrari ? 'Ferrari Service & Repair Dubai' : isEnglishMclarenHub ? 'McLaren Service & Repair Dubai' : isEnglishLamborghiniHub ? 'Lamborghini Service & Repair Dubai' : isEnglishRollsRoyceHub ? 'Rolls-Royce Service & Repair Dubai' : isEnglishAudiHub ? 'Audi Service & Repair Dubai' : isEnglishBentleyHub ? 'Bentley Service & Repair Dubai' : isEnglishRoxHub ? 'ROX 01 Service & Repair Dubai' : isEnglishAstonHub ? 'Aston Martin Service & Repair Dubai' : `${brand.name} Repair & Service Dubai`}
            </li>
          </ol>
        </nav>

      {/* Hero */}
      <section className={`brand-hero brand-hero--${brandPageDesign.art} theme-dark-section relative overflow-hidden border-b border-white/[0.08] bg-black`}>
        {heroImage ? (
          <>
            <img
              src={heroImage}
              alt={heroImageAlt}
              aria-hidden={heroImageAlt ? undefined : true}
              fetchPriority="high"
              width={priorityBrandSeo?.heroImageWidth ?? (isMercedesServiceHub ? 1200 : undefined)}
              height={priorityBrandSeo?.heroImageHeight ?? (isMercedesServiceHub ? 1600 : undefined)}
              className="brand-hero__media absolute inset-0 h-full w-full object-cover opacity-70"
              style={{ objectPosition: brandPageDesign.heroPosition }}
            />
            <div className="brand-hero__veil absolute inset-0" />
          </>
        ) : (
          <div className="brand-hero__ambient absolute inset-0" />
        )}
        <div className="brand-hero__shell relative z-10 mx-auto max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <div className="brand-hero__copy max-w-4xl">
            <div>
              <div className="brand-hero__identity mb-6 flex items-center gap-4">
                <div className="brand-logo-lockup flex h-14 w-20 items-center justify-center overflow-hidden bg-white/[0.94] p-2 sm:h-16 sm:w-24">
                  {brand.logo ? (
                    <img src={brand.logo} alt={`${brand.name} logo`} width="96" height="64" decoding="async" className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-2xl font-semibold text-burnt-orange">{brand.name.charAt(0)}</span>
                  )}
                </div>
                <span className="brand-hero__kicker home-kicker">
                  {isPreliminaryReview ? (isArabic ? 'مراجعة أولية قبل الحجز' : 'Preliminary vehicle review') : brand.specialization}
                </span>
              </div>
              <h1 className="brand-hero__title mb-5 max-w-4xl text-[clamp(2.75rem,5vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
                {optimization?.heading ?? (isMercedesServiceHub ? mercedesCampaign.h1 : isArabic && serviceSprintBrand ? <>إصلاح وصيانة <span className="text-white/62">{serviceSprintBrand.arabicName} في دبي</span></> : <>{isEnglishRoxHub ? 'ROX 01' : brand.name} <span className="text-white/62">{isArabic ? 'للإصلاح والصيانة في دبي' : isEnglishBmwHub || isFerrari || isEnglishMclarenHub || isEnglishLamborghiniHub || isEnglishRollsRoyceHub || isEnglishAudiHub || isEnglishBentleyHub || isEnglishAstonHub || isEnglishRoxHub ? 'Service & Repair Dubai' : 'Repair & Service Dubai'}</span></>)}
              </h1>
              <p className="brand-hero__intro mb-8 max-w-2xl text-base leading-8 text-white/62 sm:text-lg">
                {optimization?.intro ?? brand.intro}
              </p>
              <div className={isEnglishBmwHub ? 'brand-hero__actions flex flex-col flex-wrap gap-3 sm:gap-4 xl:flex-row' : 'brand-hero__actions flex flex-col sm:flex-row gap-3 sm:gap-4'}>
                <a
                  href={whatsappHref}
                  data-cta-placement="hero"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="w-5 h-5" />
                  {isArabic ? isMercedesServiceHub ? 'احجز صيانة مرسيدس' : 'راسلنا عبر واتساب' : isEnglishAstonHub ? 'Request an Aston Martin Service Quote' : isEnglishBmwHub ? 'Request BMW Service' : isEnglishAudiHub ? 'Book an Audi inspection on WhatsApp' : isEnglishBentleyHub ? 'Book a Bentley inspection on WhatsApp' : isEnglishRoxHub ? 'Book a ROX 01 inspection on WhatsApp' : isFerrari ? 'Request a Ferrari inspection' : isEnglishMclarenHub ? 'Request McLaren Service' : isEnglishLamborghiniHub ? 'Request a Lamborghini Assessment' : isEnglishRollsRoyceHub ? 'Request a Rolls-Royce Service Quote' : isMercedesServiceHub ? 'Book Mercedes Service' : isPriorityLeadBrand ? `Request a ${brand.name} Inspection` : `Request ${brand.name} Service`}
                </a>
                <a href="tel:+97143402223" data-cta-placement="hero" className="btn-secondary">
                  <Phone className="w-5 h-5" />
                  {isArabic && serviceSprintBrand ? <>اتصل على <bdi dir="ltr">+971 4 340 2223</bdi></> : isArabic ? 'اتصل على +971 4 340 2223' : isEnglishBmwHub || isEnglishAudiHub || isEnglishRollsRoyceHub || isEnglishBentleyHub ? 'Call the Al Quoz workshop' : 'Call +971 4 340 2223'}
                </a>
                {(isPriorityLeadBrand || isRangeRoverServiceHub || isDefenderServiceHub) && (
                  <a
                    href="https://maps.google.com/?q=Al+Quoz+Industrial+Area+3+Dubai"
                    data-cta-placement="hero"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <MapPin className="w-5 h-5" />
                    {isArabic ? 'الاتجاهات إلى القوز' : 'Directions to Al Quoz'}
                  </a>
                )}
              </div>
              <CtaAssurance className="mt-4" align="start" text={isArabic ? 'تواصل معنا لمناقشة السيارة وطلب موعد' : undefined} />
            </div>
          </div>
        </div>
      </section>

      {isEnglishPorscheHub && (
        <nav aria-label="Porsche page sections" className="border-b border-white/10 bg-black">
          <div className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 py-4 sm:px-6">
            {[
              ['Services & repairs', '#porsche-services'],
              ['Our workshop', '#porsche-workshop'],
              ['FAQs', '#porsche-faqs'],
              ['Request a booking', '#porsche-booking'],
              ['Model guides', '#porsche-knowledge-centre'],
            ].map(([label, href]) => (
              <a key={href} href={href} className="inline-flex min-h-11 items-center rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-gray-200 hover:border-burnt-orange/50 hover:text-burnt-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange">{label}</a>
            ))}
          </div>
        </nav>
      )}

      {isEnglishBmwHub && (
        <section className="brand-section brand-section--local border-t border-white/5 bg-gradient-to-br from-charcoal/50 to-black py-10 sm:py-14">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-2">
            <div className="p-6 sm:p-8">
              <p className="eyebrow mb-4">Al Quoz Industrial Area 3, Dubai</p>
              <h2 className="text-2xl font-black sm:text-4xl">A local workshop for your BMW</h2>
              <p className="mt-4 text-base leading-relaxed text-gray-300">Bring your car service or repair enquiry to DIGI-TEC, an independent workshop established in 2002. Discuss due maintenance, a warning light or a change in how your BMW drives with the team before arranging the appropriate inspection.</p>
              <a href="#bmw-services" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-burnt-orange hover:underline">Explore BMW services <ArrowRight className="h-4 w-4" /></a>
            </div>
            <BmwBookingChecklist />
          </div>
        </section>
      )}

      {isPriorityLeadBrand && !isArabic && !isMercedesServiceHub && !isEnglishPorscheHub && !isEnglishBmwHub && !isEnglishAudiHub && !isEnglishMclarenHub && !isEnglishLamborghiniHub && !isEnglishRollsRoyceHub && !isEnglishBentleyHub && !isEnglishAstonHub && !isEnglishRoxHub && (
        <section className="brand-section brand-section--local border-t border-white/5 bg-gradient-to-br from-charcoal/50 to-black py-10 sm:py-14">
          <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="card-premium rounded-2xl p-6 sm:p-8">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-burnt-orange">
                <MapPin className="h-4 w-4" /> Al Quoz Industrial Area 3, Dubai
              </span>
              <h2 className="mt-3 text-2xl font-black sm:text-4xl">Looking for a {brand.name} Workshop Near You?</h2>
              <p className="mt-4 max-w-3xl text-sm leading-relaxed text-gray-300 sm:text-base">
                Digi-Tec is an independent workshop established in 2002, close to Sheikh Zayed Road. We inspect {brand.name} maintenance, warning-light, AC, brake, suspension, engine and transmission concerns from our Al Quoz workshop.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-gray-400">
                Send your model, year, mileage and symptoms before visiting. The team will confirm the appropriate first inspection and an available appointment rather than guessing from a warning code alone.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappHref} data-cta-placement="location_section" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <MessageCircle className="h-5 w-5" /> Request an Inspection
                </a>
                <a href="https://maps.google.com/?q=Al+Quoz+Industrial+Area+3+Dubai" data-cta-placement="location_section" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  <MapPin className="h-5 w-5" /> Get Directions
                </a>
              </div>
            </div>
            <div className="card-premium rounded-2xl p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-burnt-orange">Models we commonly discuss</p>
              <h2 className="mt-3 text-xl font-black sm:text-2xl">Your {brand.name}, identified correctly</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {models.map((model) => (
                  <span key={model} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-gray-200">
                    {model}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-sm leading-relaxed text-gray-400">VIN, fitted systems and service history are checked when they affect diagnostics, parts or procedures.</p>
            </div>
          </div>
        </section>
      )}

      {isMercedesServiceHub && !isArabic && (
        <nav aria-label="Mercedes page sections" className="sticky top-[76px] z-30 border-y border-white/10 bg-black/90 backdrop-blur lg:top-[97px]">
          <div className="relative mx-auto max-w-7xl">
          <div className="flex gap-2 overflow-x-auto px-4 py-3 pr-12 sm:px-6 sm:pr-14">
            {[
              ['Maintenance', '#mercedes-maintenance-scope'],
              ['Other services', '#mercedes-services'],
              ['Problems', '#mercedes-problems'],
              ['Models', '#mercedes-models'],
              ['Reviews', '#mercedes-reviews'],
              ['FAQs', '#mercedes-faqs'],
              ['Book', '#mercedes-booking'],
            ].map(([label, href]) => (
              <a key={href} href={href} className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-white/65 transition-colors hover:border-burnt-orange/50 hover:text-burnt-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange">
                {label}
              </a>
            ))}
          </div>
          <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-black via-black/85 to-transparent" />
          </div>
        </nav>
      )}

      {isMercedesServiceHub && <MercedesMaintenanceScope isArabic={isArabic} />}

      {isPorscheServiceHub && isArabic && (
        <section className="border-t border-white/5 bg-black py-12 sm:py-16" aria-labelledby="porsche-ar-guides-title">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 id="porsche-ar-guides-title" className="mb-3 text-2xl font-black text-off-white sm:text-3xl">أدلة Porsche المتاحة بالعربية</h2>
            <p className="mb-6 max-w-3xl text-gray-300">اختر الطراز أو اقرأ دليل الصيانة واختيار الورشة قبل تحديد نطاق الفحص المناسب لسيارتك.</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'صيانة Porsche 911', path: '/blog/porsche-911-service-dubai-guide' },
                { label: 'صيانة Porsche Cayenne', path: '/blog/porsche-cayenne-service-dubai-guide' },
                { label: 'صيانة Porsche Panamera', path: '/blog/porsche-panamera-service-dubai-guide' },
                { label: 'تخطيط صيانة Porsche', path: '/blog/porsche-maintenance-guide-dubai' },
                { label: 'كيف تختار ورشة Porsche', path: '/best-porsche-workshop-dubai' },
              ].map(item => <Link key={item.path} to={item.path} className="card-premium rounded-xl p-4 font-semibold text-off-white transition-colors hover:text-burnt-orange">{item.label} <ArrowRight className="inline h-4 w-4" /></Link>)}
            </div>
          </div>
        </section>
      )}

      {isFerrari && !isArabic && <FerrariKnowledgeCentre />}

      {brand.slug === 'audi-service-dubai' && !isArabic && !isEnglishAudiHub && (
        <section className="brand-section brand-section--knowledge border-t border-white/5 bg-gradient-to-br from-charcoal/50 to-black py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="eyebrow mb-4">Audi model knowledge centre</p>
            <h2 className="max-w-4xl text-2xl font-black sm:text-4xl">Audi service information by model, system and symptom</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/65 sm:text-base">Choose your Audi model for generation-aware service, engine, gearbox, quattro, suspension and Dubai maintenance guidance. Each page links back here for broad Audi service and repair enquiries.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {audiModelPages.map((model) => (
                <Link key={model.slug} to={audiModelPath(model)} className="card-premium group rounded-2xl p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-burnt-orange">{model.series}</p>
                  <h3 className="mt-2 text-xl font-black group-hover:text-burnt-orange">{model.name}</h3>
                  <p className="mt-2 text-sm text-white/55">Service, repair, diagnostics and common concerns.</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-burnt-orange">View {model.name} <ArrowRight className="h-4 w-4" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {isRangeRoverServiceHub && !isArabic && (
        <section className="brand-section brand-section--local-detail py-12 sm:py-16 bg-gradient-to-br from-charcoal/40 to-black border-t border-white/5">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-[1.3fr_0.7fr] gap-6 items-stretch">
              <div className="card-premium rounded-2xl p-6 sm:p-8">
                <span className="inline-flex items-center gap-2 text-burnt-orange text-xs font-bold uppercase tracking-widest">
                  <MapPin className="w-4 h-4" /> Al Quoz Industrial Area 3
                </span>
                <h2 className="text-2xl sm:text-4xl font-black mt-3">Range Rover Workshop Near You in Dubai</h2>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed mt-4">
                  Searching for a Range Rover workshop near you? Digi-Tec is located in Al Quoz Industrial Area 3, close to Sheikh Zayed Road. Our workshop serves Range Rover owners from Al Quoz, Downtown Dubai, Business Bay, Dubai Hills, Jumeirah, Umm Suqeim, Palm Jumeirah, Dubai Marina, Arabian Ranches and surrounding communities.
                </p>
                <p className="text-gray-400 text-sm leading-relaxed mt-4">
                  Call before travelling so we can confirm the right inspection slot for your Range Rover, Sport, Velar or Evoque and prepare the appropriate JLR diagnostic equipment.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                  <a href="https://maps.google.com/?q=Al+Quoz+Industrial+Area+3+Dubai" target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <MapPin className="w-5 h-5" /> Get Directions
                  </a>
                  <a href="tel:+97143402223" className="btn-secondary"><Phone className="w-5 h-5" /> Call the Workshop</a>
                </div>
              </div>
              <div className="card-premium rounded-2xl p-6 sm:p-8 flex flex-col justify-center">
                <span className="text-burnt-orange text-xs font-bold uppercase tracking-widest">Workshop selection guide</span>
                <h2 className="text-xl sm:text-2xl font-black mt-3">Why Choose a Range Rover Specialist?</h2>
                <p className="text-gray-400 text-sm leading-relaxed mt-3">
                  See the diagnostic tools, technical capabilities and workshop criteria owners should compare before booking an independent Range Rover specialist in Dubai.
                </p>
                <Link to="/best-range-rover-workshop-dubai" className="inline-flex items-center gap-2 text-burnt-orange font-semibold mt-5 hover:text-off-white transition-colors">
                  Read the workshop selection guide <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {parentContent && (
        <section className="brand-section border-t border-white/10 bg-black py-12 sm:py-16" aria-labelledby="land-rover-family-title">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="eyebrow mb-4">{isArabic ? 'اختيار عائلة السيارة' : 'Choose your vehicle family'}</p>
            <h2 id="land-rover-family-title" className="text-2xl font-semibold sm:text-4xl">{isArabic ? 'معلومات مخصصة لرينج روفر وديفندر' : 'Dedicated Range Rover and Defender guidance'}</h2>
            <p className="mt-5 max-w-3xl leading-8 text-gray-300">{isArabic ? 'تبقى هذه الصفحة للاستفسارات العامة عن خدمة لاند روفر، بما فيها ديسكفري. اختر صفحة عائلة سيارتك لمراجعة الطرازات والأعراض وخدمات الإصلاح الخاصة بها.' : 'This hub covers broader Land Rover service enquiries, including Discovery. Choose the relevant family page for its model coverage, symptoms and repair services.'}</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <Link to="/brands/range-rover-service-dubai" className="card-premium rounded-xl border border-white/10 p-6"><h3 className="text-xl font-semibold">{isArabic ? 'صيانة وإصلاح رينج روفر' : 'Range Rover service & repair'}</h3><p className="mt-3 text-sm leading-7 text-gray-300">{isArabic ? 'رينج روفر وسبورت وفوج وأوتوبيوغرافي وفيلار وإيفوك: الصيانة وراحة الركوب والتشخيص والإصلاح.' : 'Range Rover, Sport, Vogue, Autobiography, Velar and Evoque: maintenance, ride comfort, diagnostics and repair.'}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-burnt-orange">{isArabic ? 'صفحة خدمة رينج روفر' : 'Explore Range Rover service'}<ArrowRight className={`h-4 w-4 ${isArabic ? 'rotate-180' : ''}`} aria-hidden="true" /></span></Link>
              <Link to="/brands/defender-service-dubai" className="card-premium rounded-xl border border-white/10 p-6"><h3 className="text-xl font-semibold">{isArabic ? 'صيانة وإصلاح لاند روفر ديفندر' : 'Land Rover Defender service & repair'}</h3><p className="mt-3 text-sm leading-7 text-gray-300">{isArabic ? 'ديفندر 90 و110 و130 وV8: الصيانة ومجموعة نقل الحركة والتعليق ورسائل التحذير.' : 'Defender 90, 110, 130 and V8: servicing, drivetrain, suspension and warning-light assessment.'}</p><span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-burnt-orange">{isArabic ? 'صفحة خدمة ديفندر' : 'Explore Defender service'}<ArrowRight className={`h-4 w-4 ${isArabic ? 'rotate-180' : ''}`} aria-hidden="true" /></span></Link>
            </div>
          </div>
        </section>
      )}

      {/* Services */}
      {!isPreliminaryReview && (serviceSprintBrand && (isArabic || brand.slug === 'volkswagen-service-dubai') ? <BrandServiceScope slug={brand.slug} isArabic={isArabic} /> : isEnglishPorscheHub ? <PorscheHubSections /> : isEnglishAstonHub ? <AstonMartinHubSections /> : isEnglishAudiHub ? <AudiHubSections /> : isEnglishBentleyHub ? <BentleyHubSections /> : isEnglishRoxHub ? <RoxHubSections /> : isEnglishMclarenHub ? <MclarenHubSections /> : isEnglishLamborghiniHub ? <LamborghiniHubSections /> : isEnglishRollsRoyceHub ? <RollsRoyceHubSections /> : isEnglishBmwHub ? <BmwCoreServices /> : isFerrari && !isArabic ? null : (
      <section id={isPorscheServiceHub && !isArabic ? 'porsche-services' : isMercedesServiceHub && !isArabic ? 'mercedes-services' : undefined} className={`brand-section brand-section--services ${isMercedesServiceHub && !isArabic ? 'scroll-mt-[10rem]' : 'scroll-mt-24'} py-12 sm:py-20 bg-black border-t border-white/5`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="brand-section-heading text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black mb-3 sm:mb-4">
              {isArabic ? <>خدمات <span className="text-burnt-orange">{brand.name}</span></> : isMercedesServiceHub ? <>Additional Mercedes <span className="text-burnt-orange">Repair & Diagnostic Services</span></> : isPorscheServiceHub ? <>Porsche <span className="text-burnt-orange">Service & Repair</span> in Dubai</> : <>Our <span className="text-burnt-orange">{brand.name}</span> Services</>}
            </h2>
            <p className="text-gray-300 max-w-3xl mx-auto text-sm sm:text-lg">
              {mechanicalScope ?? (isPreliminaryReview ? preliminaryScope : parentContent ? isArabic ? 'ناقش الصيانة أو العطل لتأكيد الفحص والقطع والعمل المتاح لسيارتك.' : 'Discuss the maintenance or concern to confirm the available inspection, parts and work for your vehicle.' : isArabic ? `عناية متكاملة بسيارات ${brand.name}، من الصيانة الدورية إلى الإصلاحات المتقدمة.` : isMercedesServiceHub ? 'A warning, leak or change in how the car drives needs its own assessment. Use the relevant repair or diagnostic page below; these investigations are separate from scheduled servicing unless included in the agreed quotation.' : isPorscheServiceHub ? 'Choose the concern or scheduled work for your Porsche. The service directory above links to the relevant inspection scope, while model, system and symptom guides explain what may change the decision.' : `Discuss ${brand.name} maintenance or repair in Al Quoz. Inspection findings, parts availability and the fitted systems guide the agreed work.`)}
            </p>
          </div>
          <div className="brand-services-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {isMercedesServiceHub && !isArabic
              ? MERCEDES_CORE_SERVICES.map((s) => (
                  <Link
                    key={s.title}
                    to={s.path}
                    className="card-premium group rounded-2xl p-6 sm:p-7 transition-all duration-300"
                  >
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-burnt-orange transition-colors">{s.title}</h3>
                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed">{s.description}</p>
                    <span className="inline-flex items-center gap-1 text-burnt-orange text-sm font-semibold mt-4">
                      Explore service <ArrowRight className="w-4 h-4" />
                    </span>
                  </Link>
                ))
              : displayedServices.map((s) => (
                  <div
                    key={s.title}
                    className="card-premium rounded-2xl p-6 sm:p-7 transition-all duration-300"
                  >
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{s.title}</h3>
                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed">{s.description}</p>
                  </div>
                ))}
          </div>
        </div>
      </section>

      ))}

      {isEnglishJetourHub && (
        <section className="brand-section border-t border-white/5 bg-charcoal/30 py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="text-2xl font-black text-white sm:text-3xl">Jetour models and the next service step</h2>
            <p className="mt-4 max-w-3xl text-gray-300">T2, X70, X70 Plus, X90 Plus and Dashing enquiries can begin here. Service requirements depend on the model, year and fitted powertrain. Tell us the warning or work needed so the right existing service path can be confirmed.</p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { title: 'Warning light or rough running', path: '/brands/jetour-service-dubai/engine-diagnostics', detail: 'Request a diagnostic assessment before a part is recommended.' },
                { title: 'Weak cabin cooling', path: '/brands/jetour-service-dubai/ac-repair', detail: 'Inspect cooling performance and the cause before refrigerant or parts are proposed.' },
                { title: 'Gearbox or shifting concern', path: '/services/transmission-repair-dubai', detail: 'Identify the fitted gearbox and symptom before service or repair.' },
                { title: 'Screen or electrical fault', path: '/services/auto-electrical-repair-dubai', detail: 'Check power, wiring and the affected function before replacement.' },
              ].map((item) => <Link key={item.path} to={item.path} className="card-premium rounded-2xl p-6">
                <h3 className="font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.detail}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-burnt-orange">View service <ArrowRight className="h-4 w-4" /></span>
              </Link>)}
            </div>
          </div>
        </section>
      )}

      {isEnglishBmwHub && <><BmwKnowledgeHub /><BmwWorkshopProof /></>}

      {/* Brand-specific workshop capability */}
      {isLamborghini && (
        <section className="py-12 sm:py-16 bg-black border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <LamborghiniWorkshopPhoto isArabic={isArabic} />
          </div>
        </section>
      )}
      {!isPreliminaryReview && profile && !isEnglishPorscheHub && !isEnglishBmwHub && !isEnglishAudiHub && !isEnglishBentleyHub && !isEnglishAstonHub && !isEnglishMclarenHub && !isEnglishLamborghiniHub && !isEnglishRollsRoyceHub && !isEnglishRoxHub && (
        <section className="brand-section brand-section--capability py-12 sm:py-20 bg-gradient-to-br from-charcoal/40 to-black border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="brand-section-heading text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black mb-3">
                {isArabic ? <>كيف نخدم <span className="text-burnt-orange">{brand.name}</span> في دبي</> : <>How We Service <span className="text-burnt-orange">{brand.name}</span> in Dubai</>}
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto text-sm sm:text-base">
                {isArabic ? `نخصص خطوات الورشة لأنظمة التشخيص ومجموعة الحركة ونقاط التآكل المرتبطة بالمناخ في سيارة ${brand.name}.` : `The workshop process is tailored to the diagnostic systems, drivetrain, and climate-related wear points of your ${brand.name}.`}
              </p>
            </div>
            <div className="brand-capability-grid grid sm:grid-cols-3 gap-4 sm:gap-6">
              <div className="card-premium rounded-2xl p-5 sm:p-6">
                <h3 className="text-lg font-bold text-off-white mb-3">{isArabic ? 'منصة التشخيص' : 'Diagnostic platform'}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{isArabic ? isPorsche ? 'تتوفر لدى ديجي-تك قدرة التشخيص PIWIS 3 لسيارات Porsche. تعتمد قراءة الوحدات والبيانات الحية ووظائف الترميز والبرمجة على الطراز والجيل والوحدة وإمكانية الوصول؛ نؤكد النطاق قبل إدراجه في عرض السعر.' : isB9Brand ? `يتم تأكيد إمكانات الفحص والخدمة المتاحة لسيارة ${brand.name} المحددة قبل عرض السعر. لا نفترض توفر برمجة الوحدات أو أعمال الجهد العالي.` : `يتم تأكيد توافق الفحص وقراءة البيانات وأي برمجة أو إعادة ضبط مطلوبة لسيارة ${brand.name} المحددة قبل إدراجها في عرض السعر.` : platformAccessNeedsReview ? 'The workshop confirms which diagnostic, calibration and programming functions are available for the specific vehicle before quoting.' : isB9Brand ? `${profile.diagnosticTool}. The available inspection and repair scope is confirmed for the exact vehicle; module programming and high-voltage work are not assumed.` : `${profile.diagnosticTool}. Compatible fault tracing, live data, coding, programming and service-reset functions are confirmed for the exact vehicle and required module before quotation.`}</p>
              </div>
              <div className="card-premium rounded-2xl p-5 sm:p-6">
                <h3 className="text-lg font-bold text-off-white mb-3">{isArabic ? 'الأنظمة الأساسية' : 'Core systems'}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{isArabic ? mechanicalScope ?? (isB9Brand ? `تختلف الأنظمة بحسب الطراز والمواصفات. نحدد نطاق الفحص والخدمة المناسب لسيارة ${brand.name} المحددة قبل العمل.` : `المحرك وناقل الحركة ونظام التعليق والأنظمة الإلكترونية الخاصة بطرازات ${brand.name}.`) : mechanicalScope ?? (brand.slug === 'subaru-service-dubai' ? 'The BRZ is rear-wheel drive. Identify the exact model and gearbox before investigating transmission or drivetrain symptoms on other Subaru models.' : <>{profile.transmissionName} • {profile.suspensionType} • {profile.engineFamily}</>)}</p>
              </div>
              <div className="card-premium rounded-2xl p-5 sm:p-6">
                <h3 className="text-lg font-bold text-off-white mb-3">{isArabic ? 'عناية تناسب دبي' : 'Dubai-focused care'}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{isArabic ? 'نفحص التبريد والبطارية والزيوت والإطارات والفرامل مع مراعاة حرارة دبي والازدحام وطريقة الاستخدام.' : profile.climateNote}</p>
              </div>
            </div>
            {isPorsche && (
              <figure className="max-w-xl mx-auto mt-6 sm:mt-8 rounded-2xl overflow-hidden border border-white/10 bg-black/40 flex">
                <img
                  src={porscheWorkshop}
                  alt="Porsche receiving specialist service at Digi-Tec Performance Centre in Dubai"
                  className="w-28 sm:w-36 h-36 sm:h-40 object-cover"
                  loading="lazy"
                />
                <figcaption className="p-4 sm:p-5 flex flex-col justify-center">
                  <span className="text-burnt-orange text-xs font-bold uppercase tracking-widest mb-1">{isArabic ? 'ورشة بورشه' : 'Porsche workshop'}</span>
                  <p className="text-gray-300 text-sm leading-relaxed">{isArabic ? 'سيارات بورشه داخل ورشة ديجي-تك في القوز. يُؤكد نطاق الفحص والصيانة والإصلاح حسب السيارة.' : 'Porsche cars inside the DIGI-TEC workshop in Al Quoz. Inspection, maintenance and repair scope are confirmed for each vehicle.'}</p>
                </figcaption>
              </figure>
            )}
            {isLamborghini && (
              <figure className="max-w-xl mx-auto mt-6 sm:mt-8 rounded-2xl overflow-hidden border border-white/10 bg-black/40 flex">
                <img
                  src={lamborghiniUrusWorkshop}
                  alt="Lamborghini Urus receiving specialist service on a lift at Digi-Tec Performance Centre in Dubai"
                  className="w-28 sm:w-36 h-36 sm:h-40 object-cover"
                  loading="lazy"
                />
                <figcaption className="p-4 sm:p-5 flex flex-col justify-center">
                  <span className="text-burnt-orange text-xs font-bold uppercase tracking-widest mb-1">Lamborghini workshop</span>
                  <p className="text-gray-300 text-sm leading-relaxed">Specialist Urus maintenance, diagnostics and repair in our Al Quoz workshop.</p>
                </figcaption>
              </figure>
            )}
            {isMercedesServiceHub && !isArabic && (
              <div className="grid md:grid-cols-2 gap-4 sm:gap-6 mt-6 sm:mt-8">
                <figure className="card-premium rounded-2xl overflow-hidden">
                  <img
                    src={mercedesAmgEngine}
                    alt="Mercedes-AMG engine inspected at Digi-Tec Performance Centre in Al Quoz, Dubai"
                    className="w-full aspect-[16/9] object-cover"
                    loading="lazy"
                    width="1086"
                    height="1448"
                  />
                  <figcaption className="p-5">
                    <span className="text-burnt-orange text-xs font-bold uppercase tracking-widest">Inside our Mercedes workshop</span>
                    <h3 className="text-lg font-bold text-off-white mt-2">Model-aware mechanical inspection</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mt-2">A real Mercedes-AMG engine in the Digi-Tec workshop. <Link to="/services/mercedes-diagnostics-dubai" className="text-burnt-orange hover:underline">Diagnostics</Link>, fluid specifications and <Link to="/services/mercedes-mechanical-repair-dubai" className="text-burnt-orange hover:underline">repair planning</Link> are matched to the fitted powertrain—not just the badge.</p>
                  </figcaption>
                </figure>
                <Link to="/blog/g63-to-brabus-g800-conversion-dubai" className="card-premium group rounded-2xl overflow-hidden">
                  <img
                    src={g63BrabusFinishedFront}
                    alt="Finished Mercedes-AMG G63 G 800-style conversion at Digi-Tec Dubai"
                    className="w-full aspect-[16/9] object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    width="1344"
                    height="1792"
                  />
                  <div className="p-5">
                    <span className="text-burnt-orange text-xs font-bold uppercase tracking-widest">Recent Mercedes case study</span>
                    <h3 className="text-lg font-bold text-off-white mt-2 group-hover:text-burnt-orange transition-colors">Mercedes-AMG G63 to G 800-style conversion</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mt-2">See the actual strip-down, body preparation, fitment and completed G-Class project from the Digi-Tec workshop.</p>
                    <span className="inline-flex items-center gap-1 text-burnt-orange text-sm font-semibold mt-4">View the G63 project <ArrowRight className="w-4 h-4" /></span>
                  </div>
                </Link>
              </div>
            )}
            {isMercedesServiceHub && (
              <figure className="max-w-3xl mx-auto mt-6 sm:mt-8 card-premium rounded-2xl overflow-hidden grid sm:grid-cols-[0.85fr_1.15fr]">
                <img
                  src="/images/mercedes-g63-service-a-dubai.jpg"
                  alt={isArabic ? 'مرسيدس AMG G63 على رافعة الصيانة مع غطاء المحرك مفتوحاً في ورشة ديجي-تك بدبي' : 'Mercedes-AMG G63 on a service lift with its bonnet open at the DIGI-TEC workshop in Dubai'}
                  loading="lazy"
                  decoding="async"
                  width="941"
                  height="1672"
                  className="w-full h-auto self-center"
                />
                <figcaption className="p-5 sm:p-7 flex flex-col justify-center">
                  <span className="text-burnt-orange text-xs font-bold uppercase tracking-widest">{isArabic ? 'داخل ورشة مرسيدس لدينا' : 'Inside our Mercedes workshop'}</span>
                  <h3 className="text-xl font-bold text-off-white mt-2">{isArabic ? 'مرسيدس AMG G63 في ورشة ديجي-تك' : 'Mercedes-AMG G63 at DIGI-TEC'}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mt-3">{isArabic ? 'سيارة G63 على رافعة الصيانة في ورشتنا بالقوز، دبي. تُحدد أعمال Service A حسب سنة الطراز والمسافة المقطوعة ورسالة الصيانة وسجل السيارة.' : 'A G63 on the service lift at our Al Quoz workshop in Dubai. Service A requirements are confirmed from the model year, mileage, service reminder and vehicle history.'}</p>
                </figcaption>
              </figure>
            )}
            {isRangeRover && (
              <figure className="max-w-3xl mx-auto mt-6 sm:mt-8 card-premium rounded-2xl overflow-hidden grid sm:grid-cols-[0.9fr_1.1fr]">
                <img
                  src="/images/range-rover-vogue-service-a-workshop.webp"
                  alt={isArabic ? 'رينج روفر فوج على رافعة في ورشة ديجي-تك في القوز، دبي' : 'Range Rover Vogue on a workshop lift at DIGI-TEC in Al Quoz, Dubai'}
                  width="941"
                  height="1672"
                  loading="lazy"
                  decoding="async"
                  className="block w-full h-auto"
                />
                <figcaption className="p-5 sm:p-7 flex flex-col justify-center">
                  <span className="text-burnt-orange text-xs font-bold uppercase tracking-widest">{isArabic ? 'داخل ورشة رينج روفر' : 'Inside our Range Rover workshop'}</span>
                  <h3 className="text-xl font-bold text-off-white mt-2">{isArabic ? 'رينج روفر فوج لدى ديجي-تك' : 'Range Rover Vogue at DIGI-TEC'}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mt-3">{isArabic ? 'رينج روفر فوج على الرافعة في ورشتنا في القوز، دبي.' : 'A Range Rover Vogue on the lift at our Al Quoz workshop in Dubai.'}</p>
                </figcaption>
              </figure>
            )}
            {models.length > 0 && (!isMercedesServiceHub || isArabic) && (
              <div className="mt-6 sm:mt-8 card-premium rounded-2xl p-5 sm:p-6">
                <h3 className="text-lg font-bold text-off-white mb-3">{isArabic ? `طرازات ${brand.name} التي نخدمها` : `${brand.name} models we work with`}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{models.join(' • ')}</p>
              </div>
            )}
            {!isArabic && priorityBrandSeo?.supportingImages?.map((image) => (
              <figure key={image.src} className="max-w-3xl mx-auto mt-6 sm:mt-8 card-premium rounded-2xl overflow-hidden grid sm:grid-cols-[0.8fr_1.2fr]">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  width={image.width}
                  height={image.height}
                  className="w-full h-72 sm:h-full object-cover"
                />
                <figcaption className="p-5 sm:p-7 flex flex-col justify-center">
                  <span className="text-burnt-orange text-xs font-bold uppercase tracking-widest">Inside our {brand.name} workshop</span>
                  <h3 className="text-xl font-bold text-off-white mt-2">Vehicle-specific inspection in Dubai</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mt-3">{image.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {isMercedesServiceHub && !isArabic && (
        <section id="mercedes-problems" className="brand-section brand-section--issues scroll-mt-[10rem] py-12 sm:py-20 bg-black border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="brand-section-heading text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black mb-3">
                Common <span className="text-burnt-orange">Mercedes Problems</span> We Diagnose in Dubai
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto text-sm sm:text-base">
                A warning message or symptom is a starting point, not a final diagnosis. These are common reasons Mercedes owners contact our Al Quoz workshop and the focused page for each concern.
              </p>
            </div>
            <div className="brand-issues-grid grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {MERCEDES_COMMON_ISSUES.map((issue) => (
                <Link key={issue.title} to={issue.path} className="card-premium group rounded-2xl p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-off-white group-hover:text-burnt-orange transition-colors">{issue.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mt-3">{issue.description}</p>
                  <span className="inline-flex items-center gap-1 text-burnt-orange text-sm font-semibold mt-4">
                    {issue.label} <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link to={MERCEDES_PROBLEMS_PATH} className="inline-flex items-center gap-2 text-sm font-semibold text-burnt-orange hover:text-off-white">
                Browse all Mercedes diagnostic guides <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {(isRangeRoverServiceHub || isDefenderServiceHub) && !isArabic && (
        <section className="brand-section brand-section--issues py-12 sm:py-20 bg-black border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="brand-section-heading text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black mb-3">
                Common <span className="text-burnt-orange">{isRangeRoverServiceHub ? 'Range Rover' : 'Defender'} Problems</span> We Diagnose in Dubai
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto text-sm sm:text-base">
                The warning message or symptom is a starting point, not a diagnosis. These are the concerns owners commonly bring to our Al Quoz workshop and the specialist service area for each one.
              </p>
            </div>
            <div className="brand-issues-grid grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {(isRangeRoverServiceHub ? RANGE_ROVER_COMMON_ISSUES : DEFENDER_COMMON_ISSUES).map((issue) => (
                <Link key={issue.title} to={getServicePath(issue.path)} className="card-premium group rounded-2xl p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-off-white group-hover:text-burnt-orange transition-colors">{issue.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mt-3">{issue.description}</p>
                  <span className="inline-flex items-center gap-1 text-burnt-orange text-sm font-semibold mt-4">
                    {issue.label} <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {(isRangeRoverServiceHub || isDefenderServiceHub) && !isArabic && (
        <section className="brand-section brand-section--models py-12 sm:py-20 bg-gradient-to-br from-charcoal/40 to-black border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="brand-section-heading text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black mb-3">
                {isRangeRoverServiceHub ? 'Range Rover' : 'Defender'} Models We <span className="text-burnt-orange">Repair & Service</span> in Dubai
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto text-sm sm:text-base">
                The exact procedure, fluid specification, diagnostic function and repair scope are confirmed from the model, year, VIN, fitted systems and reported concern.
              </p>
            </div>
            <div className="brand-models-grid grid md:grid-cols-2 gap-4 sm:gap-6">
              {(isRangeRoverServiceHub ? RANGE_ROVER_MODEL_GROUPS : DEFENDER_MODEL_GROUPS).map((group) => (
                <article key={group.title} className="card-premium rounded-2xl p-5 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-off-white">{group.title}</h3>
                  <p className="text-burnt-orange text-sm font-semibold mt-2">{group.models}</p>
                  <p className="text-gray-400 text-sm leading-relaxed mt-3">{group.description}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4">
                    <Link to={getServicePath('engine-diagnostics')} className="inline-flex items-center gap-1 text-burnt-orange text-sm font-semibold hover:text-off-white transition-colors">Diagnostics <ArrowRight className="w-3.5 h-3.5" /></Link>
                    <Link to={getServicePath('suspension-repair')} className="inline-flex items-center gap-1 text-burnt-orange text-sm font-semibold hover:text-off-white transition-colors">Suspension repair <ArrowRight className="w-3.5 h-3.5" /></Link>
                    <Link to={getServicePath('mechanical-repair')} className="inline-flex items-center gap-1 text-burnt-orange text-sm font-semibold hover:text-off-white transition-colors">Mechanical repair <ArrowRight className="w-3.5 h-3.5" /></Link>
                  </div>
                </article>
              ))}
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-4xl mx-auto mt-8 text-center">
              {isRangeRoverServiceHub ? <>For Defender-specific repair and off-road systems, see our dedicated <Link to="/brands/defender-service-dubai" className="text-burnt-orange font-semibold hover:text-off-white">Defender service and repair page</Link>.</> : <>For Range Rover, Range Rover Sport, Velar and Evoque service, see our dedicated <Link to="/brands/range-rover-service-dubai" className="text-burnt-orange font-semibold hover:text-off-white">Range Rover service and repair page</Link>.</>}
            </p>
          </div>
        </section>
      )}

      {isMercedesServiceHub && !isArabic && (
        <section id="mercedes-models" className="brand-section brand-section--models scroll-mt-[10rem] py-12 sm:py-20 bg-gradient-to-br from-charcoal/40 to-black border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="brand-section-heading text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black mb-3">
                Mercedes Models We <span className="text-burnt-orange">Repair & Service</span> in Dubai
              </h2>
              <p className="text-gray-400 max-w-3xl mx-auto text-sm sm:text-base">
                Digi-Tec supports current and earlier Mercedes-Benz platforms. The exact diagnostic procedure, parts specification and workshop scope are confirmed from the model, year, VIN and fitted systems.
              </p>
            </div>
            <div className="brand-models-grid grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              <nav aria-label="Dedicated Mercedes model pages" className="md:col-span-2 lg:col-span-3">
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                  {mercedesModelPages.map((model) => (
                    <li key={model.path}>
                      <Link to={model.path} className="group flex h-full items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-sm font-semibold text-white/70 hover:border-burnt-orange/40 hover:text-burnt-orange">
                        <span>{model.shortName}</span><ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              {MERCEDES_MODEL_GROUPS.map((group) => (
                <article key={group.title} className="card-premium rounded-2xl p-5 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-off-white">{group.title}</h3>
                  <p className="text-burnt-orange text-sm font-semibold mt-2">{group.models}</p>
                  <p className="text-gray-400 text-sm leading-relaxed mt-3">{group.description}</p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2 mt-4" aria-label={`${group.title} related services`}>
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link to={link.path} className="inline-flex items-center gap-1 text-burnt-orange text-sm font-semibold hover:text-off-white transition-colors">
                          {link.label} <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-4xl mx-auto mt-8 text-center">
              Mercedes-Maybach owners can view our dedicated <Link to="/brands/maybach-service-dubai" className="text-burnt-orange font-semibold hover:text-off-white">Maybach repair and service page</Link>. For an unlisted Mercedes model or earlier chassis, send the VIN and concern by WhatsApp so coverage can be confirmed before the visit.
            </p>
          </div>
        </section>
      )}

      {editorial}

      {/* Why Choose */}
      {!isEnglishPorscheHub && !isEnglishBmwHub && !isEnglishAudiHub && !isEnglishBentleyHub && !isEnglishAstonHub && !isEnglishMclarenHub && !isEnglishLamborghiniHub && !isEnglishRollsRoyceHub && !isEnglishRoxHub && (
      <section className="brand-section brand-section--reasons py-12 sm:py-20 bg-gradient-to-br from-charcoal/40 to-black">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="brand-section-heading text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black mb-3 sm:mb-4">
              {isArabic ? <>لماذا يختار ملاك {brand.name} <span className="text-burnt-orange">D</span>IGI-TEC؟</> : isMercedesServiceHub ? <>Why Choose Digi-Tec as Your <span className="text-burnt-orange">Mercedes Workshop</span> in Dubai?</> : <>Why {brand.name} Owners Choose <span className="text-burnt-orange">D</span>igi-Tec</>}
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
              {isPreliminaryReview ? preliminaryScope : isArabic ? `تُراجع حالة ${brand.name} وتجهيزاتها قبل تحديد نطاق الفحص أو العمل.` : isMercedesServiceHub ? 'The right Mercedes specialist should be able to explain the diagnostic evidence, fitted systems, parts options and repair plan before asking you to approve the work.' : `The workshop reviews your ${brand.name} and its fitted systems before proposing inspection or work.`}
            </p>
          </div>
          <div className="brand-reasons-grid grid sm:grid-cols-2 gap-4 sm:gap-5">
            {brand.whyChoose.map((item) => (
              <div
                key={item.title}
                className="card-premium rounded-2xl p-5 sm:p-6 transition-colors"
              >
                <div className="flex items-start gap-3 mb-2">
                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-burnt-orange flex-shrink-0 mt-1" />
                  <h3 className="text-base sm:text-lg font-bold text-off-white">{item.title}</h3>
                </div>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed pl-8">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      )}
      {/* Dedicated brand-service SEO pages */}
      {brandServices.length > 0 && !isEnglishPorscheHub && !isEnglishBmwHub && !isEnglishAudiHub && !isEnglishBentleyHub && !isEnglishAstonHub && !isEnglishMclarenHub && !isEnglishLamborghiniHub && !isEnglishRollsRoyceHub && !isEnglishRoxHub && (
        <section className="brand-section brand-section--directory py-12 sm:py-20 bg-black border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="brand-section-heading text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black mb-3">
                {isArabic ? <>{brand.name} <span className="text-burnt-orange">للإصلاح في دبي</span> — جميع الخدمات</> : isMercedesServiceHub ? <>Mercedes <span className="text-burnt-orange">Repair Services</span> in Dubai</> : <>{brand.name} <span className="text-burnt-orange">Repair Dubai</span> — Every Service</>}
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-sm sm:text-base">
                {mechanicalScope ?? (isArabic ? `اختر صفحة إصلاح ${brand.name} أو تغيير الزيت أو إصلاح الفرامل لمراجعة المعلومات العامة، ثم تواصل معنا لتأكيد نطاق الخدمة المتاح لسيارتك.` : isMercedesServiceHub ? 'Choose the service that matches your concern to review warning signs, inspection steps, quote inputs and booking options.' : `Choose a ${brand.name} repair, oil-change or brake page for general guidance, then contact the workshop to confirm the available scope for your exact vehicle.`)}
              </p>
            </div>
            <div className="brand-directory-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
              {brandServices.map((s) => (
                <Link
                  key={s.serviceSlug}
                  to={getServicePath(s.serviceSlug)}
                  className="card-premium group flex flex-col justify-between rounded-2xl p-4 sm:p-5 transition-all duration-300 min-h-[110px]"
                >
                  <span className="text-off-white font-bold text-sm sm:text-base leading-tight group-hover:text-burnt-orange">
                    {brand.name} {getElectrifiedServiceLabel(brand.slug, s.serviceSlug, isArabic) ?? (isArabic ? arBrandServiceNames[s.serviceSlug] ?? s.label : s.label)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-burnt-orange text-xs font-semibold mt-3">
                    {isArabic ? 'اعرف المزيد' : 'Learn more'} <ArrowRight className={`w-3.5 h-3.5 ${isArabic ? 'rotate-180' : ''}`} />
                  </span>
                </Link>
              ))}
            </div>
            <div className="max-w-4xl mx-auto mt-10 sm:mt-14 space-y-6 sm:space-y-8">
              {isMercedesServiceHub && !isArabic ? (
                <>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-off-white mb-2">How a Mercedes Repair Is Diagnosed</h3>
                    <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                      The process starts with the symptom and warning message, followed by XENTRY scan data, a physical inspection and a road test when appropriate. We then explain the likely cause, further tests if needed, parts options and estimated scope. A stored fault code is evidence, but it is not treated as proof that the named component must be replaced.
                    </p>
                  </div>
                </>
              ) : (
                <>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-off-white mb-2">
                  {isArabic ? `إصلاح ${brand.name} في دبي` : `${brand.name} Repair Dubai`}
                </h3>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                  {isElectrifiedHub ? powertrainScope : isArabic ? `يمكن أن يشمل الفحص مشكلات المحرك وناقل الحركة والتعليق والفرامل والتبريد والأنظمة الكهربائية. يُؤكد نطاق الإصلاح المتاح بعد مراجعة السيارة والمشكلة.` : `Inspection and repair planning can cover engine, transmission, suspension, brake, cooling and electrical concerns. The available repair scope is confirmed after the vehicle and concern are reviewed.`}
                </p>
              </div>
              {!isTeslaHub && <div>
                <h3 className="text-xl sm:text-2xl font-bold text-off-white mb-2">
                  {isRoxHub ? (isArabic ? 'زيت محرك مولد المدى في روكس 01' : 'ROX 01 range-extender engine oil') : isBydHub ? (isArabic ? 'زيت محرك طراز BYD الهجين' : 'BYD Hybrid Engine Oil Service') : isArabic ? `تغيير زيت ${brand.name} في دبي` : `${brand.name} Oil Change Dubai`}
                </h3>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                  {(isBydHub ? powertrainScope : variantScope) ?? (isArabic ? `يتم تأكيد مواصفة الزيت والفلتر حسب طراز ${brand.name} والمحرك. وقد يشمل نطاق الخدمة المتفق عليه فحوصاً إضافية وإعادة ضبط المؤشر عند الحاجة.` : `The oil and filter specification is confirmed for the exact ${brand.name} model and engine. The agreed service scope may include additional checks and a service-indicator reset where applicable.`)}
                </p>
              </div>}
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-off-white mb-2">
                  {isArabic ? `إصلاح فرامل ${brand.name} في دبي` : `${brand.name} Brake Repair Dubai`}
                </h3>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                  {isArabic ? `يمكن أن يشمل الفحص الفحمات والأقراص والحساسات والكليبرات والنظام الهيدروليكي. تعتمد القطع والإجراءات المقترحة على نظام الفرامل المركب في السيارة.` : `Inspection can cover pads, discs, sensors, calipers and the hydraulic system. Proposed parts and procedures depend on the brake system fitted to the exact vehicle.`}
                </p>
              </div>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      {isMercedesServiceHub && isArabic && (
        <section className="border-t border-white/5 bg-black py-10 sm:py-14">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="text-2xl font-black sm:text-3xl">التخطيط لصيانة طرازات مرسيدس</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-white/65">تختلف أعمال الفحص والصيانة حسب الجيل والمحرك والتجهيزات. أرسل الطراز وسنة الصنع والأعراض لتأكيد الفحص المناسب؛ وقد يُطلب رقم الهيكل لاحقاً لتحديد القطع.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                { label: 'C-Class: ‏C200 وC240 وC300', path: '/blog/mercedes-c-class-service-dubai-guide' },
                { label: 'E-Class: ‏E200 وE300 وE350', path: '/blog/mercedes-e-class-service-dubai-guide' },
                { label: 'S-Class: التعليق والراحة والتجهيزات', path: '/blog/mercedes-s-class-service-dubai-guide' },
                { label: 'Mercedes-AMG G63: المحرك والناقل ونظام الدفع', path: '/blog/mercedes-g63-service-dubai-guide' },
              ].map((model) => (
                <li key={model.path} className="card-premium rounded-xl px-5 py-4 text-sm font-semibold text-white/80">{model.label}</li>
              ))}
            </ul>
            <Link to="/blog/mercedes-benz-maintenance-guide-dubai" className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-burnt-orange underline">دليل صيانة مرسيدس بالعربية</Link>
          </div>
        </section>
      )}
      {isMaybach && !isArabic && <section className="border-t border-white/5 py-10"><div className="mx-auto max-w-5xl px-4 sm:px-6"><h2 className="text-2xl font-bold">Mercedes-Maybach S-Class and GLS service planning</h2><p className="mt-4 text-sm leading-7 text-white/65">A Maybach S-Class or GLS enquiry needs the exact VIN, year and fitted comfort, cabin and chassis equipment. Describe whether the concern is a ride-height warning, a rear-cabin function, cooling or scheduled maintenance so the appropriate first inspection can be agreed.</p><div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold"><Link to="/blog/maybach-s580-service-dubai-guide" className="text-burnt-orange hover:underline">Maybach S580 owner guide</Link><Link to="/brands/maybach-service-dubai/suspension-repair" className="text-burnt-orange hover:underline">Maybach suspension assessment</Link><Link to="/brands/maybach-service-dubai/engine-diagnostics" className="text-burnt-orange hover:underline">Maybach diagnostics</Link></div><p className="mt-5 text-sm leading-7 text-white/65">For a standard Mercedes S-Class or GLS, use the <Link to="/blog/mercedes-s-class-service-dubai-guide" className="text-burnt-orange hover:underline">S-Class guide</Link> or <Link to="/brands/mercedes-benz-service-dubai" className="text-burnt-orange hover:underline">Mercedes service hub</Link>. Shared systems do not make the vehicle-specific service scope identical.</p></div></section>}

      {/* Trust */}
      {!isEnglishPorscheHub && !isEnglishBmwHub && !isFerrari && !isEnglishAudiHub && !isEnglishBentleyHub && !isEnglishAstonHub && !isEnglishMclarenHub && !isEnglishLamborghiniHub && !isEnglishRollsRoyceHub && !isEnglishRoxHub && (
      <>
      <section className="brand-section brand-section--proof py-12 sm:py-20 bg-black border-t border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="brand-proof-card card-premium text-center rounded-2xl p-6 sm:p-10">
            {isMercedesServiceHub && !isArabic ? (
              <>
                <p className="text-off-white font-bold text-xl sm:text-2xl mb-2">A Mercedes Workshop Process You Can Check</p>
                <p className="text-gray-400 text-sm sm:text-base mb-8">Bring your service history and the warning or symptom details. We explain the inspection findings, proposed parts and next steps before you approve the work.</p>
                <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 text-left">
                  <div className="bg-black/30 border border-white/10 rounded-xl p-4">
                    <MapPin className="w-5 h-5 text-burnt-orange mb-3" />
                    <h3 className="text-off-white font-bold">Al Quoz Industrial Area 3</h3>
                    <p className="text-gray-400 text-sm mt-2">Dubai, with a direct Google Maps route from this page. <a href="tel:+97143402223" data-cta-placement="workshop_proof" className="text-burnt-orange hover:underline">Call +971 4 340 2223</a> to confirm arrival details.</p>
                  </div>
                  <div className="bg-black/30 border border-white/10 rounded-xl p-4">
                    <CheckCircle2 className="w-5 h-5 text-burnt-orange mb-3" />
                    <h3 className="text-off-white font-bold">Mercedes XENTRY Diagnostics</h3>
                    <p className="text-gray-400 text-sm mt-2">Mercedes diagnostic data is combined with physical checks and model-specific testing.</p>
                  </div>
                  <div className="bg-black/30 border border-white/10 rounded-xl p-4">
                    <CheckCircle2 className="w-5 h-5 text-burnt-orange mb-3" />
                    <h3 className="text-off-white font-bold">Inspect, explain, approve</h3>
                    <p className="text-gray-400 text-sm mt-2">The recommended repair, parts route and expected timing are explained before approved work starts.</p>
                  </div>
                </div>
              </>
            ) : (
              <>
            <p className="text-off-white font-bold text-xl sm:text-2xl mb-2">
              {isArabic ? `خدمة مستقلة لسيارات ${brand.name} في دبي` : `Independent ${brand.name} service in Dubai`}
            </p>
            <p className="text-gray-400 text-sm sm:text-base mb-8">
              {isArabic ? 'نخدم دبي منذ عام 2002 مع شرح الفحص والعمل المقترح قبل الموافقة.' : 'Serving Dubai since 2002 with inspection findings and proposed work explained before approval.'}
            </p>
            <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto">
              <div>
                <div className="text-2xl sm:text-4xl font-black text-burnt-orange">2002</div>
                <div className="text-xs sm:text-sm text-gray-400 mt-1">{isArabic ? 'سنة التأسيس' : 'Established'}</div>
              </div>
              <div>
                <div className="text-2xl sm:text-4xl font-black text-burnt-orange">Al Quoz</div>
                <div className="text-xs sm:text-sm text-gray-400 mt-1">{isArabic ? 'ورشة دبي' : 'Dubai Workshop'}</div>
              </div>
              <div>
                <div className="text-2xl sm:text-4xl font-black text-burnt-orange">40,000</div>
                <div className="text-xs sm:text-sm text-gray-400 mt-1">{isArabic ? 'قدم مربع مساحة المنشأة' : 'Sq ft facility'}</div>
              </div>
            </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      {/* SEO Content */}
      {!isMercedesServiceHub && <section className="brand-section brand-section--story py-12 sm:py-20 bg-black border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <article className="brand-story space-y-8 sm:space-y-10">
            <header>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black mb-4 sm:mb-6 leading-tight">
                {isArabic ? <>خدمة مستقلة لسيارات <span className="text-burnt-orange">{brand.name}</span> في دبي</> : isMercedesServiceHub ? <>Independent <span className="text-burnt-orange">Mercedes-Benz Workshop</span> in Dubai</> : <>Independent <span className="text-burnt-orange">{brand.name}</span> Service in Dubai</>}
              </h2>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">{seoCopy.intro}</p>
            </header>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-off-white mb-3">
                {isArabic ? 'خدمة تناسب ظروف القيادة في دبي' : 'Built for Dubai Driving Conditions'}
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{seoCopy.dubai}</p>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-off-white mb-3">
                {isArabic ? `نطاق فحص وخدمة سيارات ${brand.name}` : `${brand.name} Inspection and Service Scope`}
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{seoCopy.expertise}</p>
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-off-white mb-3">
                {isArabic ? 'خيارات واضحة للقطع والسوائل' : 'Clear Parts and Fluid Options'}
              </h3>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{seoCopy.parts}</p>
            </div>
            <div className={`${isArabic ? 'border-r-2 pr-5 sm:pr-6' : 'border-l-2 pl-5 sm:pl-6'} border-burnt-orange`}>
              <p className="text-gray-200 text-sm sm:text-base leading-relaxed">{seoCopy.cta}</p>
            </div>
          </article>
        </div>
      </section>}

      {/* FAQ */}
      </>
      )}
      <section id={isEnglishPorscheHub ? 'porsche-faqs' : isMercedesServiceHub && !isArabic ? 'mercedes-faqs' : undefined} className={`brand-section brand-section--faq ${isMercedesServiceHub && !isArabic ? 'scroll-mt-[10rem]' : 'scroll-mt-24'} py-12 sm:py-20 bg-gradient-to-br from-charcoal/40 to-black border-t border-white/5`}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="brand-section-heading text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black mb-3 sm:mb-4">
              {brand.name} <span className="text-burnt-orange">{isArabic ? 'الأسئلة الشائعة' : 'FAQs'}</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              {isArabic ? `أكثر الأسئلة التي يطرحها ملاك ${brand.name}.` : `The questions ${brand.name} owners ask us most.`}
            </p>
          </div>
          <Accordion type="single" collapsible className="brand-faq space-y-3">
            {brand.faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`q-${i}`}
                className={`bg-white/[0.03] border border-white/10 rounded-2xl px-5 sm:px-6 data-[state=open]:border-burnt-orange/40 ${isEnglishPorscheHub || isEnglishBmwHub || isEnglishAudiHub || isEnglishBentleyHub || isEnglishAstonHub || isEnglishMclarenHub || isEnglishLamborghiniHub || isEnglishRollsRoyceHub || isEnglishRoxHub || ['jetour-service-dubai', 'rox-service-dubai'].includes(brand.slug) ? '[&>[role=region][data-state=closed]]:hidden' : ''}`}
              >
                <AccordionTrigger className={`${isArabic ? 'text-right' : 'text-left'} text-off-white font-semibold text-base sm:text-lg hover:no-underline py-5`}>
                  {f.q}
                </AccordionTrigger>
                <AccordionContent forceMount className="text-gray-300 text-sm sm:text-base leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {!isArabic && (brand.slug === 'cadillac-service-dubai' || brand.slug === 'mercedes-benz-service-dubai') && (
        <section className="border-t border-white/10 py-12 sm:py-16" aria-labelledby="brand-electronics-title">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 id="brand-electronics-title" className="text-2xl font-semibold sm:text-3xl">{brand.slug === 'cadillac-service-dubai' ? 'Cadillac CUE touchscreen concerns' : 'Mercedes infotainment repair and audio upgrades'}</h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-gray-300">{brand.slug === 'cadillac-service-dubai' ? 'For an unresponsive touchscreen, ghost touches or a damaged display, explore the CUE repair process. Model year, fitted system and diagnosis determine the appropriate screen repair or replacement.' : 'A head-unit fault and a planned sound-system upgrade need different assessments. Describe the symptom or the improvement you want so we can confirm compatible equipment and the right scope.'}</p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
              {brand.slug === 'cadillac-service-dubai' ? <Link to="/services/cadillac-cue-screen-repair-dubai" className="text-burnt-orange underline">Cadillac CUE screen repair and replacement</Link> : <><Link to="/services/head-unit-repair-dubai" className="text-burnt-orange underline">Head-unit and COMAND repair</Link><Link to="/services/mercedes-audio-upgrade-dubai" className="text-burnt-orange underline">Mercedes stereo and audio upgrades</Link></>}
            </div>
          </div>
        </section>
      )}
      {!isArabic && brand.slug === 'volkswagen-service-dubai' && (
        <section className="border-t border-white/10 py-12 sm:py-16" aria-labelledby="volkswagen-next-steps-title">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <h2 id="volkswagen-next-steps-title" className="text-2xl font-semibold sm:text-3xl">Volkswagen DSG and warning-light next steps</h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-gray-300">A DSG service request differs from a gearbox warning or jerking complaint. The fitted gearbox code and findings determine the fluid procedure or repair path. An EPC light or another warning calls for diagnostic assessment before a component is chosen.</p>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4">
              <Link to="/services/transmission-repair-dubai" className="text-burnt-orange underline">DSG and transmission assessment</Link>
              <Link to="/brands/volkswagen-service-dubai/engine-diagnostics" className="text-burnt-orange underline">ODIS-supported Volkswagen diagnostics</Link>
            </div>
          </div>
        </section>
      )}
      {!isArabic && <BrandPaintCareLinks brandName={brand.name} />}

      {isMercedesServiceHub && <MercedesRepairResources />}
      {isMercedesServiceHub && !isArabic && mercedesCaseStudies.length > 0 && <div className="mx-auto max-w-5xl px-5 pb-12 sm:px-6"><MercedesCaseStudyLinks /></div>}
      {isMercedesServiceHub && !isArabic && <div id="mercedes-reviews" className="scroll-mt-[10rem]"><GoogleReviews /></div>}

      {/* Booking CTA + Form */}
      <section id={isPorscheServiceHub ? 'porsche-booking' : isMercedesServiceHub ? 'mercedes-booking' : undefined} className={`brand-section brand-section--booking ${isMercedesServiceHub && !isArabic ? 'scroll-mt-[10rem]' : 'scroll-mt-24'} py-12 sm:py-20 bg-black border-t border-white/5`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="brand-booking-grid grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            <div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black mb-4 sm:mb-6 leading-tight">
                {isArabic ? <>احجز خدمة <span className="text-burnt-orange">{brand.name}</span></> : <>Book Your <span className="text-burnt-orange">{brand.name}</span> Service</>}
              </h2>
              <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
                {isPorscheServiceHub ? (isArabic ? 'أرسل طراز بورشه وسنة الصنع والمسافة وسجل الصيانة والخدمة المطلوبة أو الأعراض والموعد المفضل. يؤكد الفريق الفحص المناسب والتوفر؛ وقد يلزم فحص السيارة قبل تقديم تقدير للإصلاح. تُوضح القطع والسوائل والأجرة قبل الموافقة على العمل.' : 'Send your Porsche model, year, mileage, service history, service due or symptoms, and preferred appointment time. The team confirms the appropriate assessment and availability. A repair estimate may need a vehicle inspection; parts, fluids and labour are explained before you approve the work.') : isMercedesServiceHub ? (isArabic ? 'أرسل طراز مرسيدس وسنة الصنع والمسافة ورسالة Service A أو Service B أو أي رسالة صيانة أخرى، والسجل المتاح والموعد المفضل. يؤكد الفريق الأعمال المستحقة والتوفر وعرض السعر. تُناقش الأعطال والأعمال الإضافية بصورة منفصلة قبل الموافقة.' : 'Send your Mercedes model, year, mileage, Service A/B reminder or other service message, available history and preferred appointment. The team confirms the due work, availability and quotation. Fault investigation and additional work are discussed separately before approval.') : serviceSprintBrand ? (isArabic ? 'أرسل الطراز وسنة الصنع والمسافة وسجل الصيانة والأعراض والموعد المفضل. يؤكد الفريق نطاق الفحص والتوفر بعد استلام رسالتك. قد يتطلب عرض سعر الإصلاح فحص السيارة؛ وتُوضح القطع والسوائل والأجرة قبل الموافقة على العمل.' : 'Send the model, year, mileage, service history, symptoms and preferred time. The team confirms the appropriate assessment and availability after receiving your message. A repair estimate may require inspection; proposed parts, fluids and labour are explained before you approve the work.') : isArabic ? 'أخبرنا عن سيارتك والخدمة المطلوبة، وسنتواصل معك عبر واتساب بعرض السعر وأقرب موعد متاح.' : isEnglishAstonHub ? 'Send your model, year, mileage and concern. The team will confirm the first assessment and appointment availability after receiving your message.' : isEnglishRoxHub ? 'Send the ROX 01 model year, mileage, warning or symptoms and preferred appointment time. The team will confirm the appropriate inspection and available workshop scope.' : isEnglishAudiHub ? 'Send the Audi model, year, mileage, warning or symptoms and preferred time. The team will confirm the appropriate assessment and available appointment. A repair estimate may require inspection.' : isEnglishBentleyHub ? 'Send the Bentley model, year, mileage, service history, warning or symptoms and preferred appointment time. The team will confirm the appropriate first assessment and available workshop scope. An accurate repair estimate may require inspection.' : isEnglishMclarenHub ? 'Send the McLaren model, year, mileage, warning or symptoms and preferred time. The team will confirm the appropriate assessment and available appointment. A repair estimate may require inspection.' : isEnglishLamborghiniHub ? 'Send the Lamborghini model, year, mileage, warning or symptoms and preferred time. The team will confirm the appropriate assessment and available workshop scope. An accurate repair estimate may require inspection.' : isEnglishRollsRoyceHub ? 'Send the Rolls-Royce model, year, mileage, service history, warning or symptoms and preferred time. The team will confirm the appropriate first assessment and appointment availability. An accurate repair estimate may require inspection.' : isEnglishBmwHub ? 'Send your BMW model, year, mileage, warning lights or symptoms, and preferred appointment time. The team will confirm the appropriate inspection and available booking options. For costs and timing, the scope may need to be established after inspection.' : isFerrari ? 'Send the Ferrari model, year, mileage, service history, warning message or symptoms, and preferred appointment time. The team will confirm the appropriate first inspection and available workshop scope.' : isMercedesServiceHub ? 'Tell us the Mercedes model, year, mileage, warning message and symptoms. We will reply on WhatsApp to confirm the appropriate first inspection and available booking options.' : 'Tell us about your car and the work you need. We will get back to you on WhatsApp with a quote and the earliest available slot.'}
              </p>
              {isEnglishBmwHub ? <div className="mb-6"><BmwBookingActions /></div> : (
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-burnt-orange hover:bg-burnt-orange/90 text-black font-bold px-6 py-3 rounded-2xl transition-all duration-300 hover:scale-105 shadow-xl"
                  data-cta-placement="booking_section"
                >
                  <MessageCircle className="w-5 h-5" />
                  {isArabic ? isMercedesServiceHub ? 'احجز صيانة مرسيدس' : 'واتساب الآن' : isMercedesServiceHub ? 'Book Mercedes Service' : `Request ${brand.name} Service`}
                </a>
                <a
                  href="tel:+97143402223"
                  className="inline-flex items-center justify-center gap-2 bg-off-white text-black hover:bg-white font-bold px-6 py-3 rounded-2xl transition-all duration-300 shadow-xl"
                  data-cta-placement="booking_section"
                >
                  <Phone className="w-5 h-5" />
                  {isArabic && serviceSprintBrand ? <bdi dir="ltr">+971 4 340 2223</bdi> : '+971 4 340 2223'}
                </a>
              </div>
              )}
              <p className="text-gray-500 text-sm">
                {serviceSprintBrand || isPorscheServiceHub ? (isArabic ? 'يجهز النموذج مسودة في واتساب. راجعها واضغط إرسال هناك ليتلقى الفريق طلبك؛ فتح المسودة لا يؤكد الحجز.' : 'The form prepares a WhatsApp draft. Review it and press Send in WhatsApp so the team receives your request. Opening the draft does not confirm an appointment.') : isArabic ? 'أو استخدم النموذج لإرسال تفاصيلك مباشرة.' : 'Or use the form to send your details directly.'}
              </p>
            </div>
            <div className="card-premium rounded-2xl p-5 sm:p-8">
              {isMercedesServiceHub ? <MercedesServiceBookingForm /> : <BrandBookingForm brandName={brand.name} issuePlaceholder={isEnglishPorscheHub ? 'Porsche model, year, mileage, service history, service due or symptoms, and preferred appointment day/time' : isEnglishAstonHub ? 'Model, year, mileage, symptoms and preferred appointment' : isEnglishBmwHub ? 'BMW model, year, mileage, warning lights or symptoms, and preferred appointment day/time' : isEnglishRoxHub ? 'ROX 01 model year, mileage, warning or symptoms, and preferred appointment time' : isEnglishAudiHub ? 'Audi model, year, mileage, warning lights or symptoms, and preferred appointment time' : isEnglishBentleyHub ? 'Bentley model, year, mileage, service history, warning or symptoms, and preferred appointment time' : isFerrari ? 'Ferrari model, year, mileage, service history, warning or symptoms, and preferred appointment time' : isEnglishMclarenHub ? 'McLaren model, year, mileage, warning or symptoms, and preferred appointment time' : isEnglishLamborghiniHub ? 'Lamborghini model, year, mileage, warning or symptoms, and preferred appointment time' : isEnglishRollsRoyceHub ? 'Rolls-Royce model, year, mileage, service history, warning or symptoms, and preferred appointment time' : serviceSprintBrand && !isArabic ? 'Model, year, mileage, service history, warning or symptoms, and preferred appointment time' : undefined} />}
            </div>
          </div>
        </div>
      </section>

      {isEnglishPorscheHub && <PorscheKnowledgeCentre />}

      {/* Related Services */}
      {relatedServices.length > 0 && !isEnglishPorscheHub && !isMercedesServiceHub && (
        <section className="brand-section brand-section--related py-12 sm:py-20 bg-gradient-to-br from-charcoal/40 to-black border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="brand-section-heading text-center mb-8 sm:mb-12">
              <h2 className="text-2xl sm:text-4xl font-black mb-3">
                {isArabic ? <>خدمات <span className="text-burnt-orange">ذات صلة</span> بـ {brand.name}</> : <>Related <span className="text-burnt-orange">Services</span> for {brand.name}</>}
              </h2>
              <p className="text-gray-400 text-sm sm:text-base">
                {isArabic ? `أكثر الخدمات التي نقدمها لملاك ${brand.name}.` : `The specialist work we do most often for ${brand.name} owners.`}
              </p>
            </div>
            <div className="brand-related-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {relatedServices.map((sourceService) => {
                const s = isArabic ? localizeServiceToArabic(sourceService) : sourceService;
                const useParentWorkshopImage = Boolean(parentContent && /^https?:\/\//.test(String(s.image)));
                const usePorscheWorkshopImage = isPorscheServiceHub && /^https?:\/\//.test(String(s.image));
                return (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="card-premium group flex flex-col rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-black">
                    <img
                      src={usePorscheWorkshopImage ? porscheWorkshop : useParentWorkshopImage ? '/images/defender-service-dubai-hero.jpg' : typeof s.image === 'string' ? s.image : (s.image as unknown as string)}
                      alt={usePorscheWorkshopImage ? isArabic ? 'سيارات بورشه داخل ورشة ديجي-تك في دبي' : 'Porsche cars inside the DIGI-TEC workshop in Dubai' : useParentWorkshopImage ? isArabic ? 'لاند روفر ديفندر داخل ورشة ديجي-تك في دبي' : 'Land Rover Defender inside the DIGITEC workshop in Dubai' : s.title}
                      width={useParentWorkshopImage ? 901 : undefined}
                      height={useParentWorkshopImage ? 1600 : undefined}
                      decoding={useParentWorkshopImage ? 'async' : undefined}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-base sm:text-lg font-bold text-off-white mb-2 group-hover:text-burnt-orange transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-1">{s.description}</p>
                    <span className="inline-flex items-center gap-1 text-burnt-orange text-sm font-semibold">
                      {isArabic ? 'اعرف المزيد' : 'Learn more'} <ArrowRight className={`w-4 h-4 ${isArabic ? 'rotate-180' : ''}`} />
                    </span>
                  </div>
                </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Other Brands */}
      {!isMercedesServiceHub && <section className="brand-section brand-section--other-brands py-12 sm:py-20 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="brand-section-heading text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-4xl font-black mb-3">
              {isArabic ? <>علامات <span className="text-burnt-orange">أخرى</span> نخدمها</> : <>Other <span className="text-burnt-orange">Brands</span> We Service</>}
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              {isArabic ? 'عناية متخصصة بمختلف علامات السيارات الفاخرة في ورشتنا.' : 'Specialist care for every prestige marque in our workshop.'}
            </p>
          </div>
          <div className="brand-other-grid grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-5">
            {otherBrands.map((b) => (
              <Link
                key={b.slug}
                to={`/brands/${b.slug}`}
                className="group flex flex-col items-center gap-2 p-3 sm:p-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-burnt-orange/40 rounded-2xl transition-all duration-300"
                aria-label={isArabic ? `خدمة ${b.name} في دبي` : `${b.name} service in Dubai`}
              >
                <div className="w-14 h-14 sm:w-16 sm:h-16 p-2 bg-white/90 rounded-full flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform duration-300">
                  {b.logo ? (
                    <img src={b.logo} alt={isArabic ? `شعار ${b.name}` : `${b.name} logo`} width="64" height="64" loading="lazy" decoding="async" className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-xl font-black text-burnt-orange">{b.name.charAt(0)}</span>
                  )}
                </div>
                <span className="text-[11px] sm:text-xs text-gray-300 group-hover:text-burnt-orange text-center font-medium leading-tight">
                  {b.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>}

      </main>

      <Footer />

      {isPriorityLeadBrand && (
        <aside className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/95 p-3 shadow-2xl backdrop-blur md:hidden" aria-label={isArabic && serviceSprintBrand ? `خيارات حجز صيانة ${serviceSprintBrand.arabicName}` : `${brand.name} booking options`}>
          <div className="mx-auto grid max-w-lg grid-cols-2 gap-3">
            <a href={whatsappHref} data-cta-placement="mobile_bar" target="_blank" rel="noopener noreferrer" className="btn-primary justify-center px-3 py-3 text-sm">
              <MessageCircle className="h-5 w-5" /> {isArabic && serviceSprintBrand ? 'واتساب' : 'WhatsApp'}
            </a>
            <a href="tel:+97143402223" data-cta-placement="mobile_bar" className="btn-secondary justify-center px-3 py-3 text-sm">
              <Phone className="h-5 w-5" /> {isArabic && serviceSprintBrand ? 'اتصل بالورشة' : 'Call Workshop'}
            </a>
          </div>
        </aside>
      )}
    </div>
  );
};

export default function BrandPage() {
  const { slug } = useParams<{ slug: string }>();
  return (
    <BrandEditorialBoundary slug={slug}>
      {copy => <BrandHub slug={slug} optimization={copy} />}
    </BrandEditorialBoundary>
  );
}
