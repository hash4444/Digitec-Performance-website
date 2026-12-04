import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Discovery ride height and bounce give different clues",
        "paragraphs": [
          "On a Discovery with electronic air suspension, a rear axle that sits low after parking and a vehicle that bounces after a bump give different clues. We ask how the height changes as the vehicle wakes up and whether the ride also feels unsettled at normal height. Height sensor readings, the relevant air spring and valve block, and damper condition help narrow the scope. A Discovery Sport carries its own specification, so bring the full model designation."
        ],
        "links": [
          {
            "path": "/brands/land-rover-service-dubai",
            "label": "Land Rover Discovery and family service"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "هبوط ارتفاع ديسكفري والارتداد بعد المطبات حالتان مختلفتان",
        "paragraphs": [
          "في ديسكفري المزودة بتعليق هوائي إلكتروني، يختلف هبوط المحور الخلفي بعد الركن عن ارتداد السيارة بعد مطب. اذكر كيف يتغير الارتفاع عند التشغيل وهل يبقى الركوب غير مستقر على الارتفاع الطبيعي. تساعد قراءة حساس الارتفاع وفحص البالون والبلوك وحالة المساعد في تحديد النطاق. اذكر اسم الطراز كاملاً، فتجهيزات ديسكفري سبورت تختلف عن ديسكفري."
        ],
        "links": [
          {
            "path": "/ar/brands/land-rover-service-dubai",
            "label": "صيانة لاند روفر ديسكفري وفئاتها"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
