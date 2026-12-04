import type { BrandOptimization } from '../types';

const copy = {
  en: {
    sections: [
      {
        heading: 'Discovery ride height and four-wheel-drive warnings',
        paragraphs: [
          'For Land Rover Discovery, share the generation and full model designation. Distinguish Discovery from Discovery Sport so the workshop can identify the correct suspension hardware. On a Discovery with electronic air suspension, one corner dropping after parking points the first assessment toward its air spring, height data and associated hardware. A Terrain Response message or vibration under load needs the exact warning and circumstances so the relevant transfer case or other driveline components can be identified.',
        ],
        links: [{ path: '/brands/land-rover-service-dubai/suspension-repair', label: 'Land Rover Discovery suspension assessment' }],
      },
      {
        heading: 'InControl and Pivi Pro screen enquiries',
        paragraphs: [
          'On a Land Rover with an intermittent display, record the model year and any name shown in the infotainment settings. InControl and Pivi Pro references vary by vehicle. Check if the audio also drops out or if only the display goes blank when selecting reverse. Knowing what still works helps the electrical assessment.',
        ],
        links: [{ path: '/brands/land-rover-service-dubai/electrical-repair', label: 'Land Rover display and electrical checks' }],
      },
    ],
  },
  ar: {
    sections: [
      {
        heading: 'ارتفاع ديسكفري وتحذيرات الدفع الرباعي',
        paragraphs: [
          'عند الاستفسار عن لاند روفر ديسكفري، أرسل اسم الطراز الكامل والجيل. ديسكفري سبورت طراز مستقل وتختلف تجهيزاته بحسب النسخة. في ديسكفري المزودة بتعليق هوائي إلكتروني، يوجّه هبوط إحدى الزوايا بعد الركن الفحص الأولي إلى النابض الهوائي وقراءات الارتفاع والقطع المرتبطة. إذا ظهر تحذير Terrain Response أو اهتزاز تحت الحمل، أرسل نص التحذير وظروف ظهوره لتحديد علبة التحويل أو أجزاء الدفع المعنية بالفحص.',
        ],
        links: [{ path: '/ar/brands/land-rover-service-dubai/suspension-repair', label: 'فحص تعليق لاند روفر ديسكفري' }],
      },
      {
        heading: 'أعطال شاشة InControl وPivi Pro',
        paragraphs: [
          'إذا تعطلت شاشة لاند روفر بشكل متقطع، سجّل سنة الطراز واسم النظام الظاهر في الإعدادات إن أمكن. تختلف أنظمة InControl وPivi Pro بحسب السيارة. اذكر هل ينقطع الصوت أيضاً أو أن الشاشة وحدها تنطفئ عند اختيار الرجوع. تساعد معرفة الوظائف التي تستمر في العمل على توجيه الفحص الكهربائي.',
        ],
        links: [{ path: '/ar/brands/land-rover-service-dubai/electrical-repair', label: 'فحص شاشة وكهرباء لاند روفر' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
