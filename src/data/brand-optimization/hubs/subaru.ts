import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Subaru Service, AWD & CVT Diagnostics Dubai | DIGI-TEC',
    description: 'Ask about Subaru Forester, Outback, WRX or BRZ service in Al Quoz. We identify the fitted driveline and assess binding, shudder or shift warnings.',
    heading: 'Subaru Service and Drivetrain Diagnostics in Dubai',
    intro: 'If your Subaru binds on a tight turn or shudders as you accelerate, tell DIGI-TEC in Al Quoz when it happens. Forester, Outback, WRX and BRZ have vehicle-specific driveline and gearbox configurations. We check the VIN, market and fitted transmission before agreeing the inspection.',
    sections: [
      {
        heading: 'Symmetrical AWD binding and driveline noise',
        paragraphs: [
          'On a vehicle equipped with Subaru Symmetrical AWD, a sensation of binding in a turn or noise under load may call for checks of the tyres, differential or CV joints. Note any recent tyre replacement and whether it happens on tight turns, in reverse or during acceleration.',
        ],
        links: [
          { path: '/services/mechanical-repair-dubai', label: 'Mechanical inspection for driveline noise' },
        ],
      },
      {
        heading: 'Lineartronic CVT shudder or delayed engagement',
        paragraphs: [
          'Confirm the transmission code first. On a Lineartronic-equipped Subaru, describe when the shudder or delay occurs and share any warning. Fluid specification, transmission control and valve body checks depend on the fitted CVT and the findings.',
        ],
        links: [
          { path: '/services/transmission-repair-dubai', label: 'Transmission warning and CVT assessment' },
        ],
      },
      {
        heading: 'Does a Subaru shudder mean the CVT needs replacing?',
        paragraphs: [
          'A shudder can come from more than one system. Bring the warning details and any recent tyre or gearbox work. We identify the fitted transmission and check the symptom before recommending further tests or parts.',
        ],
      },
    ],
  },
  ar: {
    title: 'صيانة سوبارو وتشخيص الدفع الرباعي وCVT في دبي | ديجي-تك',
    description: 'استفسر عن صيانة سوبارو Forester أو Outback أو WRX أو BRZ في القوز. نحدد منظومة الدفع ونفحص الثقل في المنعطفات أو الرجفة أو تحذير الناقل.',
    heading: 'صيانة سوبارو وتشخيص منظومة الدفع في دبي',
    intro: 'إذا شعرت بثقل في المنعطفات الضيقة أو برجفة عند التسارع في سوبارو، اذكر متى تظهر المشكلة لفريق ديجي-تك في القوز. تختلف تجهيزات الدفع ونواقل الحركة بين Forester وOutback وWRX وBRZ. نراجع رقم الهيكل والسوق والناقل المركب قبل تحديد الفحص.',
    sections: [
      {
        heading: 'ثقل المنعطفات وضجيج نظام الدفع الرباعي المتماثل',
        paragraphs: [
          'في سوبارو المجهزة بنظام Symmetrical AWD، قد يتطلب ثقل الحركة في المنعطف أو الضجيج عند التسارع فحص الإطارات أو الدفرنس أو مفاصل أعمدة الدفع. اذكر ما إذا غيرت الإطارات مؤخراً ومتى تظهر المشكلة عند الالتفاف أو الرجوع أو التسارع.',
        ],
        links: [
          { path: '/ar/services/mechanical-repair-dubai', label: 'فحص ميكانيكي لأصوات مجموعة نقل الحركة' },
        ],
      },
      {
        heading: 'رجفة ناقل Lineartronic CVT أو تأخر التعشيق',
        paragraphs: [
          'نحدد رمز الناقل أولاً. إذا كانت سيارتك مزودة بناقل Lineartronic، صف ظروف الرجفة أو تأخر التعشيق وأرسل أي تحذير. تتحدد مواصفة السائل وفحوص وحدة تحكم الناقل وجسم الصمامات حسب التجهيز ونتائج الفحص.',
        ],
        links: [
          { path: '/ar/services/transmission-repair-dubai', label: 'فحص تحذير ناقل الحركة وأعراض CVT' },
        ],
      },
      {
        heading: 'هل تستدعي الرجفة في سوبارو استبدال ناقل CVT؟',
        paragraphs: [
          'قد يكون للرجفة أكثر من مصدر. أرسل نص التحذير وأي أعمال حديثة على الإطارات أو الناقل. نحدد الناقل المركب ونفحص العرض قبل اقتراح فحوص إضافية أو قطع.',
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
