import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "description": "One corner low after parking or a suspension warning? Discuss Range Rover air-suspension checks in Al Quoz, Dubai, against the model and fitted system.",
    "sections": [
      {
        "heading": "Does a low corner on an L460 point to an air spring?",
        "paragraphs": [
          "The L460 Range Rover launch specification describes electronic air suspension. If one corner drops after parking, record which corner drops, how long the vehicle was parked and whether it rises at startup. A drop on one corner calls for different checks from slow lifting across both axles: air spring and line leakage, ride-height information and valve operation can be considered separately from compressor delivery. Findings and the fitted hardware determine the next step."
        ],
        "links": [
          {
            "path": "/brands/range-rover-service-dubai",
            "label": "Range Rover chassis and model guide"
          }
        ]
      }
    ]
  },
  "ar": {
    "description": "هل تهبط زاوية في رينج روفر بعد الوقوف أو يظهر تحذير التعليق؟ استفسر عن فحص التعليق الهوائي في القوز بدبي حسب الطراز والتجهيز.",
    "sections": [
      {
        "heading": "هل يشير هبوط زاوية واحدة في رينج روفر L460 إلى البالون الهوائي؟",
        "paragraphs": [
          "توضح مواصفات إطلاق رينج روفر L460 أنها مجهزة بتعليق هوائي إلكتروني. إذا هبطت زاوية بعد الركن، حدّد مكانها ومدة الوقوف وهل ترتفع مع التشغيل. هبوط زاوية واحدة يختلف عن بطء ارتفاع المحورين، فقد يبدأ الفحص بتسرب من البالون أو الخط، وقراءة حساس الارتفاع وتشغيل بلوك الصمامات، ثم يُبحث أداء الكمبروسر عند الحاجة. يحدد التجهيز الفعلي ونتائج الفحص الخطوة التالية."
        ],
        "links": [
          {
            "path": "/ar/brands/range-rover-service-dubai",
            "label": "دليل طرازات رينج روفر وتجهيزات الشاسيه"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
