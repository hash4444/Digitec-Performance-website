import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "description": "Discuss a Defender suspension warning, uneven ride height or a knock after towing or off-road driving. Al Quoz assessment depends on the fitted system.",
    "sections": [
      {
        "heading": "A Defender 130 warning after loading or off-road driving",
        "paragraphs": [
          "Land Rover introduced the Defender 130 with electronic air suspension and Adaptive Dynamics. If the vehicle sits unevenly after towing, carrying passengers or driving off-road, note the load and selected ride height when the warning appeared. A knock after an impact calls for a look at the affected corner and its mechanical parts. A height-control warning can call for sensor and air-spring checks. Confirm the fitted suspension before applying the same checks to a Defender 90 or 110."
        ],
        "links": [
          {
            "path": "/brands/defender-service-dubai",
            "label": "Defender 90, 110 and 130 service scope"
          }
        ]
      }
    ]
  },
  "ar": {
    "description": "فحص تعليق ديفندر في القوز، دبي عند ظهور تحذير أو تفاوت الارتفاع أو طقطقة بعد السحب أو القيادة خارج الطريق، بحسب تجهيز السيارة.",
    "sections": [
      {
        "heading": "تحذير تعليق ديفندر 130 بعد التحميل أو القيادة على الطرق الوعرة",
        "paragraphs": [
          "قُدّم ديفندر 130 بتعليق هوائي إلكتروني ونظام Adaptive Dynamics. إذا مال الارتفاع بعد سحب مقطورة أو حمل ركاب أو القيادة خارج الطريق، اذكر الحمولة ووضع ارتفاع السيارة وقت ظهور التحذير. الطقطقة بعد صدمة توجّه الفحص إلى الزاوية المتأثرة وقطعها الميكانيكية، بينما قد يتطلب تحذير التحكم بالارتفاع فحص الحساسات والبالونات الهوائية. يُحدد نوع التعليق المركب قبل تطبيق الفحوص نفسها على ديفندر 90 أو 110."
        ],
        "links": [
          {
            "path": "/ar/brands/defender-service-dubai",
            "label": "نطاق فحص وصيانة ديفندر 90 و110 و130"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
