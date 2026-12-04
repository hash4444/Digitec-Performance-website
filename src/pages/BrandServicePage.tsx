import { applyElectrifiedServiceCopy, getElectrifiedServiceLabel } from '@/data/electrifiedServiceCopy';
import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { Phone, MessageCircle, CheckCircle2, ArrowRight, Wrench, ShieldCheck } from 'lucide-react';
import Header from '@/components/Header';
import BentleyCameraSection from '@/components/BentleyCameraSection';
import { Footer } from '@/components/Footer';
import { MercedesCaseStudyLinks } from '@/components/MercedesCaseStudyLinks';
import { getMercedesCaseStudiesForPath } from '@/data/mercedesCaseStudies';
import { FinalCTA } from '@/components/FinalCTA';
import { RepairEnquiryPanel } from '@/components/RepairEnquiryPanel';
import { DiagnosticAcEnquiryPanel } from '@/components/DiagnosticAcEnquiryPanel';
import { getDiagnosticsAcBrandContent } from '@/data/diagnosticsAcBrandContent';
import { EcuElectronicsEnquiryPanel } from '@/components/EcuElectronicsEnquiryPanel';
import { getEcuElectronicsContent } from '@/data/ecuElectronicsContent';
import { getRepairServiceContent, refineRepairService } from '@/data/repairServiceContent';
import { serviceEnquiryLabel } from '@/data/queryServiceContent';
import { porscheModelChipPath, refinePorscheP2Service } from '@/data/porscheP2Content';
import PorscheServiceDetails from '@/components/PorscheServiceDetails';
import { arabicServiceContent } from '@/data/arabicServiceContent';
import { getR1ServiceContent } from '@/data/r1ServiceContent';
import { getR11RangeRoverBodyContent } from '@/data/r11RangeRoverBodyContent';
import { ServiceOptimizationContent, useOptimizedServiceSeo } from '@/components/ServiceOptimizationContent';
import { ServiceEditorialBoundary, type ServiceEditorialProps } from '@/components/ServiceEditorialBoundary';
import { BrandServiceEditorialBoundary } from '@/components/BrandServiceEditorialBoundary';
import type { ServiceLocaleCopy } from '@/data/service-optimization/types';
import { alignElectrifiedServiceHeading, preliminaryServiceReview, qualifyFittedPowertrain } from '@/data/brand-service-optimization/scope';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  BRAND_PROFILES,
  getBrandServiceCombo,
  getServicesForBrand,
} from '@/data/brandServices';
import { getBrandBySlug } from '@/data/brands';
import { CtaAssurance } from '@/components/TrustBar';
import {
  buildBrand,
  buildBreadcrumb,
  buildFAQ,
  buildService,
  buildWebPage,
  pageGraph,
  SITE_URL,
} from '@/lib/schema';
import { useLocale } from '@/i18n/use-locale';
import { MERCEDES_PROBLEMS_PATH } from '@/data/mercedesProblemGuides';
import { MERCEDES_ADDITIONAL_SERVICE_SCOPE, type MercedesScopeItem } from '@/data/mercedesServiceScope';
import { MERCEDES_ARABIC_SERVICE_CONTENT, MERCEDES_ARABIC_RELATED_CONTENT } from '@/data/mercedesArabicServiceContent';
import mercedesEngineWorkshop from '@/assets/mercedes-amg-engine-repair-dubai.jpg';
import suspensionRepairImage from '@/assets/suspension-repair-dubai.jpg';
import {
  FERRARI_MAINTENANCE_GUIDE_PATH,
} from '@/data/ferrariModelPages';

const PORSCHE_RELATED_CONTENT: Record<string, { label: string; path: string }[]> = {
  'steering-repair': [
    { label: 'Porsche suspension inspection', path: '/brands/porsche-service-dubai/suspension-repair' },
    { label: 'Porsche Cayenne chassis guide', path: '/blog/porsche-cayenne-service-dubai-guide' },
    { label: 'Porsche service and repair', path: '/brands/porsche-service-dubai' },
  ],
  'oil-change': [
    { label: 'Porsche oil-change interval guidance', path: '/porsche/guides/oil-change-intervals' },
    { label: 'Porsche 911 maintenance planning', path: '/blog/porsche-911-service-dubai-guide' },
    { label: 'Porsche Cayenne maintenance planning', path: '/blog/porsche-cayenne-service-dubai-guide' },
    { label: 'Porsche maintenance in Dubai', path: '/blog/porsche-maintenance-guide-dubai' },
  ],
  'transmission-repair': [
    { label: 'How Porsche PDK works', path: '/porsche/systems/pdk' },
    { label: 'PDK jerking: what to record before diagnosis', path: '/porsche/problems/pdk-jerking' },
    { label: '911 manual and PDK systems', path: '/blog/porsche-911-service-dubai-guide' },
    { label: 'Macan PDK, PTM and driveline', path: '/porsche/macan' },
    { label: 'Panamera PDK considerations', path: '/blog/porsche-panamera-service-dubai-guide' },
  ],
  'suspension-repair': [
    { label: 'How PASM works', path: '/porsche/systems/pasm' },
    { label: 'PASM fault warning: first checks', path: '/porsche/problems/pasm-fault' },
    { label: 'Cayenne air suspension and chassis', path: '/blog/porsche-cayenne-service-dubai-guide' },
    { label: 'Panamera PASM and air suspension', path: '/blog/porsche-panamera-service-dubai-guide' },
    { label: 'Taycan chassis systems', path: '/porsche/taycan' },
  ],
  'engine-diagnostics': [
    { label: 'Porsche check-engine light guidance', path: '/porsche/problems/check-engine-light' },
    { label: 'Porsche 997 diagnostic considerations', path: '/porsche/911/997' },
    { label: 'Porsche 991 diagnostic considerations', path: '/porsche/911/991' },
    { label: 'Porsche 992 diagnostic considerations', path: '/porsche/911/992' },
  ],
  'mechanical-repair': [
    { label: 'Porsche 911 cooling and engine systems', path: '/blog/porsche-911-service-dubai-guide' },
    { label: 'Cayenne engine and cooling systems', path: '/blog/porsche-cayenne-service-dubai-guide' },
    { label: '718 powertrain and cooling', path: '/porsche/718' },
  ],
  'brake-repair': [
    { label: 'Porsche PCCB explained', path: '/porsche/systems/pccb' },
    { label: 'What a Porsche brake warning may mean', path: '/porsche/problems/brake-warning-light' },
    { label: '911 steel and PCCB systems', path: '/blog/porsche-911-service-dubai-guide' },
    { label: 'Cayenne braking considerations', path: '/blog/porsche-cayenne-service-dubai-guide' },
    { label: 'Taycan regenerative and friction brakes', path: '/porsche/taycan' },
  ],
  'electrical-repair': [
    { label: 'Porsche battery warning guide', path: '/porsche/problems/battery-warning' },
    { label: 'Taycan low-voltage and charging overview', path: '/porsche/taycan' },
    { label: 'Panamera electrical considerations', path: '/blog/porsche-panamera-service-dubai-guide' },
    { label: 'Macan electrical and diagnostic scope', path: '/porsche/macan' },
  ],
  'battery-replacement': [
    { label: 'Porsche battery warning and charging checks', path: '/porsche/problems/battery-warning' },
    { label: 'Taycan 12-volt system overview', path: '/porsche/taycan' },
    { label: 'Porsche maintenance in Dubai', path: '/blog/porsche-maintenance-guide-dubai' },
    { label: 'Porsche 992 electrical considerations', path: '/porsche/911/992' },
  ],
  'ac-repair': [
    { label: '911 cooling and AC considerations', path: '/blog/porsche-911-service-dubai-guide' },
    { label: 'Cayenne climate-system considerations', path: '/blog/porsche-cayenne-service-dubai-guide' },
    { label: 'Taycan thermal-management overview', path: '/porsche/taycan' },
  ],
};

const MERCEDES_RELATED_CONTENT: Record<string, { label: string; path: string }[]> = {
  'oil-change': [
    { label: 'Mercedes Service A/B and maintenance booking', path: '/brands/mercedes-benz-service-dubai#mercedes-maintenance-scope' },
    { label: 'How Mercedes service costs are calculated', path: '/blog/mercedes-service-cost-dubai-guide' },
    { label: 'ASSYST and Mercedes service intervals', path: '/blog/mercedes-service-intervals-dubai-heat' },
    { label: 'How oil approvals are selected', path: '/blog/oil-specification-guide-dubai-luxury' },
  ],
  'brake-repair': [
    { label: 'Brake inspection and repair guide', path: '/blog/brake-repair-dubai' },
    { label: 'C63 AMG brake-package considerations', path: '/mercedes/models/c63-service-repair-dubai' },
    { label: 'Steering vibration beyond the brakes', path: '/services/mercedes-steering-repair-dubai#steering-vibration' },
  ],
  'body-repair': [
    { label: 'Body repair and paintwork scope', path: '/services/car-body-repair-dubai' },
    { label: 'Paint protection film options', path: '/services/paint-protection-film' },
    { label: 'Documented G63 conversion project', path: '/blog/g63-to-brabus-g800-conversion-dubai' },
  ],
  'steering-repair': [
    { label: 'Mercedes suspension assessment', path: '/services/mercedes-suspension-repair-dubai' },
    { label: 'Tyre damage and pressure checks', path: '/services/mercedes-tire-repair-dubai' },
  ],
  'exhaust-repair': [
    { label: 'Check-engine and emissions warnings', path: `${MERCEDES_PROBLEMS_PATH}/check-engine-light` },
    { label: 'Engine checks for white or blue exhaust smoke', path: '/services/mercedes-mechanical-repair-dubai#exhaust-smoke' },
    { label: 'Performance hardware and tuning assessment', path: '/tuning' },
  ],
  'fuel-system-repair': [
    { label: 'Cranking without starting: the diagnostic sequence', path: `${MERCEDES_PROBLEMS_PATH}/wont-start` },
    { label: 'Rough idle, misfire and engine shaking', path: '/services/mercedes-mechanical-repair-dubai#rough-idle' },
  ],
  'tire-repair': [
    { label: 'Steering vibration and pulling checks', path: '/services/mercedes-steering-repair-dubai#steering-vibration' },
    { label: 'Suspension inspection after an impact', path: '/services/mercedes-suspension-repair-dubai' },
  ],
  'transmission-repair': [
    { label: '7G and 9G transmission service guide', path: '/blog/transmission-service-7g-9g-dubai' },
    { label: 'Why a Mercedes gearbox jerks', path: `${MERCEDES_PROBLEMS_PATH}/gearbox-jerking` },
    { label: 'How to recognise transmission slipping', path: `${MERCEDES_PROBLEMS_PATH}/transmission-slipping` },
    { label: 'E-Class transmission considerations', path: '/blog/mercedes-e-class-service-dubai-guide' },
  ],
  'suspension-repair': [
    { label: 'What an AIRMATIC malfunction means', path: `${MERCEDES_PROBLEMS_PATH}/airmatic-malfunction` },
    { label: 'Why air suspension drops overnight', path: `${MERCEDES_PROBLEMS_PATH}/suspension-dropping-overnight` },
    { label: 'Mercedes diagnostics for control and sensor warnings', path: '/services/mercedes-diagnostics-dubai' },
    { label: 'S-Class suspension systems', path: '/blog/mercedes-s-class-service-dubai-guide' },
  ],
  'engine-diagnostics': [
    { label: 'Electrical and ECU hardware faults', path: '/services/mercedes-electrical-repair-dubai' },
    { label: 'Mercedes battery and 48V warning guide', path: `${MERCEDES_PROBLEMS_PATH}/battery-warning` },
    { label: 'Mercedes check-engine light guide', path: `${MERCEDES_PROBLEMS_PATH}/check-engine-light` },
    { label: "Mercedes won't-start guide", path: `${MERCEDES_PROBLEMS_PATH}/wont-start` },
    { label: 'Browse all Mercedes diagnostic guides', path: MERCEDES_PROBLEMS_PATH },
  ],
  'mechanical-repair': [
    { label: 'Mercedes transmission and gearbox assessment', path: '/services/mercedes-transmission-repair-dubai' },
    { label: 'What to do when a Mercedes overheats', path: `${MERCEDES_PROBLEMS_PATH}/engine-overheating` },
    { label: 'How a Mercedes oil leak is traced', path: `${MERCEDES_PROBLEMS_PATH}/oil-leak` },
    { label: 'AMG G63 platform guide', path: '/blog/mercedes-g63-service-dubai-guide' },
  ],
  'ac-repair': [
    { label: 'Why Mercedes AC stops cooling', path: `${MERCEDES_PROBLEMS_PATH}/ac-not-cooling` },
    { label: 'GLE cooling and climate considerations', path: '/mercedes/models/gle-service-repair-dubai' },
    { label: 'GLS three-row climate considerations', path: '/mercedes/models/gls-service-repair-dubai' },
  ],
  'battery-replacement': [
    { label: 'What a Mercedes battery warning means', path: `${MERCEDES_PROBLEMS_PATH}/battery-warning` },
    { label: "Mercedes won't-start guide", path: `${MERCEDES_PROBLEMS_PATH}/wont-start` },
    { label: 'E-Class 12V and 48V considerations', path: '/blog/mercedes-e-class-service-dubai-guide' },
  ],
  'electrical-repair': [
    { label: 'Head-unit and COMAND fault repair', path: '/services/head-unit-repair-dubai' },
    { label: 'Mercedes stereo and sound-system upgrades', path: '/services/mercedes-audio-upgrade-dubai' },
    { label: 'Car electrical diagnosis and wiring repair', path: '/services/auto-electrical-repair-dubai' },
    { label: 'Supported diagnostics, coding and programming', path: '/services/mercedes-diagnostics-dubai' },
    { label: 'Mercedes battery and charging warnings', path: `${MERCEDES_PROBLEMS_PATH}/battery-warning` },
    { label: "No-crank and crank-no-start diagnosis", path: `${MERCEDES_PROBLEMS_PATH}/wont-start` },
    { label: 'S-Class electrical considerations', path: '/blog/mercedes-s-class-service-dubai-guide' },
  ],
};

