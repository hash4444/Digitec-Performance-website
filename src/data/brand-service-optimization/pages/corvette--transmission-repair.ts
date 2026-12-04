import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'C8 dual-clutch engagement and earlier Corvette gearboxes',
      paragraphs: [
        'The C8 Stingray uses an eight-speed dual-clutch transmission. On a C8, record whether a jolt occurs when selecting a gear while stopped or after the car is already moving. The fitted unit and observed behavior guide whether clutch engagement, mechatronic control or another part of the driveline needs examination.',
        'Earlier C6 and C7 cars are assessed by their own transmission code. The same shudder or delay can need a different test. The E-Ray also adds electrified hardware, so a warning associated with the front drive or high-voltage system requires separate scope confirmation.',
      ],
      links: [{ path: '/brands/corvette-service-dubai', label: 'Corvette C6, C7, C8 and E-Ray differences' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'تعشيق ناقل C8 ثنائي الكلتش مقارنة بأجيال كورفيت الأقدم',
      paragraphs: [
        'تستخدم C8 ستينغراي ناقلاً مزدوج الكلتش بثماني سرعات. عند حدوث نتعة في C8، سجّل هل تبدأ عند اختيار الغيار والسيارة متوقفة أم بعد بدء الحركة. يساعد نوع الناقل والعرض في تحديد الحاجة لفحص القوابض أو الميكاترونيك أو جزء آخر من نظام الدفع.',
        'يُقيّم قير C6 أو C7 بحسب رمز الناقل الخاص به. قد تتشابه الرجفة والتأخير وتختلف الفحوص. ونظراً إلى اختلاف تجهيزات E-Ray، فإن تحذير الدفع الأمامي أو الجهد العالي يحتاج إلى تأكيد مستقل لنطاق الفحص.',
      ],
      links: [{ path: '/ar/brands/corvette-service-dubai', label: 'الفروق بين أجيال كورفيت ونسخة E-Ray' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
