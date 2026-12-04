import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Reviewing Chiron disc condition before a workshop visit",
        "paragraphs": [
          "Bugatti specifies carbon-silicon-carbide discs for the Chiron. If a vibration, scraping sound or visible disc edge mark follows storage or recent wheel work, start by sharing the exact variant, symptoms and available records. Confirm the appropriate handling procedure, inspection criteria, equipment and provider before arranging transport. A preliminary review may lead to a referral for the fitted hardware."
        ],
        "links": [
          {
            "path": "/brands/bugatti-service-dubai",
            "label": "Bugatti preliminary assessment and referral scope"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "مراجعة حالة أقراص تشيرون قبل زيارة الورشة",
        "paragraphs": [
          "تحدد بوغاتي أقراص كربون وسيليكون كربيد في تشيرون. عند ظهور رجة أو صوت حك أو أثر واضح على حافة القرص بعد التخزين أو أعمال العجلات، أرسل النسخة الدقيقة والأعراض والسجل المتوفر أولاً. تُراجع طريقة التعامل ومعايير الفحص والأدوات والجهة المناسبة قبل ترتيب نقل السيارة. وقد تنتهي المراجعة الأولية بالإحالة حسب تجهيز الفرامل."
        ],
        "links": [
          {
            "path": "/ar/brands/bugatti-service-dubai",
            "label": "المراجعة الأولية والإحالة لسيارات بوغاتي"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
