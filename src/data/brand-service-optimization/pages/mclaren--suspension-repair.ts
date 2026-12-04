import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "720S ride changed or the nose lift will not raise",
        "paragraphs": [
          "Proactive Chassis Control II on the 720S and the front lift, if fitted, are separate concerns at intake. If the warning only appears while requesting extra clearance, describe that event specifically. If the whole car rides harshly or feels unsettled at normal height, describe the setting and driving conditions. The team can then establish which suspension or lift checks require specialist facilities for the fitted car."
        ],
        "links": [
          {
            "path": "/brands/mclaren-service-dubai",
            "label": "McLaren 720S chassis and workshop scope"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "هل تغيّر ركوب ماكلارين 720S أم تعذّر رفع المقدمة؟",
        "paragraphs": [
          "يختلف الاستفسار عن نظام Proactive Chassis Control II في 720S عن خلل رفع المقدمة عند وجوده. إذا ظهر التحذير فقط عند طلب الخلوص الإضافي، صف تلك اللحظة. أما إذا أصبح الركوب قاسياً على الارتفاع الطبيعي، فاذكر وضع القيادة وظروف ظهور العرض. تساعد المعلومات على تحديد فحوص التعليق أو الرفع التي تتطلب تجهيزات متخصصة لهذه السيارة."
        ],
        "links": [
          {
            "path": "/ar/brands/mclaren-service-dubai",
            "label": "شاسيه ماكلارين 720S ونطاق فحص الورشة"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
