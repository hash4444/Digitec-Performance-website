import type { Powertrain } from './policy';

export type VehicleSystemCategory = 'engine' | 'cooling' | 'transmission' | 'drivetrain'
  | 'suspension' | 'steering' | 'brakes' | 'exhaust' | 'electrical' | 'infotainment'
  | 'fuel' | 'climate' | 'comfort' | 'maintenance' | 'tyres' | 'body' | 'performance';

type Terms = {
  id: string;
  nameEn: string;
  nameAr: string;
  aliases: readonly string[];
  category: VehicleSystemCategory;
  servicePaths: readonly string[];
  evidence: readonly string[];
  arabicReview: 'native-review-pending';
};

export interface ComponentRecord extends Terms {
  diagnosticRelationship: string;
  vehicleConfiguration: string;
  capability: 'pending-workshop-validation';
}

export interface SymptomRecord extends Terms {
  componentIds: readonly string[];
  diagnosticServicePaths: readonly string[];
  educationalPaths: readonly string[];
  diagnosticUncertainty: string;
  urgency: 'assessment' | 'prioritize-safety-assessment';
}

export interface ManufacturerFitment {
  brandId: string;
  model: string;
  generation?: string;
  years?: { from: number; to: number };
  powertrain?: Exclude<Powertrain, 'unknown'>;
  scope: string;
  source: string;
}

export interface ManufacturerSystemRecord extends Terms {
  brandIds: readonly string[];
  componentIds: readonly string[];
  symptomIds: readonly string[];
  commercialPaths: readonly string[];
  educationalPaths: readonly string[];
  fitments: readonly ManufacturerFitment[];
  diagnosticRequirements: string;
  technicalEvidence: 'manufacturer-reference' | 'existing-editorial-reference' | 'research-pending';
  capability: 'pending-workshop-validation';
}

const mechanical = '/services/mechanical-repair-dubai';
const transmission = '/services/transmission-repair-dubai';
const suspension = '/services/suspension-repair-dubai';
const steering = '/services/steering-repair-dubai';
const brakes = '/services/brake-repair-dubai';
const exhaust = '/services/exhaust-repair-dubai';
const diagnostics = '/services/car-diagnostics-dubai';
const electrical = '/services/auto-electrical-repair-dubai';
const headUnit = '/services/head-unit-repair-dubai';
const cue = '/services/cadillac-cue-screen-repair-dubai';
const fuel = '/services/fuel-system-repair-dubai';
const ac = '/services/car-ac-repair-dubai';
const softClose = '/services/soft-close-door-repair-dubai';
const battery = '/services/battery-replacement-dubai';
const oil = '/services/oil-change-dubai';
const tyres = '/services/tire-repair-dubai';
const body = '/services/car-body-repair-dubai';
const mercedesDiagnostics = '/services/mercedes-diagnostics-dubai';
const mercedesSuspension = '/services/mercedes-suspension-repair-dubai';
const mercedesTransmission = '/services/mercedes-transmission-repair-dubai';
const porscheHub = '/brands/porsche-service-dubai';

function component(id: string, nameEn: string, nameAr: string, category: VehicleSystemCategory,
  servicePaths: readonly string[], aliases: readonly string[] = [],
  vehicleConfiguration = 'Confirm VIN, fitted system and the exact part before assessing applicability.'): ComponentRecord {
  return { id, nameEn, nameAr, aliases, category, servicePaths, vehicleConfiguration, evidence: servicePaths,
    arabicReview: 'native-review-pending', capability: 'pending-workshop-validation',
    diagnosticRelationship: 'Possible inspection target. Confirm the cause and supported operation before repair, replacement or programming.' };
}

export const components: readonly ComponentRecord[] = [
  component('engine-control-unit', 'Engine control unit', 'كمبيوتر المحرك', 'electrical', [diagnostics, electrical], ['ECU', 'ECM', 'وحدة تحكم المحرك']),
  component('transmission-control-unit', 'Transmission control unit', 'كمبيوتر القير', 'transmission', [transmission, diagnostics], ['TCU', 'TCM', 'وحدة تحكم ناقل الحركة']),
  component('transmission-mechatronics', 'Transmission mechatronics', 'ميكاترونيك القير', 'transmission', [transmission], ['mechatronic unit', 'ميكاترونيك الجير'], 'Verify the gearbox code and hydraulic/electronic control layout.'),
  component('torque-converter', 'Torque converter', 'محول عزم ناقل الحركة', 'transmission', [transmission], ['torque converter clutch', 'طنجرة القير'], 'Requires a torque-converter transmission.'),
  component('clutch-pack', 'Clutch or clutch pack', 'كلتش القير', 'transmission', [transmission], ['dual clutch', 'دبل كلتش'], 'Verify wet, dry, manual or automatic clutch design from the gearbox code.'),
  component('transmission-valve-body', 'Transmission valve body', 'بلوف القير', 'transmission', [transmission], ['hydraulic valve block', 'valve body']),
  component('transfer-case', 'Transfer case', 'علبة التحويل', 'drivetrain', [mechanical, transmission], ['transfer box', 'دبل الدفع الرباعي'], 'Four-wheel or all-wheel drive alone does not establish transfer case type.'),
  component('differential', 'Differential', 'الدفرنس', 'drivetrain', [mechanical], ['final drive', 'ناقل الحركة النهائي']),
  component('cv-joint', 'Constant velocity joint', 'رأس عكس السيارة', 'drivetrain', [mechanical], ['CV joint', 'CV axle']),
  component('turbocharger', 'Turbocharger', 'التيربو', 'engine', [mechanical], ['turbo', 'شاحن توربيني'], 'Fitted turbocharged combustion engine only.'),
  component('timing-chain', 'Timing chain', 'سلسلة التايمن', 'engine', [mechanical], ['timing chain tensioner', 'جنزير المحرك'], 'Verify the engine uses a chain and confirm engine code.'),
  component('camshaft-timing-adjuster', 'Variable camshaft timing adjuster', 'مغير توقيت عمود الكامات', 'engine', [mechanical, diagnostics], ['camshaft phaser', 'VVT adjuster', 'مغير توقيت الكامات']),
  component('valve-lift-actuator', 'Variable valve lift actuator', 'مشغل رفع صمامات المحرك', 'engine', [mechanical, diagnostics], ['valve lift motor', 'variable lift actuator']),
  component('engine-mount', 'Engine mount', 'كرسي المكينة', 'engine', [mechanical], ['motor mount', 'قاعدة المحرك']),
  component('head-gasket', 'Cylinder head gasket', 'وجه رأس المحرك', 'engine', [mechanical], ['head gasket', 'وجه رأس المكينة']),
  component('spark-plug', 'Spark plug', 'بوجي', 'engine', [mechanical], ['spark plugs', 'شمعات الاحتراق'], 'Spark-ignition engine only.'),
  component('ignition-coil', 'Ignition coil', 'كويل الإشعال', 'engine', [mechanical, diagnostics], ['coil pack', 'كويل المكينة'], 'Spark-ignition engine only.'),
  component('engine-oil-seal', 'Engine oil seal or gasket', 'صوفة أو جلدة زيت المكينة', 'engine', [mechanical, oil], ['oil seal', 'engine gasket']),
  component('water-pump', 'Coolant pump', 'طرمبة ماء المحرك', 'cooling', [mechanical], ['water pump', 'مضخة ماء']),
  component('radiator', 'Radiator', 'رديتر', 'cooling', [mechanical], ['coolant radiator', 'مبرد المحرك']),
  component('thermostat', 'Coolant thermostat', 'ثرموستات التبريد', 'cooling', [mechanical], ['temperature regulator', 'بلف الحرارة']),
  component('cooling-fan', 'Radiator fan', 'مروحة الرديتر', 'cooling', [mechanical, electrical], ['fan assembly', 'cooling fan']),
  component('air-suspension-compressor', 'Air suspension compressor', 'كمبروسر التعليق الهوائي', 'suspension', [suspension], ['air suspension pump', 'طرمبة التعليق الهوائي'], 'Fitted pneumatic suspension only.'),
  component('air-spring', 'Suspension air spring', 'بالون التعليق الهوائي', 'suspension', [suspension], ['air strut', 'air bag suspension', 'مساعد هوائي'], 'Confirm whether the air spring and damper are separate parts.'),
  component('shock-absorber', 'Shock absorber', 'مساعد التعليق', 'suspension', [suspension], ['damper', 'strut', 'ممتص صدمات']),
  component('control-arm', 'Suspension control arm', 'ذراع التعليق', 'suspension', [suspension], ['wishbone', 'مقص السيارة']),
  component('suspension-bush', 'Suspension bush', 'جلدة التعليق', 'suspension', [suspension], ['bushing', 'control arm bush', 'جلدة المقص']),
  component('ride-height-sensor', 'Ride height sensor', 'حساس ارتفاع السيارة', 'suspension', [suspension, diagnostics], ['self-levelling sensor', 'level sensor']),
  component('suspension-valve-block', 'Air suspension valve block', 'بلوف التعليق الهوائي', 'suspension', [suspension], ['air valve manifold', 'air distribution valve']),
  component('active-roll-actuator', 'Active anti-roll actuator', 'مشغل مانع الانقلاب النشط', 'suspension', [suspension], ['active stabilizer', 'roll control actuator']),
  component('front-lift-actuator', 'Front suspension lift actuator', 'مشغل رفع مقدمة السيارة', 'suspension', [suspension], ['front lift hydraulic actuator', 'front axle lift unit'], 'Requires fitted front-axle height lift. Verify the hydraulic or electric implementation.'),
  component('ball-joint', 'Suspension ball joint', 'مفصل كروي للتعليق', 'suspension', [suspension, steering], ['balljoint', 'مفصل المقص']),
  component('steering-rack', 'Steering rack', 'علبة الدركسون', 'steering', [steering], ['rack and pinion', 'مسطرة الدركسون']),
  component('eps-module', 'Electric power steering module', 'وحدة الدركسون الكهربائي', 'steering', [steering, diagnostics], ['EPS', 'EPS motor']),
  component('rear-steering-actuator', 'Rear-wheel steering actuator', 'مشغل توجيه المحور الخلفي', 'steering', [steering, diagnostics], ['rear axle steering motor', 'rear steer actuator']),
  component('power-steering-pump', 'Power steering pump', 'طرمبة الدركسون', 'steering', [steering], ['steering hydraulic pump'], 'Hydraulically assisted system only.'),
  component('brake-pad', 'Brake pad', 'فحمات الفرامل', 'brakes', [brakes], ['brake pads', 'سفايف الفرامل']),
  component('brake-disc', 'Brake disc', 'هوب الفرامل', 'brakes', [brakes], ['brake rotor', 'أقراص الفرامل']),
  component('brake-caliper', 'Brake caliper', 'كليبر الفرامل', 'brakes', [brakes], ['brake calliper', 'ملقط الفرامل']),
  component('master-cylinder', 'Brake master cylinder', 'ماستر الفرامل', 'brakes', [brakes], ['brake master pump', 'طرمبة الفرامل الرئيسية']),
  component('abs-module', 'ABS module', 'وحدة ABS', 'brakes', [brakes, diagnostics], ['ABS pump', 'ABS control unit', 'كمبيوتر مانع الانغلاق']),
  component('wheel-speed-sensor', 'Wheel speed sensor', 'حساس سرعة العجلة', 'brakes', [brakes, diagnostics], ['ABS sensor', 'حساس ABS']),
  component('epb-actuator', 'Electronic parking brake actuator', 'مشغل فرامل اليد الإلكترونية', 'brakes', [brakes], ['EPB motor', 'موتور الهاند بريك'], 'Requires fitted electronic parking brake; distinguish cable and motor systems.'),
  component('parking-brake-cable', 'Parking brake cable', 'سلك الهاند بريك', 'brakes', [brakes], ['handbrake cable', 'كيبل فرامل اليد'], 'Requires a cable-actuated design.'),
  component('catalytic-converter', 'Catalytic converter', 'دبة البيئة', 'exhaust', [exhaust, diagnostics], ['catalyst', 'كتلايزر'], 'Fitted combustion-engine exhaust system only.'),
  component('diesel-particulate-filter', 'Diesel particulate filter', 'فلتر جسيمات الديزل', 'exhaust', [exhaust, diagnostics], ['DPF', 'فلتر DPF'], 'Requires an equipped diesel application; diagnostic workflow only.'),
  component('oxygen-sensor', 'Oxygen sensor', 'حساس الأكسجين', 'exhaust', [exhaust, diagnostics], ['lambda sensor', 'O2 sensor', 'حساس الشكمان']),
  component('exhaust-valve', 'Exhaust flap valve', 'بلف الشكمان', 'exhaust', [exhaust], ['exhaust actuator', 'exhaust flap'], 'Confirm a valved exhaust is fitted; distinct from cylinder-head exhaust valves.'),
  component('muffler', 'Muffler', 'علبة الشكمان', 'exhaust', [exhaust], ['silencer', 'كاتم الصوت']),
  component('exhaust-flex-pipe', 'Exhaust flex pipe', 'وصلة الشكمان المرنة', 'exhaust', [exhaust], ['flex joint', 'flex section']),
  component('alternator', 'Alternator', 'دينمو الشحن', 'electrical', [electrical, diagnostics], ['charging alternator', 'مولد السيارة'], 'Confirm conventional charging architecture before test or replacement.'),
  component('starter-motor', 'Starter motor', 'سلف السيارة', 'electrical', [electrical, diagnostics], ['starter', 'مارش', 'بادئ الحركة'], 'Confirm separate starter versus an integrated hybrid starting system.'),
  component('wiring-harness', 'Wiring harness', 'ضفيرة الأسلاك', 'electrical', [electrical, diagnostics], ['loom', 'ضفيرة السيارة']),
  component('network-gateway', 'Vehicle network gateway', 'وحدة بوابة الشبكة', 'electrical', [electrical, diagnostics], ['CAN gateway', 'CAN bus']),
  component('low-voltage-battery', 'Low-voltage auxiliary battery', 'بطارية الجهد المنخفض', 'electrical', [battery, diagnostics], ['12V battery', 'auxiliary battery', 'بطارية مساعدة'], 'Verify vehicle architecture and nominal voltage, including 12 V and later designs.'),
  component('battery-management-module', 'Battery management module', 'وحدة إدارة البطارية', 'electrical', [diagnostics], ['BMS', 'battery monitoring module'], 'Identify low- versus high-voltage scope. High-voltage service capability is unconfirmed.'),
  component('electric-drive-unit', 'Electric drive unit', 'وحدة الدفع الكهربائية', 'drivetrain', [diagnostics], ['traction motor drive unit', 'وحدة المحرك الكهربائي'], 'EV or electrified architecture only; no traction-system repair capability is inferred.'),
  component('head-unit', 'Infotainment head unit', 'الوحدة الرئيسية للشاشة', 'infotainment', [headUnit], ['head unit', 'radio unit', 'وحدة المسجل']),
  component('touchscreen-digitizer', 'Touchscreen digitizer', 'طبقة اللمس في الشاشة', 'infotainment', [cue, headUnit], ['touch panel', 'touch layer', 'ديجيتايزر']),
  component('infotainment-display', 'Infotainment display', 'شاشة السيارة', 'infotainment', [headUnit, cue], ['LCD display', 'شاشة الملاحة']),
  component('audio-amplifier', 'Audio amplifier', 'مضخم صوت السيارة', 'infotainment', [headUnit], ['car amp', 'أمبليفاير']),
  component('vehicle-speaker', 'Vehicle speaker', 'سماعة السيارة', 'infotainment', [headUnit], ['car speaker', 'سماعات السيارة']),
  component('reverse-camera', 'Reverse camera', 'كاميرا الرجوع', 'infotainment', [headUnit, electrical], ['backup camera', 'كاميرا خلفية']),
  component('fuel-injector', 'Fuel injector', 'بخاخ الوقود', 'fuel', [fuel, diagnostics], ['injector', 'رشاش البنزين', 'رشاش الديزل']),
  component('fuel-pump', 'Fuel supply pump', 'طرمبة البنزين', 'fuel', [fuel], ['in-tank fuel pump', 'مضخة الوقود']),
  component('high-pressure-fuel-pump', 'High-pressure fuel pump', 'طرمبة الوقود ضغط عالي', 'fuel', [fuel], ['HPFP', 'high pressure pump']),
  component('fuel-line', 'Fuel line', 'لي الوقود', 'fuel', [fuel], ['fuel hose', 'fuel rail line', 'خط الوقود']),
  component('fuel-pressure-sensor', 'Fuel pressure sensor', 'حساس ضغط الوقود', 'fuel', [fuel, diagnostics], ['fuel rail pressure sensor', 'حساس ضغط البنزين']),
  component('ac-compressor', 'Air conditioning compressor', 'كمبروسر المكيف', 'climate', [ac], ['A/C compressor', 'ضاغط المكيف'], 'Confirm belt-driven versus electrically powered compressor and approved scope.'),
  component('ac-condenser', 'Air conditioning condenser', 'رديتر المكيف', 'climate', [ac], ['A/C condenser', 'مكثف المكيف']),
  component('ac-evaporator', 'Air conditioning evaporator', 'ثلاجة المكيف', 'climate', [ac], ['A/C evaporator', 'مبخر المكيف']),
  component('blower-motor', 'Cabin blower motor', 'مروحة المكيف الداخلية', 'climate', [ac], ['blower fan', 'مروحة هواء المكيف']),
  component('blend-door-actuator', 'HVAC blend door actuator', 'محرك بوابة هواء المكيف', 'climate', [ac], ['blend motor', 'موتور توزيع هواء المكيف']),
  component('cabin-filter', 'Cabin pollen filter', 'فلتر المكيف', 'maintenance', [ac], ['cabin air filter', 'فلتر هواء المقصورة']),
  component('comfort-control-module', 'Comfort control module', 'كمبيوتر أنظمة الراحة', 'comfort', [electrical, softClose], ['body comfort module', 'BCM', 'وحدة تحكم الراحة']),
  component('door-actuator', 'Door lock or soft-close actuator', 'مشغل قفل الباب أو السحب', 'comfort', [softClose, electrical], ['door latch motor', 'سنتر لوك', 'موتور شفط الباب']),
  component('window-regulator', 'Power window regulator', 'رافعة زجاج الباب', 'comfort', [electrical], ['window motor', 'مكينة زجاج الباب']),
  component('seat-control-module', 'Seat electronics module', 'وحدة تحكم المقعد', 'comfort', [electrical], ['seat controller', 'كمبيوتر الكرسي']),
  component('tyre', 'Tyre', 'إطار السيارة', 'tyres', [tyres], ['tire', 'كفر', 'تاير']),
  component('wheel', 'Wheel and rim', 'جنط السيارة', 'tyres', [tyres, steering], ['rim', 'alloy wheel', 'رنج']),
  component('tpms-sensor', 'Tyre pressure sensor', 'حساس ضغط الإطار', 'tyres', [tyres, diagnostics], ['TPMS', 'حساس ضغط الكفر']),
  component('body-panel', 'Body panel', 'لوح هيكل السيارة', 'body', [body], ['bumper', 'fender', 'رفرف', 'صدام']),
  component('aero-flap-actuator', 'Active aerodynamic flap actuator', 'مشغل الرفرف الهوائي النشط', 'performance', [diagnostics], ['active aero actuator', 'aero flap motor'], 'Applicability and procedure require the actual active-airflow control hardware.'),
];

