import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [
      {
        heading: 'Describe whether the warning is from a petrol T2 or T2 i-DM',
        paragraphs: [
          'Jetour UAE lists a petrol T2 and a plug-in hybrid T2 i-DM. On the petrol T2, a rough idle while parked and a jolt only when pulling away provide different leads for engine or gearbox checks. On an i-DM, include the exact alert, vehicle mode and whether it appears while charging or when the engine joins propulsion.',
          'We confirm the diagnostic access and relevant system before discussing tests. A traction, charging or high-voltage message needs an independently confirmed specialist route.',
        ],
        links: [{ path: '/brands/jetour-service-dubai', label: 'Jetour fitted powertrains and service scope' }],
      },
    ],
  },
  ar: {
    title: 'فحص تحذيرات جيتور T2 وT2 i-DM في دبي | ديجي-تك',
    description: 'فحص تحذيرات جيتور في القوز مع تحديد نسخة T2 البنزين أو i-DM الهجينة ونطاق التشخيص المتاح.',
    heading: 'تشخيص تحذيرات جيتور في دبي',
    sections: [
      {
        heading: 'هل يظهر تحذير جيتور في T2 البنزين أو T2 i-DM؟',
        paragraphs: [
          'تدرج جيتور الإمارات نسخة T2 بمحرك بنزين ونسخة T2 i-DM هجينة قابلة للشحن. في نسخة البنزين، تهتز بعض السيارات أثناء الخمول بينما يظهر التردد فقط عند الانطلاق في حالات أخرى، ولكل منهما فحوص مختلفة للمحرك أو القير. في i-DM، اذكر نص التحذير ووضع القيادة وهل يظهر أثناء الشحن أو عند بدء مساهمة المحرك في الدفع.',
          'يُحدد النظام المعني وإمكانية الوصول إلى بياناته قبل مناقشة الفحص. تحتاج رسائل بطارية الجر أو الشحن أو الجهد العالي إلى مسار خدمة مختص يؤكد بصورة مستقلة.',
        ],
        links: [{ path: '/ar/brands/jetour-service-dubai', label: 'منظومات جيتور والخدمات حسب التجهيز' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
