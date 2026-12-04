import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "BMW X5 or X6 pulling after wheel work",
        "paragraphs": [
          "An X5 or X6 with Integral Active Steering adds rear-wheel steering to the front steering system. Tell us if pulling or a steering alert appeared after a tyre change, alignment or kerb impact. A speed-specific vibration can lead the assessment toward wheel or tyre condition. Uneven steering assistance or a rear-steering warning directs attention to other fitted parts. Available diagnostic and calibration functions are checked before any work is proposed."
        ],
        "links": [
          {
            "path": "/brands/bmw-service-dubai/suspension-repair",
            "label": "BMW suspension checks after an impact"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "انحراف BMW X5 أو X6 بعد العمل على العجلات",
        "paragraphs": [
          "يضيف نظام Integral Active Steering في نسخ X5 أو X6 المجهزة به توجيه العجلات الخلفية إلى الأمامية. أخبرنا إذا بدأت السيارة تسحب أو ظهر تحذير بعد تغيير الإطارات أو ضبط الزوايا أو صدمة رصيف. رجة عند سرعة محددة قد توجّه الفحص إلى حالة الجنط أو الإطار، بينما اختلاف المساعدة أو تحذير التوجيه الخلفي يستدعي فحص أجزاء أخرى حسب التجهيز. تُؤكد وظائف التشخيص والمعايرة المتاحة قبل اقتراح العمل."
        ],
        "links": [
          {
            "path": "/ar/brands/bmw-service-dubai/suspension-repair",
            "label": "فحص تعليق بي إم دبليو بعد الصدمة"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
