import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Golf R and Golf GTI brake-package identification",
        "paragraphs": [
          "The published Golf R Estate specification illustrates how disc diameter and construction can change between generations. For a Golf R or GTI that judders after discs or wheels were fitted, send the model year and any parts invoice. A factory variant, market option or earlier modification can lead to different disc and pad specifications. Symptoms and measurements on the fitted hardware guide the inspection."
        ],
        "links": [
          {
            "path": "/brands/volkswagen-service-dubai",
            "label": "Volkswagen Golf and performance variant guide"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "تحديد باقة الفرامل في غولف R وغولف GTI",
        "paragraphs": [
          "توضح مواصفات غولف R استيت أن قطر القرص وتركيبه قد يختلفان بين الأجيال. إذا بدأت الرجة في غولف R أو GTI بعد تركيب أقراص أو عجلات، أرسل سنة الطراز وفاتورة القطع إن أمكن. قد تختلف مواصفات الأقراص والفحمات حسب الفئة أو السوق أو تعديل سابق. توجّه الأعراض والقياسات على القطع المركبة خطوات الفحص."
        ],
        "links": [
          {
            "path": "/ar/brands/volkswagen-service-dubai",
            "label": "دليل فولكس فاجن غولف والفئات الرياضية"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
