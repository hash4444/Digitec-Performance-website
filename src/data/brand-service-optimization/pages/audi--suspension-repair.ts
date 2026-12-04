import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Audi Q7 ride height in comfort and raised settings",
        "paragraphs": [
          "Q7 suspension depends on configuration. Audi documents steel-spring and adaptive air setups for the Q7 generation cited here. On an air-equipped Q7, record the Audi drive select mode, whether the car was parked or moving and which corner changed height. Expected height changes and unexpected settling are different clues. If the main concern is a harsh ride without a height change, describe the speed and surface so damping and wheel fitment can be considered separately."
        ],
        "links": [
          {
            "path": "/brands/audi-service-dubai/q7",
            "label": "Audi Q7 maintenance and chassis guide"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "ارتفاع أودي Q7 في وضع الراحة ووضع الرفع",
        "paragraphs": [
          "يختلف نظام تعليق Q7 حسب التجهيز، وتوثّق أودي نوابض معدنية وتعليقاً هوائياً متكيفاً لهذا الجيل. إذا كانت سيارتك بالتعليق الهوائي، سجّل وضع Audi drive select وحالة السيارة، متوقفة أو متحركة، وأي زاوية تغيّر ارتفاعها. يختلف التغير الطبيعي للارتفاع عن الهبوط غير المتوقع. إذا كان الركوب قاسياً من دون تغير في الارتفاع، اذكر السرعة ونوع السطح لتقييم المساعدات وتجهيز العجلات بشكل منفصل."
        ],
        "links": [
          {
            "path": "/ar/brands/audi-service-dubai",
            "label": "طرازات أودي وتجهيزات الشاسيه"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
