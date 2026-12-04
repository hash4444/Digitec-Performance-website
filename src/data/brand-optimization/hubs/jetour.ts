import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Jetour Service & T2 Diagnostics Dubai | DIGI-TEC',
    description: 'Discuss Jetour T2, Dashing and X-series inspection in Al Quoz. Share the warning or shift symptom and we’ll confirm the petrol or i-DM configuration.',
    heading: 'Jetour Service and Diagnostic Assessment in Dubai',
    intro: 'A T2 that hesitates when pulling away needs a different enquiry from a Dashing with weak cabin cooling. At DIGI-TEC in Al Quoz, the model year, UAE or import specification and VIN help identify the drivetrain and the checks available for your T2, Dashing, X70, X70 Plus or X90 Plus.',
    sections: [
      {
        heading: 'T2 hesitation at low speed',
        paragraphs: [
          'The UAE 2025 petrol T2 documentation identifies a dual-clutch application. If the vehicle shudders when pulling away or hesitates selecting drive, record whether it happens cold, at parking speed or after traffic. These details help determine whether the fitted transmission or another system needs investigation.',
        ],
        links: [
          { path: '/services/transmission-repair-dubai', label: 'Shift hesitation and transmission assessment' },
        ],
      },
      {
        heading: 'T2 i-DM warnings and the fitted powertrain',
        paragraphs: [
          'The UAE T2 i-DM is a plug-in hybrid. Its warning messages and power loss need a review of which system reported the fault. Confirm low-voltage diagnostic access separately from charging, traction-battery or electric drive work before arranging a visit.',
        ],
      },
      {
        heading: 'Cabin cooling on Dashing and X-series models',
        paragraphs: [
          'If the cabin only stops cooling in traffic, describe when the temperature changes and whether the blower still runs. The fitted air-conditioning components and vehicle configuration guide the inspection.',
        ],
        links: [
          { path: '/brands/jetour-service-dubai/ac-repair', label: 'Jetour air-conditioning inspection' },
        ],
      },
      {
        heading: 'Does the Jetour T2 have the same service requirements as the T2 i-DM?',
        paragraphs: [
          'Each request starts with the VIN, year, engine and drivetrain. The fitted petrol or plug-in hybrid system determines the applicable maintenance procedures, fluid specifications and workshop checks.',
        ],
      },
    ],
  },
  ar: {
    title: 'صيانة جيتور وتشخيص أعطال T2 في دبي | ديجي-تك',
    description: 'استفسر عن فحص جيتور T2 وDashing وفئات X في القوز. اذكر التحذير أو مشكلة تبديل السرعات كي نحدد التجهيزات والفحص المتاح.',
    heading: 'صيانة جيتور وفحص أعطالها في دبي',
    intro: 'تختلف خطوات فحص T2 التي تتردد عند الانطلاق عن فحص Dashing ضعيفة التبريد. أرسل سنة الصنع ورقم الهيكل واذكر ما إذا كانت السيارة بمواصفات الإمارات أم مستوردة. يساعد ذلك فريق ديجي-تك في القوز على تحديد منظومة الدفع والفحص المتاح لطراز T2 أو Dashing أو X70 أو X70 Plus أو X90 Plus.',
    sections: [
      {
        heading: 'تردد جيتور T2 أثناء السير البطيء',
        paragraphs: [
          'توضح مواصفات T2 البنزين موديل 2025 في الإمارات وجود ناقل حركة ثنائي القابض في التجهيز المعني. إذا ظهرت رجفة عند الانطلاق أو تأخر تعشيق وضع القيادة، اذكر ما إذا كانت السيارة باردة أو في المناورة البطيئة أو بعد الزحام. تساعد هذه التفاصيل على تحديد النظام الذي يحتاج إلى الفحص.',
        ],
        links: [
          { path: '/ar/services/transmission-repair-dubai', label: 'فحص تأخر التعشيق وناقل الحركة' },
        ],
      },
      {
        heading: 'تحذيرات T2 i-DM حسب منظومة الدفع',
        paragraphs: [
          'يأتي T2 i-DM في الإمارات بمنظومة هجينة قابلة للشحن. عند ظهور تحذير أو ضعف في الأداء، نحدد أولاً النظام الذي أبلغ عن الخلل. نؤكد نطاق تشخيص الجهد المنخفض وإمكانية فحص منظومة الشحن وبطارية الجر والدفع الكهربائي كلّاً على حدة قبل ترتيب الموعد.',
        ],
      },
      {
        heading: 'تبريد المقصورة في Dashing وفئات X',
        paragraphs: [
          'إذا ضعف تبريد المقصورة في الزحام، اذكر متى تتغير حرارة الهواء وما إذا استمرت مروحة المقصورة في العمل. يتحدد الفحص حسب مكونات التكييف المركبة وتجهيزات السيارة.',
        ],
        links: [
          { path: '/ar/brands/jetour-service-dubai/ac-repair', label: 'فحص تكييف جيتور' },
        ],
      },
      {
        heading: 'هل تتشابه متطلبات صيانة جيتور T2 وT2 i-DM؟',
        paragraphs: [
          'نراجع رقم الهيكل وسنة الصنع والمحرك ومنظومة الدفع أولاً. تحدد تجهيزات البنزين أو النظام الهجين القابل للشحن إجراءات الصيانة ومواصفات السوائل والفحوص الممكنة.',
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
