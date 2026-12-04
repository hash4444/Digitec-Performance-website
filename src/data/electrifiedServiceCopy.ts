import type { BrandServiceCombo, ServiceKey } from './brandServices';

type LocalizedText = { en: string; ar: string };

const lowVoltageBattery = { en: 'Low-Voltage Battery Check', ar: 'فحص البطارية منخفضة الجهد' };

const serviceLabels: Record<string, Partial<Record<ServiceKey, LocalizedText>>> = {
  'tesla-service-dubai': {
    'battery-replacement': lowVoltageBattery,
    'mechanical-repair': { en: 'Chassis and Mechanical Inspection', ar: 'فحص الشاسيه والمكونات الميكانيكية' },
  },
  'byd-service-dubai': {
    'battery-replacement': lowVoltageBattery,
    'transmission-repair': { en: 'Driveability Assessment', ar: 'فحص أداء نظام الدفع' },
    'engine-diagnostics': { en: 'Vehicle Diagnostics', ar: 'تشخيص أعطال السيارة' },
    'mechanical-repair': { en: 'Mechanical Inspection', ar: 'فحص المكونات الميكانيكية' },
    'oil-change': { en: 'Hybrid Engine Oil Service', ar: 'خدمة زيت محرك الطراز الهجين' },
    'exhaust-repair': { en: 'Hybrid Exhaust Inspection', ar: 'فحص عادم الطراز الهجين' },
    'fuel-system-repair': { en: 'Hybrid Fuel-System Inspection', ar: 'فحص نظام الوقود للطراز الهجين' },
  },
  'rox-service-dubai': {
    'battery-replacement': lowVoltageBattery,
    'transmission-repair': { en: 'Driveability Assessment', ar: 'فحص أداء نظام الدفع' },
    'engine-diagnostics': { en: 'Vehicle Diagnostics', ar: 'تشخيص أعطال السيارة' },
    'mechanical-repair': { en: 'Mechanical Inspection', ar: 'فحص المكونات الميكانيكية' },
    'oil-change': { en: 'Range-Extender Oil Service', ar: 'خدمة زيت محرك مولد المدى' },
    'exhaust-repair': { en: 'Range-Extender Exhaust Enquiry', ar: 'استفسار عن عادم مولد المدى' },
    'fuel-system-repair': { en: 'Range-Extender Fuel-System Enquiry', ar: 'استفسار عن نظام وقود مولد المدى' },
  },
};

export function getElectrifiedServiceLabel(brandSlug: string, service: ServiceKey, isArabic: boolean) {
  return serviceLabels[brandSlug]?.[service]?.[isArabic ? 'ar' : 'en'];
}

const driveabilityScope = {
  'byd-service-dubai': {
    en: 'BYD battery-electric models use electric drive units. DM-i plug-in hybrids have a different fitted powertrain. Share the model, year, VIN and warning so DIGI-TEC can confirm what can be assessed. Availability of internal drive-unit, transaxle or high-voltage work requires separate confirmation.',
    ar: 'تستخدم طرازات BYD الكهربائية وحدات دفع كهربائية، بينما تختلف منظومة الدفع في طرازات DM-i الهجينة القابلة للشحن. أرسل الطراز وسنة الصنع ورقم الهيكل ونص التحذير لتأكيد الفحص المتاح. يتطلب العمل داخل وحدة الدفع أو الناقل الهجين أو نظام الجهد العالي تأكيداً منفصلاً.',
  },
  'rox-service-dubai': {
    en: 'ROX 01 propulsion comes from electric motors, and its range extender generates power. DIGI-TEC can review the reported symptom and confirm the available assessment. High-voltage or internal electric-drive repair capability has not been verified.',
    ar: 'تدفع المحركات الكهربائية سيارة ROX 01، ويولد محرك الاحتراق الطاقة لزيادة المدى. نراجع الأعراض لتأكيد الفحص المتاح. يتطلب إصلاح وحدة الدفع الكهربائية أو الجهد العالي تحققاً منفصلاً من توفر الخدمة.',
  },
} satisfies Record<string, LocalizedText>;

const combustionScope = {
  'byd-service-dubai': {
    en: 'This service applies only to the combustion engine and its fitted equipment on a confirmed compatible BYD hybrid. Battery-electric BYD models use a separate electric drive system. Share the VIN to confirm inspection and repair availability.',
    ar: 'تقتصر هذه الخدمة على محرك الاحتراق وتجهيزاته في طراز BYD هجين متوافق. تستخدم طرازات BYD الكهربائية منظومة دفع كهربائية منفصلة. أرسل رقم الهيكل لتأكيد توفر الفحص والإصلاح.',
  },
  'rox-service-dubai': {
    en: 'This enquiry concerns the fitted combustion generator and its equipment. ROX 01 uses electric motors for propulsion. Share the VIN and concern so the workshop can confirm what it can assess.',
    ar: 'يخص هذا الاستفسار محرك الاحتراق المولد للطاقة وتجهيزاته. تستخدم ROX 01 محركات كهربائية للدفع. أرسل رقم الهيكل والمشكلة لتأكيد نطاق الفحص المتاح.',
  },
} satisfies Record<string, LocalizedText>;

