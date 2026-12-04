import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Jeep Repair & Service Dubai | Wrangler & Grand Cherokee | DIGI-TEC',
    description: 'Jeep inspection in Al Quoz, Dubai. Request Wrangler 4WD or overheating checks, Grand Cherokee cooling or Gladiator underbody assessment.',
    heading: 'Jeep Repair and Maintenance in Dubai',
    intro: 'Digi-Tec in Al Quoz reviews Jeep maintenance and repair enquiries for Wrangler, Grand Cherokee, Gladiator, Cherokee and Compass. For off-road concerns, share the surface, driving mode and any wheel or suspension changes.',
    sections: [
      {
        heading: 'Wrangler or Grand Cherokee overheating?',
        paragraphs: [
          'Note whether the temperature rises in traffic, on a climb or after switching on the AC. If you notice loss of coolant or a fan running unusually, mention it with the exact warning. The inspection checks the fitted cooling system and can review the fan, radiator, water pump and leaks as the symptoms warrant.',
        ],
        links: [{ path: '/brands/jeep-service-dubai/engine-diagnostics', label: 'Jeep overheating and cooling warning diagnosis' }],
      },
      {
        heading: 'Wrangler Rock-Trac and Gladiator driveline symptoms',
        paragraphs: [
          'Rock-Trac applies to equipped Wrangler versions. Confirm whether your Jeep has Rock-Trac, Command-Trac or Selec-Trac before interpreting a four-wheel-drive complaint. Describe whether there is a warning, a clunk, binding during a turn or vibration after an impact. On a Gladiator or modified Wrangler, tyre size and underbody damage can help explain what to inspect.',
        ],
        links: [{ path: '/services/mechanical-repair-dubai', label: 'Jeep 4WD, steering and underbody inspection' }],
      },
      {
        heading: 'Jeep maintenance across combustion and 4xe versions',
        paragraphs: [
          'For Cherokee and Compass maintenance, identify the engine and market specification before choosing fluids. Wrangler 4xe and Grand Cherokee 4xe are plug-in hybrids. Engine maintenance depends on the fitted combustion engine, and charging or high-voltage faults need qualified hybrid service.',
        ],
        links: [{ path: '/brands/jeep-service-dubai/oil-change', label: 'Engine oil service for applicable combustion equipment' }],
      },
    ],
  },
  ar: {
    title: 'صيانة وتصليح جيب في دبي | رانجلر وجراند شيروكي | ديجي-تك',
    description: 'فحص جيب في القوز بدبي. استفسر عن حرارة رانجلر وجراند شيروكي أو دفع رانجلر الرباعي أو فحص أسفل جلاديتور.',
    heading: 'صيانة وتصليح جيب في دبي',
    intro: 'يراجع ديجي-تك في القوز استفسارات صيانة وإصلاح جيب رانجلر وجراند شيروكي وجلاديتور وشيروكي وكومباس. إذا ظهرت المشكلة خارج الطريق، حدّد نوع السطح ووضع القيادة وأي تعديل للعجلات أو التعليق.',
    sections: [
      {
        heading: 'لماذا ترتفع حرارة رانجلر أو جراند شيروكي؟',
        paragraphs: [
          'اذكر هل ترتفع الحرارة في الزحام أو أثناء الصعود أو بعد تشغيل التكييف. إذا لاحظت نقص سائل التبريد أو عمل المروحة بشكل غير معتاد، اذكر ذلك مع نص التحذير. يُفحص نظام التبريد المركّب، وقد يشمل الفحص المروحة والراديتر ومضخة الماء ومصادر التسريب بحسب الأعراض.',
        ],
        links: [{ path: '/ar/brands/jeep-service-dubai/engine-diagnostics', label: 'تشخيص ارتفاع حرارة جيب وتحذيرات التبريد' }],
      },
      {
        heading: 'Rock-Trac في رانجلر وأعراض الدفع في جلاديتور',
        paragraphs: [
          'يتوفر Rock-Trac في نسخ محددة من رانجلر. حدّد ما إذا كانت السيارة مزودة بـRock-Trac أو Command-Trac أو Selec-Trac قبل تفسير مشكلة الدفع الرباعي. صف التحذير أو صوت الطرق أو المقاومة عند الانعطاف أو الاهتزاز بعد صدمة. في جلاديتور ورانجلر المعدلة، يفيد مقاس الإطارات وأي ضرر أسفل السيارة في توجيه الفحص.',
        ],
        links: [{ path: '/ar/services/mechanical-repair-dubai', label: 'فحص دفع جيب الرباعي والتوجيه وأسفل السيارة' }],
      },
      {
        heading: 'صيانة نسخ جيب بمحرك احتراق ونسخ 4xe',
        paragraphs: [
          'لصيانة شيروكي وكومباس، حدّد المحرك ومواصفات السوق قبل اختيار الزيوت. رانجلر 4xe وجراند شيروكي 4xe هجينة قابلة للشحن. تعتمد صيانة المحرك على محرك الاحتراق المركّب، وتتطلب أعطال الشحن أو الجهد العالي جهة مؤهلة للسيارات الهجينة.',
        ],
        links: [{ path: '/ar/brands/jeep-service-dubai/oil-change', label: 'خدمة زيت المحرك لتجهيزات الاحتراق المناسبة' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
