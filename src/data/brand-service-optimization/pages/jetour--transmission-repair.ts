import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Jetour T2 petrol DCT and T2 i-DM enquiries follow different paths',
      paragraphs: [
        'The UAE-market 2025 petrol T2 specification lists a dual-clutch gearbox. For an equipped petrol T2, slow-traffic jerking or delayed Reverse engagement makes the selected gear, temperature and recent work useful observations. After checking the fitted gearbox specification, these details can guide checks of clutch engagement and available mechatronic data.',
        'The T2 i-DM is a plug-in hybrid. Identify it before assuming a petrol T2 gearbox procedure or fluid. If the concern appears only when driving on electric power or while the power source changes, report it as a hybrid-drive concern. Assessment of high-voltage or electric-drive hardware needs an independently confirmed provider and scope.',
      ],
      links: [{ path: '/brands/jetour-service-dubai', label: 'Jetour petrol T2 and T2 i-DM model guidance' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'يختلف فحص قير جيتور T2 البنزين عن T2 i-DM',
      paragraphs: [
        'تذكر مواصفات الإمارات لـ T2 البنزين موديل 2025 ناقلاً ثنائي الكلتش. إذا ظهرت نتعة أثناء الزحف في الازدحام أو تأخر التعشيق عند الرجوع، أرسل الغيار المختار وحالة حرارة السيارة وأي عمل قريب على القير. بعد مطابقة الناقل الفعلي تساعد هذه التفاصيل في تقييم القوابض وبيانات الميكاترونيك المتاحة.',
        'نسخة T2 i-DM هجينة قابلة للشحن. تُحدد النسخة قبل الاعتماد على مواصفة زيت أو إجراء خاص بطراز البنزين. إذا ظهر العرض فقط عند السير الكهربائي أو الانتقال بين مصادر الدفع، صِفه كعرض في منظومة الدفع الهجين. تتطلب أعمال الجهد العالي أو الدفع الكهربائي تأكيد الجهة القادرة ونطاق العمل بشكل مستقل.',
      ],
      links: [{ path: '/ar/brands/jetour-service-dubai', label: 'الفروق بين جيتور T2 البنزين وT2 i-DM' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