export function applyElectrifiedServiceCopy(combo: BrandServiceCombo, isArabic: boolean): BrandServiceCombo {
  const { brandName, brandSlug, serviceSlug } = combo;
  const language = isArabic ? 'ar' : 'en';
  if (!Object.prototype.hasOwnProperty.call(serviceLabels, brandSlug)) return combo;

  const label = getElectrifiedServiceLabel(brandSlug, serviceSlug, isArabic);
  const qualified = label ? {
    ...combo,
    serviceName: label,
    serviceType: label,
    whatsAppMessage: isArabic
      ? `مرحباً ديجي-تك، أريد الاستفسار عن ${label} لسيارة ${brandName}. سأرسل الطراز وسنة الصنع ورقم الهيكل والأعراض.`
      : `Hi DIGI-TEC, I would like to enquire about ${label.toLowerCase()} for my ${brandName}. I can share the model, year, VIN and symptoms.`,
  } : combo;

  if (serviceSlug === 'battery-replacement') {
    const scope = isArabic
      ? 'يخص هذا المسار البطارية منخفضة الجهد. نحدد مواصفاتها من رقم الهيكل والتجهيزات ونراجع التحذير والأعراض قبل تأكيد الفحص أو الاستبدال. تتطلب بطارية الجر أو أنظمة الجهد العالي تأكيداً منفصلاً.'
      : 'This enquiry covers the fitted low-voltage battery. The workshop checks the VIN, battery specification and symptoms before confirming available testing or replacement. Traction-battery and other high-voltage work require separate confirmation.';
    return {
      ...qualified,
      heroCopy: scope,
      symptoms: isArabic
        ? ['تحذير بانخفاض الجهد أو طلب استبدال البطارية', 'تعذر تشغيل السيارة أو فقدان بعض الوظائف الكهربائية', 'تكرر التحذيرات بعد التوقف لفترة']
        : ['Low-voltage or replace-battery warning', 'Vehicle does not power on or electrical functions are unavailable', 'Repeated electrical warnings after parking'],
      processSteps: isArabic
        ? [{ title: 'تحديد البطارية المركبة', description: 'نراجع مواصفات الجهد والتقنية حسب بيانات السيارة.' }, { title: 'تأكيد الفحص المتاح', description: 'نراجع التحذير ونتائج الفحص قبل اقتراح العمل أو القطعة المناسبة.' }]
        : [{ title: 'Identify the fitted battery', description: 'Confirm voltage and battery technology for the exact vehicle.' }, { title: 'Confirm the available checks', description: 'Review the warning and findings before proposing a compatible part or repair.' }],
      partsCopy: scope,
      faqs: [isArabic
        ? { question: 'هل يشمل الفحص بطارية الجر؟', answer: scope }
        : { question: 'Does this enquiry include the traction battery?', answer: scope }],
    };
  }

  if (serviceSlug === 'ac-repair') {
    return {
      ...qualified,
      symptoms: isArabic
        ? ['ضعف تبريد المقصورة أو تدفق الهواء', 'صوت غير معتاد أو ظهور تحذير عند طلب التبريد', 'تفاوت التبريد بين مناطق المقصورة']
        : ['Weak cabin cooling or airflow', 'Unusual noise or a warning when cabin cooling is requested', 'Uneven cooling across cabin zones'],
      heroCopy: `${combo.heroCopy} ${isArabic
        ? 'نحدد نوع الضاغط والتجهيزات قبل الفحص. يتطلب العمل على مكونات التكييف عالية الجهد تأكيداً منفصلاً.'
        : 'The fitted compressor and equipment determine the available checks. Work on high-voltage climate components requires separate confirmation.'}`,
    };
  }

  if (brandSlug === 'tesla-service-dubai' && serviceSlug === 'mechanical-repair') {
    const scope = isArabic
      ? 'يبدأ الفحص بتحديد الطراز والتجهيزات ومصدر الضوضاء أو الاهتزاز. أرسل رقم الهيكل والأعراض لمراجعة الفحص المتاح للشاسيه والتعليق والعجلات. تتطلب أعمال وحدة الدفع الكهربائية والجهد العالي تأكيداً منفصلاً.'
      : 'The inspection starts by identifying the vehicle, fitted equipment and source of the noise or vibration. Share the VIN and symptoms to confirm the available chassis, suspension or wheel inspection. Electric-drive and high-voltage work require separate confirmation.';
    return {
      ...qualified,
      heroCopy: scope,
      symptoms: isArabic
        ? ['ضوضاء أو اهتزاز أثناء السير', 'طرق من التعليق أو تآكل غير منتظم للإطارات', 'تغير ارتفاع السيارة أو استجابتها']
        : ['Noise or vibration while driving', 'Suspension knock or uneven tyre wear', 'A change in ride height or handling'],
      processSteps: isArabic
        ? [{ title: 'تحديد مصدر الأعراض', description: 'نراجع متى تظهر الأعراض والفحوص المناسبة للمكونات المركبة.' }, { title: 'شرح نطاق العمل', description: 'نشارك النتائج ونؤكد القطع والعمل المتاح قبل الموافقة.' }]
        : [{ title: 'Identify the source', description: 'Review when symptoms occur and the appropriate checks for the fitted components.' }, { title: 'Explain the work scope', description: 'Share findings and confirm parts and available work before approval.' }],
      partsCopy: scope,
      faqs: [isArabic
        ? { question: 'ما نطاق فحص الضوضاء أو الاهتزاز؟', answer: scope }
        : { question: 'What does a noise or vibration inspection cover?', answer: scope }],
    };
  }

  if (brandSlug === 'tesla-service-dubai') return qualified;
  const scopeBrand = brandSlug === 'byd-service-dubai' ? 'byd-service-dubai' : 'rox-service-dubai';

  if (serviceSlug === 'transmission-repair') {
    const scope = driveabilityScope[scopeBrand][language];
    return {
      ...qualified,
      metaDescription: scope,
      heroCopy: scope,
      symptoms: isArabic
        ? ['تحذير يظهر أثناء القيادة أو عند اختيار وضع السير', 'انخفاض القدرة أو عدم توفر الدفع', 'ضوضاء أو اهتزاز عند التسارع']
        : ['Warning while driving or selecting a drive mode', 'Reduced power or drive unavailable', 'Noise or vibration under acceleration'],
      processSteps: isArabic
        ? [{ title: 'تحديد منظومة الدفع', description: 'نراجع رقم الهيكل ونص التحذير وظروف ظهور المشكلة.' }, { title: 'تأكيد نطاق الفحص', description: 'يحدد النظام المركب والفحوص المتاحة الخطوة التالية قبل اقتراح العمل.' }]
        : [{ title: 'Identify the powertrain', description: 'Review the VIN, warning message and conditions when the concern occurs.' }, { title: 'Confirm assessment scope', description: 'Use the fitted system and available tests to decide the next step before proposing work.' }],
      partsCopy: scope,
      faqs: [isArabic
        ? { question: 'كيف يُحدد فحص نظام الدفع؟', answer: scope }
        : { question: 'How is the driveability assessment determined?', answer: scope }],
    };
  }

  if (serviceSlug === 'oil-change' || serviceSlug === 'exhaust-repair' || serviceSlug === 'fuel-system-repair') {
    const scope = combustionScope[scopeBrand][language];
    return {
      ...qualified,
      models: scopeBrand === 'byd-service-dubai' ? [] : combo.models,
      heroCopy: `${scope} ${combo.heroCopy}`,
      faqs: [isArabic
        ? { question: 'على أي نظام تنطبق هذه الخدمة؟', answer: scope }
        : { question: 'Which powertrain does this enquiry cover?', answer: scope }, ...combo.faqs],
    };
  }

  if (serviceSlug === 'engine-diagnostics' || serviceSlug === 'mechanical-repair') {
    const scope = driveabilityScope[scopeBrand][language];
    return {
      ...qualified,
      heroCopy: scope,
      symptoms: isArabic
        ? ['تحذير أو تغير في أداء السيارة', 'ضوضاء أو اهتزاز أو تسرب ظاهر', 'فقدان وظيفة كهربائية أو انخفاض القدرة']
        : ['Warning or change in vehicle behaviour', 'Noise, vibration or a visible leak', 'An electrical function becomes unavailable or power is reduced'],
      processSteps: isArabic
        ? [{ title: 'تحديد النظام المتأثر', description: 'نراجع بيانات السيارة والأعراض ونؤكد الاختبارات المتاحة للنظام المركب.' }]
        : [{ title: 'Identify the affected system', description: 'Review the vehicle and symptoms and confirm the available tests for the fitted equipment.' }],
      partsCopy: scope,
      faqs: [isArabic
        ? { question: 'ما المعلومات اللازمة لتأكيد الفحص؟', answer: scope }
        : { question: 'What information is needed to confirm an assessment?', answer: scope }],
    };
  }

  return qualified;
}
