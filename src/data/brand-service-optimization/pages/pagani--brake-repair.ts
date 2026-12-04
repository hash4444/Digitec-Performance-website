import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Before arranging transport for a Pagani Utopia",
        "paragraphs": [
          "Utopia specifications list ventilated carbon-ceramic Brembo discs. If a noise or vibration changes after several stops, note when it first appeared and whether the pads or wheels were changed. Share the current build and maintenance record before transport. The preliminary review identifies the compatible documentation, handling and parts criteria and whether the enquiry should be referred."
        ],
        "links": [
          {
            "path": "/brands/pagani-service-dubai",
            "label": "Pagani history and referral intake"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "قبل ترتيب نقل باغاني يوتوبيا لفحص الفرامل",
        "paragraphs": [
          "تذكر مواصفات يوتوبيا أقراص بريمبو كربون سيراميك مهواة. إذا تغيّر الصوت أو الاهتزاز بعد عدة توقفات، اذكر متى بدأ وهل جرى تغيير الفحمات أو العجلات. أرسل بيانات التجهيز وسجل الصيانة قبل النقل. تحدد المراجعة الأولية الوثائق ومعايير التعامل والقطع المناسبة وما إذا كانت الحالة تحتاج إلى إحالة."
        ],
        "links": [
          {
            "path": "/ar/brands/pagani-service-dubai",
            "label": "تجهيزات باغاني والمراجعة الأولية للإحالة"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
