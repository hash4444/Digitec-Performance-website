import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Maserati Service, Repair & Diagnostics Dubai | DIGI-TEC',
    description: 'Discuss Maserati drivability, shift or suspension concerns in Al Quoz. We assess the fitted systems for Grecale, Levante, Ghibli and other models.',
    heading: 'Maserati Service & Fault Diagnosis in Dubai',
    intro: 'Bring your Maserati service records and describe the fault to DIGI-TEC in Al Quoz. A Grecale Trofeo that loses power, a Levante with a damper warning and a Ghibli with a delayed shift each call for a different set of checks. We identify the exact engine, gearbox and chassis equipment from the vehicle.',
    sections: [
      {
        heading: 'Nettuno V6 drivability concerns',
        paragraphs: [
          'Maserati identifies a Nettuno V6 on the Grecale Trofeo. If it misfires or loses power, note when it happens and share any warnings. Ignition, fuel and boost-related checks depend on the fitted engine and findings before a part or intervention is proposed.',
        ],
        links: [
          { path: '/brands/maserati-service-dubai/engine-diagnostics', label: 'Maserati engine warning and drivability checks' },
        ],
      },
      {
        heading: 'Shift quality and adaptive damping',
        paragraphs: [
          'A transmission service or shift complaint starts with the fitted gearbox and its fluid and test requirements. When an equipped Maserati reports a suspension warning, note where the ride changed and whether it follows a drive mode. The fitted dampers and supported functions determine the inspection.',
        ],
        links: [
          { path: '/brands/maserati-service-dubai/suspension-repair', label: 'Maserati suspension inspection' },
        ],
      },
      {
        heading: 'Can DIGI-TEC assess a warning on my Grecale?',
        paragraphs: [
          'Send the VIN, trim, model year and the exact display message. We confirm whether the warning relates to the engine, chassis or another fitted system, then agree which checks are available. Electrified and high-voltage work require separate confirmation.',
        ],
      },
    ],
  },
  ar: {
    title: 'صيانة مازيراتي وإصلاحها وتشخيص أعطالها في دبي | ديجي-تك',
    description: 'استفسر في القوز عن ضعف أداء مازيراتي أو مشاكل التبديل والتعليق. نحدد الفحص حسب تجهيزات Grecale وLevante وGhibli والطرازات الأخرى.',
    heading: 'صيانة مازيراتي وتشخيص أعطالها في دبي',
    intro: 'أرسل سجل صيانة مازيراتي ووصف العطل إلى ديجي-تك في القوز. يختلف فحص ضعف الأداء في Grecale Trofeo عن فحص تحذير التعليق في Levante أو تأخر تبديل السرعات في Ghibli. نحدد المحرك والناقل وتجهيزات التعليق حسب السيارة نفسها.',
    sections: [
      {
        heading: 'ضعف الأداء أو تقطّع عمل محرك Nettuno V6',
        paragraphs: [
          'تحدد مازيراتي محرك Nettuno V6 في Grecale Trofeo. إذا ظهر تقطّع أو ضعف في الأداء، اذكر توقيت العطل وأرسل نص التحذير. تعتمد فحوص الإشعال والوقود وضغط الشحن على المحرك المركب والنتائج قبل اقتراح عمل أو قطع.',
        ],
        links: [
          { path: '/ar/brands/maserati-service-dubai/engine-diagnostics', label: 'فحص تحذيرات محرك مازيراتي وضعف الأداء' },
        ],
      },
      {
        heading: 'تبديل السرعات والمساعدات المتكيفة',
        paragraphs: [
          'تبدأ صيانة ناقل الحركة أو معاينة تأخر التبديل بتحديد الناقل ومواصفات سائله والفحوص المناسبة له. عند ظهور تحذير التعليق في السيارة المجهزة، اذكر كيف تغيرت القيادة وما إذا ارتبط العطل بأحد أوضاعها. تحدد المساعدات ووظائف الفحص المتاحة نطاق المعاينة.',
        ],
        links: [
          { path: '/ar/brands/maserati-service-dubai/suspension-repair', label: 'فحص تعليق مازيراتي' },
        ],
      },
      {
        heading: 'هل يمكن طلب فحص تحذير في مازيراتي Grecale؟',
        paragraphs: [
          'أرسل رقم الهيكل والفئة وسنة الصنع ونص الرسالة كما يظهر على الشاشة. نراجع النظام المعني لتحديد الفحوص الممكنة. يتطلب العمل على منظومات الدفع الكهربائي أو الجهد العالي تأكيداً منفصلاً.',
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
