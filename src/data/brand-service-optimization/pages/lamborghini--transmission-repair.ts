import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'The Huracán LDF and Aventador ISR need different checks',
      paragraphs: [
        'The documented Huracán Coupé has a seven-speed LDF dual-clutch gearbox, while Aventador S specifications describe ISR. Give the model and variant first, then say whether the issue is an engagement delay, a shift under load or a gearbox warning while selecting Reverse. The gearbox generation and documented controls determine whether to investigate clutch behavior, mechatronics or another source.',
        'A shared symptom does not imply a shared fluid, adaptation or internal repair procedure. The initial assessment establishes what tests are supported and when a specialist route is required.',
      ],
      links: [{ path: '/brands/lamborghini-service-dubai', label: 'Lamborghini model and transmission coverage' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'تختلف خطوات فحص LDF في هوراكان عن ISR في أفينتادور',
      paragraphs: [
        'تستخدم هوراكان كوبيه الموثقة ناقل LDF ثنائي الكلتش بسبع سرعات، بينما تذكر مواصفات أفينتادور S ناقل ISR. اذكر الطراز والنسخة أولاً، ثم وضّح هل المشكلة تأخر في التعشيق أو صدمة عند تبديل السرعة تحت الحمل أو تحذير يظهر أثناء اختيار الرجوع. تساعد مواصفات القير وتحكمه في تحديد مسار فحص القوابض أو الميكاترونيك أو سبب آخر.',
        'تشابه العرض لا يعني أن الزيت أو إجراء التهيئة أو إصلاح الأجزاء الداخلية متشابه. يحدد الفحص الأولي الاختبارات المتاحة ومتى تحتاج السيارة إلى جهة متخصصة.',
      ],
      links: [{ path: '/ar/brands/lamborghini-service-dubai', label: 'اختلاف نواقل الحركة بين طرازات لامبورغيني' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
