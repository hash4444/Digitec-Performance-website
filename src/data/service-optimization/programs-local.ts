import type { ServiceOptimization } from './types';

export const programsLocal: readonly ServiceOptimization[] = [
  {
    id: 'garage-near-me-dubai', batch: 'L3.8',
    evidence: ['L2 11-canonical-url-ownership.csv / al-quoz-garage', 'src/data/localGaragePages.ts', 'L1 09-local-seo-google-maps-audit.md'],
    en: {
      title: 'Car Workshop Near Al Quoz, Dubai | DIGI-TEC',
      description: 'Planning a workshop visit in Al Quoz Industrial Area 3? Find DIGI-TEC, confirm the inspection you need and contact the team before visiting.',
      sections: [{ heading: 'Plan your visit to Al Quoz Industrial Area 3', paragraphs: [
        'Visit DIGI-TEC Performance Center in Al Quoz Industrial Area 3, Dubai, UAE. Contact the workshop before bringing the car so the team can confirm whether you need a scheduled service, a fault assessment or a different appointment.',
        'If a warning appears only when you start or drive the car, send the exact message and tell us when it appeared. That helps the team plan the inspection before you arrive.',
      ], links: [{ path: '/services/car-diagnostics-dubai', label: 'Vehicle warning and fault diagnosis' }, { path: '/services/car-service-dubai', label: 'Scheduled service appointments' }] }],
    },
    ar: {
      title: 'ورشة سيارات في القوز الصناعية 3 بدبي | ديجي-تك',
      description: 'خطط لزيارة ورشة ديجي-تك في القوز الصناعية 3 بدبي. تواصل مع الورشة قبل الوصول لتحديد موعد الفحص أو الصيانة المناسب لسيارتك.',
      sections: [{ heading: 'قبل زيارة ورشتنا في القوز الصناعية 3', paragraphs: [
        'تقع ورشة ديجي-تك بيرفورمانس في القوز الصناعية 3 بدبي. تواصل معنا قبل إحضار السيارة لتحديد ما إذا كانت تحتاج إلى صيانة دورية أو فحص عطل أو موعد لخدمة أخرى.',
        'إذا ظهر التحذير عند التشغيل أو أثناء القيادة فقط، أرسل نص الرسالة واذكر متى تظهر. يساعد ذلك الفريق على تحديد نوع الفحص قبل حضورك.',
      ], links: [{ path: '/ar/services/car-diagnostics-dubai', label: 'فحص التحذيرات وتشخيص الأعطال' }, { path: '/ar/services/car-service-dubai', label: 'مواعيد الصيانة الدورية' }] }],
    },
  },
  {
    id: 'car-garage-dubai', batch: 'L3.8',
    evidence: ['L2 11-canonical-url-ownership.csv / al-quoz-garage', 'src/data/localGaragePages.ts'],
    en: {
      description: 'Choose the right workshop appointment in Al Quoz, Dubai. Compare scheduled servicing, vehicle fault diagnosis and mechanical repair enquiries at DIGI-TEC.',
      sections: [{ heading: 'Choose between regular service and fault assessment', paragraphs: [
        'Use scheduled servicing for routine maintenance and service reminders. If the vehicle has a new noise, warning or loss of performance, describe the symptom first so the workshop can select an appropriate inspection.',
        'A previous estimate or diagnostic report can help the team understand the history. The inspection establishes which work the vehicle needs and what the agreed estimate covers.',
      ], links: [{ path: '/services/mechanical-repair-dubai', label: 'Mechanical repair and inspection' }, { path: '/services/car-service-dubai', label: 'Regular servicing and maintenance' }, { path: '/brands', label: 'Browse vehicle brand pages' }] }],
    },
    ar: {
      description: 'اختر موعد الورشة المناسب في القوز بدبي. يوضح ديجي-تك الفرق بين الصيانة الدورية وفحص الأعطال وطلب الإصلاح الميكانيكي.',
      sections: [{ heading: 'متى تحجز صيانة دورية ومتى تطلب فحص عطل؟', paragraphs: [
        'إذا حان موعد الصيانة أو ظهر تذكير الخدمة، اختر الصيانة الدورية. أما إذا سمعت صوتاً جديداً أو ظهر تحذير أو ضعف في الأداء، فاشرح الأعراض للورشة حتى يحدد الفريق الفحص المناسب.',
        'إذا كان لديك تقرير فحص أو عرض سعر سابق، شاركه لتوضيح تاريخ العطل. يحدد الفحص ما تحتاجه السيارة وما يشمله عرض العمل المتفق عليه.',
      ], links: [{ path: '/ar/services/mechanical-repair-dubai', label: 'الفحص والإصلاح الميكانيكي' }, { path: '/ar/services/car-service-dubai', label: 'الصيانة الدورية للسيارة' }, { path: '/ar/brands', label: 'تصفح صفحات علامات السيارات' }] }],
    },
  },
  {
    id: 'roadside-assistance-dubai', batch: 'L3.8',
    evidence: ['src/data/localGaragePages.ts', 'L2 13-google-maps-service-mapping.csv'],
    en: {
      title: 'Breakdown Assistance & Recovery Coordination Dubai | DIGI-TEC',
      description: 'For a vehicle breakdown in Dubai, contact DIGI-TEC for guidance, recovery coordination where available and follow-up inspection at our Al Quoz workshop.',
      sections: [{ heading: 'What to share when arranging recovery', paragraphs: [
        'Once you are safe, share the vehicle location, make, model and warning message. Tell the team whether the vehicle lost power, overheated or would not start. Confirm recovery availability and arrangements before relying on transport.',
        'If the car arrives at the Al Quoz workshop, the team can arrange an inspection for the reported fault. Recovery and workshop repair are separate decisions.',
      ], links: [{ path: '/services/car-diagnostics-dubai', label: 'Fault diagnosis after recovery' }] }],
    },
    ar: {
      description: 'إذا تعطلت سيارتك في دبي، تواصل مع ديجي-تك لمعرفة الخطوة المناسبة وتنسيق نقلها عند توفره ثم ترتيب الفحص في ورشتنا بالقوز.',
      sections: [{ heading: 'ما المعلومات المطلوبة لتنسيق نقل السيارة؟', paragraphs: [
        'بعد الوصول إلى مكان آمن، شارك موقع السيارة ونوعها وطرازها ونص التحذير. وضّح إذا توقفت السيارة عن التشغيل أو ارتفعت حرارتها أو فقدت قوتها. تأكد من توفر النقل وترتيباته قبل الاعتماد عليه.',
        'عند وصول السيارة إلى ورشتنا في القوز، يمكن ترتيب فحص للعطل المبلغ عنه. يُتفق على نقل السيارة والعمل داخل الورشة كلٌ على حدة.',
      ], links: [{ path: '/ar/services/car-diagnostics-dubai', label: 'تشخيص العطل بعد وصول السيارة' }] }],
    },
  },
  {
    id: 'tuning', batch: 'L3.8',
    evidence: ['src/data/tuningCars.ts', 'src/data/tuningPublication.ts', 'src/data/tuningModelPages.ts', 'L2 11-canonical-url-ownership.csv / historical-tuning'],
    en: {
      sections: [{ heading: 'Confirm the vehicle before choosing a GAD package', paragraphs: [
        'Start with the model, model year, engine and any existing modifications. Package names and stage numbers are specific to the published vehicle application. The parts and software listed for one engine or gearbox do not carry over to a different generation.',
        'If the car has an unresolved warning, a drivability fault or a gearbox concern, begin with the appropriate inspection before discussing a performance package in Al Quoz.',
      ], links: [{ path: '/tuning/mercedes-amg-c63', label: 'Existing AMG C63 W205 tuning guide' }, { path: '/services/car-diagnostics-dubai', label: 'Fault assessment before tuning' }] }],
    },
    ar: {
      sections: [{ heading: 'تأكد من مواصفات السيارة قبل اختيار حزمة GAD', paragraphs: [
        'ابدأ بالطراز وسنة الصنع والمحرك وأي تعديلات سابقة. اسم المرحلة ومحتواها يخصان السيارة المذكورة في الحزمة. لا تنطبق قطع أو برمجة محرك أو ناقل حركة تلقائياً على جيل آخر.',
        'إذا ظهر تحذير أو خلل أثناء القيادة أو مشكلة في القير، ابدأ بفحص العطل المناسب في القوز قبل مناقشة تعديل الأداء.',
      ], links: [{ path: '/ar/services/car-diagnostics-dubai', label: 'فحص الأعطال قبل تعديل الأداء' }] }],
    },
  },
  {
    id: 'vrx', batch: 'L3.8',
    evidence: ['src/pages/VRX.tsx', 'src/i18n/ar-vrx.ts', 'L2 11-canonical-url-ownership.csv / program ownership'],
    en: {
      sections: [{ heading: 'What to share about your V-Class project', paragraphs: [
        'Send the V-Class model year, wheelbase, current specification and the interior or exterior features you would like to discuss. If the vehicle has been modified before, share that detail so the workshop can check compatibility.',
        'Use the existing VRX enquiry to discuss the project in Al Quoz. For a routine V-Class service or fault inspection, use the Mercedes workshop route.',
      ], links: [{ path: '/brands/mercedes-benz-service-dubai', label: 'Mercedes-Benz workshop services' }] }],
    },
    ar: {
      sections: [{ heading: 'ما المعلومات المفيدة لمناقشة مشروع V-Class؟', paragraphs: [
        'شارك سنة صنع سيارة V-Class وطول قاعدة العجلات ومواصفاتها الحالية والتعديلات الداخلية أو الخارجية التي ترغب في مناقشتها. اذكر أي تعديلات سابقة حتى تتمكن الورشة من التحقق من التوافق.',
        'استخدم رابط الاستفسار عن VRX لمناقشة المشروع في القوز. أما الصيانة الدورية أو فحص عطل في V-Class فلهما مسار خدمات مرسيدس في الورشة.',
      ], links: [{ path: '/ar/brands/mercedes-benz-service-dubai', label: 'خدمات ورشة مرسيدس بنز' }] }],
    },
  },
];
