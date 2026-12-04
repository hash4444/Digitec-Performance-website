import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "What to note when a Porsche suspension warning appears",
        "paragraphs": [
          "On a PASM-equipped 911, a change in damping after selecting a drive setting is a different complaint from a Taycan Cross Turismo with adaptive air suspension sitting low after parking. Record the exact warning, setting and affected axle. On the air-equipped vehicle, note whether the height returns after startup. Suspension intake follows the fitted chassis equipment. Electrical drive and traction-battery concerns need a separate qualified path."
        ],
        "links": [
          {
            "path": "/porsche/problems/pasm-fault",
            "label": "PASM fault warning guide"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "ماذا تسجّل عند ظهور تحذير التعليق في بورشه؟",
        "paragraphs": [
          "في 911 المجهزة بنظام PASM، يختلف تغيّر قساوة المساعدات بعد اختيار وضع قيادة عن هبوط تايكان كروس توريزمو ذات التعليق الهوائي المتكيف بعد الركن. سجّل نص التحذير والوضع والمحور المتأثر. وفي السيارة المجهزة بالهواء، اذكر هل يعود الارتفاع مع التشغيل. يُراجع الشاسيه بحسب التجهيز، أما مشكلات المحرك الكهربائي أو بطارية الجر فلها مسار تقييم متخصص منفصل."
        ],
        "links": [
          {
            "path": "/ar/brands/porsche-service-dubai",
            "label": "دليل تجهيزات شاسيه بورشه حسب الطراز"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
