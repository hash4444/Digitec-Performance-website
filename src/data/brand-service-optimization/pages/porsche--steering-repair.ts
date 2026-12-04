import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Porsche 911 steering pull or a rear-axle warning",
        "paragraphs": [
          "On a 911 equipped with rear-axle steering, a rear-steering warning and a shake felt at the front wheels call for different starting points. If it began after fitting tyres, record the sizes and which axle was changed. A symptom while turning slowly can be compared with a pull on a straight road. We identify the fitted steering hardware and check the wheel, tyre and alignment context before considering any module-specific operation."
        ],
        "links": [
          {
            "path": "/porsche/problems/steering-vibration",
            "label": "Porsche steering shake guide"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "انحراف بورشه 911 أو تحذير توجيه المحور الخلفي",
        "paragraphs": [
          "في 911 المجهزة بتوجيه المحور الخلفي، يختلف فحص الرسالة الخاصة بهذا النظام عن فحص رجة محسوسة عند العجلات الأمامية. إذا بدأت المشكلة بعد تغيير الإطارات، سجّل المقاسات والمحور الذي تغيّرت إطاراته. قارن ظهورها عند الالتفاف البطيء بالسحب على خط مستقيم. نحدد تجهيزات التوجيه ونراجع حالة العجلات والإطارات والزوايا قبل بحث أي إجراء يتعلق بوحدة تحكم."
        ],
        "links": [
          {
            "path": "/ar/brands/porsche-service-dubai/suspension-repair",
            "label": "فحص تعليق بورشه بعد تغير سلوك التوجيه"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
