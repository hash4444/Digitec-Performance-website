import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "C8 Stingray and E-Ray use different brake hardware",
        "paragraphs": [
          "Chevrolet documents Brembo carbon-ceramic brakes on the 2024 E-Ray. For a C8 Stingray or E-Ray with brake judder, identify the model and brake option, tell us if pads or wheels were recently changed and share the warning text if present. The method used to assess a disc depends on its material and fitted package. Hybrid-system warnings are reviewed separately from the friction-brake enquiry."
        ],
        "links": [
          {
            "path": "/brands/corvette-service-dubai",
            "label": "Corvette C8, E-Ray and model service scope"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "تختلف تجهيزات الفرامل بين C8 ستينغراي وE-Ray",
        "paragraphs": [
          "تذكر شيفروليه أن E-Ray موديل 2024 مجهزة بفرامل بريمبو كربون سيراميك. عند وجود رجة في C8 ستينغراي أو E-Ray، حدّد الطراز وباقة الفرامل وأي تغيير حديث للفحمات أو العجلات وأرسل نص التحذير إن ظهر. يعتمد أسلوب فحص القرص على مادته وتجهيزه، بينما يُراجع تحذير النظام الهجين بشكل منفصل عن فحص فرامل الاحتكاك."
        ],
        "links": [
          {
            "path": "/ar/brands/corvette-service-dubai",
            "label": "طرازات كورفيت C8 وE-Ray ونطاق الفحص"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