const FERRARI_RELATED_CONTENT: Record<string, { label: string; path: string }[]> = {
  'oil-change': [
    { label: 'Ferrari 296 hybrid maintenance considerations', path: '/brands/ferrari-service-dubai/296' },
    { label: 'Ferrari 812 V12 maintenance considerations', path: '/brands/ferrari-service-dubai/812' },
    { label: 'Ferrari maintenance guide for Dubai', path: FERRARI_MAINTENANCE_GUIDE_PATH },
  ],
  'brake-repair': [
    { label: 'Ferrari 296 regenerative braking overview', path: '/brands/ferrari-service-dubai/296' },
    { label: 'Ferrari 812 brake-system overview', path: '/brands/ferrari-service-dubai/812' },
    { label: 'Ferrari Purosangue braking considerations', path: '/brands/ferrari-service-dubai/purosangue' },
  ],
  'transmission-repair': [
    { label: 'Portofino seven- versus eight-speed DCT', path: '/brands/ferrari-service-dubai/portofino' },
    { label: 'Ferrari 812 seven-speed transaxle overview', path: '/brands/ferrari-service-dubai/812' },
    { label: 'Purosangue eight-speed DCT and 4RM-S evo', path: '/brands/ferrari-service-dubai/purosangue' },
  ],
  'suspension-repair': [
    { label: 'Portofino SCM-E suspension overview', path: '/brands/ferrari-service-dubai/portofino' },
    { label: 'Ferrari 812 steering and SCM-E overview', path: '/brands/ferrari-service-dubai/812' },
    { label: 'Purosangue TASV active suspension', path: '/brands/ferrari-service-dubai/purosangue' },
  ],
  'engine-diagnostics': [
    { label: 'Ferrari 296 hybrid diagnostic scope', path: '/brands/ferrari-service-dubai/296' },
    { label: 'Ferrari 812 V12 diagnostic considerations', path: '/brands/ferrari-service-dubai/812' },
    { label: 'Purosangue V12 and chassis diagnostics', path: '/brands/ferrari-service-dubai/purosangue' },
  ],
  'mechanical-repair': [
    { label: 'Portofino V8 and roof-system overview', path: '/brands/ferrari-service-dubai/portofino' },
    { label: 'Ferrari 812 V12 and transaxle overview', path: '/brands/ferrari-service-dubai/812' },
    { label: 'Purosangue V12 and 4RM-S evo overview', path: '/brands/ferrari-service-dubai/purosangue' },
  ],
  'electrical-repair': [
    { label: 'Ferrari 296 hybrid and low-voltage scope', path: '/brands/ferrari-service-dubai/296' },
    { label: 'Portofino roof and electrical systems', path: '/brands/ferrari-service-dubai/portofino' },
    { label: 'Purosangue 12-volt, 48-volt and comfort systems', path: '/brands/ferrari-service-dubai/purosangue' },
  ],
  'battery-replacement': [
    { label: 'Ferrari 296 low-voltage and hybrid considerations', path: '/brands/ferrari-service-dubai/296' },
    { label: 'Portofino storage and roof-system considerations', path: '/brands/ferrari-service-dubai/portofino' },
    { label: 'Purosangue 12-volt and 48-volt considerations', path: '/brands/ferrari-service-dubai/purosangue' },
  ],
  'ac-repair': [
    { label: 'Ferrari 296 thermal-management overview', path: '/brands/ferrari-service-dubai/296' },
    { label: 'Portofino cooling and AC considerations', path: '/brands/ferrari-service-dubai/portofino' },
    { label: 'Purosangue four-seat climate considerations', path: '/brands/ferrari-service-dubai/purosangue' },
  ],
};

const serviceNamesArabic: Record<string, string> = {
  'oil-change': 'تغيير الزيت', 'brake-repair': 'إصلاح الفرامل', 'transmission-repair': 'إصلاح ناقل الحركة', 'ac-repair': 'إصلاح التكييف', 'suspension-repair': 'إصلاح التعليق', 'engine-diagnostics': 'تشخيص المحرك', 'mechanical-repair': 'الإصلاح الميكانيكي', 'steering-repair': 'إصلاح نظام التوجيه', 'battery-replacement': 'تبديل البطارية', 'electrical-repair': 'إصلاح الكهرباء', 'exhaust-repair': 'إصلاح العادم', 'fuel-system-repair': 'إصلاح نظام الوقود', 'body-repair': 'إصلاح الهيكل', 'tire-repair': 'إصلاح الإطارات',
  'soft-close-door-installation': 'تركيب وإصلاح الإغلاق الناعم للأبواب',
};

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

const MERCEDES_SERVICE_SCOPE: Partial<Record<string, { heading: string; intro: string; items: MercedesScopeItem[] }>> = {
  ...MERCEDES_ADDITIONAL_SERVICE_SCOPE,
  'engine-diagnostics': {
    heading: 'Mercedes systems we diagnose',
    intro: 'Start with the exact warning or behaviour. Compatible scan data is combined with the physical, electrical or mechanical test the affected system requires.',
    items: [
      { title: 'Engine and drivability', description: 'Check-engine lights, misfires, reduced power and intermittent running faults.', path: `${MERCEDES_PROBLEMS_PATH}/check-engine-light` },
      { title: 'No-start, 12V and 48V', description: 'No power, no crank, crank-no-start and battery or charging warnings follow different test paths.', path: `${MERCEDES_PROBLEMS_PATH}/wont-start` },
      { title: '7G, 9G and AMG gearboxes', description: 'Shift warnings, harsh engagement and live transmission data are assessed with the fitted unit identified.', path: `${MERCEDES_PROBLEMS_PATH}/gearbox-jerking` },
      { title: 'AIRMATIC and active chassis', description: 'Ride-height, pressure, voltage and sensor evidence are compared before a component is proposed.', path: `${MERCEDES_PROBLEMS_PATH}/airmatic-malfunction` },
      { title: 'AC and body electronics', description: 'Climate, comfort, communication and control faults are traced beyond a basic emissions-code scan.', path: `${MERCEDES_PROBLEMS_PATH}/ac-not-cooling` },
      { title: 'Coding and programming', description: 'VIN, module, requested function, software compatibility and required access are checked before acceptance.' },
    ],
  },
  'oil-change': {
    heading: 'What your Mercedes oil service includes',
    intro: 'The quote identifies the engine-specific oil service first, then separates any additional Service A, Service B or fault-related work.',
    items: [
      { title: 'VIN and engine check', description: 'Confirm the exact engine, model year, service display and available history.' },
      { title: 'MB oil approval', description: 'Select the required approval and viscosity from vehicle-specific information.' },
      { title: 'Oil, filter and seal', description: 'List the proposed products, filter, drain seal and required fill quantity.' },
      { title: 'Level and leak check', description: 'Set the level using the vehicle procedure and inspect the serviced area for leakage.' },
      { title: 'Supported ASSYST reset', description: 'Reset the relevant reminder only for completed work and where the procedure is supported.' },
      { title: 'Itemized record', description: 'Record the oil service and show inspections, extra filters or repairs as separate scope.' },
    ],
  },
  'suspension-repair': {
    heading: 'Match the suspension symptom to the right test',
    intro: 'Parked height, warning text, compressor behaviour and fitted suspension narrow the test plan; none proves a failed part alone.',
    items: [
      { title: 'AIRMATIC malfunction or Vehicle Too Low', description: 'Compare pressure, actual height, voltage and stored fault context.', path: `${MERCEDES_PROBLEMS_PATH}/airmatic-malfunction` },
      { title: 'One corner or the rear drops overnight', description: 'Use controlled height and leak-retention checks before blaming the compressor.', path: `${MERCEDES_PROBLEMS_PATH}/suspension-dropping-overnight` },
      { title: 'Compressor runs repeatedly', description: 'Test pressure build, current, supply and the leak that may be increasing run time.' },
      { title: 'Air lines, fittings or valve block', description: 'Trace the pneumatic path and isolate the source before parts are ordered.' },
      { title: 'E-Class rear self-levelling', description: 'Confirm whether the exact saloon or estate uses steel springs, rear levelling or AIRMATIC.', path: '/blog/mercedes-e-class-service-dubai-guide' },
      { title: 'GLE or GLS sits low', description: 'Identify AIRMATIC or E-ACTIVE equipment and test the relevant rear or corner circuit.', path: '/mercedes/models/gle-service-repair-dubai' },
    ],
  },
};

const MERCEDES_MODEL_PATHS: Record<string, string> = {
  'C-Class': '/blog/mercedes-c-class-service-dubai-guide',
  'E-Class': '/blog/mercedes-e-class-service-dubai-guide',
  'S-Class': '/blog/mercedes-s-class-service-dubai-guide',
  'G-Class': '/mercedes/models/g-class-service-repair-dubai',
  GLE: '/mercedes/models/gle-service-repair-dubai',
  GLS: '/mercedes/models/gls-service-repair-dubai',
};

const MERCEDES_SERVICE_MEDIA: Record<string, { src: string; alt: string; caption: string; width: number; height: number }> = {
  'engine-diagnostics': {
    src: mercedesEngineWorkshop,
    alt: 'Mercedes-AMG engine undergoing diagnostic inspection at Digi-Tec in Dubai',
    caption: 'Mercedes-AMG engine inspection at Digi-Tec. Scan results are checked against the vehicle and the affected system before repair is proposed.',
    width: 1086,
    height: 1448,
  },
  'suspension-repair': {
    src: suspensionRepairImage,
    alt: 'Mercedes suspension, steering and brake hardware ready for inspection',
    caption: 'Mercedes suspension hardware differs by chassis and equipment. Vehicle identification comes before leak, pressure, sensor or wear testing.',
    width: 1600,
    height: 1066,
  },
};

import { ASTON_SERVICES } from '@/data/astonMartinHubContent';
const astonServiceOverride = (combo: NonNullable<ReturnType<typeof getBrandServiceCombo>>) => {
  const content = ASTON_SERVICES.find(s => s.slug === combo.serviceSlug);
  if (!content) return combo;
  const name = combo.serviceSlug === 'mechanical-repair' ? 'Engine & Mechanical Repair' : combo.serviceName;
  return { ...combo, h1: `Aston Martin ${name} Dubai`, metaTitle: `Aston Martin ${name} Dubai | DIGI-TEC`,
    metaDescription: `Aston Martin ${content.title.toLowerCase()} in Al Quoz, Dubai. Discuss symptoms, inspection findings and a vehicle-specific estimate with DIGI-TEC.`,
    heroCopy: content.copy, symptoms: content.concerns,
    partsCopy: 'The estimate identifies proposed parts and fluids, their specification and availability. The exact vehicle and findings determine the work. Ask about the options before approving the quote.',
    processSteps: [{title:'Record the concern',description:'Review model, year, mileage, history and when the symptom occurs.'},{title:'Inspect the relevant system',description:content.check},{title:'Explain findings and estimate',description:'Separate confirmed findings from further tests. Confirm parts, accepted scope, labour and timing before approval.'},{title:'Complete agreed work',description:'Carry out approved work and relevant verification, recording the service or repair performed.'}],
    faqs: [{question:content.question,answer:content.answer},{question:`What affects Aston Martin ${content.title.toLowerCase()} cost?`,answer:'The model, fitted equipment, diagnostic time, findings, parts and labour determine the estimate.'},{question:'What information should I send?',answer:'Send the model, year, mileage and concern. A VIN is not required for the initial enquiry.'}],
    whatsAppMessage: `Hello DIGI-TEC, I would like to discuss Aston Martin ${content.title.toLowerCase()}. Model/year: Mileage: Symptoms: Preferred time:`,
  };
};
interface BrandServicePageProps {
  brandSlugOverride?: string;
  serviceSlugOverride?: string;
  canonicalPath?: string;
}

