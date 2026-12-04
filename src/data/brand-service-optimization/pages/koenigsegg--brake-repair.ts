import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Jesko Absolut pedal-feel and brake noise reports",
        "paragraphs": [
          "The Jesko Absolut uses power-assisted carbon-ceramic brakes. A request about pedal feel should include whether it changed on the first application, only when warm or alongside a warning. Send any existing inspection report with the variant details. Those records help review specialised measurement and handling needs. The applicable provider and inspection route must be confirmed before a visit."
        ],
        "links": [
          {
            "path": "/brands/koenigsegg-service-dubai",
            "label": "Koenigsegg documentation and preliminary review"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "الاستفسار عن إحساس دعسة الفرامل أو صوتها في جيسكو أبسولوت",
        "paragraphs": [
          "تستخدم جيسكو أبسولوت فرامل كربون سيراميك معززة. عند تغيّر الإحساس بالدعسة، اذكر هل ظهر من أول ضغطة أو بعد سخونة الفرامل أو مع تحذير. أرفق تقرير الفحص السابق إن وجد مع بيانات النسخة. تساعد المستندات في مراجعة القياس وطريقة التعامل المتخصصة. يجب تأكيد الجهة المناسبة ومسار الفحص قبل الزيارة."
        ],
        "links": [
          {
            "path": "/ar/brands/koenigsegg-service-dubai",
            "label": "مراجعة مستندات كونيغسيغ قبل تحديد نطاق الفحص"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
