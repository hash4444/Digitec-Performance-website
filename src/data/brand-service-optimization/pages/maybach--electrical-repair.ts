import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    title: 'Mercedes-Maybach Electrical Diagnostics Dubai | DIGI-TEC',
    description: 'Discuss MBUX display and rear comfort-system faults in a Mercedes-Maybach at Al Quoz. Available checks follow the model and fitted equipment.',
    heading: 'Mercedes-Maybach Electrical Fault Assessment',
    sections: [
      {
        heading: 'MBUX display or rear cabin equipment in an S 580 enquiry',
        paragraphs: [
          'For an equipped Maybach S 580 or S 680, tell us whether the front controls are operating when a rear display stops responding. If a rear seat or comfort function fails at the same time, identify the position and exact behavior, including any recent work. The power feed, connectors and unit communication are assessed according to the fitted options.',
          'On versions with MBUX rear entertainment, the screen, controls and connected features have separate checks. Confirm module access and any replacement, pairing or programming scope before work is agreed.',
        ],
        links: [{ path: '/blog/maybach-s580-service-dubai-guide', label: 'Maybach S 580 equipment and service guide' }],
      },
    ],
  },
  ar: {
    title: 'فحص كهرباء مرسيدس مايباخ في دبي | ديجي-تك',
    description: 'ناقش تعطل شاشة MBUX أو وظائف الراحة الخلفية في مرسيدس مايباخ بالقوز. تُراجع الفحوص بحسب التجهيز.',
    heading: 'فحص أعطال كهرباء مرسيدس مايباخ',
    sections: [
      {
        heading: 'فحص شاشة MBUX وتجهيزات المقصورة الخلفية في مايباخ',
        paragraphs: [
          'في مايباخ S 580 أو S 680 المجهزة بالنظام، اذكر هل تعمل أدوات التحكم الأمامية عند توقف الشاشة الخلفية. إذا تعطّل مقعد أو وظيفة راحة في الوقت نفسه، حدّد الموضع والسلوك وأي عمل حديث. يتبع فحص التغذية والفيش والاتصال بالوحدات الخيارات المركّبة.',
          'في النسخ المجهزة بترفيه MBUX الخلفي، تُفحص الشاشة والتحكم والوظائف المتصلة كلٌ بحسب العطل. يُؤكد الوصول إلى الوحدات ونطاق التبديل أو الربط أو البرمجة قبل الاتفاق على العمل.',
        ],
        links: [{ path: '/ar/blog/maybach-s580-service-dubai-guide', label: 'دليل تجهيزات وصيانة مايباخ S 580' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
