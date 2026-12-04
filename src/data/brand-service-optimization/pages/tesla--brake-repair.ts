import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Model S pedal vibration or changing regenerative deceleration?",
        "paragraphs": [
          "Tesla distinguishes friction braking from regenerative deceleration in the Model S manual. Share whether you feel the symptom when releasing the accelerator, when pressing the brake pedal or when the vehicle enters Park. A pedal vibration or parking brake warning can help focus an assessment of the fitted mechanical or low-voltage brake hardware. Changes to regeneration, traction-battery alerts or high-voltage concerns need a separate qualified review."
        ],
        "links": [
          {
            "path": "/brands/tesla-service-dubai",
            "label": "Tesla mechanical and low-voltage scope"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "رجة دعسة الفرامل في Model S أم تغير في التباطؤ التجديدي؟",
        "paragraphs": [
          "يفرق دليل تسلا Model S بين فرامل الاحتكاك والتباطؤ الناتج عن الكبح التجديدي. اذكر هل تشعر بالعرض عند ترك دواسة التسارع أم ضغط الفرامل أم عند وضع الوقوف P. رجة الدعسة أو تحذير فرامل التوقف قد توجّه فحص القطع الميكانيكية أو تجهيزات الجهد المنخفض المركّبة. أي تغير في التجديد أو تحذير بطارية الجر أو الجهد العالي يحتاج تقييماً من جهة مؤهلة."
        ],
        "links": [
          {
            "path": "/ar/brands/tesla-service-dubai",
            "label": "نطاق الأعمال الميكانيكية والجهد المنخفض في تسلا"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
