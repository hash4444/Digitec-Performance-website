import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Koenigsegg Assessment Enquiries Dubai | DIGI-TEC',
    description: 'Request a preliminary review of Koenigsegg Jesko, Agera or Regera concerns in Al Quoz. Vehicle handling, diagnostics and referral depend on the build.',
    heading: 'Koenigsegg Service and Diagnostic Enquiries in Dubai',
    intro: 'Share the exact Koenigsegg variant and any existing inspection report with DIGI-TEC in Al Quoz. Whether your enquiry concerns a Jesko, Agera or Regera, we first review the vehicle documentation, requested work and safe handling requirements.',
    sections: [
      {
        heading: 'Jesko Light Speed Transmission enquiries',
        paragraphs: [
          'Koenigsegg specifies the Light Speed Transmission for the Jesko Attack. For shift hesitation, a gearbox warning or failure to select a gear, describe what you observed and include any fault report already available. Internal clutch checks are considered only if specialist access and the procedure can be confirmed. The build and transmission determine the diagnostic access, manufacturer procedure and referral needs.',
        ],
        links: [
          { path: '/services/car-diagnostics-dubai', label: 'How warning messages guide vehicle diagnostics' },
        ],
      },
      {
        heading: 'Model-specific handling and drivetrain limits',
        paragraphs: [
          'We review service history, parts availability and lift requirements before confirming an appointment. A Koenigsegg with an electrified drivetrain requires a separate assessment of high-voltage scope and referral. Internal transmission work and proprietary programming need independent confirmation of procedure and access.',
        ],
      },
      {
        heading: 'What information helps review a Koenigsegg drivetrain warning?',
        paragraphs: [
          'Send the VIN, variant, exact warning and when it first appeared, together with any existing service report. We will review the available inspection or referral before the vehicle is transported.',
        ],
      },
    ],
  },
  ar: {
    title: 'استفسارات فحص كونيغسيغ في دبي | ديجي-تك',
    description: 'اطلب مراجعة أولية لسيارات كونيغسيغ Jesko أو Agera أو Regera في القوز. يعتمد التعامل مع السيارة والتشخيص والإحالة على النسخة.',
    heading: 'استفسارات صيانة كونيغسيغ وتشخيص أعطالها في دبي',
    intro: 'أرسل إلى ديجي-تك في القوز نسخة كونيغسيغ الدقيقة وأي تقرير فحص سابق. سواء كان الطلب لسيارة Jesko أو Agera أو Regera، نراجع أولاً وثائق السيارة والعمل المطلوب ومتطلبات التعامل معها بأمان.',
    sections: [
      {
        heading: 'استفسارات ناقل Light Speed Transmission في Jesko',
        paragraphs: [
          'توضح مواصفات كونيغسيغ أن Jesko Attack تستخدم ناقل Light Speed Transmission. عند تأخر التبديل أو ظهور تحذير أو تعذر التعشيق، صف ما لاحظته وأرفق أي تقرير أعطال متاح. يتطلب فحص مجموعات القوابض الداخلية التحقق من الإجراء وإمكانية الوصول لدى مختص. تحدد النسخة والناقل صلاحيات التشخيص والإجراء المعتمد والحاجة إلى الإحالة.',
        ],
        links: [
          { path: '/ar/services/car-diagnostics-dubai', label: 'كيف تساعد رسائل التحذير على تشخيص الأعطال؟' },
        ],
      },
      {
        heading: 'متطلبات التعامل مع كل نسخة ومنظومة دفع',
        paragraphs: [
          'نراجع سجل الصيانة وتوافر القطع ومتطلبات الرفع قبل تأكيد الموعد. تتطلب منظومة الدفع المكهربة مراجعة منفصلة لنطاق الجهد العالي والإحالة. كما يُؤكد الإجراء والصلاحيات قبل قبول أعمال داخلية في الناقل أو برمجة خاصة.',
        ],
      },
      {
        heading: 'ما المعلومات التي تساعد على تقييم تحذير منظومة الدفع في كونيغسيغ؟',
        paragraphs: [
          'أرسل رقم الهيكل والنسخة ونص التحذير ومتى ظهر أول مرة، مع أي تقرير صيانة متاح. نراجع الفحص الممكن أو الإحالة المناسبة قبل نقل السيارة.',
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