const mcLarenServiceOverride = (combo: NonNullable<ReturnType<typeof getBrandServiceCombo>>) => {
  const enquiry = `Hi DIGI-TEC, I would like to request a McLaren ${combo.serviceName.toLowerCase()} assessment.\n\nModel: \nYear: \nMileage: \nWarning or symptoms: `;
  const shared = {
    whatsAppMessage: enquiry,
    partsCopy: 'Parts, fluids and procedures are selected only after the VIN, fitted system and inspection findings are reviewed. The estimate identifies the proposed option and availability before approval; no one specification is applied to every McLaren model.',
  };
  if (combo.serviceSlug === 'transmission-repair') return { ...combo, ...shared,
    h1: 'McLaren Transmission Repair Dubai', metaTitle: 'McLaren Transmission Repair Dubai | DIGI-TEC',
    metaDescription: 'McLaren transmission and gearbox assessment in Al Quoz, Dubai. Discuss DCT or SSG warnings, shift concerns, leaks and service scope with DIGI-TEC.',
    heroCopy: 'DIGI-TEC assesses McLaren gearbox warnings, shift concerns, leaks and drivability symptoms in Al Quoz. The VIN and fitted transmission are identified first because seven-speed SSG/DCT and Artura eight-speed DCT systems have different fluids, procedures and supported functions. Service, clutch, calibration or internal repair availability is confirmed after assessment.',
    symptoms: ['Transmission or gearbox warning displayed', 'Delayed, harsh or inconsistent engagement', 'Change in shift quality or clutch behaviour', 'Fluid leak or unusual noise near the transmission'],
    processSteps: [{title:'Identify the fitted transmission',description:'Confirm the model, VIN, gearbox variant, history and reported symptom.'},{title:'Assess the concern',description:'Review compatible fault data, leaks, fluid condition and drivability where appropriate.'},{title:'Define the supported scope',description:'Confirm fluid, parts, service functions and whether further specialist repair is available.'},{title:'Estimate before approval',description:'Explain the findings, proposed work and expected timing before authorised work begins.'}],
    faqs: [{question:'Do all McLaren models use the same gearbox?',answer:'No. Transmission design and specification vary by model and generation; Artura also uses a different hybrid transmission arrangement. The VIN and fitted unit are confirmed before fluid or procedures are proposed.'},{question:'Can a fluid service fix a gearbox warning?',answer:'A fluid service is not a universal fix. The warning, fault data, condition and symptoms must be assessed first. The recommended service or repair depends on the findings.'},{question:'Do you rebuild McLaren gearboxes?',answer:'Assessment is available. Internal repair, clutch, mechatronic, calibration and rebuild scope must be confirmed for the exact transmission after diagnosis; this page does not promise every operation.'},{question:'What determines the estimate?',answer:'Diagnostic time, the fitted gearbox, service or repair scope, parts and fluid requirements, and availability determine the estimate.'}] };
  if (combo.serviceSlug === 'engine-diagnostics') return { ...combo, ...shared,
    h1:'McLaren Engine Diagnostics Dubai', metaTitle:'McLaren Engine Diagnostics Dubai | DIGI-TEC',
    metaDescription:'McLaren warning-light and drivability diagnostics in Al Quoz, Dubai. Compatible scan coverage and physical testing are confirmed for the vehicle.',
    heroCopy:'DIGI-TEC assesses McLaren warning lights, reduced performance, misfires, starting concerns and intermittent faults. Compatible scan coverage, live data and physical testing are matched to the exact model and complaint. A stored code is evidence for diagnosis, not proof that the named component must be replaced.',
    symptoms:['Engine or powertrain warning displayed','Misfire, rough idle or hesitation','Reduced performance or unusual drivability','Starting, low-voltage or intermittent electrical concern'],
    processSteps:[{title:'Record the exact symptom',description:'Review the warning text, when it occurs, recent work and service history.'},{title:'Confirm diagnostic coverage',description:'Check compatible module access and collect supported fault and live data.'},{title:'Test the likely system',description:'Use suitable electrical or mechanical checks rather than replacing a part from a code alone.'},{title:'Explain the next step',description:'Separate confirmed faults from further testing and quote approved work.'}],
    faqs:[{question:'Can you clear a McLaren warning light?',answer:'Codes may be cleared where supported, but clearing a warning does not repair its cause. The diagnostic aim is to identify the reason and explain the next step.'},{question:'Do you program McLaren modules?',answer:'Programming is not assumed. Module, security and software access and workshop capability must be confirmed for the exact vehicle before such work is accepted.'},{question:'How much does diagnosis cost?',answer:'The fee depends on the concern, module access and test time. The initial assessment scope and price are confirmed before work.'},{question:'What should I send before booking?',answer:'Send the model, year, mileage, exact warning, symptoms and when they occur. Photos or a short video may help describe an intermittent concern.'}] };
  if (combo.serviceSlug === 'oil-change') return { ...combo, ...shared,
    h1:'McLaren Oil Change & Maintenance Dubai', metaTitle:'McLaren Oil Change & Maintenance Dubai | DIGI-TEC',
    metaDescription:'McLaren oil service and maintenance assessment in Al Quoz, Dubai. Oil, filters and service scope are matched to the exact model and year.',
    heroCopy:'McLaren oil and maintenance requirements vary by model, engine, year and market. DIGI-TEC reviews the VIN, service information, mileage, history and use before confirming the correct oil, filter, seals, inspection items and supported service reset. No universal grade or interval is published for every McLaren.',
    symptoms:['Service or maintenance reminder due','Unknown or incomplete service history','Oil level warning or evidence of a leak','Preparing a stored or recently purchased vehicle for use'],
    processSteps:[{title:'Review model and history',description:'Confirm the VIN, year, mileage, previous service and intended use.'},{title:'Verify the service specification',description:'Identify the applicable oil, filter, fluids and inspection items from vehicle-specific information.'},{title:'Inspect before adding work',description:'Check relevant leaks, levels and visible condition; explain any separate concerns.'},{title:'Complete the agreed scope',description:'Carry out the approved service and supported reset, then record the work.'}],
    faqs:[{question:'Which oil does my McLaren need?',answer:'The correct approval and viscosity depend on the exact model, engine, year and market. They are verified from vehicle-specific information before quotation.'},{question:'How often should a McLaren be serviced?',answer:'Follow the schedule for the exact model and year, then consider mileage, history, storage and use. One interval is not applied to every McLaren.'},{question:'Do you offer major and minor service packages?',answer:'The workshop confirms the maintenance items due for the vehicle rather than inventing a universal package. Ask for an itemised scope.'},{question:'What determines oil-service cost?',answer:'The model, required oil quantity and specification, filters, seals, due inspection items and any separate findings determine the estimate.'}] };
  if (combo.serviceSlug === 'mechanical-repair') return { ...combo, ...shared,
    h1:'McLaren Engine & Mechanical Repair Dubai', metaTitle:'McLaren Engine & Mechanical Repair Dubai | DIGI-TEC',
    metaDescription:'McLaren engine, cooling and mechanical assessment in Al Quoz, Dubai. Repair scope is confirmed from the vehicle, symptoms and inspection findings.',
    heroCopy:'DIGI-TEC assesses McLaren oil leaks, coolant loss, overheating, unusual engine noise and drivability concerns. The exact engine, conventional or hybrid platform, symptoms and test findings determine the next step. Engine removal, internal repair, hybrid high-voltage work and specialist calibration are not assumed and must be confirmed separately.',
    symptoms:['Coolant loss, temperature warning or overheating','Oil leak, unusual smell or visible fluid','Unusual engine noise, vibration or reduced performance','Mechanical concern found during service or diagnosis'],
    processSteps:[{title:'Document the concern',description:'Record the warning, operating conditions, history and any recent work.'},{title:'Inspect and test',description:'Combine compatible diagnostics with cooling, leak or mechanical tests appropriate to the symptom.'},{title:'Confirm capability and parts',description:'Define the supported repair, further specialist work and vehicle-specific parts before approval.'},{title:'Verify agreed work',description:'Complete the approved scope and appropriate post-repair checks.'}],
    faqs:[{question:'Can you assess McLaren overheating or coolant loss?',answer:'Yes, an assessment can review the warning, visible leaks, cooling performance and related data. The repair scope depends on the source and vehicle.'},{question:'Do you repair Artura high-voltage systems?',answer:'High-voltage repair is not advertised here. Conventional checks and the concern can be discussed, but training, access and supported high-voltage scope require explicit confirmation before booking.'},{question:'Do you repair carbon-tub structural damage?',answer:'Carbon-tub structural repair is not promised by this page. Body damage needs a separate assessment and confirmation of an appropriate repair route.'},{question:'How is the estimate prepared?',answer:'The estimate follows identification, testing and the supported repair scope. Parts, access, further testing and specialist operations affect cost and timing.'}] };
  return { ...combo, ...shared };
};

const rollsRoyceServiceOverride = (combo: NonNullable<ReturnType<typeof getBrandServiceCombo>>) => {
  const shared = {
    whatsAppMessage: `Hi DIGI-TEC, I would like to request a Rolls-Royce ${combo.serviceName.toLowerCase()} assessment.\n\nModel: \nYear: \nMileage: \nService history: \nWarning or symptoms: `,
    partsCopy: 'Parts, fluids and procedures are selected after the exact Rolls-Royce, fitted system and inspection findings are reviewed. The itemised estimate identifies the proposed option and availability before approval; one specification is not applied to every model or generation.',
  };
  if (combo.serviceSlug === 'engine-diagnostics') return { ...combo, ...shared,
    h1: 'Rolls-Royce Engine Diagnostics Dubai', metaTitle: 'Rolls-Royce Engine Diagnostics Dubai | DIGI-TEC', metaDescription: 'Rolls-Royce warning-light and drivability diagnostics in Al Quoz, Dubai. Compatible scan coverage and physical testing are confirmed for the vehicle.',
    heroCopy: 'DIGI-TEC assesses Rolls-Royce warning messages, misfires, starting concerns and changes in drivability. Compatible module access, available fault data and physical testing are matched to the exact model and complaint. A stored code is a starting point for diagnosis, not proof that the named component has failed.',
    symptoms: ['Engine or powertrain warning displayed','Misfire, rough running or reduced performance','Starting, low-voltage or intermittent concern','Warning that returns after previous work'],
    processSteps: [{title:'Record the exact concern',description:'Review the warning text, operating conditions, model year, history and recent work.'},{title:'Confirm diagnostic coverage',description:'Check compatible module access and collect supported fault and live data.'},{title:'Test the affected system',description:'Use suitable electrical or mechanical checks instead of replacing a part from a code alone.'},{title:'Explain and quote the next step',description:'Separate confirmed faults from further testing and quote supported work before approval.'}],
    faqs: [{question:'Can you clear a Rolls-Royce warning light?',answer:'Codes may be cleared where supported, but clearing a warning does not repair its cause. The aim is to identify the reason and explain the appropriate next step.'},{question:'Do you use manufacturer-level Rolls-Royce diagnostics?',answer:'That claim is not made. Compatible coverage and supported functions are confirmed for the exact vehicle; coding, programming and security access are not assumed.'},{question:'Can a code identify the failed part?',answer:'Not by itself. Fault context, physical testing and the vehicle condition may be needed before a component is recommended.'},{question:'What should I send before booking?',answer:'Send the model, year, mileage, exact warning, symptoms, when they occur and any recent work.'}] };
  if (combo.serviceSlug === 'mechanical-repair') return { ...combo, ...shared,
    h1: 'Rolls-Royce Engine & Mechanical Repair Dubai', metaTitle: 'Rolls-Royce Engine Repair Dubai | DIGI-TEC', metaDescription: 'Rolls-Royce engine, cooling and mechanical assessment in Al Quoz, Dubai. Repair scope follows vehicle identification and inspection findings.',
    heroCopy: 'DIGI-TEC assesses Rolls-Royce oil leaks, coolant loss, overheating, unusual noise and drivability concerns. The exact combustion model, engine, history, symptoms and test findings determine the repair route. Spectre is electric and is not included in combustion-engine service or repair descriptions.',
    symptoms: ['Coolant loss, temperature warning or overheating','Oil leak, unusual smell or visible fluid','Unusual engine noise, vibration or reduced performance','Mechanical concern found during maintenance or diagnosis'],
    processSteps: [{title:'Identify the vehicle and concern',description:'Confirm the model, year, history, warning and operating conditions.'},{title:'Inspect and test',description:'Combine compatible diagnostics with leak, cooling or mechanical tests appropriate to the symptom.'},{title:'Confirm capability and parts',description:'Define the supported repair, parts and any specialist route before approval.'},{title:'Verify the agreed work',description:'Complete the approved scope and appropriate post-repair checks.'}],
    faqs: [{question:'Can you assess Rolls-Royce overheating or coolant loss?',answer:'The concern can be assessed with checks appropriate to the exact vehicle. Repair scope depends on identifying the source.'},{question:'Is Spectre included on this engine-repair page?',answer:'No. Spectre is fully electric and is not associated with V12 oil service, spark plugs, exhaust work or combustion-engine diagnosis.'},{question:'Do you repair every Rolls-Royce engine internally?',answer:'No universal internal-engine capability is promised. The team confirms the supported repair route after identification and diagnosis.'},{question:'How is the estimate prepared?',answer:'The estimate follows inspection and the confirmed scope, with diagnostic time, access, parts and further specialist operations identified where applicable.'}] };
  if (combo.serviceSlug === 'transmission-repair') return { ...combo, ...shared,
    h1: 'Rolls-Royce Transmission Repair Dubai', metaTitle: 'Rolls-Royce Transmission Repair Dubai | DIGI-TEC', metaDescription: 'Rolls-Royce transmission and gearbox assessment in Al Quoz, Dubai for warnings, leaks, engagement and shift-quality concerns.',
    heroCopy: 'DIGI-TEC assesses Rolls-Royce gearbox warnings, leaks, delayed engagement and changes in shift quality. Transmission specification and functions vary by model and generation, so the fitted unit, service history and evidence are identified before fluid, parts, adaptation or repair work is proposed.',
    symptoms: ['Transmission or gearbox warning displayed','Delayed, harsh or inconsistent engagement','Change in shift quality or drivability','Fluid leak or unusual noise near the transmission'],
    processSteps: [{title:'Identify the fitted transmission',description:'Confirm the exact model, year, gearbox, history and reported symptom.'},{title:'Assess the evidence',description:'Review supported fault data, leaks, fluid condition and drivability where appropriate.'},{title:'Define the supported scope',description:'Confirm fluid, parts, service functions and repair availability for the fitted unit.'},{title:'Estimate before approval',description:'Explain findings, proposed work and timing before authorised work begins.'}],
    faqs: [{question:'Do all Rolls-Royce models use the same transmission?',answer:'No. The fitted transmission and applicable procedures must be confirmed for the exact model and generation.'},{question:'Can a fluid service fix a gearbox warning?',answer:'Not necessarily. The warning, data, condition and symptoms should be assessed before service or repair is recommended.'},{question:'Is satellite-aided transmission fitted to every Rolls-Royce?',answer:'No. Rolls-Royce describes it for relevant newer Ghost engineering; the feature is not assumed across all models and generations.'},{question:'Do you rebuild every Rolls-Royce gearbox?',answer:'No. Internal repair, mechatronic, converter and rebuild availability is confirmed for the exact unit after diagnosis.'}] };
  if (combo.serviceSlug === 'suspension-repair') return { ...combo, ...shared,
    h1: 'Rolls-Royce Air Suspension Repair Dubai', metaTitle: 'Rolls-Royce Suspension Repair Dubai | DIGI-TEC', metaDescription: 'Rolls-Royce ride-height, air-suspension and ride-quality assessment in Al Quoz, Dubai. Fitted systems and repair scope are confirmed first.',
    heroCopy: 'DIGI-TEC assesses ride-height warnings, leaning, compressor operation, leaks, suspension noise and changes in ride quality. The fitted system varies by model and generation. Planar and Flagbearer references are limited to the relevant newer Ghost generation rather than applied to every Rolls-Royce.',
    symptoms: ['Suspension or ride-height warning','Vehicle sits unevenly or changes height slowly','Compressor runs frequently or unusual suspension noise is present','Ride quality or handling has changed'],
    processSteps: [{title:'Identify the fitted suspension',description:'Confirm model, year, options, ride height and the exact symptom.'},{title:'Inspect and test',description:'Check visible condition and supported fault or pressure information as applicable.'},{title:'Confirm the repair route',description:'Define supported compressor, strut, valve, sensor, damper, parts and calibration scope.'},{title:'Quote and verify',description:'Explain proposed work and suitable post-repair checks before approval.'}],
    faqs: [{question:'Do you inspect Rolls-Royce air-suspension problems?',answer:'Ride-height and air-suspension concerns can be assessed. Parts, procedures and supported calibration functions are confirmed for the exact vehicle.'},{question:'Does every Rolls-Royce use Planar and Flagbearer?',answer:'No. Official Rolls-Royce material describes those systems for the relevant newer Ghost generation. They should not be universalised.'},{question:'Does leaning prove an air strut has failed?',answer:'No. Leaks, lines, valves, sensors, compressor operation and mechanical condition may need testing before a part is proposed.'},{question:'What affects suspension-repair cost?',answer:'The fitted system, diagnostic time, failed component, parts, access and supported calibration or alignment work determine the estimate.'}] };
  if (combo.serviceSlug === 'oil-change') return { ...combo, ...shared,
    h1: 'Rolls-Royce Oil Change & Maintenance Dubai', metaTitle: 'Rolls-Royce Oil Change & Maintenance Dubai | DIGI-TEC', metaDescription: 'Rolls-Royce oil service and maintenance assessment in Al Quoz, Dubai. Oil, filters and due items are matched to the exact combustion model.',
    heroCopy: 'Rolls-Royce oil and maintenance requirements vary by combustion model, engine, year and market. DIGI-TEC reviews the vehicle, service information, mileage and history before confirming oil, filters, seals, inspection items and any supported reset. Spectre is electric and is not included in engine-oil servicing.',
    symptoms: ['Service or maintenance reminder due','Unknown or incomplete service history','Oil-level warning or evidence of a leak','Stored or low-mileage combustion model requiring a maintenance review'],
    processSteps: [{title:'Review model and history',description:'Confirm the combustion model, year, mileage, previous service and use.'},{title:'Verify service information',description:'Identify the applicable oil, filters, fluids and due inspection items.'},{title:'Inspect before adding work',description:'Explain leaks, levels or other findings separately from scheduled work.'},{title:'Complete the approved scope',description:'Carry out the agreed service and supported reset, then record the work.'}],
    faqs: [{question:'Which oil does my Rolls-Royce need?',answer:'The correct approval and viscosity depend on the exact combustion model, engine, year and market. They are verified before quotation.'},{question:'How often should a Rolls-Royce be serviced?',answer:'Use the model-year service information, mileage, history, condition, storage and use. One annual or kilometre interval is not applied to every vehicle.'},{question:'Is Spectre included in an oil change?',answer:'No. Spectre is fully electric and is not associated with engine-oil or combustion maintenance.'},{question:'What affects maintenance cost?',answer:'Oil quantity and specification, filters, fluids, due inspection items, labour and separate findings determine the estimate.'}] };
  if (combo.serviceSlug === 'ac-repair') return { ...combo, ...shared,
    h1: 'Rolls-Royce AC Repair Dubai', metaTitle: 'Rolls-Royce AC Repair Dubai | DIGI-TEC', metaDescription: 'Rolls-Royce air-conditioning assessment in Al Quoz, Dubai for weak cooling, airflow, leaks, compressor and cabin-zone concerns.',
    heroCopy: 'DIGI-TEC assesses weak cooling, airflow problems, leaks, compressor noise and cabin-zone concerns. Refrigerant, system layout, equipment, access and parts vary by model and market, so the vehicle label and exact configuration are checked before service or repair. The starlight headliner is not described as a ventilation system.',
    symptoms: ['AC is weak or not cooling','Airflow differs between vents or cabin zones','Unusual compressor, blower or actuator noise','Odour, water ingress or a recurring loss of cooling'],
    processSteps: [{title:'Confirm the exact climate system',description:'Identify the model, year, configuration, refrigerant label and complaint.'},{title:'Test performance and leaks',description:'Check temperatures, airflow, pressures and relevant electrical data as appropriate.'},{title:'Define the supported repair',description:'Confirm equipment, access, parts and any supported calibration before approval.'},{title:'Verify cooling performance',description:'Complete the agreed work and recheck the system under suitable conditions.'}],
    faqs: [{question:'Which refrigerant does my Rolls-Royce use?',answer:'The vehicle label and model details determine the correct refrigerant. One type is not assumed for every Rolls-Royce.'},{question:'Can you inspect rear-cabin climate concerns?',answer:'The concern can be assessed, but the fitted zones, access, parts and accepted repair scope must be confirmed for the exact vehicle.'},{question:'Is the starlight headliner part of AC ventilation?',answer:'That connection is not claimed. Starlight headliner features should not be presented as a climate-system specification without authoritative vehicle documentation.'},{question:'What affects the AC estimate?',answer:'Testing time, refrigerant, fault location, access, parts, equipment and supported functions determine the estimate.'}] };
  if (combo.serviceSlug === 'battery-replacement') return { ...combo, ...shared,
    h1: 'Rolls-Royce Battery Replacement & Diagnosis Dubai', metaTitle: 'Rolls-Royce Battery Replacement Dubai | DIGI-TEC', metaDescription: 'Rolls-Royce low-voltage battery, charging and battery-drain assessment in Al Quoz, Dubai. Specification and supported functions are confirmed.',
    heroCopy: 'DIGI-TEC assesses low-voltage starting, charging, battery-drain and storage-related concerns. Battery specification, access, safe replacement procedure and any supported registration or initialization function are confirmed for the exact Rolls-Royce. Low-voltage work does not establish Spectre high-voltage capability.',
    symptoms: ['Slow crank, no-start or low-voltage warning','Battery discharges after parking','Charging-system or intermittent electrical concern','Replacement recommended after testing'],
    processSteps: [{title:'Identify the low-voltage system',description:'Confirm the exact model and keep low-voltage work separate from Spectre high-voltage systems.'},{title:'Test before replacement',description:'Check battery condition, charging and unwanted current draw where relevant.'},{title:'Verify specification and procedure',description:'Confirm battery type, fitment and supported registration or initialization requirements.'},{title:'Complete and recheck',description:'Fit only the approved battery and verify low-voltage operation.'}],
    faqs: [{question:'Do all Rolls-Royce models use the same battery?',answer:'No. Specification, fitment and procedure vary and must be verified for the exact vehicle.'},{question:'Can you diagnose battery drain?',answer:'An assessment may include battery, charging and unwanted-current-draw testing appropriate to the concern.'},{question:'Is this Spectre high-voltage battery repair?',answer:'No. Low-voltage battery work does not establish high-voltage battery, charging or isolation capability.'},{question:'Is battery registration always required?',answer:'Not necessarily. Any registration or initialization depends on the vehicle and supported workshop access.'}] };
  if (combo.serviceSlug === 'electrical-repair') return { ...combo, ...shared,
    h1: 'Rolls-Royce Electrical Repair Dubai', metaTitle: 'Rolls-Royce Electrical Repair Dubai | DIGI-TEC', metaDescription: 'Rolls-Royce electrical fault and low-voltage assessment in Al Quoz, Dubai. Wiring, charging and module concerns are tested before repair.',
    heroCopy: 'DIGI-TEC assesses low-voltage, charging, wiring, sensor and module-communication concerns with testing appropriate to the exact vehicle. Compatible diagnostic access and supported functions are confirmed before quotation. Coding, programming, security access and Spectre high-voltage work are not assumed.',
    symptoms: ['Low-voltage or charging warning','Intermittent no-start or battery discharge','Lighting, switch, sensor or comfort-system concern','Module-communication or wiring fault'],
    processSteps: [{title:'Record the electrical concern',description:'Review the exact symptom, timing, battery history and recent work.'},{title:'Confirm supported diagnostic access',description:'Identify available module data and functions for the exact vehicle.'},{title:'Test the circuit or system',description:'Use appropriate voltage, current, continuity or component checks before proposing parts.'},{title:'Explain the supported repair',description:'Quote confirmed wiring, component or further diagnostic work before approval.'}],
    faqs: [{question:'Can you diagnose intermittent electrical faults?',answer:'The concern can be assessed using history, compatible fault data and appropriate electrical testing. Intermittent faults may require additional time or repeat conditions.'},{question:'Do you program Rolls-Royce modules?',answer:'Programming is not promised. Software, security access, compatibility and workshop capability must be confirmed for the exact module and vehicle.'},{question:'Does this page include Spectre high-voltage work?',answer:'No. High-voltage battery, charging and isolation work is not advertised without confirmed training, equipment and accepted scope.'},{question:'What determines the estimate?',answer:'Diagnostic time, access, wiring or component findings, parts and supported functions determine the estimate.'}] };
  return { ...combo, ...shared };
};

