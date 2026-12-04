import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Urus suspension fitment changes with the exact Performante variant",
        "paragraphs": [
          "The original Urus uses adaptive air suspension. Lamborghini documents steel springs and electronic damping for the pre-SE Urus Performante. A corner that sits low on an air-equipped car and a harsh ride on a steel-spring variant do not follow the same intake. Share the full model name, year, ride mode and warning. Confirm the fitted system on later derivatives before using these examples."
        ],
        "links": [
          {
            "path": "/brands/lamborghini-service-dubai",
            "label": "Lamborghini Urus and fitted systems"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "تجهيز تعليق أوروس يختلف حسب نسخة Performante",
        "paragraphs": [
          "تستخدم أوروس الأصلية تعليقاً هوائياً متكيفاً، بينما توثّق لامبورغيني نوابض فولاذية ومساعدات بتحكم إلكتروني في أوروس Performante التي سبقت SE. هبوط زاوية في نسخة هوائية يختلف في الفحص الأولي عن قساوة الركوب في نسخة بنوابض فولاذية. اذكر اسم الطراز الكامل والسنة ووضع القيادة والتحذير. تُراجع تجهيزات الفئات الأحدث قبل تطبيق هذه الأمثلة."
        ],
        "links": [
          {
            "path": "/ar/brands/lamborghini-service-dubai",
            "label": "لامبورغيني أوروس والأنظمة حسب التجهيز"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
