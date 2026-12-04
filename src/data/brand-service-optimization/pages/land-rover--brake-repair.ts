import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Discovery parking brake or foot-brake concern?",
        "paragraphs": [
          "If the complaint is that a Discovery moves after parking or the handbrake will not release, describe what the warning says and whether the vehicle was on an incline. A vibration through the foot brake in traffic is a different symptom. We identify the installed parking-brake mechanism and compare the reported fault with the rear brakes and available checks. The year and exact Discovery designation matter before a part or reset is discussed."
        ],
        "links": [
          {
            "path": "/services/brake-repair-dubai",
            "label": "Parking brake and service brake fault guide"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "هل المشكلة في فرامل التوقف أم فرامل الدعسة في ديسكفري؟",
        "paragraphs": [
          "إذا تحركت ديسكفري بعد الركن أو تعذّر تحرير الهاند بريك، صف نص التحذير واذكر هل كانت السيارة على منحدر. رجة دعسة الفرامل في الزحام عرض مختلف. نحدد آلية فرامل التوقف المركّبة ونراجع العطل مع حالة الفرامل الخلفية والفحوص الممكنة. سنة السيارة واسم فئة ديسكفري بدقة يساعدان قبل اقتراح قطعة أو إعادة ضبط."
        ],
        "links": [
          {
            "path": "/ar/services/brake-repair-dubai",
            "label": "دليل أعطال فرامل التوقف وفرامل الدعسة"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