const mercedesProblem = (slug: string) => `/mercedes/problems/${slug}`;
const porscheProblem = (slug: string) => `/porsche/problems/${slug}`;

function symptom(id: string, nameEn: string, nameAr: string, category: VehicleSystemCategory,
  servicePaths: readonly string[], componentIds: readonly string[], aliases: readonly string[],
  educationalPaths: readonly string[] = [],
  urgency: SymptomRecord['urgency'] = 'assessment'): SymptomRecord {
  return { id, nameEn, nameAr, aliases, category, servicePaths, componentIds, educationalPaths, urgency,
    diagnosticServicePaths: [diagnostics], evidence: [...educationalPaths, ...servicePaths],
    arabicReview: 'native-review-pending',
    diagnosticUncertainty: 'Possible system or component associations only. Identify the vehicle, fitted equipment and test evidence before attributing the fault.' };
}

export const symptoms: readonly SymptomRecord[] = [
  symptom('wont-start', 'Car will not start', 'السيارة ما تشتغل', 'engine', [mechanical, electrical],
    ['starter-motor', 'low-voltage-battery', 'fuel-pump', 'ignition-coil'], ['car won’t start', 'no start', 'no crank', 'المكينة ما تدور'],
    [mercedesProblem('wont-start'), porscheProblem('wont-start')]),
  symptom('engine-knocking', 'Engine knocking', 'طقطقة في المكينة', 'engine', [mechanical],
    ['timing-chain', 'engine-mount'], ['engine ticking', 'engine knocking noise', 'صوت طقطقة المحرك'], [], 'prioritize-safety-assessment'),
  symptom('engine-overheating', 'Engine overheating', 'ارتفاع حرارة المكينة', 'cooling', [mechanical],
    ['water-pump', 'radiator', 'thermostat', 'cooling-fan'], ['engine overheating Dubai', 'car running hot', 'حرارة السيارة ترتفع'],
    [mercedesProblem('engine-overheating'), porscheProblem('engine-overheating'), porscheProblem('911-cooling')], 'prioritize-safety-assessment'),
  symptom('engine-misfire', 'Engine misfiring', 'تقطيع في المحرك', 'engine', [mechanical],
    ['spark-plug', 'ignition-coil', 'fuel-injector'], ['engine misfire', 'المكينة تقطع'], [porscheProblem('engine-misfire')]),
  symptom('rough-idle', 'Rough idle', 'رجفة المكينة وهي واقفة', 'engine', [mechanical],
    ['ignition-coil', 'fuel-injector', 'engine-mount'], ['rough running at idle', 'اهتزاز السيارة على السلانسيه']),
  symptom('loss-of-power', 'Loss of power', 'ضعف عزم السيارة', 'engine', [mechanical, fuel],
    ['turbocharger', 'fuel-pump', 'catalytic-converter'], ['reduced power', 'ضعف سحب السيارة']),
  symptom('engine-vibration', 'Engine vibration', 'اهتزاز المحرك', 'engine', [mechanical],
    ['engine-mount', 'ignition-coil'], ['engine shaking', 'رجفة المكينة']),
  symptom('oil-leak', 'Engine oil leaking', 'تهريب زيت المكينة', 'engine', [mechanical, oil],
    ['engine-oil-seal', 'turbocharger'], ['engine oil leak', 'تسريب زيت المحرك'], [mercedesProblem('oil-leak'), porscheProblem('oil-leak')]),
  symptom('oil-consumption', 'Excessive engine oil consumption', 'استهلاك زيت المكينة بشكل زائد', 'engine', [mechanical, oil],
    ['engine-oil-seal', 'turbocharger'], ['engine burning oil', 'السيارة تنقص زيت'], [porscheProblem('excessive-oil-consumption')]),
  symptom('coolant-leak', 'Coolant leak', 'تهريب سائل التبريد', 'cooling', [mechanical],
    ['radiator', 'water-pump', 'head-gasket'], ['coolant leaking', 'تهريب ماء الرديتر'], [porscheProblem('coolant-leak')], 'prioritize-safety-assessment'),
  symptom('excessive-smoke', 'Excessive exhaust smoke', 'دخان كثير من الشكمان', 'exhaust', [exhaust, mechanical],
    ['turbocharger', 'head-gasket', 'fuel-injector'], ['unusual smoke', 'white smoke exhaust', 'دخان أبيض من الشكمان'], [], 'prioritize-safety-assessment'),
  symptom('check-engine-light', 'Check engine light', 'لمبة المكينة', 'engine', [mechanical],
    ['engine-control-unit', 'oxygen-sensor', 'ignition-coil'], ['engine warning light', 'لمبة فحص المحرك'],
    [mercedesProblem('check-engine-light'), porscheProblem('check-engine-light')]),
  symptom('gearbox-jerking', 'Gearbox jerking', 'نتعة القير', 'transmission', [transmission],
    ['transmission-mechatronics', 'clutch-pack', 'transmission-control-unit'], ['gearbox shudder', 'harsh shifting', 'القير ينتع', 'نتعات الجير'],
    [mercedesProblem('gearbox-jerking'), porscheProblem('pdk-jerking')]),
  symptom('transmission-slipping', 'Transmission slipping', 'انزلاق القير', 'transmission', [transmission],
    ['clutch-pack', 'torque-converter', 'transmission-valve-body'], ['gearbox slipping', 'القير يفلت', 'القير يزلق'],
    [mercedesProblem('transmission-slipping'), porscheProblem('pdk-slipping')]),
  symptom('delayed-shifts', 'Delayed gear shifts', 'تأخر تبديل القير', 'transmission', [transmission],
    ['transmission-valve-body', 'transmission-control-unit'], ['delayed gear engagement', 'تأخر تعشيق القير'], [porscheProblem('delayed-gear-engagement')]),
  symptom('gear-not-engaging', 'Car does not engage gear', 'القير ما يعشق', 'transmission', [transmission],
    ['clutch-pack', 'transmission-control-unit', 'transmission-mechatronics'], ['no reverse gear', 'gear not engaging', 'القير ما يدخل الغيار']),
  symptom('transmission-warning', 'Transmission warning', 'تحذير القير', 'transmission', [transmission],
    ['transmission-control-unit', 'transmission-mechatronics'], ['gearbox fault message', 'gearbox warning light', 'لمبة القير'], [porscheProblem('pdk-warning-message')]),
  symptom('gearbox-overheating', 'Gearbox overheating', 'ارتفاع حرارة القير', 'transmission', [transmission],
    ['transmission-valve-body', 'clutch-pack', 'transmission-control-unit'], ['transmission temperature warning', 'تحذير حرارة الجير'], [], 'prioritize-safety-assessment'),
  symptom('gearbox-noise', 'Gearbox noise', 'صوت من القير', 'transmission', [transmission],
    ['clutch-pack', 'torque-converter', 'differential'], ['gearbox whining', 'ونة الجير']),
  symptom('driveline-binding', 'Driveline binding or shudder', 'رجة أو مقاومة في نظام الدفع', 'drivetrain', [mechanical, transmission],
    ['transfer-case', 'differential', 'cv-joint'], ['transfer case shudder', 'رجفة الدبل'], [porscheProblem('macan-transfer-case')]),
  symptom('low-ride-height', 'Car sitting low', 'السيارة نازلة', 'suspension', [suspension],
    ['air-spring', 'air-suspension-compressor', 'ride-height-sensor', 'suspension-valve-block'],
    ['car drops overnight', 'suspension sagging', 'السيارة تهبط بعد الوقوف'],
    [mercedesProblem('suspension-dropping-overnight'), porscheProblem('suspension-dropping-overnight'), porscheProblem('cayenne-air-suspension')]),
  symptom('uneven-ride-height', 'Uneven ride height', 'ارتفاع السيارة غير متساوي', 'suspension', [suspension],
    ['air-spring', 'ride-height-sensor', 'suspension-valve-block'], ['one corner low', 'السيارة نازلة من جهة']),
  symptom('suspension-knocking', 'Suspension knocking', 'طقطقة في التعليق', 'suspension', [suspension],
    ['control-arm', 'suspension-bush', 'ball-joint'], ['suspension clunk', 'صوت من المساعدات']),
  symptom('car-bouncing', 'Car bouncing', 'السيارة تنطط', 'suspension', [suspension],
    ['shock-absorber', 'air-spring'], ['excessive bouncing', 'نطنطة السيارة']),
  symptom('rough-ride', 'Rough ride', 'ركوب السيارة قاسي', 'suspension', [suspension],
    ['shock-absorber', 'air-spring', 'tyre'], ['harsh suspension', 'التعليق قاسي']),
  symptom('suspension-warning', 'Suspension warning', 'تحذير نظام التعليق', 'suspension', [suspension],
    ['ride-height-sensor', 'air-suspension-compressor', 'shock-absorber', 'active-roll-actuator'], ['AIRMATIC malfunction', 'PASM fault', 'air suspension fault', 'لمبة التعليق'],
    [mercedesProblem('airmatic-malfunction'), porscheProblem('air-suspension-warning'), porscheProblem('pasm-fault'), porscheProblem('pdcc-fault')]),
  symptom('heavy-steering', 'Heavy steering', 'الدركسون ثقيل', 'steering', [steering],
    ['steering-rack', 'eps-module', 'power-steering-pump'], ['stiff steering wheel', 'ثقل الدركسون'], [], 'prioritize-safety-assessment'),
  symptom('steering-vibration', 'Steering wheel vibration', 'رجة في الدركسون', 'steering', [steering, tyres],
    ['wheel', 'tyre', 'ball-joint', 'brake-disc'], ['steering shakes', 'اهتزاز المقود'], [porscheProblem('steering-vibration')]),
  symptom('car-pulling', 'Car pulling to one side', 'السيارة تسحب يمين أو يسار', 'steering', [steering, tyres],
    ['tyre', 'wheel', 'control-arm', 'brake-caliper'], ['car pulling right', 'السيارة تحدف']),
  symptom('brake-squeaking', 'Brake squeaking', 'صفير الفرامل', 'brakes', [brakes],
    ['brake-pad', 'brake-disc'], ['squeaky brakes', 'صوت صفير البريك']),
  symptom('brake-grinding', 'Brake grinding', 'صوت حك في الفرامل', 'brakes', [brakes],
    ['brake-pad', 'brake-disc', 'brake-caliper'], ['grinding brakes', 'احتكاك الفرامل'], [], 'prioritize-safety-assessment'),
  symptom('brake-vibration', 'Brake vibration', 'رجة عند الفرملة', 'brakes', [brakes],
    ['brake-disc', 'brake-pad', 'wheel'], ['brakes shaking', 'اهتزاز عند الضغط على الفرامل']),
  symptom('soft-brake-pedal', 'Soft brake pedal', 'دعسة الفرامل طرية', 'brakes', [brakes],
    ['master-cylinder', 'brake-caliper', 'abs-module'], ['spongy brake pedal', 'دعسة بريك إسفنجية'], [], 'prioritize-safety-assessment'),
  symptom('abs-warning', 'ABS warning', 'لمبة ABS', 'brakes', [brakes],
    ['abs-module', 'wheel-speed-sensor', 'wiring-harness'], ['ABS light', 'تحذير مانع الانغلاق'], [porscheProblem('brake-warning-light')], 'prioritize-safety-assessment'),
  symptom('handbrake-not-working', 'Handbrake not working', 'الهاند بريك ما يمسك', 'brakes', [brakes],
    ['parking-brake-cable', 'brake-caliper'], ['handbrake fault', 'فرامل اليد لا تعمل'], [], 'prioritize-safety-assessment'),
  symptom('parking-brake-malfunction', 'Parking brake malfunction', 'عطل فرامل اليد الإلكترونية', 'brakes', [brakes],
    ['epb-actuator', 'brake-caliper', 'wiring-harness'], ['EPB fault', 'electronic handbrake warning', 'تحذير فرامل التوقف'], [], 'prioritize-safety-assessment'),
  symptom('exhaust-rattling', 'Exhaust rattling', 'خشخشة في الشكمان', 'exhaust', [exhaust],
    ['muffler', 'catalytic-converter', 'exhaust-valve'], ['exhaust rattle', 'صوت رجة من العادم']),
  symptom('loud-exhaust', 'Loud exhaust', 'صوت الشكمان عالي', 'exhaust', [exhaust],
    ['muffler', 'exhaust-flex-pipe', 'exhaust-valve'], ['exhaust noise', 'صوت عادم مرتفع']),
  symptom('exhaust-leak', 'Exhaust leak', 'تهريب من الشكمان', 'exhaust', [exhaust],
    ['exhaust-flex-pipe', 'muffler', 'catalytic-converter'], ['exhaust leak repair', 'تسريب من العادم'], [], 'prioritize-safety-assessment'),
  symptom('exhaust-smell', 'Exhaust fumes or smell', 'ريحة عادم', 'exhaust', [exhaust],
    ['muffler', 'exhaust-flex-pipe', 'catalytic-converter'], ['exhaust smell inside car', 'ريحة شكمان داخل السيارة'], [], 'prioritize-safety-assessment'),
  symptom('exhaust-warning', 'Exhaust or emissions warning', 'تحذير نظام العادم', 'exhaust', [exhaust],
    ['oxygen-sensor', 'catalytic-converter', 'diesel-particulate-filter'], ['exhaust system fault', 'لمبة الانبعاثات', 'DPF warning']),
  symptom('battery-drain', 'Battery draining', 'البطارية تفضى', 'electrical', [electrical, battery],
    ['low-voltage-battery', 'alternator', 'comfort-control-module', 'network-gateway'], ['parasitic battery drain', 'تهريب كهرباء البطارية']),
  symptom('battery-warning', 'Battery or charging warning', 'تحذير البطارية أو الشحن', 'electrical', [battery, electrical],
    ['low-voltage-battery', 'alternator', 'battery-management-module'], ['battery light', 'low voltage warning', 'لمبة البطارية'],
    [mercedesProblem('battery-warning'), porscheProblem('battery-warning'), porscheProblem('taycan-12v-battery')]),
  symptom('charging-fault', 'Electric vehicle charging fault', 'مشكلة شحن السيارة الكهربائية', 'electrical', [diagnostics],
    ['battery-management-module', 'low-voltage-battery'], ['EV charging warning', 'السيارة الكهربائية ما تشحن'], [porscheProblem('taycan-charging')]),
  symptom('dashboard-warning', 'Unknown dashboard warning', 'تحذير في الطبلون', 'electrical', [electrical],
    ['network-gateway', 'low-voltage-battery'], ['dashboard light', 'لمبة تحذير في لوحة العدادات']),
  symptom('electrical-malfunction', 'Electrical malfunction', 'عطل كهرباء السيارة', 'electrical', [electrical],
    ['wiring-harness', 'network-gateway', 'low-voltage-battery'], ['electrical faults', 'مشكلة كهرباء السيارة']),
  symptom('intermittent-electrical-fault', 'Intermittent electrical fault', 'عطل كهربائي متقطع', 'electrical', [electrical],
    ['wiring-harness', 'network-gateway', 'comfort-control-module'], ['comes and goes', 'الكهرباء تقطع وترجع']),
  symptom('module-communication-error', 'Module communication error', 'خطأ اتصال بين الوحدات', 'electrical', [electrical],
    ['network-gateway', 'wiring-harness', 'low-voltage-battery'], ['CAN communication fault', 'الوحدة ما تتواصل']),
  symptom('screen-black', 'Car screen black', 'شاشة السيارة سوداء', 'infotainment', [headUnit],
    ['infotainment-display', 'head-unit', 'low-voltage-battery'], ['screen not turning on', 'black infotainment screen', 'شاشة السيارة ما تشتغل']),
  symptom('screen-freezing', 'Car screen freezing', 'شاشة السيارة تعلق', 'infotainment', [headUnit],
    ['head-unit', 'infotainment-display', 'touchscreen-digitizer'], ['infotainment stuck', 'الشاشة معلقة']),
  symptom('touchscreen-not-responding', 'Touchscreen not responding', 'لمس الشاشة ما يستجيب', 'infotainment', [headUnit, cue],
    ['touchscreen-digitizer', 'infotainment-display', 'head-unit'], ['touch not working', 'ghost touches', 'شاشة اللمس لا تعمل']),
  symptom('screen-restarting', 'Car screen restarting', 'شاشة السيارة تعيد التشغيل', 'infotainment', [headUnit],
    ['head-unit', 'low-voltage-battery', 'wiring-harness'], ['infotainment reboot loop', 'الشاشة تطفي وتشتغل']),
  symptom('no-audio', 'No audio from car speakers', 'ما في صوت من السماعات', 'infotainment', [headUnit],
    ['audio-amplifier', 'vehicle-speaker', 'head-unit'], ['car stereo no sound', 'الصوت ما يطلع من السيارة']),
  symptom('radio-not-working', 'Radio not working', 'مسجل السيارة ما يشتغل', 'infotainment', [headUnit],
    ['head-unit', 'wiring-harness', 'audio-amplifier'], ['radio fault', 'الراديو ما يشتغل']),
  symptom('bluetooth-not-connecting', 'Bluetooth not connecting', 'البلوتوث ما يشبك', 'infotainment', [headUnit],
    ['head-unit'], ['car bluetooth pairing problem', 'ما يتصل البلوتوث بالسيارة']),
  symptom('carplay-not-working', 'CarPlay not working', 'كاربلاي ما يشتغل', 'infotainment', [headUnit],
    ['head-unit', 'wiring-harness'], ['Apple CarPlay not connecting', 'مشكلة اتصال Apple CarPlay']),
  symptom('reverse-camera-not-working', 'Reverse camera not working', 'كاميرا الرجوع ما تشتغل', 'infotainment', [headUnit, electrical],
    ['reverse-camera', 'head-unit', 'wiring-harness'], ['no backup camera picture', 'كاميرا السيارة الخلفية سوداء']),
  symptom('ac-not-cooling', 'Car AC not cooling', 'مكيف السيارة ما يبرد', 'climate', [ac],
    ['ac-compressor', 'ac-condenser', 'ac-evaporator', 'blend-door-actuator'], ['AC blowing hot air', 'المكيف يطلع هواء حار', 'تبريد المكيف ضعيف'],
    [mercedesProblem('ac-not-cooling'), porscheProblem('ac-not-cooling')]),
  symptom('weak-airflow', 'Weak air conditioning airflow', 'هواء المكيف ضعيف', 'climate', [ac],
    ['blower-motor', 'cabin-filter', 'blend-door-actuator'], ['weak airflow from vents', 'هواء فتحات المكيف ضعيف']),
  symptom('ac-noise', 'Noise when AC is on', 'صوت عند تشغيل المكيف', 'climate', [ac],
    ['ac-compressor', 'blower-motor', 'blend-door-actuator'], ['AC rattling', 'صوت كمبروسر المكيف']),
  symptom('ac-smell', 'Smell from AC vents', 'ريحة من فتحات المكيف', 'climate', [ac],
    ['cabin-filter', 'ac-evaporator'], ['musty AC smell', 'ريحة كريهة من المكيف']),
  symptom('door-not-closing', 'Door not closing or latching', 'باب السيارة ما يقفل', 'comfort', [softClose, electrical],
    ['door-actuator', 'comfort-control-module'], ['door latch problem', 'قفل باب السيارة لا يثبت'], [], 'prioritize-safety-assessment'),
  symptom('soft-close-not-working', 'Soft-close door not working', 'شفط باب السيارة ما يشتغل', 'comfort', [softClose],
    ['door-actuator', 'comfort-control-module', 'wiring-harness'], ['soft close door fault', 'باب الشفط لا يعمل']),
  symptom('window-stuck', 'Power window stuck', 'زجاج السيارة عالق', 'comfort', [electrical],
    ['window-regulator', 'comfort-control-module'], ['window not going up', 'قزاز السيارة ما يطلع']),
  symptom('seat-not-moving', 'Electric seat not moving', 'كرسي السيارة ما يتحرك', 'comfort', [electrical],
    ['seat-control-module', 'wiring-harness'], ['power seat fault', 'المقعد الكهربائي لا يتحرك']),
  symptom('central-locking-malfunction', 'Central locking malfunction', 'السنتر لوك ما يشتغل', 'comfort', [electrical],
    ['door-actuator', 'comfort-control-module', 'wiring-harness'], ['central lock fault', 'القفل المركزي لا يعمل']),
  symptom('fuel-smell', 'Fuel smell or suspected fuel leak', 'ريحة بنزين أو تهريب وقود', 'fuel', [fuel],
    ['fuel-line', 'fuel-pump', 'fuel-injector'], ['petrol smell', 'diesel leak', 'ريحة ديزل'], [], 'prioritize-safety-assessment'),
  symptom('hard-starting', 'Engine takes several attempts to start', 'المكينة تتأخر بالتشغيل', 'fuel', [fuel, mechanical],
    ['fuel-pump', 'high-pressure-fuel-pump', 'fuel-pressure-sensor', 'starter-motor'], ['hard starting', 'long crank', 'تأخير تشغيل السيارة']),
  symptom('poor-fuel-economy', 'Poor fuel economy', 'صرفية البنزين عالية', 'fuel', [fuel, mechanical],
    ['fuel-injector', 'oxygen-sensor', 'tyre'], ['fuel consumption increased', 'السيارة تصرف بنزين كثير']),
  symptom('engine-hesitation', 'Engine hesitation on acceleration', 'تردد وتقطيع عند الدعس', 'fuel', [fuel, mechanical],
    ['fuel-pressure-sensor', 'fuel-injector', 'ignition-coil', 'turbocharger'], ['hesitation under load', 'تقطيع عند التسارع']),
  symptom('fuel-pressure-warning', 'Fuel pressure warning', 'تحذير ضغط الوقود', 'fuel', [fuel],
    ['fuel-pressure-sensor', 'fuel-pump', 'high-pressure-fuel-pump'], ['low fuel rail pressure', 'تحذير ضغط البنزين']),
  symptom('uneven-tyre-wear', 'Uneven tyre wear', 'تآكل الكفرات بشكل غير متساوي', 'tyres', [tyres, steering],
    ['tyre', 'wheel', 'control-arm'], ['inside tyre wear', 'تآكل الإطار من الداخل']),
];