const bentleyServiceOverride = (combo: NonNullable<ReturnType<typeof getBrandServiceCombo>>) => {
  const shared = {
    whatsAppMessage: `Hi DIGI-TEC, I would like to request a Bentley ${combo.serviceName.toLowerCase()} assessment.\n\nModel: \nYear: \nMileage: \nService history: \nWarning or symptoms: `,
    partsCopy: 'Parts, fluids and procedures are selected after the exact Bentley, fitted system and inspection findings are reviewed. The itemised estimate identifies the proposed option and availability before approval; one specification is not applied to every model or generation.',
  };
  if (combo.serviceSlug === 'transmission-repair') return { ...combo, ...shared,
    h1: 'Bentley Transmission Repair Dubai', metaTitle: 'Bentley Transmission Repair Dubai | DIGI-TEC', metaDescription: 'Bentley gearbox and transmission assessment in Al Quoz, Dubai. Warning, leak, engagement and shift concerns are assessed for the exact vehicle.',
    heroCopy: 'DIGI-TEC assesses Bentley gearbox warnings, leaks, engagement and shift-quality concerns in Al Quoz. The model, year and fitted transmission are identified before compatible data, fluid, procedures, parts or supported repair scope are proposed. A warning or symptom does not by itself prove a failed component.',
    symptoms: ['Transmission or gearbox warning displayed','Delayed, harsh or inconsistent engagement','Change in shift quality or drivability','Fluid leak or unusual noise near the transmission'],
    processSteps: [{title:'Identify the fitted transmission',description:'Confirm the model, year, VIN where needed, transmission variant, history and concern.'},{title:'Assess the evidence',description:'Review compatible fault data, physical condition, leaks and drivability where appropriate.'},{title:'Define the supported scope',description:'Confirm fluid, parts, service functions and whether further specialist repair is available.'},{title:'Estimate before approval',description:'Explain findings, proposed work and expected timing before authorised work begins.'}],
    faqs: [{question:'Do all Bentley models use the same transmission?',answer:'No. Transmission design, fluid and procedure vary by model and generation. The exact vehicle and fitted unit are confirmed before work is proposed.'},{question:'Can a fluid service fix a gearbox warning?',answer:'A fluid service is not a universal fix. The warning, symptoms, fault data and condition must be assessed first.'},{question:'Do you rebuild Bentley gearboxes?',answer:'Assessment is available. Internal repair, calibration and rebuild scope must be confirmed for the exact transmission after diagnosis.'},{question:'What determines the estimate?',answer:'Diagnostic time, the fitted transmission, service or repair scope, parts, fluid and availability determine the estimate.'}] };
  if (combo.serviceSlug === 'suspension-repair') return { ...combo, ...shared,
    h1: 'Bentley Suspension Repair Dubai', metaTitle: 'Bentley Suspension Repair Dubai | DIGI-TEC', metaDescription: 'Bentley suspension, ride-height and ride-quality assessment in Al Quoz, Dubai. Fitted air suspension, damping and 48-volt systems are identified first.',
    heroCopy: 'Bentley suspension systems vary by model, generation and option. DIGI-TEC identifies the fitted arrangement before assessing ride-height warnings, leaning, compressor operation, noise or ride-quality changes. Air suspension, damping and 48-volt equipment are not assumed to be the same across every Bentley.',
    symptoms: ['Suspension or ride-height warning','Vehicle sits unevenly or changes height slowly','Compressor noise, leak or unusual suspension noise','Ride-quality, handling or steering change'],
    processSteps: [{title:'Identify the fitted system',description:'Confirm the model, year, options and exact symptom.'},{title:'Inspect the concern',description:'Check visible condition and supported fault or pressure information as applicable.'},{title:'Confirm repair capability',description:'Define supported mechanical, pneumatic, hydraulic, parts and calibration scope.'},{title:'Quote and verify',description:'Explain the proposed work and suitable post-repair checks before approval.'}],
    faqs: [{question:'Do all Bentleys have the same air suspension?',answer:'No. The exact model, year and fitted equipment must be identified before inspection or parts are proposed.'},{question:'Can a ride-height warning prove a failed air spring?',answer:'No. Leaks, compressor operation, valves, sensors and other mechanical or electrical factors may need testing.'},{question:'Do you calibrate Bentley suspension?',answer:'Supported calibration functions depend on the exact vehicle, access and accepted workshop scope.'},{question:'What affects suspension-repair cost?',answer:'The fitted system, diagnosis, parts, access, calibration requirements and findings determine the estimate.'}] };
  if (combo.serviceSlug === 'ac-repair') return { ...combo, ...shared,
    h1: 'Bentley AC Repair Dubai', metaTitle: 'Bentley AC Repair Dubai | DIGI-TEC', metaDescription: 'Bentley air-conditioning assessment in Al Quoz, Dubai for weak cooling, leaks, airflow and compressor concerns. Refrigerant and repair scope are confirmed per vehicle.',
    heroCopy: 'DIGI-TEC assesses Bentley weak cooling, leaks, airflow, compressor noise and cabin-zone concerns. The exact vehicle, climate-system configuration and test findings determine the supported repair scope. Refrigerant, service equipment and parts are confirmed from the vehicle label and assessment before work.',
    symptoms: ['Weak or uneven cabin cooling','Air-conditioning warning, unusual smell or poor airflow','Compressor noise or suspected refrigerant leak','Cabin-zone or control concern'],
    processSteps: [{title:'Record the concern',description:'Confirm the exact symptom, operating conditions and previous work.'},{title:'Identify the fitted system',description:'Check the vehicle label and climate-system configuration before service.'},{title:'Test before parts or refrigerant',description:'Use appropriate leak, pressure, airflow and electrical checks.'},{title:'Quote the supported repair',description:'Explain findings, parts, procedure and timing before approval.'}],
    faqs: [{question:'Does every Bentley use the same refrigerant?',answer:'No. The vehicle label and model-specific information determine the correct refrigerant and service equipment.'},{question:'Can low refrigerant identify the leak source?',answer:'No. A leak assessment may be needed before refrigerant or parts are recommended.'},{question:'Can you fix multi-zone cooling issues?',answer:'The concern can be assessed, but the fitted climate system, access, parts and supported repair scope are confirmed first.'},{question:'What affects AC repair cost?',answer:'Test time, leak source, parts, refrigerant specification, access and findings determine the estimate.'}] };
  return { ...combo, ...shared };
};

