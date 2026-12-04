import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    title: 'Cadillac Warning & Diagnostics Dubai | DIGI-TEC',
    description: 'Discuss Cadillac engine warnings or LYRIQ vehicle alerts in Al Quoz. Intake starts with the exact alert, fitted powertrain and available checks.',
    heading: 'Cadillac Warning and Fault Assessment in Dubai',
    sections: [
      {
        heading: 'Escalade engine warning or LYRIQ electric-vehicle alert',
        paragraphs: [
          'For an Escalade with a combustion engine, note whether the warning appears at startup, with a rough idle or under load. On a battery-electric LYRIQ, include the complete message and report if it appeared while charging or with reduced propulsion. Cadillac describes separate electric-vehicle alerts, including high-voltage system messages.',
          'The workshop can review the fitted vehicle and route the enquiry according to the reported system and available diagnostic checks. High-voltage and charging alerts need an appropriately qualified service route.',
        ],
        links: [{ path: '/brands/cadillac-service-dubai', label: 'Cadillac model and fault-assessment scope' }],
      },
    ],
  },
  ar: {
    title: 'تشخيص تحذيرات كاديلاك في دبي | ديجي-تك',
    description: 'راجع تحذيرات محرك إسكاليد أو رسائل ليريك الكهربائية في القوز. نحدد منظومة الدفع والفحص المتاح حسب السيارة.',
    heading: 'فحص تحذيرات وأعطال كاديلاك في دبي',
    sections: [
      {
        heading: 'تحذير محرك إسكاليد أو رسالة ليريك الكهربائية',
        paragraphs: [
          'إذا ظهر تحذير في إسكاليد بمحرك احتراق، اذكر هل ظهر عند التشغيل أو مع رجفة أثناء الخمول أو تحت الحمل. إذا ظهرت رسالة في ليريك الكهربائية بالبطارية، أرسل نصها كاملاً واذكر إن ظهرت أثناء الشحن أو مع انخفاض قدرة الدفع. توضح كاديلاك أن للمركبات الكهربائية تنبيهات خاصة تشمل رسائل منظومة الجهد العالي.',
          'تراجع الورشة تجهيز السيارة وتوجّه الاستفسار بحسب النظام المعني والفحوص المتاحة. تحتاج تحذيرات الجهد العالي والشحن إلى مسار خدمة مؤهل.',
        ],
        links: [{ path: '/ar/brands/cadillac-service-dubai', label: 'طرازات كاديلاك ونطاق فحص الأعطال' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
