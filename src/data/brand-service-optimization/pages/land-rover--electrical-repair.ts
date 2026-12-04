import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    title: 'Land Rover Electrical Diagnostics Dubai | DIGI-TEC',
    description: 'Discuss Discovery display, accessory and communication faults in Al Quoz. Electrical assessment begins with the fitted generation and equipment.',
    heading: 'Land Rover Electrical Fault Assessment in Dubai',
    intro: 'For a Discovery with intermittent audio, access or cabin functions, tell us the model, year and symptoms that occur together. Identifying the installed equipment lets DIGI-TEC in Al Quoz choose relevant electrical checks.',
    sections: [
      {
        heading: 'Discovery infotainment and accessory faults',
        paragraphs: [
          'Land Rover provides different infotainment setup guidance for earlier and later Discovery models and lists Discovery Sport separately. If the screen controls still work but a connected feature disappears, report whether it affects every user profile or only one phone or account. If the display loses power at the same time as several accessories, the low-voltage supply and communication path become useful early checks.',
          'Send the exact warning and, where possible, the system name from the display settings. Knowing whether the fitted system is Touch Pro or Pivi Pro helps identify relevant parts, tests and software limits for that vehicle.',
        ],
        links: [{ path: '/blog/land-rover-best-workshop-dubai', label: 'Land Rover workshop and model guide' }],
      },
    ],
  },
  ar: {
    title: 'فحص كهرباء لاند روفر وأعطال ديسكفري في دبي | ديجي-تك',
    description: 'فحص أعطال شاشة ديسكفري والملحقات والاتصال بين الوحدات في القوز. يُراعى جيل لاند روفر وتجهيزها.',
    heading: 'فحص أعطال كهرباء لاند روفر في دبي',
    intro: 'إذا انقطع الصوت أو تعطل الدخول أو تغيّرت وظائف المقصورة بشكل متقطع في ديسكفري، أرسل الطراز والسنة والأعراض المتزامنة. تحدد ورشة ديجي-تك في القوز التجهيز المركّب لاختيار الفحص المناسب.',
    sections: [
      {
        heading: 'أعطال شاشة ديسكفري والملحقات',
        paragraphs: [
          'تقدم لاند روفر تعليمات ترفيه مختلفة لنسخ ديسكفري الأقدم والأحدث وتدرج ديسكفري سبورت كطراز مستقل. إذا بقيت الشاشة تعمل واختفت وظيفة اتصال، اذكر هل تتأثر ملفات المستخدمين كلها أو هاتف أو حساب واحد. وإذا انطفأت الشاشة مع تعطل عدة ملحقات، تفيد فحوص التغذية منخفضة الجهد ومسار الاتصال بين الوحدات.',
          'أرسل نص التحذير واسم النظام من إعدادات الشاشة إذا أمكن. يساعد تحديد Touch Pro أو Pivi Pro على معرفة الفحوص والقطع وحدود البرمجيات المناسبة للسيارة.',
        ],
        links: [{ path: '/ar/blog/land-rover-best-workshop-dubai', label: 'دليل الورشة وطرازات لاند روفر' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
