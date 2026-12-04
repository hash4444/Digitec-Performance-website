import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Bentayga Dynamic Ride warnings versus a low parked corner",
        "paragraphs": [
          "Published Bentayga specifications describe both self-levelling air suspension and a separate electric anti-roll system. If the Bentayga leans in bends but sits evenly when parked, the complaint differs from a corner that drops overnight. Send the exact message, model year and conditions when it happens. The fitted air hardware, ride-height evidence and scope of active-roll diagnostics can then be considered separately."
        ],
        "links": [
          {
            "path": "/brands/bentley-service-dubai",
            "label": "Bentayga model and chassis service guidance"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "تحذير Dynamic Ride أم هبوط زاوية بنتايغا أثناء الوقوف؟",
        "paragraphs": [
          "تصف مواصفات بنتايغا تعليقاً هوائياً ذاتي التسوية ونظاماً كهربائياً منفصلاً لتقليل ميلان الهيكل. إذا مالت السيارة في المنعطفات بينما تستقر على ارتفاع متساوٍ وهي واقفة، يختلف عرضها عن زاوية تهبط خلال الليل. أرسل الرسالة الدقيقة وسنة الطراز والظروف التي تظهر فيها. تُراجع تجهيزات الهواء وأدلة الارتفاع وإمكانية فحص نظام التحكم بالميلان كلٌ على حدة."
        ],
        "links": [
          {
            "path": "/ar/brands/bentley-service-dubai",
            "label": "تجهيزات بنتايغا ونطاق فحص الشاسيه"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
