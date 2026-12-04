import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "What helps identify a Porsche brake vibration?",
        "paragraphs": [
          "For a 911, confirm whether the fitted discs are iron or Porsche Ceramic Composite Brakes before comparing wear or choosing parts. If a Taycan vibrates, describe whether it happens when lifting off the accelerator or only with pressure on the brake pedal. Save any ABS or brake warning message. Those details help distinguish a friction-brake or wheel concern from a deceleration concern that needs separate electric-system assessment."
        ],
        "links": [
          {
            "path": "/porsche/systems/pccb",
            "label": "Porsche ceramic composite brake guide"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "ماذا توضح رجة الفرامل في بورشه؟",
        "paragraphs": [
          "في 911 تأكّد أولاً من مادة الأقراص المركّبة، سواء كانت حديدية أو كربون سيراميك PCCB، فمرجع التآكل والقطع يختلف. إذا اهتزت تايكان، اذكر هل يظهر العرض عند رفع القدم عن دواسة التسارع أم عند الضغط على الفرامل فقط. احتفظ بأي تحذير ABS أو رسالة فرامل. تساعد هذه التفاصيل في تمييز مشكلة فرامل الاحتكاك أو العجلات عن تغير التباطؤ الذي يحتاج تقييماً منفصلاً للمنظومة الكهربائية."
        ],
        "links": [
          {
            "path": "/ar/services/brake-repair-dubai",
            "label": "فحص رجة الفرامل ونوع الأقراص"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
