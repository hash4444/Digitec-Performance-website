import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Model S ride height at a saved location",
        "paragraphs": [
          "Some Model S air-suspension configurations can remember a raised height at a location. If the car moves in height unexpectedly, include the alert, location, selected height and whether it was parked or approaching that location. A saved setting differs from one corner gradually falling while parked. The vehicle-specific assessment can review the fitted air hardware and height information. It does not require assuming traction-battery or drive-unit work."
        ],
        "links": [
          {
            "path": "/brands/tesla-service-dubai",
            "label": "Tesla fitted-system and service limits"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "ارتفاع تسلا Model S عند موقع محفوظ",
        "paragraphs": [
          "يمكن لبعض تجهيزات التعليق الهوائي في Model S حفظ ارتفاع مرتفع عند موقع معيّن. إذا تغيّر الارتفاع بصورة غير متوقعة، اذكر التنبيه والموقع والارتفاع المختار وهل كانت السيارة متوقفة أم تقترب من ذلك المكان. يختلف الإعداد المحفوظ عن هبوط زاوية تدريجياً بعد الوقوف. يراجع الفحص الخاص بالسيارة تجهيزات الهواء وبيانات الارتفاع، وتبقى أعمال بطارية الجر ووحدة الدفع منفصلة."
        ],
        "links": [
          {
            "path": "/ar/brands/tesla-service-dubai",
            "label": "أنظمة تسلا المركّبة وحدود الفحص"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