const lamborghiniServiceOverride = (combo: NonNullable<ReturnType<typeof getBrandServiceCombo>>) => {
  const shared = {
    whatsAppMessage: `Hi DIGI-TEC, I would like to request a Lamborghini ${combo.serviceName.toLowerCase()} assessment.\n\nModel: \nYear: \nMileage: \nWarning or symptoms: `,
    partsCopy: 'Parts, fluids, procedures and supported service functions are confirmed after the exact Lamborghini and fitted system are identified. The estimate lists the proposed scope before approval; no one specification is applied to every model.',
  };
  if (combo.serviceSlug === 'electrical-repair') return { ...combo, ...shared,
    h1: 'Lamborghini Electrical & Camera Fault Assessment Dubai',
    metaTitle: 'Lamborghini Electrical Repair Dubai | DIGI-TEC',
    metaDescription: 'Lamborghini electrical, screen and reversing-camera fault assessment in Al Quoz, Dubai. Fitted equipment and supported repair scope are checked per vehicle.',
    heroCopy: 'A blank reversing-camera image, intermittent display or electrical warning does not identify a failed camera by itself. DIGI-TEC first confirms the Lamborghini model and fitted equipment, then checks the reported conditions, power, connections and compatible fault information before proposing a supported repair. Camera installation or retrofit is a separate request whose compatibility and workshop scope must be confirmed.',
    symptoms: ['Reversing-camera image is blank, intermittent or distorted where fitted', 'Display or infotainment system does not respond as expected', 'Electrical warning or accessory function changes after battery work', 'Intermittent power, connector or wiring concern'],
    processSteps: [{ title: 'Confirm the fitted equipment', description: 'Identify the model, year, original or retrofitted camera and exact symptom.' }, { title: 'Trace the signal and power path', description: 'Inspect suitable connections, supply, display behaviour and compatible fault data before blaming a component.' }, { title: 'Agree the repair scope', description: 'Confirm parts, access and any supported configuration function for the exact vehicle.' }, { title: 'Verify the result', description: 'Recheck the affected function under the conditions that triggered the concern.' }],
    faqs: [{ question: 'Can you assess a Lamborghini reversing-camera fault?', answer: 'Yes, the symptom can be assessed where the equipment is fitted. The camera, display, wiring, power and any supported module information are considered before repair is proposed.' }, { question: 'Do you install a reversing camera in every Lamborghini?', answer: 'No universal retrofit is advertised. Compatibility, parts, integration and workshop scope must be confirmed for the exact model and existing equipment before accepting an installation request.' }, { question: 'Does a blank screen prove the camera has failed?', answer: 'No. Display, power, connector, wiring or communication issues can produce a similar symptom. Testing is needed to isolate the cause.' }, { question: 'Will a fault scan always locate the failed part?', answer: 'No. Available fault information guides the investigation; physical and electrical checks may still be required.' }] };
  if (combo.serviceSlug === 'transmission-repair') return { ...combo, ...shared,
    h1:'Lamborghini Transmission & Gearbox Assessment Dubai', metaTitle:'Lamborghini Transmission Repair Dubai | DIGI-TEC', metaDescription:'Lamborghini gearbox and transmission assessment in Al Quoz, Dubai. LDF, ISR and automatic systems are identified before service or repair is proposed.',
    heroCopy:'Lamborghini transmission architecture varies by model. Huracán EVO uses a seven-speed LDF dual-clutch transmission, Urus S an eight-speed automatic, and Aventador SVJ an ISR gearbox. DIGI-TEC identifies the fitted unit and assesses the warning, leak, shift or clutch concern before confirming fluid, service functions, parts or available repair scope.',
    symptoms:['Transmission or gearbox warning displayed','Change in engagement or shift quality','Clutch, hydraulic or drivability concern','Fluid leak or unusual noise near the transmission'],
    processSteps:[{title:'Identify the transmission',description:'Confirm the model, VIN, fitted gearbox, history and reported concern.'},{title:'Assess the evidence',description:'Review compatible fault data, physical condition, leaks and drivability where appropriate.'},{title:'Confirm supported scope',description:'Match fluid, procedures, parts and available service or repair functions to the fitted unit.'},{title:'Estimate before approval',description:'Explain findings, proposed work and timing before authorised work begins.'}],
    faqs:[{question:'Do Urus and Huracán use the same transmission?',answer:'No. Urus S uses an eight-speed automatic while Huracán EVO uses a seven-speed LDF dual-clutch transmission. Other variants must be verified separately.'},{question:'Does Aventador use the Huracán LDF?',answer:'No. Aventador SVJ uses an ISR gearbox. Its clutch, hydraulic and service considerations should not be described as Huracán LDF procedures.'},{question:'Do you rebuild Lamborghini gearboxes?',answer:'Assessment is available, but internal repair, clutch, hydraulic, calibration and rebuild capability must be confirmed for the exact transmission after diagnosis.'},{question:'Can one symptom prove a failed component?',answer:'No. Speed, shift behaviour or a warning alone does not prove a failed clutch, torque converter or hydraulic component. Testing and the fitted architecture matter.'}] };
  if (combo.serviceSlug === 'battery-replacement') return { ...combo, ...shared,
    h1:'Lamborghini Battery Replacement & Diagnosis Dubai', metaTitle:'Lamborghini Battery Replacement Dubai | DIGI-TEC', metaDescription:'Lamborghini low-voltage battery, charging and starting assessment in Al Quoz, Dubai. Battery specification and supported registration are confirmed per vehicle.',
    heroCopy:'DIGI-TEC assesses low-voltage starting, charging, battery-drain and accessory-battery concerns. The required battery specification, safe replacement procedure and any supported registration or coding function are confirmed for the exact Lamborghini. This page does not advertise hybrid traction-battery repair.',
    symptoms:['Slow crank, no-start or low-voltage warning','Battery discharges after parking','Charging-system or intermittent electrical concern','Replacement required after testing'],
    processSteps:[{title:'Confirm the battery system',description:'Identify the exact vehicle and separate low-voltage work from any hybrid high-voltage system.'},{title:'Test before replacement',description:'Check battery condition, charging and unwanted current draw where relevant.'},{title:'Verify specification and procedure',description:'Confirm battery type, fitment and supported registration or initialization requirements.'},{title:'Complete and recheck',description:'Fit only the approved battery and verify low-voltage operation.'}],
    faqs:[{question:'Is this hybrid-battery repair?',answer:'No. This page covers low-voltage starting and accessory battery work. Hybrid traction-battery service requires separate confirmed capability.'},{question:'Does every Lamborghini use the same battery?',answer:'No. Specification, chemistry, fitment and procedure vary. They are verified for the exact vehicle.'},{question:'Is battery registration always required?',answer:'Not necessarily. Any registration, coding or initialization depends on the vehicle and supported workshop access.'},{question:'What determines the estimate?',answer:'Testing time, battery specification, access, required procedure and findings determine the estimate.'}] };
  if (combo.serviceSlug === 'engine-diagnostics') return { ...combo, ...shared,
    h1:'Lamborghini Engine Diagnostics Dubai', metaTitle:'Lamborghini Engine Diagnostics Dubai | DIGI-TEC', metaDescription:'Lamborghini warning-light and drivability diagnostics in Al Quoz, Dubai. Compatible data and physical testing are matched to the exact vehicle.',
    heroCopy:'Warning lights, misfires, reduced performance, starting concerns and intermittent faults require more than a code read. DIGI-TEC confirms compatible diagnostic access for the exact vehicle and combines available data with appropriate electrical or mechanical testing before recommending parts.',
    symptoms:['Engine or powertrain warning displayed','Misfire, rough running or hesitation','Reduced performance or unusual drivability','Starting or intermittent electrical concern'],
    processSteps:[{title:'Record the exact concern',description:'Review warning text, operating conditions, history and recent work.'},{title:'Confirm diagnostic access',description:'Collect supported fault and live data for the relevant modules.'},{title:'Test the affected system',description:'Use suitable physical tests instead of treating a code as a parts diagnosis.'},{title:'Explain the result',description:'Separate confirmed faults from further testing and quote the supported work.'}],
    faqs:[{question:'Can a code identify the failed part?',answer:'Not by itself. A code indicates a condition or affected system; physical and electrical testing may still be needed.'},{question:'Do you offer proprietary Lamborghini programming?',answer:'Programming is not assumed. Software, security access and workshop capability must be confirmed for the exact vehicle.'},{question:'Can you diagnose engine and gearbox warnings?',answer:'The initial concern can be assessed, with supported module access and test scope confirmed before booking.'},{question:'What should I send first?',answer:'Send the model, year, mileage, exact warning, symptoms and when they occur.'}] };
  if (combo.serviceSlug === 'mechanical-repair') return { ...combo, ...shared,
    h1:'Lamborghini Engine & Mechanical Repair Dubai', metaTitle:'Lamborghini Engine Repair Dubai | DIGI-TEC', metaDescription:'Lamborghini engine, cooling and mechanical assessment in Al Quoz, Dubai. Repair scope follows vehicle identification and diagnostic findings.',
    heroCopy:'DIGI-TEC assesses oil leaks, coolant loss, overheating, unusual engine noise and drivability concerns. The exact V8, V10, V12 or hybrid platform, symptoms and findings determine the next step. Internal engine, hybrid high-voltage and carbon-structure work are not assumed.',
    symptoms:['Coolant loss, temperature warning or overheating','Oil leak, smell or visible fluid','Unusual engine noise, vibration or reduced performance','Mechanical concern found during maintenance'],
    processSteps:[{title:'Document the concern',description:'Confirm the model, history, warning and operating conditions.'},{title:'Inspect and test',description:'Combine compatible diagnostics with leak, cooling or mechanical tests appropriate to the symptom.'},{title:'Confirm capability and parts',description:'Define supported repair work and any required specialist route before approval.'},{title:'Verify agreed work',description:'Complete the approved scope and appropriate post-repair checks.'}],
    faqs:[{question:'Can you assess overheating or coolant loss?',answer:'The concern can be assessed, but repair scope depends on the source and exact vehicle.'},{question:'Do you repair Lamborghini hybrid high-voltage systems?',answer:'High-voltage repair is not advertised by this page and requires explicit capability confirmation.'},{question:'Do you repair carbon structures?',answer:'Carbon-structure repair is not promised here. Damage requires separate assessment and an appropriate repair route.'},{question:'How is cost estimated?',answer:'Cost follows identification, testing, parts availability and the supported repair scope.'}] };
  if (combo.serviceSlug === 'suspension-repair') return { ...combo, ...shared,
    h1:'Lamborghini Suspension Assessment Dubai', metaTitle:'Lamborghini Suspension Repair Dubai | DIGI-TEC', metaDescription:'Lamborghini suspension, ride-height and front-lift assessment in Al Quoz. Urus air suspension and supercar lift systems are identified separately.',
    heroCopy:'Lamborghini suspension systems vary by model and variant. Urus S uses adaptive air suspension, while a supercar front-axle lift is a different system. DIGI-TEC identifies the fitted arrangement and assesses warnings, uneven height, leaks, noise or handling concerns before confirming supported hydraulic, mechanical or calibration work.',
    symptoms:['Suspension or ride-height warning','Vehicle sits unevenly or changes height slowly','Front-lift concern, leak or unusual noise','Handling, damper or ride-quality change'],
    processSteps:[{title:'Identify the fitted system',description:'Confirm model, variant, options and the exact symptom.'},{title:'Inspect the concern',description:'Check visible condition and supported fault or pressure information as applicable.'},{title:'Confirm repair capability',description:'Define supported hydraulic, mechanical, parts and calibration scope.'},{title:'Quote and verify',description:'Explain the proposed work and suitable post-repair checks before approval.'}],
    faqs:[{question:'Is Urus air suspension the same as front lift?',answer:'No. Urus S adaptive air suspension and a supercar front-axle lift are distinct systems.'},{question:'Do all Urus variants use the same suspension?',answer:'No assumption is made. The exact variant and fitted equipment are identified first.'},{question:'Can every hydraulic repair be accepted?',answer:'No. Hydraulic procedures, tooling, parts and supported calibration must be confirmed for the vehicle.'},{question:'Can suspension symptoms have electrical causes?',answer:'Yes, but electrical, hydraulic and mechanical evidence must be tested before parts are proposed.'}] };
  if (combo.serviceSlug === 'oil-change') return { ...combo, ...shared,
    h1:'Lamborghini Oil Change & Maintenance Dubai', metaTitle:'Lamborghini Oil Change & Maintenance Dubai | DIGI-TEC', metaDescription:'Lamborghini oil service and maintenance assessment in Al Quoz, Dubai. Oil, filters and due items are matched to the exact model and year.',
    heroCopy:'Oil and maintenance requirements vary by model, engine, year and market. DIGI-TEC reviews the exact vehicle, service information, mileage, history and use before confirming oil, filters, seals, inspection items and any supported reset. No universal grade, interval or major/minor package is promised.',
    symptoms:['Service or maintenance reminder due','Unknown or incomplete service history','Oil-level warning or evidence of a leak','Stored or recently purchased vehicle returning to use'],
    processSteps:[{title:'Review model and history',description:'Confirm year, mileage, previous service and use.'},{title:'Verify service information',description:'Identify the applicable oil, filters, fluids and due inspection items.'},{title:'Inspect before adding work',description:'Explain leaks, levels or other findings separately.'},{title:'Complete the approved scope',description:'Carry out the agreed service and supported reset, then record the work.'}],
    faqs:[{question:'Which oil does my Lamborghini need?',answer:'The correct approval and viscosity depend on the exact model, engine, year and market.'},{question:'How often should it be serviced?',answer:'Follow manufacturer information for the exact model and year, then consider history, storage, mileage and use.'},{question:'Do you sell universal major or minor packages?',answer:'The due items are confirmed for the vehicle rather than applying one invented package to every Lamborghini.'},{question:'What affects oil-service cost?',answer:'Oil quantity and specification, filters, seals and due inspection items determine the estimate.'}] };
  if (combo.serviceSlug === 'brake-repair') return { ...combo, ...shared,
    h1:'Lamborghini Brake Inspection & Repair Dubai', metaTitle:'Lamborghini Brake Repair Dubai | DIGI-TEC', metaDescription:'Lamborghini brake inspection in Al Quoz, Dubai for warnings, vibration, pads, discs and fluid. Fitted steel or carbon-ceramic systems are confirmed first.',
    heroCopy:'Brake specification varies by model and option. DIGI-TEC inspects warnings, vibration, pads, discs, sensors, calipers, fluid and tyre condition, then confirms the appropriate measurement, parts and supported repair procedure. Carbon-ceramic resurfacing is not promised.',
    symptoms:['Brake warning or wear message','Vibration, noise or change in pedal feel','Pad, disc or fluid service concern','Carbon-ceramic condition or measurement enquiry'],
    processSteps:[{title:'Confirm the fitted brakes',description:'Identify model, option and complaint.'},{title:'Inspect and measure',description:'Check applicable friction, hydraulic and electronic components.'},{title:'Define parts and procedure',description:'Confirm availability and supported work for steel or carbon-ceramic equipment.'},{title:'Estimate before repair',description:'Explain findings and approved scope before work starts.'}],
    faqs:[{question:'Do all Lamborghinis have the same brakes?',answer:'No. The exact steel or carbon-ceramic system and options must be identified.'},{question:'Do you resurface carbon-ceramic discs?',answer:'Carbon-ceramic resurfacing is not advertised. Inspection and available replacement scope are confirmed first.'},{question:'Can vibration prove a warped disc?',answer:'No. Disc, pad, hub, tyre, suspension and installation factors may need inspection.'},{question:'What affects brake-service cost?',answer:'The fitted system, measurements, parts, fluid, labour and findings determine the estimate.'}] };
  if (combo.serviceSlug === 'ac-repair') return { ...combo, ...shared,
    heroCopy:'DIGI-TEC assesses Lamborghini weak cooling, leaks, airflow and compressor concerns. The exact vehicle, fitted system and test findings determine the supported repair scope. Refrigerant, programming and special functions are never assumed from the badge alone.' };
  return { ...combo, ...shared };
};

