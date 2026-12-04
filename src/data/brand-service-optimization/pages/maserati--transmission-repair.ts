import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Describe the Maserati shift on the exact powertrain',
      paragraphs: [
        'For a Ghibli, Levante or Grecale, share the engine variant, warning and the shift that is affected. A delay engaging Reverse after startup merits different checks from a change in engine speed on an upshift. Recent fluid work can help narrow the investigation, but each transmission needs the code-specific procedure.',
        'Depending on the gearbox fitted, available data and leak checks guide whether to investigate control behavior, fluid condition or a different drivetrain concern. Internal work and any software procedure are quoted only after the required access and parts have been confirmed.',
      ],
      links: [{ path: '/brands/maserati-service-dubai', label: 'Maserati powertrain and model differences' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'صف سلوك القير حسب محرك مازيراتي المركب',
      paragraphs: [
        'في غيبلي أو ليفانتي أو غريكالي، اذكر نسخة المحرك ونص التحذير والنقلة التي يظهر فيها العطل. تأخر التعشيق عند الرجوع بعد تشغيل السيارة يختلف عن تغيّر دورات المحرك أثناء النقل للأعلى. اذكر أي تغيير حديث للزيت لأن لكل قير مواصفة وإجراء مطابقين لرمزه.',
        'حسب القير المركب قد توجّه بيانات التحكم وفحص التسريب الاختبارات إلى حالة الزيت أو خلل في التحكم أو سبب في مجموعة الدفع. يحدد توفر القطع والصلاحيات ما إذا أمكن عرض عمل داخلي أو برمجة.',
      ],
      links: [{ path: '/ar/brands/maserati-service-dubai', label: 'طرازات مازيراتي واختلاف التجهيزات' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
