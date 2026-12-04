import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [
      {
        heading: 'Defender camera problems after accessory or body work',
        paragraphs: [
          'On a modern Defender 90 or 110 with Pivi Pro and a reversing camera, note whether the entire display goes blank or only the camera image drops when reverse is selected. Check what happens after a rainstorm or after work near the rear of the vehicle, and report any added lighting, towing electrics or body modifications.',
          'An image-only issue, a complete system restart and a warning that also affects other circuits merit different checks of the camera feed, connectors, supply and available system data. Where repairs or calibration are needed, agree the fitted equipment and supported scope before ordering parts.',
        ],
        links: [{ path: '/blog/defender-service-dubai-guide', label: 'Defender model and inspection guide' }],
      },
    ],
  },
  ar: {
    sections: [
      {
        heading: 'تعطل كاميرا ديفندر بعد تركيب ملحق أو إصلاح الهيكل',
        paragraphs: [
          'في ديفندر 90 أو 110 الحديثة المجهزة بـ Pivi Pro وكاميرا خلفية، اذكر هل تنطفئ الشاشة كلها أو تختفي صورة الكاميرا فقط عند اختيار الرجوع. دوّن إن ظهرت المشكلة بعد المطر أو عمل قرب مؤخرة السيارة، واذكر أي تعديل على الإضاءة أو توصيلات المقطورة أو الهيكل.',
          'اختفاء الصورة وحدها وإعادة تشغيل النظام بالكامل وظهور تحذير مع أعطال أخرى قد تحتاج إلى فحوص مختلفة لإشارة الكاميرا والفيش والتغذية والبيانات المتاحة. يُحدد التجهيز ونطاق الإصلاح أو المعايرة المدعوم قبل طلب القطع.',
        ],
        links: [{ path: '/ar/blog/defender-service-dubai-guide', label: 'دليل طرازات ديفندر والفحص' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
