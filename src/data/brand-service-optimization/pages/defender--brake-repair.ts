import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "description": "Defender brake assessment in Al Quoz, Dubai. Share brake noise, pedal judder or ABS warnings and whether they began after towing, wheel work or off-road use.",
    "sections": [
      {
        "heading": "Defender brake noise or an ABS warning after an off-road trip",
        "paragraphs": [
          "If a Defender 90, 110 or 130 has a scraping sound after leaving sand or gravel, report which side it seems to come from and whether it persists on the road. For a warning after a wheel change or underbody impact, report the warning text and the affected corner if known. Those details guide checks of the fitted pads and discs or the wheel-speed signal. Mention towing separately so the team understands how the vehicle was loaded when the symptom first appeared."
        ],
        "links": [
          {
            "path": "/brands/defender-service-dubai/suspension-repair",
            "label": "Defender underbody and suspension assessment"
          }
        ]
      }
    ]
  },
  "ar": {
    "description": "فحص فرامل ديفندر في القوز، دبي عند وجود صوت أو رجة أو تحذير ABS بعد السحب أو العمل على العجلات أو القيادة على الطرق الوعرة.",
    "sections": [
      {
        "heading": "صوت الفرامل أو تحذير ABS في ديفندر بعد رحلة برية",
        "paragraphs": [
          "إذا ظهر صوت حك في ديفندر 90 أو 110 أو 130 بعد الخروج من الرمل أو الحصى، اذكر الجهة وهل استمر الصوت على الطريق. وإذا ظهر التحذير بعد تغيير عجلة أو صدمة أسفل السيارة، أرسل النص والزاوية المتأثرة إن عُرفت. توجّه هذه المعلومات فحص الفحمات والأقراص أو إشارة سرعة العجلة بحسب الحالة. اذكر سحب المقطورة بشكل منفصل لتوضيح حمولة السيارة عند ظهور العرض."
        ],
        "links": [
          {
            "path": "/ar/brands/defender-service-dubai/suspension-repair",
            "label": "فحص تعليق ديفندر بعد صدمة أو رحلة برية"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