type SystemOptions = {
  aliases?: readonly string[];
  source?: string;
  editorialSource?: string;
  fitments?: readonly ManufacturerFitment[];
  commercialPaths?: readonly string[];
  educationalPaths?: readonly string[];
  diagnosticRequirements?: string;
};

function fitment(brandId: string, model: string, source: string, scope: string,
  details: Pick<ManufacturerFitment, 'generation' | 'years' | 'powertrain'> = {}): ManufacturerFitment {
  return { brandId, model, source, scope, ...details };
}

function system(id: string, nameEn: string, nameAr: string, category: VehicleSystemCategory,
  brandIds: readonly string[], componentIds: readonly string[], symptomIds: readonly string[],
  servicePaths: readonly string[], options: SystemOptions = {}): ManufacturerSystemRecord {
  const fitments = options.fitments ?? [];
  const educationalPaths = options.educationalPaths ?? [];
  const commercialPaths = options.commercialPaths ?? [];
  return { id, nameEn, nameAr, category, brandIds, componentIds, symptomIds, servicePaths, commercialPaths,
    educationalPaths, fitments, arabicReview: 'native-review-pending', aliases: options.aliases ?? [],
    evidence: [...new Set([...(options.source ? [options.source] : []), ...fitments.map(row => row.source),
      ...(options.editorialSource ? [options.editorialSource] : []), ...educationalPaths, ...commercialPaths])],
    technicalEvidence: options.source || fitments.length ? 'manufacturer-reference'
      : options.editorialSource || educationalPaths.length || commercialPaths.length ? 'existing-editorial-reference' : 'research-pending',
    diagnosticRequirements: options.diagnosticRequirements ?? 'Verify the VIN, model generation, market coding and fitted equipment before consulting model-specific procedures.',
    capability: 'pending-workshop-validation' };
}

