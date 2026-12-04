import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Continental GT steering changed after fitting tyres",
        "paragraphs": [
          "On a Continental GT with all-wheel steering, the rear steering mechanism is relevant to a warning or a change in turning. For a vibration at a repeatable speed or a pull after tyre work, share the tyre sizes and which axle was changed. Wheel and tyre condition, steering assistance and the fitted rear hardware are different questions. Calibration depends on the configuration and supported procedure."
        ],
        "links": [
          {
            "path": "/brands/bentley-service-dubai/suspension-repair",
            "label": "Bentley chassis and suspension checks"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "تغيّر توجيه كونتيننتال GT بعد تركيب إطارات",
        "paragraphs": [
          "في كونتيننتال GT المجهزة بتوجيه العجلات الأربع، يدخل نظام التوجيه الخلفي في التقييم عند ظهور تحذير أو تغيّر الاستجابة في المنعطفات. إذا ظهرت رجة على سرعة محددة أو بدأت السيارة تسحب بعد العمل على الإطارات، أرسل المقاسات والمحور الذي تغيّرت إطاراته. تُراجع حالة العجلات والإطارات ومساعدة المقود وتجهيز التوجيه الخلفي كل على حدة، وتتوقف المعايرة على التجهيز والإجراء المدعوم."
        ],
        "links": [
          {
            "path": "/ar/brands/bentley-service-dubai/suspension-repair",
            "label": "فحص شاسيه وتعليق بنتلي"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
