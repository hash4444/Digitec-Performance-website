import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "BMW parking brake alerts and M Sport brake wear",
        "paragraphs": [
          "BMW X5 and X6 specifications document an electric parking brake, and the fitted service brake package varies. If the parking brake will not hold or release, share the dashboard message and whether it began following rear brake work. If the steering wheel shakes only when braking, the inspection instead looks at the fitted disc and pad package, wheel condition and the reported speed range. The warning alone does not identify an actuator or disc for replacement."
        ],
        "links": [
          {
            "path": "/services/brake-repair-dubai",
            "label": "Electronic and cable-operated parking brake checks"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "تحذير فرامل التوقف وتآكل فرامل M Sport في بي إم دبليو",
        "paragraphs": [
          "تذكر مواصفات BMW X5 وX6 وجود فرامل توقف كهربائية، ويختلف تجهيز الفرامل الأساسية حسب الفئة. إذا لم تثبت فرامل التوقف أو لم تتحرر، أرسل رسالة العدادات واذكر هل بدأت المشكلة بعد العمل على الفرامل الخلفية. إذا كانت الرجة في المقود عند الفرملة فقط، ينظر الفحص إلى الأقراص والفحمات المركبة وحالة العجلة والسرعة التي تظهر عندها. التحذير وحده لا يثبت الحاجة لتبديل المشغّل أو القرص."
        ],
        "links": [
          {
            "path": "/ar/services/brake-repair-dubai",
            "label": "فحص فرامل التوقف الإلكترونية والميكانيكية"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
