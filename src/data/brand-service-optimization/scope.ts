import type { BrandServiceCombo, ServiceKey } from '@/data/brandServices';

const preliminaryBrands = new Set(['bugatti-service-dubai', 'koenigsegg-service-dubai', 'pagani-service-dubai']);

const reviewTopics: Record<ServiceKey, readonly [string, string]> = {
  'oil-change': ['engine oil and maintenance', 'زيت المحرك والصيانة'],
  'brake-repair': ['braking concerns', 'أعراض الفرامل'],
  'transmission-repair': ['gearbox concerns', 'أعراض ناقل الحركة'],
  'ac-repair': ['cabin cooling', 'تبريد المقصورة'],
  'suspension-repair': ['ride and suspension concerns', 'الركوب والتعليق'],
  'engine-diagnostics': ['engine and warning messages', 'المحرك ورسائل التحذير'],
  'mechanical-repair': ['mechanical concerns', 'الأعراض الميكانيكية'],
  'steering-repair': ['steering concerns', 'أعراض التوجيه'],
  'battery-replacement': ['low-voltage battery concerns', 'البطارية منخفضة الجهد'],
  'electrical-repair': ['electrical concerns', 'الأعطال الكهربائية'],
  'exhaust-repair': ['exhaust concerns', 'أعراض نظام العادم'],
  'fuel-system-repair': ['fuel-system concerns', 'أعراض نظام الوقود'],
  'body-repair': ['bodywork and paint concerns', 'الهيكل والطلاء'],
  'tire-repair': ['tyres and wheels', 'الإطارات والعجلات'],
  'soft-close-door-installation': ['door equipment enquiries', 'استفسارات تجهيزات الأبواب'],
};

export function preliminaryServiceReview(combo: BrandServiceCombo, isArabic: boolean) {
  if (!preliminaryBrands.has(combo.brandSlug)) return undefined;
  const topic = reviewTopics[combo.serviceSlug][isArabic ? 1 : 0];
  const name = isArabic
    ? `استفسار عن ${topic} لسيارة ${combo.brandName}`
    : `${combo.brandName} ${topic} enquiry`;
  const heroCopy = isArabic
    ? `أرسل بيانات ${combo.brandName} ووصف المشكلة للاستفسار عن ${topic} لدى ديجي-تك في القوز الصناعية 3، دبي. نراجع إمكانية الفحص أو الإحالة قبل ترتيب نقل السيارة أو تأكيد الموعد.`
    : `Share your vehicle details and the concern for a preliminary ${combo.brandName} review at DIGI-TEC in Al Quoz Industrial Area 3, Dubai. The workshop checks whether it can assess the vehicle or should refer it before you arrange transport or a visit.`;
  const partsCopy = isArabic
    ? 'يتوقف قبول العمل على تأكيد معدات الرفع والإجراءات والقطع والدعم المتخصص للسيارة المحددة. قد تستدعي النتيجة الإحالة إلى مختص قبل أي تفكيك أو طلب للقطع.'
    : 'The vehicle-specific procedure, handling and lifting equipment, compatible parts and specialist support must be confirmed first. The review may lead to a specialist referral before any dismantling or parts are requested.';
  return {
    ...combo,
    serviceName: topic,
    serviceType: isArabic ? `مراجعة أولية: ${topic}` : `Preliminary enquiry for ${topic}`,
    h1: isArabic ? `${name} في دبي` : `${name} in Dubai`,
    metaTitle: isArabic ? `${name} في دبي | ديجي-تك` : `${name} Dubai | DIGI-TEC`,
    metaDescription: isArabic
      ? `استفسر عن ${topic} لسيارة ${combo.brandName} في القوز. نؤكد إمكانية الفحص والإجراء والدعم قبل الحجز.`
      : `Request a preliminary review of ${topic} for your ${combo.brandName} in Al Quoz. Access, parts and specialist support are confirmed before booking.`,
    heroCopy,
    models: [],
    symptoms: [],
    processSteps: [],
    partsCopy,
    faqs: [{
      question: isArabic ? 'ما المعلومات اللازمة للمراجعة قبل نقل السيارة؟' : 'What should I share before transporting the vehicle?',
      answer: isArabic
        ? 'أرسل الطراز والسنة والنسخة ونص التحذير أو تقرير الفحص السابق إن وجد. اذكر أي متطلبات معروفة للنقل أو الرفع. نراجع هذه البيانات لتأكيد الفحص الممكن أو الإحالة المناسبة.'
        : 'Send the model, year, variant and the exact warning or previous inspection report if available. Mention any known transport or lifting requirements. The workshop uses these details to discuss an available assessment or suitable referral.',
    }],
  } satisfies BrandServiceCombo;
}