const displayComponents = ['head-unit', 'infotainment-display', 'touchscreen-digitizer'];
const displaySymptoms = ['screen-black', 'screen-freezing', 'touchscreen-not-responding', 'screen-restarting'];
const suspensionComponents = ['air-spring', 'air-suspension-compressor', 'ride-height-sensor', 'suspension-valve-block'];
const suspensionSymptoms = ['low-ride-height', 'uneven-ride-height', 'suspension-warning'];
const gearboxSymptoms = ['gearbox-jerking', 'transmission-slipping', 'delayed-shifts', 'transmission-warning'];

const mercedesHistory = 'https://media.mercedes-benz.com/en/article/948203a2-bc77-4618-8b46-bc58278588e9';
const mercedesClass2017 = 'https://media.mbusa.com/news/2017-s-class-sedan-quick-reference-guide';
const mercedesAClass = 'https://media.mercedes-benz.com/en/article/079bcf51-c20a-41df-98d0-7563a8d8c9e1';
const mercedesAmgC63 = 'https://media.mercedes-benz.com/en/article/d1c7ef67-e286-4a6d-9c59-c43d9a4e04b6';
const maybachTech = 'https://media.mercedes-benz.com/en/article/880466b3-bed4-41fa-bda2-6041b45c53c3';
const bmwX5Media = 'https://www.press.bmwgroup.com/global/article/detail/T0408159EN?language=en';
const bmw3Media = 'https://www.press.bmwgroup.com/usa/article/detail/T0442407EN_US/the-new-2025-bmw-3-series';
const audiLexicon = 'https://www.audi.com/en/audi-technology-lexicon-7180/combustion-engines-and-hybrid-drives-16926';
const audiQ3Media = 'https://uploads.audi-mediacenter.com/system/production/uploaded_files/13407/file/d571917677f391cf42780acd7e8a4e00103b3b4f/en_Press_Information_Audi_Q3.pdf?1543399570=&disposition=attachment#page=6';
const porschePdkMedia = 'https://newsroom.porsche.com/en/2024/history/porsche-drive-system-911-36059.html';
const porschePasmMedia = 'https://www.porsche.com/stories/innovation/what-is-pasm/';
const vwPolo = 'https://www.volkswagen-newsroom.com/en/the-new-polo-gti-driving-presentation-2512/key-technologies-explained-in-brief-2570';
const vwGolf = 'https://www.volkswagen-newsroom.com/en/the-new-golf-estate-international-driving-presentation-2480/the-new-golf-estate-engines-and-transmissions-2486';
const cadillacXts = 'https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2013/2k13xts6184138711926783642.pdf';
const jlrConnection = 'https://www.landrover.com/ownership/infotainment-systems/infotainment/index.html';
const jlrDiscovery = 'https://www.landrover.com/discovery/discovery/models-and-specifications.html';
const defender130Media = 'https://media.jlr.com/corporate/en-gb/news/2022/05/introducing-new-land-rover-defender-130';
const rangeRoverLaunch = 'https://media.landrover.com/news/2021/10/new-range-rover-world-premiere-breathtaking-modernity-peerless-refinement-and-0';
const lamborghiniHuracan = 'https://www.lamborghini.com/en-en/history/huracan';
const lamborghiniAventadorS = 'https://www.lamborghini.com/en-en/history/aventador-s';
const rollsGhost = 'https://www.press.rolls-roycemotorcars.com/rolls-royce-motor-cars-pressclub/article/detail/T0315469EN/the-new-rolls-royce-ghost/1000';
const teslaModelS = 'https://www.tesla.com/ownersmanual/models/en_us/';
const porscheSystem = (slug: string) => `/porsche/systems/${slug}`;

