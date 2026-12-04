import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Ferrari 296 GTB and 488 brake enquiry details",
        "paragraphs": [
          "Ferrari documents energy recovery in the 296 GTB braking system. If a 296 GTB or 488 GTB develops new brake noise or vibration, share the exact warning, whether it first appeared after storage or use on track, and which brake hardware is installed if known. Disc material determines which wear criteria apply. A hybrid-system warning belongs to a separate qualified assessment. Parts and measurement capability are agreed for the fitted brakes before work."
        ],
        "links": [
          {
            "path": "/brands/ferrari-service-dubai",
            "label": "Ferrari model and specialist service scope"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "بيانات طلب فحص فرامل فيراري 296 GTB و488",
        "paragraphs": [
          "توثّق فيراري استرداد الطاقة في نظام فرامل 296 GTB. عند ظهور صوت أو رجة جديدة في 296 GTB أو 488 GTB، أرسل نص التحذير واذكر هل بدأ العرض بعد تخزين السيارة أو استخدامها على الحلبة، وما نوع الفرامل إن كان معروفاً. تختلف معايير التآكل حسب مادة القرص، ويحتاج تحذير النظام الهجين تقييماً متخصصاً منفصلاً. تُؤكد القطع وإمكانية القياس حسب الفرامل المركبة قبل العمل."
        ],
        "links": [
          {
            "path": "/ar/brands/ferrari-service-dubai",
            "label": "طرازات فيراري ونطاق الفحص المتخصص"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