// Exact battery-electric model labels inherited by some combustion/gearbox cards.
// Shared names such as Macan and XC40 are resolved from the vehicle specification.
const batteryElectricOnly: Record<string, readonly string[]> = {
  'audi-service-dubai': ['e-tron GT', 'Q4 e-tron', 'Q6 e-tron', 'A6 e-tron'],
  'bmw-service-dubai': ['i4', 'i5', 'i7', 'iX', 'iX1', 'iX2', 'iX3'],
  'cadillac-service-dubai': ['Lyriq', 'Optiq', 'Vistiq'],
  'chevrolet-service-dubai': ['Silverado EV', 'Blazer EV', 'Equinox EV'],
  'dodge-service-dubai': ['Charger Daytona'],
  'ford-service-dubai': ['Mustang Mach-E', 'F-150 Lightning'],
  'genesis-service-dubai': ['GV60', 'Electrified G80', 'Electrified GV70'],
  'gmc-service-dubai': ['HUMMER EV', 'Sierra EV'],
  'hummer-service-dubai': ['HUMMER EV', 'Hummer EV Pickup', 'Hummer EV SUV'],
  'jaguar-service-dubai': ['I-PACE'],
  'mini-service-dubai': ['Aceman'],
  'porsche-service-dubai': ['Taycan', 'Macan Electric'],
  'rolls-royce-service-dubai': ['Spectre'],
  'volkswagen-service-dubai': ['ID.3', 'ID.4', 'ID.5', 'ID.7', 'ID. Buzz'],
  'volvo-service-dubai': ['EX30', 'EX40', 'EC40', 'EX90', 'C40 Recharge'],
};

const fittedPowertrainScope: Partial<Record<ServiceKey, readonly [string, string]>> = {
  'oil-change': [
    'Engine oil and filter work applies to a fitted combustion engine. For a hybrid, identify the engine and its service schedule. Battery-electric models have different maintenance requirements.',
    'تخص خدمة زيت المحرك والفلتر السيارات المزودة بمحرك احتراق. في الطراز الهجين نحدد المحرك وجدول صيانته. تختلف بنود صيانة السيارة الكهربائية بالكامل.',
  ],
  'fuel-system-repair': [
    'Fuel-system assessment applies to vehicles with a combustion engine and the relevant fuel equipment, including applicable hybrids. The actual engine and fault determine the available checks.',
    'يخص فحص نظام الوقود محركات الاحتراق المجهزة بالنظام المعني، بما فيها الطرازات الهجينة المناسبة. يتحدد الفحص من المحرك الفعلي والأعراض.',
  ],
  'exhaust-repair': [
    'Conventional exhaust assessment applies to vehicles fitted with a combustion engine. For a hybrid, report whether the noise or smell starts when that engine runs.',
    'يخص فحص العادم التقليدي السيارات المزودة بمحرك احتراق. إذا كانت السيارة هجينة فاذكر إن كان الصوت أو الرائحة يظهران عند تشغيل محرك الاحتراق.',
  ],
  'transmission-repair': [
    'Identify the fitted gearbox before asking about fluid service or internal repair. Battery-electric drive-unit faults require a different diagnostic route.',
    'نحدد القير المركّب قبل بحث تغيير السائل أو الإصلاح الداخلي. تتطلب أعطال وحدة الدفع الكهربائية بالكامل مسار فحص مختلفاً.',
  ],
  'engine-diagnostics': [
    'Engine-specific tests depend on the fitted combustion engine. For an electric-drive warning, share the exact message so the available checks or referral can be confirmed separately.',
    'تتوقف فحوص المحرك على محرك الاحتراق المركّب. عند ظهور تحذير في منظومة دفع كهربائية، أرسل نص الرسالة لتحديد الفحص المتاح أو الإحالة بشكل مستقل.',
  ],
};

