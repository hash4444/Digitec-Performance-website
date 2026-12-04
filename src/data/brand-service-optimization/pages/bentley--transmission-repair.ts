import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'What to report when a Bentley hesitates or shifts harshly',
      paragraphs: [
        'Describe whether a Continental GT or Flying Spur hesitates when selecting Drive from rest, or shifts harshly after warming up. On a Bentayga, mention whether the sensation follows a gear change or road speed and report any recent tyre or driveline work. Give the model year and powertrain to establish the appropriate comparison.',
        'The controls, fluid and repair procedure depend on the gearbox confirmed for that vehicle. A plug-in hybrid also needs its own architecture and capability checks. The estimate can then distinguish preventative service, fault diagnosis and scoped repair.',
      ],
      links: [{ path: '/brands/bentley-service-dubai', label: 'Bentley powertrain and vehicle-specific service scope' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'ما التفاصيل التي توضح تأخر التعشيق في بنتلي؟',
      paragraphs: [
        'في كونتيننتال GT أو فلاينغ سبير، صف هل يتأخر التعشيق عند اختيار D من وضع التوقف أم تصبح النقلات قاسية بعد سخونة القير. وفي بنتايغا، اذكر هل يرتبط العرض بتغيير الغيار أم بسرعة الطريق، وأي عمل حديث على الإطارات أو الدفع. حدّد سنة الطراز ونوع الدفع.',
        'يُطابق التحكم والزيت وطريقة الإصلاح مع الناقل الموجود فعلياً. وتتطلب النسخة الهجينة القابلة للشحن مراجعة مستقلة لمنظومتها ونطاق الفحص الممكن. تُفصل الصيانة الوقائية عن التشخيص والعمل المقترح في عرض السعر.',
      ],
      links: [{ path: '/ar/brands/bentley-service-dubai', label: 'منظومات الدفع ونطاق الصيانة حسب طراز بنتلي' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
