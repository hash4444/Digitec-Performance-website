import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "EX30 behaviour in One Pedal Drive and under the brake pedal",
        "paragraphs": [
          "The Volvo EX30 handbook separates One Pedal Drive, regenerative deceleration and disc braking. If a rattle or vibration started after a setting changed, tell us whether it also occurs with the brake pedal in normal use. Note any parking brake warning and recent wheel work. These details help determine whether an inspection of the fitted pads, discs or wheel hardware is appropriate. Electric-drive and high-voltage concerns need separate routing."
        ],
        "links": [
          {
            "path": "/brands/volvo-service-dubai",
            "label": "Volvo model and electric-vehicle service scope"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "استجابة EX30 مع القيادة بدواسة واحدة وعند ضغط الفرامل",
        "paragraphs": [
          "يفصل دليل فولفو EX30 بين القيادة بدواسة واحدة والكبح التجديدي وفرامل الأقراص. إذا بدأ صوت أو رجة بعد تغيير إعداد، أخبرنا هل تظهر أيضاً عند استخدام دعسة الفرامل بشكل معتاد. اذكر تحذير فرامل التوقف وأي عمل حديث على العجلات. تساعد هذه المعلومات في تحديد الحاجة إلى فحص الفحمات والأقراص وتجهيزات العجلة، بينما تُراجع أعطال الدفع الكهربائي والجهد العالي على مسار منفصل."
        ],
        "links": [
          {
            "path": "/ar/brands/volvo-service-dubai",
            "label": "نطاق فحص فولفو حسب الطراز ومنظومة الدفع"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