export function qualifyFittedPowertrain(combo: BrandServiceCombo, isArabic: boolean) {
  const bevModels = batteryElectricOnly[combo.brandSlug];
  const scope = fittedPowertrainScope[combo.serviceSlug];
  if (!bevModels || !scope) return undefined;
  const models = combo.models.filter(model => !bevModels.some(bev => model.toLowerCase() === bev.toLowerCase()));
  // Established, already scoped specialist copy is preserved when the model list is applicable.
  if (models.length === combo.models.length && ['bmw-service-dubai', 'porsche-service-dubai', 'rolls-royce-service-dubai'].includes(combo.brandSlug)) {
    return undefined;
  }
  return { combo: { ...combo, models }, notice: scope[isArabic ? 1 : 0] };
}

const combustionKeys = new Set<ServiceKey>(['oil-change', 'exhaust-repair', 'fuel-system-repair']);
const inspectionKeys = new Set<ServiceKey>(['battery-replacement', 'transmission-repair', 'mechanical-repair']);

export function alignElectrifiedServiceHeading(combo: BrandServiceCombo, isArabic: boolean) {
  const { brandSlug, brandName, serviceSlug, serviceName } = combo;
  const isByd = brandSlug === 'byd-service-dubai';
  const isRox = brandSlug === 'rox-service-dubai';
  const isTesla = brandSlug === 'tesla-service-dubai';
  const limitedCombustion = (isByd || isRox) && combustionKeys.has(serviceSlug);
  const limitedInspection = ((isByd || isRox) && inspectionKeys.has(serviceSlug))
    || (isTesla && (serviceSlug === 'battery-replacement' || serviceSlug === 'mechanical-repair'));
  if ((!limitedCombustion && !limitedInspection) || (isRox && serviceSlug === 'oil-change')) {
    return undefined;
  }
  const h1 = isArabic ? `${serviceName} لسيارة ${brandName} في دبي` : `${brandName} ${serviceName} in Dubai`;
  const qualified = { ...combo, h1, metaTitle: `${h1} | ${isArabic ? 'ديجي-تك' : 'DIGI-TEC'}` };
  if (!limitedCombustion) return { ...qualified, metaDescription: combo.heroCopy };

  const engine = isArabic ? (isRox ? 'محرك مولد المدى' : 'محرك الاحتراق في الطراز الهجين الملائم')
    : (isRox ? 'the range-extender engine' : 'the combustion engine on an applicable hybrid');
  const boundary = isArabic
    ? `يخص هذا الاستفسار ${engine} والتجهيزات المرتبطة به. يُحدد الفحص والعمل المتاح حسب منظومة السيارة والعطل. تتطلب بطارية الجر والجهد العالي والشحن مراجعة منفصلة.`
    : `This enquiry applies to ${engine} and its fitted equipment. Inspection and available work depend on the vehicle and reported concern. Traction battery, high-voltage and charging work need separate review.`;
  return {
    ...qualified,
    metaDescription: boundary,
    heroCopy: boundary,
    symptoms: isArabic ? ['اذكر نص التنبيه وموعد ظهوره', 'صف إن كان العطل يظهر عند عمل محرك الاحتراق']
      : ['Share the warning and when it appears', 'Describe whether the symptom appears while the combustion engine runs'],
    processSteps: [{
      title: isArabic ? 'تحديد تجهيزات المحرك والفحص الممكن' : 'Identify the engine equipment and available checks',
      description: boundary,
    }],
    partsCopy: isArabic ? 'تُحدد القطع والإجراء بعد التأكد من المكونات المركبة والنتائج.' : 'Parts, test access and procedures are confirmed from the fitted equipment and inspection findings.',
    faqs: [{ question: isArabic ? 'ما منظومة الدفع التي يغطيها الاستفسار؟' : 'Which equipment does this enquiry cover?', answer: boundary }],
  };
}
