import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "description": "Discuss Aston Martin brake vibration or a parking-brake warning in Al Quoz. DBX707 carbon-ceramic inspection depends on the fitted parts and procedure.",
    "sections": [
      {
        "heading": "DBX707 carbon-ceramic brakes and parking brake warnings",
        "paragraphs": [
          "Aston Martin lists carbon-ceramic discs on the DBX707 and an integrated parking brake at the rear. If the symptom is a judder during braking, tell us the speed and whether it only occurs once the brakes are warm. If a parking brake alert appears while stationary, include the exact warning and recent rear-brake work. The inspection and parts decision follow the fitted system. A conventional disc wear limit is not suitable for a carbon-ceramic assessment."
        ],
        "links": [
          {
            "path": "/brands/aston-martin-service-dubai",
            "label": "Aston Martin model-specific inspection scope"
          }
        ]
      }
    ]
  },
  "ar": {
    "description": "استفسر في القوز عن رجة فرامل أستون مارتن أو تحذير فرامل التوقف. فحص أقراص DBX707 الكربون سيراميك يرتبط بالقطع والإجراء المناسبين.",
    "sections": [
      {
        "heading": "أقراص DBX707 الكربون سيراميك وتحذيرات فرامل التوقف",
        "paragraphs": [
          "تذكر أستون مارتن أن DBX707 مزودة بأقراص كربون سيراميك وفرامل توقف مدمجة في الخلف. عند وجود رجة أثناء الفرملة، اذكر السرعة وهل تظهر فقط بعدما تسخن الفرامل. وعند ظهور تحذير فرامل التوقف والسيارة واقفة، أرسل نصه وأي أعمال حديثة على الفرامل الخلفية. يعتمد الفحص واختيار القطع على التجهيز، فحد التآكل المستخدم للقرص التقليدي لا يناسب الكربون سيراميك."
        ],
        "links": [
          {
            "path": "/ar/brands/aston-martin-service-dubai",
            "label": "نطاق الفحص بحسب طراز أستون مارتن"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
