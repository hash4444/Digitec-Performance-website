import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  "en": {
    "sections": [
      {
        "heading": "Cadillac Escalade damping and height complaints",
        "paragraphs": [
          "Cadillac lists Magnetic Ride Control and separately available Air Ride Adaptive Suspension on the Escalade. A harsh ride at normal height calls for a different inspection from a vehicle that takes longer to level after loading. Share the trim, warning and affected corner. The workshop confirms whether the vehicle has adaptive dampers, air hardware or both before discussing checks. An Escalade IQ requires its own vehicle and equipment confirmation."
        ],
        "links": [
          {
            "path": "/brands/cadillac-service-dubai",
            "label": "Cadillac Escalade system context"
          }
        ]
      }
    ]
  },
  "ar": {
    "sections": [
      {
        "heading": "اختلاف قساوة الركوب وهبوط الارتفاع في كاديلاك إسكاليد",
        "paragraphs": [
          "تذكر كاديلاك نظام Magnetic Ride Control والتعليق الهوائي Air Ride كتجهيز منفصل في إسكاليد. إذا أصبح الركوب قاسياً والارتفاع طبيعي، يختلف فحصه عن سيارة تتأخر في العودة إلى مستواها بعد التحميل. أرسل الفئة ونص التحذير والزاوية المتأثرة. نحدد أولاً ما إذا كانت السيارة مجهزة بمساعدات متكيفة أو تعليق هوائي أو الاثنين. أما إسكاليد IQ فتحتاج تحديداً منفصلاً للسيارة وتجهيزاتها."
        ],
        "links": [
          {
            "path": "/ar/brands/cadillac-service-dubai",
            "label": "تجهيزات كاديلاك إسكاليد حسب الطراز"
          }
        ]
      }
    ]
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
