import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "description": "Al Quoz brake inspection for Range Rover and Sport. Discuss pedal vibration, disc and pad wear or a parking-brake warning using the fitted brake package.",
    "sections": [
      {
        "heading": "Range Rover brake judder under load or after a stop",
        "paragraphs": [
          "On a Range Rover or Range Rover Sport, tell us if the judder starts on the first stop or only after repeated braking or towing. Note whether it is felt through the pedal or steering wheel. The inspection compares the fitted disc and pad package and recent wheel work. If the complaint instead appears when applying or releasing the parking brake, save the exact warning and whether it occurs with the vehicle stationary. That is a separate check."
        ],
        "links": [
          {
            "path": "/brands/range-rover-service-dubai/steering-repair",
            "label": "Range Rover steering feedback and chassis checks"
          }
        ]
      }
    ]
  },
  "ar": {
    "description": "فحص فرامل رينج روفر وسبورت في القوز. ناقش رجة الدعسة أو حالة الأقراص والفحمات أو تحذير فرامل التوقف حسب تجهيز السيارة.",
    "sections": [
      {
        "heading": "رجة فرامل رينج روفر مع الحمل أو بعد تكرار الفرملة",
        "paragraphs": [
          "في رينج روفر أو رينج روفر سبورت، اذكر هل تظهر الرجة عند أول توقف أم بعد تكرار الفرملة أو سحب مقطورة. حدّد إذا كنت تشعر بها في الدعسة أو المقود. يراجع الفحص الأقراص والفحمات المركّبة وأي عمل حديث على العجلات. إذا ظهرت المشكلة عند تفعيل فرامل التوقف أو تحريرها، احفظ نص التحذير واذكر هل كانت السيارة متوقفة، فهذا له فحص منفصل."
        ],
        "links": [
          {
            "path": "/ar/brands/range-rover-service-dubai/steering-repair",
            "label": "فحص رجة المقود والشاسيه في رينج روفر"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
