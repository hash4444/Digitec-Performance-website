import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "BMW X5 air suspension and damper symptoms",
        "paragraphs": [
          "BMW documents adaptive two-axle air suspension on selected X5 configurations. If an equipped X5 lowers at the rear while parked, the sequence and timing help distinguish a loss of air from a ride-height reading or air-supply issue. If it holds height but bounces over bumps, damper condition is a separate question. Give the workshop the model year and suspension package as well as the complaint."
        ],
        "links": [
          {
            "path": "/brands/bmw-service-dubai/x5",
            "label": "BMW X5 generation and suspension guide"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "أعراض التعليق الهوائي والمساعدات في BMW X5",
        "paragraphs": [
          "توثق بي إم دبليو وجود تعليق هوائي متكيف على المحورين في نسخ محددة من X5. إذا نزل الخلف بعد الركن، يساعد وقت الهبوط وترتيبه في التمييز بين تسرب الهواء ومشكلة قراءة الارتفاع أو التغذية الهوائية. أما بقاء الارتفاع مع ارتداد السيارة فوق المطبات فيستدعي بحث حالة المساعدات بصورة منفصلة. اذكر سنة الطراز وباقة التعليق مع وصف العطل."
        ],
        "links": [
          {
            "path": "/ar/brands/bmw-service-dubai",
            "label": "طرازات بي إم دبليو وتجهيزات التعليق"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
