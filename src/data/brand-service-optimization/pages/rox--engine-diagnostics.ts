import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [
      {
        heading: 'Record when the ROX 01 range-extender warning appears',
        paragraphs: [
          'The ROX 01 uses electric propulsion with an engine for range extension. Tell us whether the alert, vibration or sound appears only when the range extender starts, while driving electrically, or while connected to a charger. If a cabin or door feature stopped working at the same time, include that detail and the exact displayed warning.',
          'Those observations help determine whether a range-extender enquiry, a low-voltage circuit check or a qualified traction or charging assessment is the appropriate next step. The operation and provider are confirmed separately for each system.',
        ],
        links: [{ path: '/services/auto-electrical-repair-dubai', label: 'Low-voltage cabin and accessory fault assessment' }],
      },
    ],
  },
  ar: {
    sections: [
      {
        heading: 'متى يظهر تحذير مولد المدى في روكس 01؟',
        paragraphs: [
          'تعمل روكس 01 بالدفع الكهربائي وتستخدم محرك احتراق لتمديد المدى. اذكر هل يصدر التحذير أو الصوت أو الرجفة عند بدء عمل مولد المدى، أو أثناء السير الكهربائي، أو عند توصيل الشاحن. وإذا تعطلت وظيفة داخل المقصورة أو أحد الأبواب في الوقت نفسه، أرسل هذه المعلومة ونص التحذير.',
          'يوجّه توقيت ظهور العطل إلى مراجعة مولد المدى أو فحص دائرة منخفضة الجهد أو إحالة مناسبة لمنظومة الجر أو الشحن. تُؤكد الجهة المختصة ونطاق العمل لكل منظومة بصورة مستقلة.',
        ],
        links: [{ path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص كهرباء الجهد المنخفض وملحقات المقصورة' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