export const manufacturerSystems: readonly ManufacturerSystemRecord[] = [
  system('mercedes-benz-comand', 'Mercedes-Benz COMAND', 'نظام مرسيدس كوماند', 'infotainment', ['mercedes-benz'],
    [...displayComponents, 'audio-amplifier'], [...displaySymptoms, 'no-audio'], [headUnit], { aliases: ['COMAND', 'Mercedes COMMAND', 'كوماند مرسيدس'],
      fitments: [fitment('mercedes-benz', 'S-Class', mercedesHistory, 'W221 series with documented COMAND controller; verify unit version.', { generation: 'W221' })],
      commercialPaths: [headUnit] }),
  system('mercedes-benz-ntg', 'Mercedes-Benz NTG head-unit families', 'أجيال وحدة مرسيدس NTG', 'infotainment', ['mercedes-benz'],
    displayComponents, displaySymptoms, [headUnit], { aliases: ['NTG head unit', 'NTG COMAND', 'إن تي جي'],
      source: 'https://www.mbusa.com/vcm/MB/DigitalAssets/pdfmb/mbrace_Cut_Sheet_All_4_12_12.pdf#page=6', commercialPaths: [headUnit],
      diagnosticRequirements: 'Identify the exact NTG hardware and telematics generation. A COMAND or NTG label does not establish part interchange or coding capability.' }),
  system('mercedes-benz-mbux', 'Mercedes-Benz MBUX', 'نظام مرسيدس إم بي يو إكس', 'infotainment', ['mercedes-benz', 'maybach'],
    displayComponents, [...displaySymptoms, 'bluetooth-not-connecting'], [headUnit], { aliases: ['MBUX', 'Mercedes-Benz User Experience', 'شاشة MBUX'],
      fitments: [fitment('mercedes-benz', 'A-Class', mercedesAClass, 'Fourth-generation launch application announced in 2018.', { generation: 'W177' }),
        fitment('maybach', 'S-Class', maybachTech, 'Manufacturer launch documentation includes MBUX interior equipment; features vary.')], commercialPaths: [headUnit] }),
  system('mercedes-benz-airmatic', 'Mercedes-Benz AIRMATIC', 'تعليق مرسيدس إيرماتيك', 'suspension', ['mercedes-benz', 'maybach'],
    suspensionComponents, suspensionSymptoms, [mercedesSuspension], { aliases: ['AIRMATIC', 'ايرماتك', 'ايرماتيك'],
      fitments: [fitment('mercedes-benz', 'S-Class', mercedesHistory, 'W220 AIRMATIC with ADS; confirm installed suspension.', { generation: 'W220' }),
        fitment('maybach', 'S-Class', maybachTech, 'Manufacturer launch configuration shows AIRMATIC with ADS+; verify installed package.')],
      commercialPaths: [mercedesSuspension], educationalPaths: [mercedesProblem('airmatic-malfunction')] }),
  system('mercedes-benz-abc', 'Mercedes-Benz Active Body Control', 'نظام التحكم النشط بهيكل مرسيدس', 'suspension', ['mercedes-benz'],
    ['active-roll-actuator', 'ride-height-sensor'], suspensionSymptoms, [mercedesSuspension], { aliases: ['ABC suspension', 'Active Body Control'],
      fitments: [fitment('mercedes-benz', 'S-Class', mercedesHistory, 'W221 S 600 standard and selected other W221 configurations optional.', { generation: 'W221' })],
      commercialPaths: [mercedesSuspension], diagnosticRequirements: 'Verify hydraulic ABC versus AIRMATIC or another active suspension architecture.' }),
  system('mercedes-benz-e-active-body-control', 'Mercedes-Benz E-ACTIVE BODY CONTROL', 'نظام مرسيدس إي أكتيف للتحكم بالهيكل', 'suspension', ['mercedes-benz', 'maybach'],
    ['active-roll-actuator', 'ride-height-sensor'], suspensionSymptoms, [mercedesSuspension], { aliases: ['E-ACTIVE', 'E Active Body Control'],
      fitments: [fitment('maybach', 'S-Class', maybachTech, 'Optional 48 V active suspension in the documented launch configuration.')],
      commercialPaths: [mercedesSuspension], diagnosticRequirements: 'Confirm option and vehicle electrical architecture; manufacturer fitment does not confirm 48 V workshop scope.' }),
  system('mercedes-benz-7g-tronic', 'Mercedes-Benz 7G-TRONIC', 'ناقل مرسيدس 7G ترونيك', 'transmission', ['mercedes-benz', 'maybach'],
    ['transmission-control-unit', 'transmission-valve-body', 'torque-converter'], gearboxSymptoms, [mercedesTransmission], { aliases: ['7G Tronic', '7G-TRONIC Plus'],
      fitments: [fitment('mercedes-benz', 'S-Class', mercedesHistory, 'W220 S 430 and S 500 applications in the manufacturer archive.', { generation: 'W220', years: { from: 2004, to: 2005 } }),
        fitment('maybach', 'S-Class', mercedesClass2017, '2017 US Maybach S 600 only in the referenced configuration.', { generation: 'X222', years: { from: 2017, to: 2017 } })], commercialPaths: [mercedesTransmission] }),
  system('mercedes-benz-9g-tronic', 'Mercedes-Benz 9G-TRONIC', 'ناقل مرسيدس 9G ترونيك', 'transmission', ['mercedes-benz', 'maybach'],
    ['transmission-control-unit', 'transmission-valve-body', 'torque-converter'], gearboxSymptoms, [mercedesTransmission], { aliases: ['9G Tronic', '725.0'],
      fitments: [fitment('mercedes-benz', 'S-Class', mercedesClass2017, '2017 US S 550 and S 550 4MATIC selections.', { generation: 'W222', years: { from: 2017, to: 2017 } }),
        fitment('maybach', 'S-Class', mercedesClass2017, '2017 US Maybach S 550 4MATIC selection.', { generation: 'X222', years: { from: 2017, to: 2017 } })], commercialPaths: [mercedesTransmission] }),
  system('mercedes-benz-amg-speedshift-mct', 'AMG SPEEDSHIFT MCT', 'ناقل إيه إم جي سبيدشفت MCT', 'transmission', ['mercedes-benz'],
    ['transmission-control-unit', 'clutch-pack'], gearboxSymptoms, [mercedesTransmission], { aliases: ['AMG MCT', 'SPEEDSHIFT MCT 9G'],
      fitments: [fitment('mercedes-benz', 'AMG C63', mercedesAmgC63, 'Updated C 63 variant described using the wet start-off clutch MCT.', { generation: 'W205' })],
      diagnosticRequirements: 'Separate MCT wet start-off clutch, other AMG automatics and AMG DCT. Confirm gearbox code and chassis.', commercialPaths: [mercedesTransmission] }),
  system('mercedes-benz-xentry', 'Mercedes-Benz XENTRY diagnostic system', 'نظام تشخيص مرسيدس إكسنتري', 'electrical', ['mercedes-benz', 'maybach'],
    ['network-gateway', 'engine-control-unit'], ['dashboard-warning', 'module-communication-error'], [mercedesDiagnostics], { aliases: ['XENTRY', 'Xentry diagnostics'],
      commercialPaths: [mercedesDiagnostics], diagnosticRequirements: 'Verify scan and guided-test access separately from any coding, software programming or other functions.' }),
  system('bmw-idrive', 'BMW iDrive', 'نظام بي إم دبليو آي درايف', 'infotainment', ['bmw'], displayComponents, displaySymptoms, [headUnit],
    { aliases: ['iDrive', 'BMW i Drive', 'ايدرايف بي ام دبليو'], fitments: [fitment('bmw', 'X5', bmwX5Media, '2023 model update with Operating System 8; equipment varies.', { generation: 'G05 LCI' })] }),
  system('bmw-xdrive', 'BMW xDrive', 'نظام الدفع بي إم دبليو إكس درايف', 'drivetrain', ['bmw'], ['transfer-case', 'differential', 'cv-joint'], ['driveline-binding'], [mechanical],
    { aliases: ['xDrive', 'BMW AWD'], fitments: [fitment('bmw', 'X5', bmwX5Media, 'Named xDrive variants only; this does not identify hardware.', { generation: 'G05 LCI' })] }),
  system('bmw-vanos', 'BMW VANOS', 'نظام توقيت بي إم دبليو فانوس', 'engine', ['bmw'], ['camshaft-timing-adjuster', 'engine-control-unit'], ['rough-idle', 'engine-misfire'], [mechanical],
    { aliases: ['Double-VANOS', 'فانوس'], fitments: [fitment('bmw', '3 Series', bmw3Media, 'US 330i and M340i details list Double-VANOS.', { years: { from: 2025, to: 2025 }, powertrain: 'hybrid' })] }),
  system('bmw-valvetronic', 'BMW Valvetronic', 'نظام بي إم دبليو فالفترونيك', 'engine', ['bmw'], ['valve-lift-actuator', 'engine-control-unit', 'wiring-harness'], ['rough-idle', 'loss-of-power'], [mechanical],
    { aliases: ['Valvetronic', 'valve lift'], fitments: [fitment('bmw', '3 Series', bmw3Media, 'US 330i and M340i details list variable valve lift.', { years: { from: 2025, to: 2025 }, powertrain: 'hybrid' })] }),
  system('bmw-zf-8hp', 'BMW applications of ZF 8HP transmissions', 'تطبيقات قير ZF ثماني السرعات في بي إم دبليو', 'transmission', ['bmw'],
    ['transmission-control-unit', 'torque-converter', 'transmission-valve-body'], gearboxSymptoms, [transmission], { aliases: ['ZF 8HP', 'BMW ZF 8-speed'],
      source: 'https://aftermarket.zf.com/media/master/downloads/zf_reman_catalogue_2026_en.pdf#page=99', diagnosticRequirements: 'Verify the ZF unit code. A Steptronic name alone does not establish an 8HP fitment.' }),
  system('audi-mmi', 'Audi MMI', 'نظام أودي إم إم آي', 'infotainment', ['audi'], displayComponents, displaySymptoms, [headUnit],
    { aliases: ['MMI', 'Audi Multi Media Interface', 'شاشة MMI أودي'], source: 'https://www.audi.com/en/audi-technology-lexicon-7180/user-operation-displays-and-infotainment-16948',
      fitments: [fitment('audi', 'Q3', audiQ3Media, 'Audi second-generation Q3 press pack documents optional MMI navigation plus.', { generation: 'F3' })] }),
  system('audi-s-tronic', 'Audi S tronic', 'ناقل أودي إس ترونيك', 'transmission', ['audi'],
    ['transmission-mechatronics', 'clutch-pack', 'transmission-control-unit'], gearboxSymptoms, [transmission], { aliases: ['S-Tronic', 'S tronic', 'اس ترونيك'], source: audiLexicon,
      fitments: [fitment('audi', 'Q3', audiQ3Media, 'Audi second-generation Q3 press pack documents selected seven-speed S tronic variants.', { generation: 'F3' })] }),
  system('audi-tiptronic', 'Audi tiptronic', 'ناقل أودي تيبترونيك', 'transmission', ['audi'],
    ['torque-converter', 'transmission-valve-body'], gearboxSymptoms, [transmission], { aliases: ['tiptronic', '8-speed tiptronic'], source: audiLexicon }),
  system('audi-quattro', 'Audi quattro', 'نظام أودي كواترو', 'drivetrain', ['audi'], ['differential', 'cv-joint'], ['driveline-binding'], [mechanical],
    { aliases: ['quattro AWD', 'quattro ultra', 'كواترو'], source: audiLexicon, diagnosticRequirements: 'Establish the quattro platform before attributing any coupling, differential or shaft design.' }),
  system('porsche-pcm', 'Porsche Communication Management', 'نظام بورشه لإدارة الاتصالات', 'infotainment', ['porsche'], displayComponents, displaySymptoms, [headUnit],
    { aliases: ['PCM', 'Porsche PCM', 'شاشة PCM بورش'], source: 'https://newsroom.porsche.com/en/2025/products/porsche-communication-management-change-of-the-model-year-38985.html' }),
  system('porsche-pdk', 'Porsche Doppelkupplung', 'ناقل بورشه بي دي كي', 'transmission', ['porsche'], ['transmission-mechatronics', 'clutch-pack', 'transmission-control-unit'], gearboxSymptoms, [transmission],
    { aliases: ['PDK', 'Porsche PDK', 'قير PDK بورش'], fitments: [fitment('porsche', '911', porschePdkMedia, 'Second-generation 997 Carrera configurations were offered with PDK as described; verify model equipment.', { generation: '997.2' })],
      educationalPaths: [porscheSystem('pdk')], commercialPaths: [`${porscheHub}/transmission-repair`] }),
  system('porsche-tiptronic', 'Porsche Tiptronic', 'ناقل بورشه تيبترونيك', 'transmission', ['porsche'], ['torque-converter', 'transmission-valve-body'], gearboxSymptoms, [transmission],
    { aliases: ['Tiptronic S'], source: porschePdkMedia, educationalPaths: [porscheSystem('tiptronic')], commercialPaths: [`${porscheHub}/transmission-repair`],
      diagnosticRequirements: 'Distinguish Tiptronic torque-converter transmissions from PDK and other fitted architectures.' }),
  system('porsche-pasm', 'Porsche Active Suspension Management', 'نظام بورشه النشط للتحكم بالتعليق', 'suspension', ['porsche'], ['shock-absorber', 'ride-height-sensor'], ['rough-ride', 'suspension-warning'], [suspension],
    { aliases: ['PASM', 'PASM Sport'], fitments: [fitment('porsche', '911', porschePasmMedia, 'PASM and PASM Sport fitment vary by variant and equipment.')],
      educationalPaths: [porscheSystem('pasm')], commercialPaths: [`${porscheHub}/suspension-repair`] }),
  system('porsche-pdcc', 'Porsche Dynamic Chassis Control', 'نظام بورشه للتحكم الديناميكي بالهيكل', 'suspension', ['porsche'], ['active-roll-actuator', 'ride-height-sensor'], ['suspension-warning'], [suspension],
    { aliases: ['PDCC', 'PDCC Sport'], fitments: [fitment('porsche', '911', 'https://pnr-prd2-pub2.newsroom.porsche.com/dam/jcr%3Abaaedc84-1430-447f-9bd1-94636087e9bc/PAG_Pressemappe_911-en.pdf.PDF#page=23', '2024 911 GTS documentation describes optional PDCC; power and actuator architecture vary.')],
      educationalPaths: [porscheSystem('pdcc')], commercialPaths: [`${porscheHub}/suspension-repair`] }),
  system('porsche-air-suspension', 'Porsche adaptive air suspension', 'تعليق بورشه الهوائي المتكيف', 'suspension', ['porsche'], suspensionComponents, suspensionSymptoms, [suspension],
    { aliases: ['Porsche air suspension'], fitments: [fitment('porsche', 'Taycan', 'https://newsroom.porsche.com/pdf/d81c2ae0-c213-43cb-9bd3-33d853499214?print=#page=7', 'Australian Taycan Cross Turismo specifications list adaptive air suspension and PASM.', { powertrain: 'battery-electric' })],
      educationalPaths: [porscheSystem('air-suspension')], commercialPaths: [`${porscheHub}/suspension-repair`] }),
  system('porsche-pccb', 'Porsche Ceramic Composite Brake', 'فرامل بورشه الكربون سيراميك', 'brakes', ['porsche'], ['brake-disc', 'brake-pad', 'brake-caliper'], ['brake-squeaking', 'brake-vibration'], [brakes],
    { aliases: ['PCCB', 'ceramic composite brake'], educationalPaths: [porscheSystem('pccb')], commercialPaths: [`${porscheHub}/brake-repair`] }),
  system('porsche-sport-chrono', 'Porsche Sport Chrono', 'حزمة بورشه سبورت كرونو', 'performance', ['porsche'], ['transmission-control-unit', 'engine-control-unit'], ['dashboard-warning'], [diagnostics],
    { aliases: ['Sport Chrono', 'Sport Chrono package'], educationalPaths: [porscheSystem('sport-chrono')] }),
  system('porsche-rear-axle-steering', 'Porsche rear-axle steering', 'توجيه المحور الخلفي في بورشه', 'steering', ['porsche'], ['rear-steering-actuator', 'wheel-speed-sensor'], ['heavy-steering', 'steering-vibration'], [steering],
    { aliases: ['rear steering', 'rear-wheel steer'], educationalPaths: [porscheSystem('rear-axle-steering')] }),
  system('porsche-ptm', 'Porsche Traction Management', 'نظام بورشه لإدارة الجر', 'drivetrain', ['porsche'], ['transfer-case', 'differential', 'cv-joint'], ['driveline-binding'], [mechanical],
    { aliases: ['PTM', 'Porsche AWD'], educationalPaths: [porscheSystem('ptm-awd')] }),
  system('volkswagen-dsg', 'Volkswagen DSG', 'ناقل فولكس واجن دي إس جي', 'transmission', ['volkswagen'], ['transmission-mechatronics', 'clutch-pack', 'transmission-control-unit'], gearboxSymptoms, [transmission],
    { aliases: ['DSG', 'Direct Shift Gearbox', 'قير DSG فولكس'], fitments: [fitment('volkswagen', 'Polo', vwPolo, 'Documented Polo GTI application only. Distinguish dry and wet equipment by gearbox ID.')],
      diagnosticRequirements: 'Confirm specific DSG code, wet or dry clutch design, fluid requirements and permitted adaptation scope.' }),
  system('volkswagen-dsg-mechatronics', 'Volkswagen DSG mechatronics', 'ميكاترونيك قير فولكس واجن', 'transmission', ['volkswagen'], ['transmission-mechatronics'], gearboxSymptoms, [transmission],
    { aliases: ['DSG mechatronic unit', 'DSG valve body'], source: 'https://static.nhtsa.gov/odi/rcl/2009/RCRIT-09V333-7731.pdf#page=13',
      diagnosticRequirements: 'Verify transmission unit code. A DSG name and similar casing do not establish mechatronic interchange or programming eligibility.' }),
  system('volkswagen-tsi', 'Volkswagen TSI engine family', 'محرك فولكس واجن تي إس آي', 'engine', ['volkswagen'], ['turbocharger', 'fuel-injector', 'engine-control-unit'], ['loss-of-power', 'engine-misfire'], [mechanical],
    { aliases: ['TSI', 'VW TSI'], source: vwGolf }),
  system('volkswagen-tdi', 'Volkswagen TDI engine family', 'محرك فولكس واجن تي دي آي', 'engine', ['volkswagen'], ['turbocharger', 'diesel-particulate-filter', 'fuel-injector'], ['exhaust-warning', 'loss-of-power'], [mechanical, exhaust],
    { aliases: ['TDI', 'VW diesel'], source: vwGolf }),
  system('volkswagen-mib-infotainment', 'Volkswagen modular infotainment platform', 'منصة الترفيه فولكس واجن إم آي بي', 'infotainment', ['volkswagen'], displayComponents, displaySymptoms, [headUnit],
    { aliases: ['MIB', 'MIB3', 'Discover Pro'], source: 'https://www.volkswagen-newsroom.com/en/press-releases/enhanced-power-and-speed-volkswagen-takes-voice-control-in-the-golf-to-a-new-level-7698' }),
  system('cadillac-cue', 'Cadillac User Experience', 'نظام كاديلاك كيو', 'infotainment', ['cadillac'], [...displayComponents, 'audio-amplifier'], displaySymptoms, [cue],
    { aliases: ['CUE', 'Cadillac CUE', 'Cadillac SRX CUE', 'Cadillac XTS CUE', 'شاشة كاديلاك CUE', 'كيو كاديلاك'],
      source: 'https://media.cadillac.com/Pages/galleries/intl/en/cadillac/technology/cue.html',
      fitments: [fitment('cadillac', 'XTS', cadillacXts, '2013 XTS owner documentation; identify the installed screen and vehicle year.', { years: { from: 2013, to: 2013 } }),
        fitment('cadillac', 'SRX', 'https://experience.gm.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2016/Cadillac/SRX/2016%20Cadillac%20SRX%20Personalization%20Guide.pdf#page=8', '2016 SRX personalization guide identifies CUE touchscreen controls.', { years: { from: 2016, to: 2016 } })],
      commercialPaths: [cue], diagnosticRequirements: 'Inspect for display, touch input, head unit, supply or wiring faults. Verify exact part and available procedure before promising a replacement.' }),
  system('cadillac-magnetic-ride-control', 'Cadillac Magnetic Ride Control', 'تعليق كاديلاك ماجنتك رايد', 'suspension', ['cadillac'], ['shock-absorber', 'ride-height-sensor'], ['suspension-warning', 'rough-ride'], [suspension],
    { aliases: ['MRC', 'Magnetic Ride Control'], source: 'https://www.cadillac.com/support/vehicle/driving-safety/driver-assistance/magnetic-ride-control' }),
  system('cadillac-automatic-transmission', 'Cadillac conventional automatic transmission applications', 'تطبيقات قير كاديلاك الأوتوماتيكي التقليدي', 'transmission', ['cadillac'], ['torque-converter', 'transmission-control-unit', 'transmission-valve-body'], gearboxSymptoms, [transmission],
    { aliases: ['Cadillac automatic transmission'], editorialSource: '/brands/cadillac-service-dubai', diagnosticRequirements: 'Verify the specific gearbox from build data before diagnosing an application. Keep electric drive applications separate.' }),
  system('land-rover-incontrol', 'JLR InControl', 'نظام جاي إل آر إن كنترول', 'infotainment', ['land-rover', 'range-rover', 'defender'], displayComponents, displaySymptoms, [headUnit],
    { aliases: ['InControl', 'Touch Pro', 'Touch Pro Duo'], source: jlrConnection, diagnosticRequirements: 'Identify the installed generation. InControl services and Touch Pro display hardware are related terms, not interchangeable parts.' }),
  system('land-rover-terrain-response', 'JLR Terrain Response', 'نظام جاي إل آر تيرين ريسبونس', 'drivetrain', ['land-rover', 'range-rover', 'defender'], ['transfer-case', 'differential', 'network-gateway'], ['driveline-binding', 'dashboard-warning'], [mechanical],
    { aliases: ['Terrain Response', 'Terrain Response 2'], source: 'https://www.landrover.com/ownership/off-road/index.html' }),
  system('land-rover-discovery-air-suspension', 'Discovery electronic air suspension', 'تعليق ديسكفري الهوائي الإلكتروني', 'suspension', ['land-rover'], suspensionComponents, suspensionSymptoms, [suspension],
    { aliases: ['Discovery air suspension'], fitments: [fitment('land-rover', 'Discovery', jlrDiscovery, 'Electronic air suspension only on configurations documented by Land Rover; distinguish Discovery from Discovery Sport.')] }),
  system('range-rover-air-suspension', 'Range Rover electronic air suspension', 'تعليق رنج روفر الهوائي', 'suspension', ['range-rover'], suspensionComponents, suspensionSymptoms, [suspension],
    { aliases: ['Range Rover air suspension', 'تعليق رينج روفر الهوائي'], fitments: [fitment('range-rover', 'Range Rover', rangeRoverLaunch, 'New Range Rover launch configuration with electronic air suspension.', { generation: 'L460' })] }),
  system('defender-air-suspension', 'Defender electronic air suspension', 'تعليق ديفندر الهوائي', 'suspension', ['defender'], suspensionComponents, suspensionSymptoms, [suspension],
    { aliases: ['Defender air suspension'], source: defender130Media, diagnosticRequirements: 'Verify coil versus air suspension, weight and vehicle variant before diagnosing parts or functions.' }),
  system('jlr-transfer-case', 'JLR selectable low-range transfer case', 'علبة التحويل منخفضة النطاق في جاي إل آر', 'drivetrain', ['land-rover', 'range-rover', 'defender'], ['transfer-case', 'differential', 'cv-joint'], ['driveline-binding'], [mechanical],
    { aliases: ['twin-speed transfer box', 'two-speed transfer case', 'دبل لاند روفر'], source: jlrDiscovery, diagnosticRequirements: 'Verify that a low-range transfer case is fitted. A Terrain Response selection alone does not establish its fitment or hardware.' }),
  system('jlr-pivi-pro', 'JLR Pivi Pro', 'نظام جاي إل آر بيفي برو', 'infotainment', ['land-rover', 'range-rover', 'defender'], displayComponents, displaySymptoms, [headUnit],
    { aliases: ['Pivi Pro', 'Pivi infotainment'], source: jlrConnection }),
  system('ferrari-f1-dct', 'Ferrari F1 dual-clutch transmission', 'قير فيراري إف 1 ثنائي الكلتش', 'transmission', ['ferrari'],
    ['clutch-pack', 'transmission-mechatronics', 'transmission-control-unit'], gearboxSymptoms, [transmission],
    { aliases: ['Ferrari F1 DCT', '8-speed F1 DCT'], fitments: [fitment('ferrari', 'Purosangue', 'https://cdn.ferrari.com/cms/network/media/pdf/CS_Ferrari_Purosangue_EN.pdf#page=15', 'Ferrari launch technical specifications describe the eight-speed F1 DCT.')],
      diagnosticRequirements: 'Distinguish an F1-branded dual clutch from older single-clutch F1 automated manuals.' }),
  system('ferrari-legacy-f1-automated-manual', 'Ferrari F1 automated manual', 'قير فيراري إف 1 اليدوي المؤتمت', 'transmission', ['ferrari'],
    ['clutch-pack', 'transmission-control-unit'], gearboxSymptoms, [transmission], { aliases: ['F1 gearbox', 'F1 transmission'],
      editorialSource: '/brands/ferrari-service-dubai', diagnosticRequirements: 'Identify generation and hydraulic actuation from vehicle records; the F1 label is also used in later DCT nomenclature.' }),
  system('ferrari-adaptive-suspension', 'Ferrari adaptive damping applications', 'تعليق فيراري المتكيف', 'suspension', ['ferrari'], ['shock-absorber', 'ride-height-sensor'],
    ['suspension-warning', 'rough-ride'], [suspension], { aliases: ['Ferrari SCM', 'magnetorheological damping'],
      source: 'https://cdn.ferrari.com/cms/network/media/pdf/genuine/en/458-italia/handling-suspension-upgrade#page=2',
      diagnosticRequirements: 'Verify generation, damper specification and available calibration procedure before selecting parts.' }),
  system('ferrari-front-axle-lift', 'Ferrari front suspension lift', 'نظام رفع المقدمة في فيراري', 'suspension', ['ferrari'], ['ride-height-sensor', 'front-lift-actuator'], ['low-ride-height', 'suspension-warning'], [suspension],
    { aliases: ['front axle lift', 'front suspension lifter'], fitments: [fitment('ferrari', '296 GTB', 'https://cdn.ferrari.com/cms/network/media/pdf/genuine/en/ferrari-296-gtb/front-suspension-lift', 'Ferrari accessory documentation for the front suspension lift; verify installation on the vehicle.')] }),
  system('lamborghini-ldf', 'Lamborghini Doppia Frizione', 'قير لامبورغيني إل دي إف', 'transmission', ['lamborghini'], ['clutch-pack', 'transmission-mechatronics'], gearboxSymptoms, [transmission],
    { aliases: ['LDF', 'Lamborghini DCT'], fitments: [fitment('lamborghini', 'Huracán', lamborghiniHuracan, 'Huracán Coupé manufacturer specification lists seven-speed dual-clutch LDF.')] }),
  system('lamborghini-isr', 'Lamborghini Independent Shifting Rods', 'قير لامبورغيني آي إس آر', 'transmission', ['lamborghini'], ['clutch-pack', 'transmission-control-unit'], gearboxSymptoms, [transmission],
    { aliases: ['ISR', 'Lamborghini ISR gearbox'], fitments: [fitment('lamborghini', 'Aventador', lamborghiniAventadorS, 'Manufacturer Aventador S specifications identify ISR. Verify the exact Aventador equipment and variant before applying service details.')],
      diagnosticRequirements: 'Separate ISR single-clutch automated manual from LDF dual clutch and Urus automatic layouts.' }),
  system('lamborghini-air-suspension', 'Lamborghini Urus adaptive air suspension', 'تعليق لامبورغيني أوروس الهوائي المتكيف', 'suspension', ['lamborghini'], suspensionComponents, suspensionSymptoms, [suspension],
    { aliases: ['Urus air suspension', 'adaptive air suspension'], fitments: [fitment('lamborghini', 'Urus', 'https://www.lamborghini.com/en-en/history/urus', 'Original Urus equipment example; identify trim and distinguish later variants with other suspension types.')] }),
  system('lamborghini-front-axle-lift', 'Lamborghini front axle lifting system', 'نظام رفع المقدمة في لامبورغيني', 'suspension', ['lamborghini'], ['ride-height-sensor', 'front-lift-actuator'], ['low-ride-height', 'suspension-warning'], [suspension],
    { aliases: ['lifting system', 'front axle lift'], fitments: [fitment('lamborghini', 'Aventador', 'https://www.lamborghini.com/original/DAM/lamborghini/accessories/block-by-car/2017%20ACCESSORI%20ORIGINALI%20BROCHURE%20AVENTADOR%20-%20ENG.pdf#page=19', 'Original accessories catalogue describes fitted lifting equipment; verify its presence and specification.')] }),
  system('bentley-dynamic-ride', 'Bentley Dynamic Ride', 'نظام بنتلي دايناميك رايد', 'suspension', ['bentley'], ['active-roll-actuator', 'ride-height-sensor'], ['suspension-warning', 'rough-ride'], [suspension],
    { aliases: ['Bentley Dynamic Ride', 'active roll control'], source: 'https://www.bentleymotors.com/en/models/technology.html',
      fitments: [fitment('bentley', 'Bentayga', 'https://cdn.bentleymotors.com/downloads/en/brochure/global/bentayga/26MY_Bentayga_Customer_Book_%28Oct25%29%28English%29.pdf#page=37', 'Bentayga 2026 model-year customer book documents availability; confirm fitted options.', { years: { from: 2026, to: 2026 } })],
      diagnosticRequirements: 'Distinguish the active roll system from the air suspension and verify supply voltage and equipment. Do not infer capability to work on 48 V hardware.' }),
  system('bentley-adaptive-air-suspension', 'Bentley adaptive air suspension', 'تعليق بنتلي الهوائي المتكيف', 'suspension', ['bentley'], suspensionComponents, suspensionSymptoms, [suspension],
    { aliases: ['Bentley air suspension', 'Bentley air compressor'], editorialSource: '/brands/bentley-service-dubai' }),
  system('bentley-infotainment', 'Bentley touchscreen infotainment', 'نظام شاشة بنتلي', 'infotainment', ['bentley'], displayComponents, displaySymptoms, [headUnit],
    { aliases: ['Bentley screen', 'Bentley multimedia'], source: 'https://www.bentleymedia.com/attachment/6e539dad-7fcc-4edd-9f98-e687bcacf074#page=1' }),
  system('bentley-soft-close', 'Bentley soft-close door applications', 'نظام شفط الأبواب في بنتلي', 'comfort', ['bentley'], ['door-actuator', 'comfort-control-module'], ['door-not-closing', 'soft-close-not-working'], [softClose],
    { aliases: ['Bentley soft close', 'power latching doors'], editorialSource: '/brands/bentley-service-dubai', diagnosticRequirements: 'Distinguish a powered opening or closing feature from latch pull-in; do not assume universal model fitment.' }),
  system('rolls-royce-planar-suspension', 'Rolls-Royce Planar Suspension', 'نظام رولز رويس بلانار للتعليق', 'suspension', ['rolls-royce'], [...suspensionComponents, 'shock-absorber'], suspensionSymptoms, [suspension],
    { aliases: ['Planar Suspension System', 'Magic Carpet Ride'], fitments: [fitment('rolls-royce', 'Ghost', rollsGhost, 'New Ghost manufacturer launch describes the Planar suspension package; verify vehicle generation.')],
      diagnosticRequirements: 'Identify the installed air, damper and active-control hardware. The Magic Carpet Ride description is not a common part specification.' }),
  system('rolls-royce-comfort-doors', 'Rolls-Royce powered coach door systems', 'نظام الأبواب الكهربائية في رولز رويس', 'comfort', ['rolls-royce'], ['door-actuator', 'comfort-control-module'], ['door-not-closing', 'soft-close-not-working'], [softClose],
    { aliases: ['coach doors', 'automatic doors', 'soft close'], source: rollsGhost, diagnosticRequirements: 'Confirm the fitted door drive and latching functions separately.' }),
  system('rolls-royce-infotainment', 'Rolls-Royce SPIRIT interface', 'واجهة سبيريت في رولز رويس', 'infotainment', ['rolls-royce'], displayComponents, displaySymptoms, [headUnit],
    { aliases: ['SPIRIT', 'Rolls-Royce infotainment'], source: 'https://www.press.rolls-roycemotorcars.com/rolls-royce-motor-cars-pressclub/article/detail/T0445483EN/ghost-series-ii%3A-the-most-advanced-driver-focused-v12-rolls-royce-ever-created?language=en' }),
  system('byd-dilink', 'BYD DiLink', 'نظام بي واي دي دي لينك', 'infotainment', ['byd'], displayComponents, [...displaySymptoms, 'reverse-camera-not-working'], [headUnit],
    { aliases: ['DiLink', 'BYD screen', 'شاشة BYD تعلق'], source: 'https://www.byd.com/eu/support/dlink', diagnosticRequirements: 'Check market software, installed display and connectivity functions. Manufacturer support documents feature availability by model.' }),
  system('byd-super-dm-i', 'BYD Super DM-i plug-in hybrid', 'نظام بي واي دي دي إم آي الهجين', 'drivetrain', ['byd'], ['battery-management-module', 'electric-drive-unit', 'engine-control-unit'], ['dashboard-warning', 'loss-of-power'], [diagnostics],
    { aliases: ['DM-i', 'Dual Mode intelligent'], fitments: [fitment('byd', 'SEAL U DM-i', 'https://www.byd.com/uk/hybrid-cars/seal-u-dm-i', 'UK manufacturer specification for the plug-in hybrid SEAL U DM-i.', { powertrain: 'plug-in-hybrid' })],
      diagnosticRequirements: 'Verify the BEV, plug-in hybrid or other exact configuration. Combustion and high-voltage procedures require separate capability decisions.' }),
  system('tesla-touchscreen', 'Tesla touchscreen and centre display', 'شاشة تسلا الوسطية', 'infotainment', ['tesla'], displayComponents, displaySymptoms, [headUnit],
    { aliases: ['Tesla MCU', 'Tesla center display', 'شاشة تسلا'], fitments: [fitment('tesla', 'Model S', teslaModelS, '2021+ Model S manual lists touchscreen hardware and functions. Audit period ends in 2026; confirm hardware revision.', { years: { from: 2021, to: 2026 }, powertrain: 'battery-electric' }),
      fitment('tesla', 'Model 3', 'https://www.tesla.com/ownersmanual/2017_2023_model3/en_ae/GUID-518C51C1-E9AC-4A68-AE12-07F4FF8C881E.html', 'UAE 2017–2023 manual documents the centre touchscreen. Confirm options, software and hardware revision.', { years: { from: 2017, to: 2023 }, powertrain: 'battery-electric' }),
      fitment('tesla', 'Model 3', 'https://www.tesla.com/ownersmanual/model3/en_ae/GUID-518C51C1-E9AC-4A68-AE12-07F4FF8C881E.html', 'UAE 2024+ documentation; the registry records 2024–2026 through this audit. Confirm software, screen position and hardware revision.', { years: { from: 2024, to: 2026 }, powertrain: 'battery-electric' })] }),
  system('tesla-low-voltage', 'Tesla low-voltage electrical systems', 'نظام كهرباء الجهد المنخفض في تسلا', 'electrical', ['tesla'], ['low-voltage-battery', 'wiring-harness'], ['battery-warning', 'screen-black'], [battery, electrical],
    { aliases: ['low-voltage system', 'Tesla 12V or LV battery'], fitments: [fitment('tesla', 'Model S', 'https://www.tesla.com/ownersmanual/models/en_eu/GUID-B2B9E17B-E1D5-4C48-9306-AC62A375038D.html', '2021+ Model S manual documents an auxiliary low-voltage supply through the audit window; chemistry and voltage vary.', { years: { from: 2021, to: 2026 }, powertrain: 'battery-electric' })],
      diagnosticRequirements: 'Confirm nominal voltage and battery architecture. The low-voltage inquiry does not cover high-voltage traction battery work.' }),
  system('tesla-air-suspension', 'Tesla Model S air suspension', 'تعليق تسلا موديل إس الهوائي', 'suspension', ['tesla'], suspensionComponents, suspensionSymptoms, [suspension],
    { aliases: ['Smart Air Suspension', 'Tesla air suspension'], fitments: [fitment('tesla', 'Model S', teslaModelS, '2021+ Model S owner documentation includes air suspension through this audit window; verify fitted hardware.', { years: { from: 2021, to: 2026 }, powertrain: 'battery-electric' })] }),
  system('tesla-hvac', 'Tesla electric climate control', 'نظام تكييف تسلا الكهربائي', 'climate', ['tesla'], ['ac-compressor', 'blower-motor', 'blend-door-actuator'], ['ac-not-cooling', 'weak-airflow'], [ac],
    { aliases: ['Tesla HVAC', 'Tesla climate controls'], source: 'https://www.tesla.com/ownersmanual/models/en_us/GUID-4F3599A1-20D9-4A49-B4A0-5261F957C096.html',
      diagnosticRequirements: 'Distinguish cabin diagnostics from electric compressor or other high-voltage components; scope requires confirmation.' }),
  system('tesla-electric-drive', 'Tesla electric drivetrain', 'نظام دفع تسلا الكهربائي', 'drivetrain', ['tesla'], ['electric-drive-unit', 'battery-management-module'], ['dashboard-warning', 'loss-of-power'], [diagnostics],
    { aliases: ['Tesla drive unit', 'Tesla electric powertrain'], source: teslaModelS, diagnosticRequirements: 'Identify motor and traction architecture. No conventional gearbox, engine-oil, exhaust or high-voltage workshop capability follows from the EV record.' }),
  system('mini-operating-system-9', 'MINI Operating System 9', 'نظام ميني أوبريتنغ سيستم 9', 'infotainment', ['mini'], displayComponents, displaySymptoms, [headUnit],
    { aliases: ['MINI OS9', 'MINI round OLED'], source: 'https://www.press.bmwgroup.com/global/article/detail/T0423920EN/new-mini-family-takes-digital-quantum-leap-with-cutting-edge-technology-stack-round-oled-display-and-mini-operating-system-9' }),
  system('mclaren-proactive-chassis-control', 'McLaren Proactive Chassis Control II', 'نظام ماكلارين للتحكم النشط بالهيكل', 'suspension', ['mclaren'], ['shock-absorber', 'active-roll-actuator', 'ride-height-sensor'], ['rough-ride', 'suspension-warning'], [suspension],
    { aliases: ['PCC II', 'Proactive Chassis Control'], fitments: [fitment('mclaren', '720S', 'https://cars.mclaren.com/en/super-series/720s', '720S application; identify chassis hardware before choosing procedures.')] }),
  system('aston-martin-dbx-triple-chamber', 'Aston Martin DBX adaptive air suspension', 'تعليق أستون مارتن دي بي إكس الهوائي', 'suspension', ['aston-martin'], suspensionComponents, suspensionSymptoms, [suspension],
    { aliases: ['DBX triple chamber air suspension', 'DBX adaptive air'], fitments: [fitment('aston-martin', 'DBX', 'https://media.astonmartin.com/aston-martin-unveils-dbx-an-suv-with-the-soul-of-a-sports-car-3/?lang=eng', 'DBX manufacturer launch specifications describe triple-chamber air springs; variants must be verified.')] }),
  system('jaguar-adaptive-dynamics', 'Jaguar Adaptive Dynamics', 'تعليق جاكوار داينامكس المتكيف', 'suspension', ['jaguar'], ['shock-absorber', 'ride-height-sensor'], ['suspension-warning', 'rough-ride'], [suspension],
    { aliases: ['Adaptive Dynamics', 'Jaguar adaptive damping'], fitments: [fitment('jaguar', 'F-TYPE', 'https://pdfgen.config.jaguar.com/jag2/en_xi/f-type_k24/4cb6x/a-50p-575-aawd_a-cecpbs_a-f-type_sr1/jaguar.pdf#page=10', 'Manufacturer-built F-TYPE configuration with Adaptive Dynamics. Applicability varies by option and trim.') ] }),
  system('maserati-nettuno', 'Maserati Nettuno V6', 'محرك مازيراتي نيتونو في 6', 'engine', ['maserati'], ['turbocharger', 'fuel-injector', 'engine-control-unit'], ['loss-of-power', 'engine-misfire'], [mechanical],
    { aliases: ['Nettuno V6', 'Nettuno'], fitments: [fitment('maserati', 'Grecale', 'https://www.maserati.com/global/en/models/grecale/grecale-trofeo', 'Grecale Trofeo only in the cited vehicle specifications.', { powertrain: 'petrol' })] }),
  system('pagani-huayra-active-aerodynamics', 'Pagani Huayra active aerodynamics', 'نظام الديناميكا الهوائية النشط في باجاني هوايرا', 'performance', ['pagani'], ['aero-flap-actuator'], ['dashboard-warning', 'electrical-malfunction'], [diagnostics],
    { aliases: ['Huayra active aero', 'Huayra active flaps'], fitments: [fitment('pagani', 'Huayra', 'https://www.pagani.com/huayra/', 'Manufacturer describes the Huayra active flaps and controls; verify exact build.')],
      diagnosticRequirements: 'Identify the vehicle-specific aero controls; general inspection coverage does not authorize active-aero work.' }),
  system('bugatti-chiron-adaptive-chassis', 'Bugatti Chiron adaptive chassis control', 'نظام شاسيه بوجاتي تشيرون المتكيف', 'suspension', ['bugatti'], ['shock-absorber', 'ride-height-sensor'], ['low-ride-height', 'suspension-warning'], [suspension],
    { aliases: ['Chiron adaptive chassis', 'Chiron ride height control'], fitments: [fitment('bugatti', 'Chiron', 'https://newsroom.bugatti.com/en/models/chiron', 'Chiron reference, with variant-specific settings and specifications to be verified.')] }),
  system('koenigsegg-light-speed-transmission', 'Koenigsegg Light Speed Transmission', 'ناقل كوينيجسيج لايت سبيد', 'transmission', ['koenigsegg'], ['clutch-pack', 'transmission-control-unit'], gearboxSymptoms, [transmission],
    { aliases: ['LST', 'Light Speed Transmission'], fitments: [fitment('koenigsegg', 'Jesko', 'https://www.koenigsegg.com/technical-specifications-jesko-attack', 'Jesko Attack manufacturer specifications; verify specific track or homologation variant.')] }),
  system('volvo-vida', 'Volvo VIDA diagnostics', 'نظام فولفو فيدا للتشخيص', 'electrical', ['volvo'], ['network-gateway', 'engine-control-unit'], ['dashboard-warning', 'module-communication-error'], [diagnostics],
    { aliases: ['VIDA', 'Volvo diagnostics'], source: 'https://www.volvotechinfo.com/vida', diagnosticRequirements: 'Confirm read, actuation, adaptation and programming permissions separately for the VIN.' }),
  system('chevrolet-magnetic-ride-control', 'Chevrolet Magnetic Ride Control', 'تعليق شفروليه ماجنتك رايد', 'suspension', ['chevrolet', 'corvette'], ['shock-absorber', 'ride-height-sensor'], ['suspension-warning', 'rough-ride'], [suspension],
    { aliases: ['Chevrolet MRC', 'Corvette Magnetic Selective Ride'], source: 'https://www.chevrolet.com/support/vehicle/driving-safety/driver-assistance/magnetic-ride-control',
      fitments: [fitment('corvette', 'C8 Stingray', 'https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2021/chevrolet/corvette/2021-chevrolet-corvette-owners-manual.pdf#page=213', '2021 owner manual contains fitted Magnetic Ride Control guidance; option and trim dependent.', { generation: 'C8', years: { from: 2021, to: 2021 } })] }),
  system('corvette-c8-dual-clutch', 'Corvette C8 dual-clutch transmission', 'قير كورفيت سي 8 ثنائي الكلتش', 'transmission', ['corvette'], ['clutch-pack', 'transmission-mechatronics'], gearboxSymptoms, [transmission],
    { aliases: ['C8 DCT', 'Corvette dual clutch'], editorialSource: '/brands/corvette-service-dubai', diagnosticRequirements: 'Verify the C8 transmission code. Keep C6 and C7 manual or automatic variants separate.' }),
  system('gmc-yukon-air-ride', 'GMC Air Ride Adaptive Suspension', 'تعليق جي إم سي إير رايد الهوائي', 'suspension', ['gmc'], suspensionComponents, suspensionSymptoms, [suspension],
    { aliases: ['Yukon Air Ride', 'GMC adaptive air suspension'], fitments: [fitment('gmc', 'Yukon', 'https://www.gmc.com/content/gmc/na/us/en/index/suvs/yukon.html', 'Manufacturer Yukon specifications list air suspension for selected trims and packages.')] }),
  system('hummer-ev-extract-mode', 'HUMMER EV Extract Mode', 'وضع الرفع إكستراكت في همر الكهربائية', 'suspension', ['hummer', 'gmc'], [...suspensionComponents, 'network-gateway'], ['low-ride-height', 'suspension-warning'], [suspension],
    { aliases: ['HUMMER EV adaptive air ride', 'Extract Mode'], source: 'https://www.gmc.com/support/vehicle/driving-safety/tires-wheels/extract-mode?documentId=CSP101',
      fitments: [fitment('hummer', 'Hummer EV SUV', 'https://www.gmc.com/electric/hummer-ev/suv', 'Electric SUV documentation describes Extract Mode and adaptive air suspension availability.', { powertrain: 'battery-electric' })],
      diagnosticRequirements: 'Separate legacy Hummer combustion vehicles from HUMMER EV. Treat high-voltage service as unconfirmed.' }),
  system('ford-sync-4', 'Ford SYNC 4', 'نظام فورد سينك 4', 'infotainment', ['ford'], displayComponents, [...displaySymptoms, 'carplay-not-working'], [headUnit],
    { aliases: ['SYNC 4', 'Ford Sync', 'سينك فورد'], fitments: [fitment('ford', 'F-150', 'https://www.ford.com/trucks/f150/2026/', '2026 F-150 manufacturer model specifications list SYNC 4.', { years: { from: 2026, to: 2026 } })] }),
  system('ford-ecoboost', 'Ford EcoBoost powertrain', 'محرك فورد إيكوبوست', 'engine', ['ford'], ['turbocharger', 'fuel-injector', 'engine-control-unit'], ['loss-of-power', 'engine-misfire'], [mechanical],
    { aliases: ['EcoBoost', 'Ford turbo petrol'], fitments: [fitment('ford', 'F-150', 'https://www.ford.com/trucks/f150/2026/', '2026 F-150 XL EcoBoost manufacturer specification; verify engine by VIN.', { years: { from: 2026, to: 2026 }, powertrain: 'petrol' })] }),
  system('lincoln-digital-experience', 'Lincoln Digital Experience', 'نظام لينكولن ديجيتال إكسبيرينس', 'infotainment', ['lincoln'], displayComponents, displaySymptoms, [headUnit],
    { aliases: ['Lincoln infotainment', 'Lincoln panoramic display'], fitments: [fitment('lincoln', 'Navigator', 'https://media.lincoln.com/content/dam/lincolnmedia/lna/us/product/2025/navigator/2025-Lincoln-Navigator-Technical-Specs.pdf#page=4', '2025 Navigator label in manufacturer technical specifications.', { years: { from: 2025, to: 2025 } })] }),
  system('chrysler-uconnect-5', 'Chrysler Uconnect 5', 'نظام كرايسلر يوكونكت 5', 'infotainment', ['chrysler'], displayComponents, [...displaySymptoms, 'carplay-not-working'], [headUnit],
    { aliases: ['Uconnect', 'Pacifica touchscreen'], fitments: [fitment('chrysler', 'Pacifica', 'https://www.chrysler.com/pacifica/technology.html', 'Manufacturer technology page describes a Uconnect 5 configuration. Verify market and year.') ] }),
  system('dodge-uconnect', 'Dodge Uconnect', 'نظام دودج يوكونكت', 'infotainment', ['dodge'], displayComponents, [...displaySymptoms, 'carplay-not-working'], [headUnit],
    { aliases: ['Uconnect', 'Dodge radio screen'], fitments: [fitment('dodge', 'Durango', 'https://www.dodge.com/durango/technology.html', '2026 Durango Uconnect technology listing; confirm exact trim and fitted display.', { years: { from: 2026, to: 2026 } })] }),
  system('jeep-rock-trac', 'Jeep Rock-Trac four-wheel drive', 'نظام جيب روك تراك للدفع الرباعي', 'drivetrain', ['jeep'], ['transfer-case', 'differential', 'cv-joint'], ['driveline-binding'], [mechanical],
    { aliases: ['Rock-Trac', 'Jeep low range'], fitments: [fitment('jeep', 'Wrangler', 'https://www.jeep.com/wrangler/capability.html', 'Named Rock-Trac Wrangler options only. Distinguish Command-Trac and Selec-Trac variants.') ] }),
  system('subaru-symmetrical-awd', 'Subaru Symmetrical All-Wheel Drive', 'نظام سوبارو للدفع الرباعي المتماثل', 'drivetrain', ['subaru'], ['differential', 'cv-joint'], ['driveline-binding'], [mechanical],
    { aliases: ['Symmetrical AWD', 'Subaru AWD'], fitments: [fitment('subaru', 'Outback', 'https://www.subaru.com/services/vehicles/pdf/trimComparison/2026/OBK#page=2', 'US 2026 Outback comparison document; verify drivetrain and trim.', { years: { from: 2026, to: 2026 } })] }),
  system('subaru-lineartronic', 'Subaru Lineartronic CVT', 'ناقل سوبارو لاينارترونيك سي في تي', 'transmission', ['subaru'], ['transmission-control-unit', 'transmission-valve-body'], gearboxSymptoms, [transmission],
    { aliases: ['Lineartronic', 'Subaru CVT'], source: 'https://www.subaru.com/services/vehicles/pdf/trimComparison/2026/OBK#page=2' }),
  system('genesis-road-preview-suspension', 'Genesis electronically controlled suspension with Road Preview', 'تعليق جينيسيس الإلكتروني مع معاينة الطريق', 'suspension', ['genesis'], ['shock-absorber', 'ride-height-sensor'], ['suspension-warning', 'rough-ride'], [suspension],
    { aliases: ['Road Preview', 'ECS Road Preview'], source: 'https://www.genesis.com/content/dam/genesis-p2/id/assets/support/download-center/genesis-g80-manual-en-250825.pdf#page=290',
      diagnosticRequirements: 'Confirm the exact equipped build before applying camera or damping diagnostics.' }),
  system('jetour-t2-dct', 'Jetour T2 dual-clutch drivetrain', 'ناقل جيتور تي 2 ثنائي الكلتش', 'transmission', ['jetour'], ['clutch-pack', 'transmission-mechatronics'], gearboxSymptoms, [transmission],
    { aliases: ['T2 DCT', 'قير جيتور T2'], fitments: [fitment('jetour', 'T2', 'https://www.jetouruae.com/static/pdfs/jetour-t2-2025my-04.11.2024.pdf#page=12', 'UAE 2025 T2 petrol specifications; identify engine and fitted gearbox.', { years: { from: 2025, to: 2025 }, powertrain: 'petrol' })],
      diagnosticRequirements: 'Separate the documented petrol application from the T2 i-DM electrified powertrain.' }),
  system('jetour-t2-i-dm', 'Jetour T2 i-DM hybrid system', 'نظام جيتور تي 2 آي دي إم الهجين', 'drivetrain', ['jetour'], ['electric-drive-unit', 'battery-management-module', 'engine-control-unit'], ['dashboard-warning', 'loss-of-power'], [diagnostics],
    { aliases: ['T2 i-DM', 'Jetour PHEV'], fitments: [fitment('jetour', 'T2 i-DM', 'https://www.jetouruae.com/static/pdfs/jetour-t2idm-2026.pdf#page=2', 'UAE 2026 T2 i-DM specification; inspect exact architecture and workshop permissions.', { years: { from: 2026, to: 2026 }, powertrain: 'plug-in-hybrid' })] }),
  system('rox-01-range-extender', 'ROX 01 extended-range electric drive', 'نظام روكس 01 الكهربائي ممتد المدى', 'drivetrain', ['rox'], ['electric-drive-unit', 'battery-management-module', 'engine-control-unit'], ['dashboard-warning', 'loss-of-power'], [diagnostics],
    { aliases: ['ROX 01 EREV', 'ROX extended range'], fitments: [fitment('rox', 'ROX 01', 'https://www.roxmotor.com/en/rox01/configuration/', 'Manufacturer labels ROX 01 as extended-range electric. Confirm market/configuration.', { powertrain: 'range-extender' })],
      diagnosticRequirements: 'Separate the engine used for range extension from electric drive and high-voltage repairs. A range-extender label does not establish approved gearbox or engine service scope.' }),
];