const BrandServicePageContent: React.FC<BrandServicePageProps & ServiceEditorialProps & { l5Copy?: ServiceLocaleCopy }> = ({
  brandSlugOverride,
  serviceSlugOverride,
  canonicalPath,
  optimization,
  l5Copy,
}) => {
  const { isArabic, localizedPath } = useLocale();
  const { brandSlug: routeBrandSlug, serviceSlug: routeServiceSlug } = useParams<{ brandSlug: string; serviceSlug: string }>();
  const brandSlug = brandSlugOverride ?? routeBrandSlug;
  const serviceSlug = serviceSlugOverride ?? routeServiceSlug;
  const sourceCombo = brandSlug && serviceSlug ? getBrandServiceCombo(brandSlug, serviceSlug, { mercedesEnglishContent: !isArabic }) : undefined;
  const localizedCombo = sourceCombo && isArabic ? (() => {
    const serviceName = serviceNamesArabic[sourceCombo.serviceSlug] ?? 'خدمة السيارات';
    const serviceCopy = arabicServiceContent[sourceCombo.serviceSlug];
    const standardFaqs = [
      { question: serviceCopy.question, answer: serviceCopy.answer },
      { question: `ما الذي يحدد تكلفة ${serviceName} لسيارة ${sourceCombo.brandName}؟`, answer: 'تعتمد التكلفة على الطراز والسنة والنظام المركب ووقت الفحص والنتائج والقطع المطلوبة. اطلب توضيح نطاق الاختبارات والقطع والعمالة قبل الموافقة على العمل.' },
      ...(sourceCombo.brandSlug === 'porsche-service-dubai' ? [] : [
        { question: 'كيف يتم اختيار القطع؟', answer: 'يتم تأكيد المواصفة والتوافق والمصدر والتوفر للسيارة والعمل المطلوب. اطلب بيان خيارات القطع وشروطها في عرض السعر؛ لا يفترض مصدر محدد قبل التأكيد.' },
        { question: 'ما المعلومات المطلوبة لحجز الفحص؟', answer: 'أرسل الطراز والسنة والمسافة وسجل الصيانة ونص التحذير أو وصف المشكلة ووقت ظهورها. يتم تأكيد نطاق الخدمة ووظائف التشخيص المتاحة والموعد بناءً على السيارة.' },
      ]),
    ];
    const steps = [
      { title: 'الفحص الأولي', description: 'مراجعة الأعراض وسجل السيارة وإجراء فحص بصري ومنظم.' },
      { title: 'الاختبارات المناسبة', description: 'تحديد الاختبارات المطلوبة والبيانات المتاحة حسب النظام المركب ونطاق التشخيص المؤكد.' },
      { title: 'مراجعة عرض الإصلاح', description: 'تأكيد القطع والإجراءات والعمالة وأي برمجة أو معايرة مطلوبة ومتاحة قبل الموافقة.' },
      { title: 'مراجعة النتيجة', description: 'مناقشة اختبارات التحقق المناسبة للعمل والنتائج والتوصيات عند التسليم.' },
    ];
    return {
      ...sourceCombo,
      serviceName,
      serviceType: serviceName,
      h1: `${serviceName} ${sourceCombo.brandName} في دبي`,
      metaTitle: `${serviceName} ${sourceCombo.brandName} في دبي | ديجي-تك`,
      metaDescription: `${serviceName} ${sourceCombo.brandName} في دبي. ${serviceCopy.summary}`,
      heroCopy: `${serviceName} لسيارات ${sourceCombo.brandName} لدى ديجي-تك في القوز، دبي. ${serviceCopy.summary} يتم تأكيد قبول السيارة والاختبارات والقطع المطلوبة قبل اعتماد العمل.`,
      symptoms: serviceCopy.symptoms,
      processSteps: steps,
      partsCopy: `تحدد بيانات سيارة ${sourceCombo.brandName} والنظام المركب والنتائج القطع المناسبة. يتم تأكيد التوافق والمصدر والتوفر وأي وظائف برمجة أو معايرة مطلوبة قبل طلب المكونات.`,
      faqs: standardFaqs,
      whatsAppMessage: `مرحباً ديجي-تك، أريد حجز ${serviceName} لسيارة ${sourceCombo.brandName}.`,
      ...(sourceCombo.brandSlug === 'mercedes-benz-service-dubai' ? MERCEDES_ARABIC_SERVICE_CONTENT[sourceCombo.serviceSlug] : {}),
      ...(sourceCombo.brandSlug === 'rox-service-dubai' && sourceCombo.serviceSlug === 'oil-change' ? {
        h1: 'خدمة زيت محرك مولد المدى ROX 01 في دبي',
        metaTitle: 'خدمة زيت مولد المدى ROX 01 في دبي | ديجي-تك',
        metaDescription: 'استفسر عن زيت محرك مولد المدى في ROX 01 بعد التحقق من مواصفات السيارة وسجل الصيانة. لا تشمل الخدمة أعمال بطارية الجر أو الجهد العالي.',
        heroCopy: 'تعمل ROX 01 بمحركات كهربائية للدفع وتستخدم محرك احتراق لتوليد الطاقة وزيادة المدى. يقتصر طلب خدمة الزيت على محرك المولد حسب متطلبات السيارة المحددة؛ لا يفترض ذلك توفر أعمال بطارية الجر أو نظام الدفع الكهربائي.',
      } : {}),
      ...(sourceCombo.brandSlug === 'rox-service-dubai' && sourceCombo.serviceSlug === 'engine-diagnostics' ? {
        h1: 'فحص أعطال ROX 01 في دبي',
        metaTitle: 'فحص أعطال ROX 01 في دبي | ديجي-تك',
        metaDescription: 'فحص التحذيرات والأنظمة منخفضة الجهد أو تجهيزات الراحة في ROX 01 وفق الوظائف المتاحة للسيارة. لا يفترض توفر إصلاح أنظمة الجهد العالي.',
        heroCopy: 'يبدأ فحص تحذير ROX 01 بتسجيل الأعراض والتأكد من وظائف التشخيص المتاحة للسيارة المحددة. يمكن مناقشة الأنظمة منخفضة الجهد وتجهيزات الراحة، ولا يتم الإعلان عن إصلاح بطارية الجر أو نظام الدفع أو الشحن عالي الجهد.',
      } : {}),
      ...(sourceCombo.brandSlug === 'rox-service-dubai' && sourceCombo.serviceSlug === 'soft-close-door-installation' ? {
        h1: 'تركيب الإغلاق الناعم لأبواب ROX 01 في دبي',
        metaTitle: 'تركيب الإغلاق الناعم لأبواب ROX 01 | ديجي-تك',
        metaDescription: 'استفسر عن توافق تركيب الإغلاق الناعم لأبواب ROX 01 في دبي. يتم فحص الأبواب والأسلاك والقطع قبل تأكيد إمكانية التركيب وعرض السعر.',
        heroCopy: 'يخص هذا المسار طلب تركيب الإغلاق الناعم لأبواب ROX 01 بعد التأكد من توافق السيارة والقطع. إذا كانت وظيفة مركبة مسبقاً لا تعمل، يبدأ الأمر بفحص عطل الباب عبر خدمة الإصلاح العامة.',
      } : {}),
    };
  })() : sourceCombo;
  const existingCombo = localizedCombo && !isArabic && localizedCombo.brandSlug === 'aston-martin-service-dubai' ? astonServiceOverride(localizedCombo) : localizedCombo && !isArabic && localizedCombo.brandSlug === 'mclaren-service-dubai'
    ? mcLarenServiceOverride(localizedCombo)
    : localizedCombo && !isArabic && localizedCombo.brandSlug === 'lamborghini-service-dubai'
      ? lamborghiniServiceOverride(localizedCombo)
      : localizedCombo && !isArabic && localizedCombo.brandSlug === 'rolls-royce-service-dubai'
        ? rollsRoyceServiceOverride(localizedCombo)
      : localizedCombo && !isArabic && localizedCombo.brandSlug === 'bentley-service-dubai'
        ? bentleyServiceOverride(localizedCombo)
      : localizedCombo;
  const repairContent = getRepairServiceContent(brandSlug, serviceSlug);
  const repairCombo = existingCombo && repairContent ? refineRepairService(existingCombo, isArabic) : existingCombo;
  const diagnosticAcContent = getDiagnosticsAcBrandContent(brandSlug, serviceSlug, isArabic);
  const diagnosticAcMode = diagnosticAcContent ? serviceSlug === 'ac-repair' ? 'ac' : 'diagnostics' : undefined;
  const diagnosticCombo = repairCombo && diagnosticAcContent ? { ...repairCombo, ...diagnosticAcContent } : repairCombo;
  const r11BodyContent = getR11RangeRoverBodyContent(diagnosticCombo, isArabic);
  const r1ServiceContent = r11BodyContent ?? getR1ServiceContent(diagnosticCombo, isArabic);
  const routeCombo = refinePorscheP2Service(r1ServiceContent?.combo ?? diagnosticCombo, isArabic);
  const electrifiedCombo = routeCombo ? applyElectrifiedServiceCopy(routeCombo, isArabic) : undefined;
  const preliminary = electrifiedCombo ? preliminaryServiceReview(electrifiedCombo, isArabic) : undefined;
  const fitted = electrifiedCombo && !preliminary ? qualifyFittedPowertrain(electrifiedCombo, isArabic) : undefined;
  const electrifiedHeading = electrifiedCombo ? alignElectrifiedServiceHeading(electrifiedCombo, isArabic) : undefined;
  const combo = preliminary ?? fitted?.combo ?? electrifiedHeading ?? electrifiedCombo;
  const brand = brandSlug ? getBrandBySlug(brandSlug) : undefined;
  const profile = brandSlug ? BRAND_PROFILES[brandSlug] : undefined;
  const mercedesServiceMedia = combo && !isArabic && combo.brandSlug === 'mercedes-benz-service-dubai'
    ? MERCEDES_SERVICE_MEDIA[combo.serviceSlug]
    : undefined;

  const url = combo
    ? canonicalPath ? `${SITE_URL}${canonicalPath}` : `${SITE_URL}${isArabic ? '/ar' : ''}/brands/${combo.brandSlug}/${combo.serviceSlug}`
    : SITE_URL;
  const ecuElectronicsContent = getEcuElectronicsContent(url.slice(SITE_URL.length).replace(/^\/ar(?=\/)/, ''), isArabic);

  const jsonLd = React.useMemo(() => {
    if (!combo || !brand || !profile) return undefined;
    const schemaDescription = l5Copy?.description ?? combo.metaDescription;
    const schemaImage = mercedesServiceMedia?.src ?? brand.logo ?? undefined;
    const breadcrumb = buildBreadcrumb(url, [
      { name: isArabic ? 'الرئيسية' : 'Home', url: `${SITE_URL}${isArabic ? '/ar' : '/'}` },
      { name: isArabic ? 'العلامات' : 'Brands', url: `${SITE_URL}${isArabic ? '/ar' : ''}/brands` },
      { name: combo.brandName, url: `${SITE_URL}${isArabic ? '/ar' : ''}/brands/${combo.brandSlug}` },
      { name: combo.serviceName, url },
    ]);
    const webPage = buildWebPage({
      url,
      name: l5Copy?.heading ?? combo.h1,
      description: schemaDescription,
      breadcrumbId: `${url}#breadcrumb`,
      primaryImage: schemaImage,
      mainEntityId: `${url}#service`,
    });
    const brandEntity = buildBrand({
      name: combo.brandName,
      logo: brand.logo || undefined,
    });
    const service = buildService({
      url,
      name: l5Copy?.heading ?? combo.h1,
      serviceType: l5Copy?.heading ?? `${combo.brandName} ${combo.serviceType}`,
      description: schemaDescription,
      image: schemaImage,
      brand: combo.brandName,
      areaServed: [isArabic ? 'دبي' : 'Dubai'],
    });
    const faq = buildFAQ(url, combo.faqs);
    return pageGraph([webPage, breadcrumb, brandEntity, service, ...(faq ? [faq] : [])]);
  }, [combo, brand, isArabic, l5Copy, mercedesServiceMedia, profile, url]);

  useOptimizedServiceSeo({
    title: l5Copy?.title ?? (combo ? combo.metaTitle : isArabic ? 'خدمة السيارات | مركز ديجي-تك' : 'Brand Service | Digi-Tec Performance Centre'),
    description: l5Copy?.description ?? (combo ? combo.metaDescription : isArabic ? 'خدمة متخصصة للسيارات في دبي لدى مركز ديجي-تك.' : 'Specialist brand service in Dubai at Digi-Tec Performance Centre.'),
    canonical: combo ? url : `${SITE_URL}/services`,
    noindex: !combo || !brand || !profile,
    hasArabicVersion: !(combo?.brandSlug === 'rox-service-dubai' && combo.serviceSlug === 'soft-close-door-installation'),
    jsonLd,
  }, optimization);

  if (!combo || !brand) {
    return <Navigate to={localizedPath('/services')} replace />;
  }

  const whatsappHref = `https://wa.me/97143402223?text=${encodeURIComponent(combo.whatsAppMessage)}`;
  const scopedLabel = getElectrifiedServiceLabel(combo.brandSlug, combo.serviceSlug, isArabic);
  const enquiryLabel = preliminary ? (isArabic ? 'استفسر عن إمكانية الفحص' : 'Discuss a preliminary assessment') : scopedLabel ? (isArabic ? `استفسر عن ${scopedLabel}` : `Request a ${combo.brandName} ${scopedLabel}`) : serviceEnquiryLabel(combo.serviceSlug, combo.brandName === 'Mercedes-Benz' ? 'Mercedes' : combo.brandName);
  const otherServices = preliminary ? [] : getServicesForBrand(combo.brandSlug).filter((s) => s.serviceSlug !== combo.serviceSlug);
  const relatedMercedesContent = combo.brandSlug === 'mercedes-benz-service-dubai'
    ? (isArabic ? MERCEDES_ARABIC_RELATED_CONTENT[combo.serviceSlug] : MERCEDES_RELATED_CONTENT[combo.serviceSlug]) ?? []
    : [];
  const mercedesServiceScope = combo.brandSlug === 'mercedes-benz-service-dubai' && !isArabic
    ? MERCEDES_SERVICE_SCOPE[combo.serviceSlug]
    : undefined;
  const relatedPorscheContent = combo.brandSlug === 'porsche-service-dubai'
    ? PORSCHE_RELATED_CONTENT[combo.serviceSlug] ?? [
        { label: 'Browse the Porsche Knowledge Centre', path: '/brands/porsche-service-dubai#porsche-knowledge-centre' },
        { label: 'Porsche 911 model guide', path: '/blog/porsche-911-service-dubai-guide' },
        { label: 'Porsche Macan model guide', path: '/porsche/macan' },
      ]
    : [];
  const relatedBmwContent = combo.brandSlug === 'bmw-service-dubai'
    ? [
        { label: 'BMW X5 service guide', path: '/brands/bmw-service-dubai/x5' },
        { label: combo.serviceSlug === 'transmission-repair' ? 'BMW M5 drivetrain guide' : 'BMW 3 Series service guide', path: combo.serviceSlug === 'transmission-repair' ? '/brands/bmw-service-dubai/m5' : '/brands/bmw-service-dubai/3-series' },
        { label: combo.serviceSlug === 'suspension-repair' ? 'BMW X6 chassis guide' : 'BMW M3 service guide', path: combo.serviceSlug === 'suspension-repair' ? '/brands/bmw-service-dubai/x6' : '/brands/bmw-service-dubai/m3' },
      ]
    : [];
  const relatedFerrariContent = combo.brandSlug === 'ferrari-service-dubai'
    ? FERRARI_RELATED_CONTENT[combo.serviceSlug] ?? [
        { label: 'Ferrari 296 model guide', path: '/brands/ferrari-service-dubai/296' },
        { label: 'Ferrari Purosangue model guide', path: '/brands/ferrari-service-dubai/purosangue' },
        { label: 'Ferrari maintenance guide for Dubai', path: FERRARI_MAINTENANCE_GUIDE_PATH },
      ]
    : [];
  const relatedRollsRoyceContent = combo.brandSlug === 'rolls-royce-service-dubai'
    ? [
        { label: 'Rolls-Royce service and repair hub', path: '/brands/rolls-royce-service-dubai' },
        { label: 'Rolls-Royce Ghost service guide', path: '/blog/rolls-royce-ghost-service-dubai-guide' },
        { label: 'How to compare Rolls-Royce workshops', path: '/blog/rolls-royce-best-workshop-dubai' },
      ]
    : [];
  const relatedAuthorityContent = relatedMercedesContent.length > 0
    ? relatedMercedesContent
    : relatedPorscheContent.length > 0
      ? relatedPorscheContent
      : relatedBmwContent.length > 0 ? relatedBmwContent
        : relatedFerrariContent.length > 0 ? relatedFerrariContent : relatedRollsRoyceContent;

  return (
    <div className="site-page min-h-screen bg-black text-off-white">
      <Header />
      <main data-l5-preliminary={preliminary ? 'true' : undefined} data-l5-electrified={electrifiedHeading ? 'true' : undefined}>

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 text-xs sm:text-sm text-gray-400">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link to="/" className="hover:text-burnt-orange">{isArabic ? 'الرئيسية' : 'Home'}</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link to="/brands" className="hover:text-burnt-orange">{isArabic ? 'العلامات' : 'Brands'}</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link to={`/brands/${combo.brandSlug}`} className="hover:text-burnt-orange">{combo.brandName}</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-off-white font-semibold">{combo.serviceName}</li>
        </ol>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#101113]">
        <div className="relative z-10 mx-auto max-w-[90rem] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="max-w-4xl">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-20 items-center justify-center overflow-hidden bg-white/[0.94] p-2 sm:h-16 sm:w-24">
                {brand.logo ? (
                  <img src={brand.logo} alt={`${combo.brandName} logo`} width="96" height="64" decoding="async" className="w-full h-full object-contain" />
                ) : (
                  <span className="text-2xl font-semibold text-burnt-orange">{combo.brandName.charAt(0)}</span>
                )}
              </div>
              <span className="home-kicker">
                {preliminary ? (isArabic ? 'مراجعة أولية قبل الحجز' : 'Preliminary vehicle review') : isArabic ? `متخصصون في ${combo.brandName}` : `${combo.brandName} Specialists`}
              </span>
            </div>
            <h1 className="mb-5 max-w-4xl text-[clamp(2.65rem,5vw,5.1rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
            {l5Copy?.heading ?? optimization?.heading ?? combo.h1}
            </h1>
            <p className="mb-8 max-w-2xl text-base leading-8 text-white/58 sm:text-lg">
              {fitted ? <>{l5Copy?.intro ?? combo.heroCopy}<span data-l5-fitment="true" className="mt-3 block">{fitted.notice}</span></> : l5Copy?.intro ?? combo.heroCopy}
            </p>
            {!preliminary && !isArabic && combo.serviceSlug === 'body-repair' && <p className="mb-7 max-w-2xl text-base leading-8 text-white/65">
              For shallow finish marks, start with <Link to="/services/car-polishing-dubai" className="text-burnt-orange underline">polishing and paint correction assessment</Link>. After any necessary repair, compare <Link to="/services/paint-protection-film" className="text-burnt-orange underline">paint protection film</Link> and <Link to="/services/ceramic-coating" className="text-burnt-orange underline">ceramic coating</Link>; paint condition and product requirements determine suitable timing.
            </p>}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <a
                href={whatsappHref}
                data-cta-placement="hero"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="w-5 h-5" />
                {isArabic ? 'راسلنا عبر واتساب' : enquiryLabel}
              </a>
              <a href="tel:+97143402223" data-cta-placement="hero" className="btn-secondary">
                <Phone className="w-5 h-5" />
                {isArabic && (repairContent || diagnosticAcContent) ? <>اتصل على <bdi dir="ltr">+971 4 340 2223</bdi></> : isArabic ? 'اتصل على +971 4 340 2223' : 'Call +971 4 340 2223'}
              </a>
            </div>
            <CtaAssurance className="mt-4" align="start" text={isArabic ? 'تواصل معنا لمناقشة السيارة وطلب موعد' : undefined} />
            {!isArabic && combo.brandSlug === 'mercedes-benz-service-dubai' && (
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-white/45">Independent Mercedes workshop in Al Quoz · Established 2002 · XENTRY/Star diagnosis where compatible</p>
            )}
          </div>
        </div>
      </section>

      <nav aria-label={isArabic ? 'في هذه الصفحة' : 'On this page'} className="border-b border-white/10 bg-black">
          <div className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-3 sm:px-6">
            {[
              ...(!preliminary ? [[isArabic ? 'الأعراض' : 'Symptoms', '#service-symptoms']] : []),
              ...(mercedesServiceScope || r1ServiceContent ? [[isArabic ? 'نطاق الفحص' : 'Scope', '#service-scope']] : []),
              ...(!preliminary ? [[isArabic ? 'خطوات الفحص' : 'Process', '#service-process']] : []),
              ...(relatedAuthorityContent.length && (!isArabic || combo.brandSlug === 'mercedes-benz-service-dubai') ? [[isArabic ? 'أدلة مرتبطة' : 'Guides', '#service-guides']] : []),
              [isArabic ? 'الأسئلة الشائعة' : 'FAQs', '#service-faqs'],
              [isArabic ? 'الحجز' : 'Book', '#service-booking'],
            ].map(([label, href]) => (
              <a key={href} href={href} className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-white/65 transition-colors hover:border-burnt-orange/50 hover:text-burnt-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange">
                {label}
              </a>
            ))}
          </div>
        </nav>
      {/* Symptoms */}
      {!preliminary && <section id="service-symptoms" className="scroll-mt-24 py-12 sm:py-16 bg-black border-t border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-4xl font-black mb-6 sm:mb-8">
            {isArabic ? <>متى تحجز <span className="text-burnt-orange">{combo.serviceName} {combo.brandName}</span>؟</> : <>When to Book <span className="text-burnt-orange">{combo.brandName} {combo.serviceName}</span></>}
          </h2>
          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {combo.symptoms.map((s, i) => (
              <div key={i} className="card-premium flex items-start gap-3 rounded-2xl p-4 sm:p-5">
                <CheckCircle2 className="w-5 h-5 text-burnt-orange flex-shrink-0 mt-0.5" />
                <span className="text-gray-300 text-sm sm:text-base leading-relaxed">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>}

      {r1ServiceContent && (
        <section id="service-scope" data-r1-service-scope className="scroll-mt-24 border-t border-white/5 bg-gradient-to-br from-charcoal/35 to-black py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <p className="eyebrow mb-4">{isArabic ? 'القوز الصناعية 3، دبي' : 'Al Quoz Industrial Area 3, Dubai'}</p>
            <h2 className="text-2xl font-black sm:text-4xl">{r1ServiceContent.scopeHeading}</h2>
            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              <article className="card-premium rounded-2xl p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-off-white">{r1ServiceContent.focusTitle}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-300">{r1ServiceContent.focus}</p>
              </article>
              <article className="card-premium rounded-2xl p-5 sm:p-6">
                <h3 className="text-lg font-semibold text-off-white">{isArabic ? 'الطراز والجيل والتجهيزات' : 'Model, generation and fitted systems'}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-300">{r1ServiceContent.modelNote}</p>
              </article>
            </div>
            {r11BodyContent && <figure className="mt-7 max-w-xl">
              <img src={r11BodyContent.image.src} alt={r11BodyContent.image.alt} width={r11BodyContent.image.width} height={r11BodyContent.image.height} loading="lazy" decoding="async" className="max-h-80 w-full rounded-2xl object-cover object-center" />
              <figcaption className="mt-3 text-sm leading-7 text-gray-400">{r11BodyContent.image.caption}</figcaption>
            </figure>}
            <nav aria-label={isArabic ? 'الخدمات والمعلومات المرتبطة' : 'Related services and owner information'} className="mt-6 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {r1ServiceContent.links.map(item => <Link key={item.path} to={item.path} className="inline-flex min-h-11 items-center text-sm font-semibold text-burnt-orange underline underline-offset-4">{item.label}</Link>)}
            </nav>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={whatsappHref} data-cta-placement="r1_service_scope" target="_blank" rel="noopener noreferrer" className="btn-primary justify-center">
                <MessageCircle className="h-5 w-5 shrink-0" />{isArabic ? 'ناقش الفحص عبر واتساب' : `Discuss ${combo.serviceName} on WhatsApp`}
              </a>
              <a href="tel:+97143402223" data-cta-placement="r1_service_scope" className="btn-secondary justify-center">
                <Phone className="h-5 w-5 shrink-0" />{isArabic ? <>اتصل بالورشة <bdi dir="ltr">+971 4 340 2223</bdi></> : 'Call the Al Quoz workshop'}
              </a>
            </div>
            <p data-r1-draft-note className="mt-4 text-sm leading-7 text-gray-400">{isArabic ? 'يفتح الرابط مسودة واتساب. أكمل التفاصيل وراجعها ثم اضغط إرسال ليستلم الفريق طلبك. يُؤكد نطاق الفحص والتكلفة والموعد بعد التواصل؛ فتح الرابط لا يحجز موعداً.' : 'The link opens a WhatsApp draft. Complete the details, review it and press Send for the team to receive your enquiry. Assessment scope, cost and appointment availability are confirmed after contact; opening the link does not book a visit.'}</p>
          </div>
        </section>
      )}

      {mercedesServiceScope && (
        <section id="service-scope" className="scroll-mt-24 border-t border-white/5 bg-gradient-to-br from-charcoal/35 to-black py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <p className="eyebrow mb-4">Vehicle-specific scope</p>
            <h2 className="text-2xl font-black sm:text-4xl">{mercedesServiceScope.heading}</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/60 sm:text-base">{mercedesServiceScope.intro}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {mercedesServiceScope.items.map((item) => {
                const content = (
                  <>
                    <h3 className="font-bold text-off-white group-hover:text-burnt-orange">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/55">{item.description}</p>
                    {item.path ? <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-burnt-orange">{item.linkLabel ?? 'Read the relevant guide'} <ArrowRight className="h-3.5 w-3.5" /></span> : null}
                  </>
                );
                return item.path ? (
                  <Link id={item.id} key={item.title} to={item.path} className="card-premium group scroll-mt-28 rounded-2xl p-5">{content}</Link>
                ) : (
                  <article id={item.id} key={item.title} className="card-premium group scroll-mt-28 rounded-2xl p-5">{content}</article>
                );
              })}
            </div>
            {mercedesServiceMedia ? (
              <figure className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-black">
                <img src={mercedesServiceMedia.src} alt={mercedesServiceMedia.alt} width={mercedesServiceMedia.width} height={mercedesServiceMedia.height} loading="lazy" decoding="async" className="max-h-[30rem] w-full object-cover" />
                <figcaption className="px-5 py-4 text-sm leading-relaxed text-white/50">{mercedesServiceMedia.caption}</figcaption>
              </figure>
            ) : null}
          </div>
        </section>
      )}

      {combo.brandSlug === 'mercedes-benz-service-dubai' && combo.serviceSlug === 'mechanical-repair' && !isArabic && (
        <figure className="mx-auto max-w-5xl px-4 pb-12 sm:px-6">
          <img src={mercedesEngineWorkshop} alt="Mercedes-AMG engine work at the Digi-Tec workshop" loading="lazy" className="max-h-[32rem] w-full rounded-2xl object-cover" />
          <figcaption className="mt-3 text-sm text-white/60">Mercedes-AMG engine work photographed at Digi-Tec. The assessment and repair scope for your engine are confirmed separately.</figcaption>
        </figure>
      )}

      {!isArabic && combo.serviceSlug === 'oil-change' && ['mercedes-benz-service-dubai', 'bmw-service-dubai', 'porsche-service-dubai', 'lamborghini-service-dubai', 'ferrari-service-dubai', 'mclaren-service-dubai', 'rolls-royce-service-dubai', 'bentley-service-dubai'].includes(combo.brandSlug) && (
        <div className="border-t border-white/10 bg-charcoal/20 py-6"><p className="mx-auto max-w-5xl px-4 text-base leading-8 text-gray-300 sm:px-6">For general scope, quote factors and the difference from a full service, see our <Link to="/services/oil-change-dubai" className="text-burnt-orange underline underline-offset-4">car oil and filter change in Dubai</Link> guide. The oil specification and procedure for your {combo.brandName} remain specific to its engine.</p></div>
      )}

      {!isArabic && combo.serviceSlug === 'suspension-repair' && ['mercedes-benz-service-dubai', 'bmw-service-dubai', 'porsche-service-dubai', 'audi-service-dubai', 'range-rover-service-dubai', 'bentley-service-dubai'].includes(combo.brandSlug) && (
        <div className="border-t border-white/10 bg-charcoal/20 py-6"><p className="mx-auto max-w-5xl px-4 text-base leading-8 text-gray-300 sm:px-6">For help describing noises, ride-height changes or warnings, see our <Link to="/services/suspension-repair-dubai" className="text-burnt-orange underline underline-offset-4">car suspension inspection and repair in Dubai</Link> guide. Your {combo.brandName}’s fitted system determines the relevant diagnostic and repair procedure.</p></div>
      )}

      {combo.brandSlug === 'porsche-service-dubai' && <PorscheServiceDetails service={combo.serviceSlug} isArabic={isArabic} whatsappHref={whatsappHref} />}

      {/* Models */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-charcoal/40 to-black">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-4xl font-black mb-3">
            {isArabic ? <>طرازات {combo.brandName} والأنظمة المركبة</> : <>{combo.brandName} models and fitted systems</>}
          </h2>
          <p className="text-gray-400 text-sm sm:text-base mb-6 sm:mb-8">
            {isArabic ? `يتم تأكيد نطاق الخدمة حسب طراز ${combo.brandName} والنظام المركب قبل الحجز.` : `Workshop scope, compatible functions and parts are confirmed for the exact ${combo.brandName} model before booking.`}
          </p>
          {combo.models.length > 0 && <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {combo.models.map((m) => {
              const modelPath = combo.brandSlug === 'porsche-service-dubai'
                ? porscheModelChipPath(m, isArabic)
                : combo.brandSlug === 'mercedes-benz-service-dubai' && !isArabic ? MERCEDES_MODEL_PATHS[m] : undefined;
              return modelPath ? (
                <Link key={m} to={modelPath} className="card-premium group rounded-2xl p-3 text-center sm:p-4">
                  <span className="text-xs font-semibold text-off-white group-hover:text-burnt-orange sm:text-sm">{m}</span>
                </Link>
              ) : (
                <div key={m} className="card-premium rounded-2xl p-3 text-center sm:p-4">
                  <span className="text-xs font-semibold text-off-white sm:text-sm">{m}</span>
                </div>
              );
            })}
          </div>}
        </div>
      </section>

      {/* Process */}
      {!preliminary && <section id="service-process" className="scroll-mt-24 py-12 sm:py-16 bg-black border-t border-white/5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-4xl font-black mb-6 sm:mb-10">
            {isArabic ? <>خطوات <span className="text-burnt-orange">{combo.serviceName}</span></> : <>Our <span className="text-burnt-orange">{combo.serviceName}</span> Process</>}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {combo.processSteps.map((step, i) => (
              <div key={i} className="card-premium rounded-2xl p-5 sm:p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-8 h-8 rounded-full bg-burnt-orange text-black font-black flex items-center justify-center text-sm">{i + 1}</span>
                  <h3 className="text-base sm:text-lg font-bold text-off-white">{step.title}</h3>
                </div>
                <p className="text-gray-400 text-sm sm:text-base leading-relaxed pl-11">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>}

      {/* Parts */}
      {!isArabic && combo.brandSlug === 'bentley-service-dubai' && combo.serviceSlug === 'electrical-repair' && <BentleyCameraSection />}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-charcoal/40 to-black border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex items-start gap-4">
            <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 text-burnt-orange flex-shrink-0" />
            <div>
              <h2 className="text-xl sm:text-3xl font-black mb-3">
                {isArabic ? <>خيارات قطع <span className="text-burnt-orange">{combo.brandName}</span> موثقة</> : combo.brandSlug === 'mercedes-benz-service-dubai' && combo.serviceSlug === 'engine-diagnostics' ? <>Diagnostic findings and <span className="text-burnt-orange">module compatibility</span></> : combo.brandSlug === 'mercedes-benz-service-dubai' && combo.serviceSlug === 'oil-change' ? <>What your <span className="text-burnt-orange">oil-service quote</span> includes</> : <><span className="text-burnt-orange">{combo.brandName}</span> Parts Options, Documented</>}
              </h2>
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">{combo.partsCopy}</p>
              {!isArabic && ['mercedes-benz-service-dubai', 'bmw-service-dubai', 'porsche-service-dubai', 'aston-martin-service-dubai', 'mclaren-service-dubai'].includes(combo.brandSlug) && (
                <a href={whatsappHref} data-cta-placement="service_scope" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-burnt-orange hover:underline">
                  {enquiryLabel}<ArrowRight className="h-4 w-4 shrink-0" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {relatedAuthorityContent.length > 0 && (!isArabic || combo.brandSlug === 'mercedes-benz-service-dubai') && (
        <section id="service-guides" className="scroll-mt-24 border-t border-white/5 bg-charcoal/15 py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <p className="eyebrow mb-4">{isArabic ? 'أدلة وخدمات مرتبطة' : 'Model and owner guides'}</p>
            <h2 className="text-2xl font-black sm:text-4xl">{isArabic ? `معلومات مرتبطة بخدمة ${combo.serviceName}` : combo.brandSlug === 'mercedes-benz-service-dubai' && combo.serviceSlug === 'oil-change' ? 'Choose the correct Mercedes maintenance scope' : combo.brandSlug === 'mercedes-benz-service-dubai' && combo.serviceSlug === 'engine-diagnostics' ? 'Continue with the relevant Mercedes diagnostic path' : combo.brandSlug === 'mercedes-benz-service-dubai' && combo.serviceSlug === 'suspension-repair' ? 'Compare the warning with the likely test path' : 'Understand the symptom before the repair'}</h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-white/55">{isArabic ? 'تساعد هذه الأدلة في توضيح الأعراض أو بيانات الطراز ونطاق العمل عند التواصل مع الورشة.' : 'Explore the relevant symptom, model or service scope to help describe the concern when you contact the workshop.'}</p>
            <ul className="mt-7 grid gap-4 sm:grid-cols-3">
              {relatedAuthorityContent.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="card-premium group flex h-full items-center justify-between gap-3 rounded-xl p-4 text-sm font-semibold text-white/70 hover:text-burnt-orange">
                    <span>{item.label}</span><ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section id="service-faqs" className="scroll-mt-24 py-12 sm:py-16 bg-black border-t border-white/5">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-4xl font-black text-center mb-8 sm:mb-10">
            {combo.brandName} {combo.serviceName} <span className="text-burnt-orange">{isArabic ? 'الأسئلة الشائعة' : 'FAQs'}</span>
          </h2>
          <Accordion type="single" collapsible className="space-y-3">
            {combo.faqs.map((f, i) => (
              <AccordionItem key={i} value={`q-${i}`} className="bg-white/[0.03] border border-white/10 rounded-2xl px-5 sm:px-6 data-[state=open]:border-burnt-orange/40">
                <AccordionTrigger className="text-left text-off-white font-semibold text-base sm:text-lg hover:no-underline py-5">
                  {f.question}
                </AccordionTrigger>
                <AccordionContent forceMount className="text-gray-300 text-sm sm:text-base leading-relaxed pb-5">
                  {f.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Cross-links: other services for this brand */}
      {!isArabic && combo.brandSlug === 'volkswagen-service-dubai' && combo.serviceSlug === 'engine-diagnostics' && (
        <section className="border-t border-white/10 bg-black py-8">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="text-xl font-semibold">When a gearbox warning needs repair</h2>
            <p className="mt-3 leading-relaxed text-gray-300">ODIS-supported information can guide a gearbox investigation, but diagnosis and a confirmed repair are different tasks. If inspection points to the fitted DSG or another transmission, review the proposed service or repair scope.</p>
            <Link to="/services/transmission-repair-dubai" className="mt-4 inline-block text-burnt-orange underline">Transmission and DSG assessment</Link>
          </div>
        </section>
      )}
      {!isArabic && combo.brandSlug === 'rox-service-dubai' && combo.serviceSlug === 'soft-close-door-installation' && (
        <section className="border-t border-white/10 bg-black py-8">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <h2 className="text-xl font-semibold">Already fitted, but no longer pulling closed?</h2>
            <p className="mt-3 leading-relaxed text-gray-300">That is a fault-inspection task. The cross-brand soft-close service checks the latch, actuator, wiring and door alignment before a repair is proposed. Installation here starts with ROX 01 compatibility and component availability.</p>
            <Link to="/services/soft-close-door-repair-dubai" className="mt-4 inline-block text-burnt-orange underline">Soft-close door fault inspection</Link>
          </div>
        </section>
      )}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-charcoal/40 to-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <Wrench className="w-6 h-6 sm:w-8 sm:h-8 text-burnt-orange" />
            <h2 className="text-2xl sm:text-4xl font-black">
              {preliminary ? (isArabic ? 'الصفحة الرئيسية للعلامة' : 'Brand overview') : isArabic ? <>المزيد من خدمات <span className="text-burnt-orange">{combo.brandName}</span></> : <>More <span className="text-burnt-orange">{combo.brandName}</span> Services</>}
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {otherServices.map((s) => (
              <Link
                key={s.serviceSlug}
                to={combo.brandSlug === 'mercedes-benz-service-dubai'
                  ? MERCEDES_SERVICE_PATHS[s.serviceSlug] ?? `/brands/${combo.brandSlug}/${s.serviceSlug}`
                  : `/brands/${combo.brandSlug}/${s.serviceSlug}`}
                className="card-premium group flex flex-col justify-between rounded-2xl p-4 sm:p-5 transition-all duration-300"
              >
                <span className="text-off-white font-bold text-sm sm:text-base leading-tight group-hover:text-burnt-orange">
                  {combo.brandName} {getElectrifiedServiceLabel(combo.brandSlug, s.serviceSlug, isArabic) ?? (isArabic ? serviceNamesArabic[s.serviceSlug] ?? s.label : s.label)}
                </span>
                <ArrowRight className={`w-4 h-4 text-burnt-orange mt-3 ${isArabic ? 'rotate-180' : ''}`} />
              </Link>
            ))}
            <Link
              to={`/brands/${combo.brandSlug}`}
              className="group flex flex-col justify-between bg-burnt-orange/10 border border-burnt-orange/30 hover:bg-burnt-orange/20 rounded-2xl p-4 sm:p-5 transition-all duration-300"
            >
              <span className="text-off-white font-bold text-sm sm:text-base leading-tight">
                {preliminary ? combo.brandName : isArabic ? `جميع خدمات ${combo.brandName}` : `All ${combo.brandName} Services`}
              </span>
              <ArrowRight className={`w-4 h-4 text-burnt-orange mt-3 ${isArabic ? 'rotate-180' : ''}`} />
            </Link>
          </div>
        </div>
      </section>

      {!isArabic && combo.brandSlug === 'mercedes-benz-service-dubai' && getMercedesCaseStudiesForPath(url.slice(SITE_URL.length)).length > 0 && <div className="mx-auto max-w-5xl px-5 py-10 sm:px-6"><MercedesCaseStudyLinks path={url.slice(SITE_URL.length)} /></div>}
      <div id="service-booking" className="scroll-mt-24">
        {ecuElectronicsContent && <div className="mx-auto max-w-5xl px-4 pt-12 sm:px-6"><EcuElectronicsEnquiryPanel content={ecuElectronicsContent} isArabic={isArabic} /></div>}
        {diagnosticAcMode ? <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16"><DiagnosticAcEnquiryPanel mode={diagnosticAcMode} isArabic={isArabic} whatsappHref={whatsappHref} brandSlug={brandSlug} /></div> : repairContent ? <RepairEnquiryPanel content={repairContent} isArabic={isArabic} whatsappHref={whatsappHref} /> : <FinalCTA
          title={preliminary ? (isArabic ? 'أرسل تفاصيل السيارة قبل زيارة الورشة' : 'Discuss the vehicle before arranging a visit') : `${combo.brandName} ${combo.serviceName}: discuss the next step`}
          description={preliminary ? combo.heroCopy : combo.brandSlug === 'mercedes-benz-service-dubai' && combo.serviceSlug === 'engine-diagnostics'
            ? 'Send the model, year, VIN, exact warning or symptom, when it occurs and any coding or programming request. We will confirm the appropriate first diagnostic stage and available access.'
            : combo.brandSlug === 'mercedes-benz-service-dubai' && combo.serviceSlug === 'oil-change'
              ? 'Send the model, year, VIN, mileage, ASSYST message and any oil warning or leak. We will confirm the oil approval, itemized scope and appointment availability.'
              : combo.brandSlug === 'mercedes-benz-service-dubai' && combo.serviceSlug === 'suspension-repair'
                ? 'Send the model, year, VIN, mileage, exact warning, which corner drops and when. We will confirm the appropriate suspension inspection and appointment availability.'
                : !isArabic && combo.brandSlug === 'mercedes-benz-service-dubai' && combo.serviceSlug === 'body-repair'
                  ? 'Send your model and year, which panels are damaged, any known previous repair and any sensor warning. Attach clear photos for the initial discussion; the final scope and price follow inspection.'
                  : 'Share the model, year, mileage and the concern you want checked. The workshop can confirm the appropriate assessment, scope and appointment availability.'}
          label={enquiryLabel}
          href={whatsappHref}
        />}
      </div>
        {l5Copy ? <ServiceOptimizationContent copy={{ ...l5Copy, intro: undefined }} standalone brandService /> : <ServiceOptimizationContent copy={optimization} standalone />}
      </main>
      <Footer />
    </div>
  );
};

export default function BrandServicePage(props: BrandServicePageProps) {
  const { englishPath } = useLocale();
  const { brandSlug, serviceSlug } = useParams<{ brandSlug: string; serviceSlug: string }>();
  const path = englishPath.replace(/\/$/, '');
  // Only the existing Mercedes service owners and the ROX installation may opt in.
  const serviceId = props.brandSlugOverride === 'mercedes-benz-service-dubai' && path.startsWith('/services/mercedes-')
    ? path.slice('/services/'.length)
    : path === '/brands/rox-service-dubai/soft-close-door-installation' ? 'soft-close-door-installation' : undefined;
  if (!serviceId) {
    return (
      <BrandServiceEditorialBoundary brandSlug={brandSlug} serviceSlug={serviceSlug}>
        {copy => <BrandServicePageContent {...props} l5Copy={copy} />}
      </BrandServiceEditorialBoundary>
    );
  }
  return <ServiceEditorialBoundary id={serviceId}>{optimization => <BrandServicePageContent {...props} optimization={optimization} />}</ServiceEditorialBoundary>;
}
