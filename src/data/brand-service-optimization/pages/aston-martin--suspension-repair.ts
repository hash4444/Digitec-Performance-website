import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "A DBX that sits normally but moves differently in bends",
        "paragraphs": [
          "The DBX family uses adaptive air and electronically controlled dampers, with the DBX707 tuned separately. A car can appear level when parked and still have a change in cornering or ride response. Record the drive mode and whether the warning or movement happens on a straight surface, on bends or immediately after loading. The scope for damping, height and roll-control checks is established from the fitted car."
        ],
        "links": [
          {
            "path": "/brands/aston-martin-service-dubai",
            "label": "Aston Martin DBX and DBX707 service guidance"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "أستون مارتن DBX بمستوى طبيعي لكن سلوك مختلف في المنعطفات",
        "paragraphs": [
          "تستخدم فئة DBX تعليقاً هوائياً متكيفاً ومساعدات بتحكم إلكتروني، وتأتي DBX707 بضبط مختلف. قد تبقى السيارة مستوية عند الوقوف رغم تغير سلوكها في المنعطفات أو قساوة الركوب. سجّل وضع القيادة وهل ظهر التحذير أو تغيّر السلوك على خط مستقيم أم في منعطف أم بعد التحميل. يتحدد نطاق فحص التخميد والارتفاع وميلان الهيكل بعد تحديد التجهيز المركّب."
        ],
        "links": [
          {
            "path": "/ar/brands/aston-martin-service-dubai",
            "label": "دليل صيانة وفحص أستون مارتن DBX وDBX707"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
