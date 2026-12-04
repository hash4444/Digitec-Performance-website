import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Which Ferrari transmission is actually fitted?',
      paragraphs: [
        'Ferrari lists an eight-speed F1 dual-clutch transmission for the Purosangue. An older Ferrari advertised as having an F1 gearbox could have an automated manual instead. Start with the model year and fitted system. If the warning appears during pull-away or gear selection, note the displayed gear, whether the vehicle moves, and the circumstances.',
        'These systems use different controls and clutch arrangements. A confirmed transmission warning can guide a supported inspection of engagement and available diagnostic data. Estimates for access, parts, software functions and any specialist involvement follow the findings for that vehicle.',
      ],
      links: [{ path: '/brands/ferrari-service-dubai', label: 'Ferrari model and transmission coverage' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'ما نوع ناقل فيراري المركب فعلياً؟',
      paragraphs: [
        'تذكر فيراري ناقلاً ثنائي الكلتش من ثماني سرعات باسم F1 في بوروسانغوي. سيارات فيراري الأقدم التي يرد فيها اسم F1 قد تستخدم ناقلاً يدوياً مؤتمتاً. أرسل سنة الطراز والنظام المركب، وعند ظهور تحذير أثناء الانطلاق أو اختيار الغيار اذكر الغيار الظاهر وما إذا كانت السيارة تتحرك وتوقيت حدوث الحالة.',
        'تختلف منظومة التحكم وترتيب القوابض بين النوعين. قد يوجّه التحذير الفحوص المتاحة للتعشيق والبيانات، وتُحدّد إمكانية الوصول والقطع والبرمجة أو الحاجة إلى جهة مختصة وفق نتيجة الفحص.',
      ],
      links: [{ path: '/ar/brands/ferrari-service-dubai', label: 'أنظمة ناقل الحركة حسب طراز فيراري' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
