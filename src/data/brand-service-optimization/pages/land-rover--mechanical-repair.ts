import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'What to record when a Discovery runs hot or loses coolant',
      paragraphs: [
        'Share the Discovery generation, engine and the exact temperature message. A low level after parking, a temperature climb in slow Al Quoz traffic, and a warning only while towing lead to different checks. The inspection may trace external leaks and check airflow, the cooling fan, thermostat and pump arrangement on the engine actually fitted.',
        'Discovery and Discovery Sport should be identified separately. Explain if the warning first appeared after cooling-system service or underbody work, and whether there is a recurring coolant loss. These details help establish inspection scope before parts are quoted.',
      ],
      links: [
        { path: '/brands/land-rover-service-dubai', label: 'Land Rover Discovery and model family information' },
        { path: '/blog/engine-overheating-dubai-what-to-do', label: 'What to do when a temperature warning appears' },
      ],
    }],
  },
  ar: {
    sections: [{
      heading: 'كيف تصف ارتفاع حرارة ديسكفري أو نقص سائل التبريد؟',
      paragraphs: [
        'أرسل جيل ديسكفري ورمز المحرك ونص تحذير الحرارة. نقص السائل بعد الوقوف، وارتفاع الحرارة في ازدحام القوز، وظهور التحذير عند السحب فقط حالات تقود إلى فحوص مختلفة. قد يشمل الفحص تتبع التسريب الخارجي ومراجعة تدفق الهواء والمروحة والثرموستات والمضخة في المحرك المركب.',
        'يُحدد ديسكفري وديسكفري سبورت كل على حدة. اذكر إن بدأ التحذير بعد صيانة دورة التبريد أو إصلاح تحت السيارة، وهل يتكرر نقص السائل. تساعد هذه التفاصيل على تحديد نطاق الفحص قبل تسعير القطع.',
      ],
      links: [
        { path: '/ar/brands/land-rover-service-dubai', label: 'لاند روفر وديسكفري حسب الطراز' },
        { path: '/ar/blog/engine-overheating-dubai-what-to-do', label: 'خطوات التعامل مع تحذير ارتفاع الحرارة' },
      ],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
