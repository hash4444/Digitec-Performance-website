import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Ghost Series II Planar ride and front-axle knocks",
        "paragraphs": [
          "Ghost Series II adds an upper-wishbone damper as part of its Planar system, alongside electronically controlled dampers and air struts. Tell us if the complaint is a knock over short ridges, a recurring warning or a change in parked height. The same appointment may need separate mechanical and height-control checks. The exact Ghost configuration determines which parts and diagnostic functions can be assessed."
        ],
        "links": [
          {
            "path": "/brands/rolls-royce-service-dubai",
            "label": "Rolls-Royce Ghost workshop enquiry scope"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "ركوب غوست Series II مع نظام Planar وصوت المحور الأمامي",
        "paragraphs": [
          "يضم نظام Planar في غوست Series II مخمداً لذراع التعليق العلوي، إضافة إلى مساعدات إلكترونية وقوائم هوائية. وضّح هل تظهر طقطقة فوق نتوءات قصيرة أم يتكرر التحذير أم يتغير الارتفاع بعد الركن. قد تتطلب الحالة فحصاً ميكانيكياً وفحص تحكم بالارتفاع كلّ على حدة. تحدد تجهيزات غوست الفعلية القطع ووظائف التشخيص التي يمكن تقييمها."
        ],
        "links": [
          {
            "path": "/ar/brands/rolls-royce-service-dubai",
            "label": "نطاق استفسار الورشة لسيارات رولز رويس غوست"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
