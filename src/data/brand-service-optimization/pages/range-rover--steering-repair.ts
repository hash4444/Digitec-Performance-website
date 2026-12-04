import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "L460 steering after a kerb impact or tyre replacement",
        "paragraphs": [
          "The launch L460 uses All-Wheel Steering. If a warning starts after a kerb impact, tell us which wheel was struck and whether the steering wheel now sits off-centre. A change in low-speed turning or a straight-road pull can require checks beyond the front steering rack. We confirm wheel condition, fitted rear steering and diagnostic access before proposing the next step."
        ],
        "links": [
          {
            "path": "/brands/range-rover-service-dubai/suspension-repair",
            "label": "Range Rover chassis and ride-height concerns"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "توجيه رينج روفر L460 بعد صدمة رصيف أو تغيير إطار",
        "paragraphs": [
          "تصف مواصفات إطلاق L460 نظام توجيه العجلات الأربع. إذا ظهر تحذير بعد صدمة رصيف، اذكر العجلة المتأثرة وهل أصبح المقود مائلاً أثناء السير بخط مستقيم. قد يتطلب تغير الالتفاف البطيء أو سحب السيارة فحصاً يتجاوز علبة الدركسون الأمامية. نراجع العجلة وتجهيز التوجيه الخلفي وصلاحيات الفحص قبل اقتراح الخطوة التالية."
        ],
        "links": [
          {
            "path": "/ar/brands/range-rover-service-dubai/suspension-repair",
            "label": "فحص شاسيه وتعليق رينج روفر"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
