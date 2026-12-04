import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'A DBX shift concern may feel different under load',
      paragraphs: [
        'For a DBX or DBX707, mention whether the hesitation occurs with the car loaded, when selecting Reverse, or during an upshift on a hot drive. Include any gearbox temperature warning and recent maintenance. Compare it with a symptom on a DB11 or Vantage only after identifying the fitted gearbox and drivetrain.',
        'The investigation distinguishes fault data, possible leakage and response at engagement before a fluid procedure or parts estimate is discussed. Internal work and available software functions depend on the findings and supported equipment.',
      ],
      links: [{ path: '/brands/aston-martin-service-dubai', label: 'Aston Martin DBX and sports car service scope' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'متى يظهر خلل قير DBX عند التحميل؟',
      paragraphs: [
        'إذا كانت السيارة DBX أو DBX707، اذكر هل يظهر التردد عند تحميل السيارة أو أثناء اختيار الرجوع أو في نقلة إلى الأعلى بعد سخونة القير. أرفق تحذير الحرارة وأعمال الصيانة الحديثة. لا يُطبّق فحص مماثل على DB11 أو فانتج قبل مطابقة القير ومنظومة الدفع.',
        'نراجع بيانات العطل والتسريب المحتمل واستجابة التعشيق قبل اختيار إجراء الزيت أو تسعير القطع. تعتمد الوظائف البرمجية والعمل الداخلي على نتائج الاختبار والتجهيزات المتاحة.',
      ],
      links: [{ path: '/ar/brands/aston-martin-service-dubai', label: 'نطاق الفحص لسيارات أستون مارتن DBX والطرازات الرياضية' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
