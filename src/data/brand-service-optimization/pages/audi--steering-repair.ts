import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Does Q7 steering feel heavier in one setting?",
        "paragraphs": [
          "Some Audi Q7 configurations offer all-wheel steering, and steering assistance may also vary by selected drive mode. Tell us which setting was active, whether steering became heavier in both directions and whether the concern started after wheel or suspension work. The workshop uses those details with the fitted steering equipment to distinguish changes in assistance from wheel alignment or a chassis concern."
        ],
        "links": [
          {
            "path": "/brands/audi-service-dubai/suspension-repair",
            "label": "Audi suspension and ride-height assessment"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "هل أصبح مقود أودي Q7 أثقل في وضع قيادة معيّن؟",
        "paragraphs": [
          "يتوفر توجيه العجلات الأربع في بعض تجهيزات أودي Q7 وقد تختلف مساعدة المقود حسب وضع القيادة. اذكر الوضع المختار وهل زاد الثقل في الاتجاهين وهل بدأ بعد العمل على العجلات أو التعليق. تُراجع هذه التفاصيل مع تجهيزات التوجيه الفعلية لتمييز تغير المساعدة عن مشكلة زوايا أو خلل في أحد أجزاء الشاسيه."
        ],
        "links": [
          {
            "path": "/ar/brands/audi-service-dubai/suspension-repair",
            "label": "فحص تعليق أودي وارتفاع السيارة"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
