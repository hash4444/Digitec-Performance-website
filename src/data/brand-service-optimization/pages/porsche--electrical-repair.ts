import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [
      {
        heading: 'PCM screen, audio and connection problems',
        paragraphs: [
          'In March 2025 Porsche announced revised PCM hardware for a model-year change across the 911, Cayenne, Panamera and Taycan series. Identify the installed PCM version before comparing parts or behavior with another Porsche. On a working screen, an app or phone connection failure can be isolated from a black screen, freezes across several menus or a restart that interrupts all audio.',
          'Note which functions still work and whether the fault follows unlocking, reversing or an update. Where tests are available, these details help decide whether to examine the display, head unit, power supply or a connected feature. Coding and software installation require separate confirmation.',
        ],
        links: [{ path: '/services/head-unit-repair-dubai', label: 'Head unit and display assessment' }],
      },
    ],
  },
  ar: {
    title: 'فحص كهرباء بورشه وشاشة PCM في دبي | ديجي-تك',
    description: 'ناقش انطفاء شاشة PCM أو إعادة تشغيلها أو انقطاع الصوت في بورشه. يُحدد نظام السيارة وتُراجع التغذية والتوصيلات في القوز.',
    sections: [
      {
        heading: 'فحص شاشة PCM والصوت والاتصال في بورشه',
        paragraphs: [
          'أعلنت بورشه عام 2025 عن تحديث عتاد PCM في طرازات مختارة من 911 وكايين وباناميرا وتايكان. نحدد إصدار PCM المركّب قبل مقارنة القطع أو عمل النظام بسيارة أخرى. تعطل تطبيق أو اتصال هاتف مع استمرار الشاشة يختلف عن انطفاء الشاشة أو تجمّد عدة قوائم أو إعادة التشغيل مع انقطاع الصوت بالكامل.',
          'اذكر الوظائف التي تستمر وهل يظهر العطل عند فتح السيارة أو الرجوع أو بعد تحديث. تساعد هذه المعلومات على توجيه الفحوص المتاحة إلى الشاشة أو الوحدة أو التغذية أو إحدى وظائف الاتصال. تُراجع إمكانية الترميز أو تثبيت البرمجيات بصورة مستقلة.',
        ],
        links: [{ path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص الدوائر الكهربائية ووحدة الشاشة' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
