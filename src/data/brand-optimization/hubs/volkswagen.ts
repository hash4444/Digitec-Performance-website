import type { BrandOptimization } from '../types';

const copy = {
  en: {
    description: 'Volkswagen service in Al Quoz, Dubai for Golf, Tiguan and other VW models. Ask about scheduled maintenance, gearbox symptoms or a warning-light assessment.',
    sections: [
      {
        heading: 'Golf, Tiguan and Touareg gearbox enquiries',
        paragraphs: [
          'A Golf GTI, Golf R and Tiguan may carry different equipment. For a Volkswagen with DSG that shudders in slow traffic, takes time to engage or shows a warning, record whether it happens hot or cold and share the latest service record. The gearbox code establishes the design and fluid requirements and helps focus the assessment on the clutch or mechatronic unit where indicated.',
        ],
        links: [{ path: '/services/transmission-repair-dubai', label: 'Gearbox checks for a Volkswagen DSG enquiry' }],
      },
      {
        heading: 'VW engine warnings and infotainment checks',
        paragraphs: [
          'Identify the engine code before discussing a TSI misfire or a warning on an applicable TDI. The code matters for oil approval, service items and which fuel or emissions checks make sense. For a black or freezing MIB screen, note if sound and controls remain available and if restarting changes the symptom.',
        ],
        links: [{ path: '/brands/volkswagen-service-dubai/engine-diagnostics', label: 'Volkswagen engine warning diagnosis' }],
      },
    ],
  },
  ar: {
    title: 'صيانة وإصلاح فولكس فاجن في دبي | ديجي-تك',
    description: 'صيانة فولكس فاجن جولف وتيغوان في القوز، دبي. ناقش فحص تحذيرات المحرك وأعراض قير DSG والصيانة الدورية بحسب تجهيز السيارة.',
    sections: [
      {
        heading: 'استفسارات قير جولف وتيغوان وطوارق',
        paragraphs: [
          'قد تختلف التجهيزات بين جولف GTI وجولف R وتيغوان. عند ظهور رجفة في سيارة فولكس فاجن بناقل DSG في الازدحام أو تأخر التعشيق أو ظهور تحذير، سجّل إن كانت السيارة باردة أو ساخنة وقت العطل وأرسل سجل آخر صيانة. يحدد رمز القير تصميمه ومواصفة زيته، وتوجّه نتيجة الفحص الاختبارات إلى القوابض أو وحدة الميكاترونيك عند الحاجة.',
        ],
        links: [{ path: '/ar/services/transmission-repair-dubai', label: 'فحص ناقل الحركة لاستفسارات DSG' }],
      },
      {
        heading: 'تحذيرات محرك فولكس فاجن وشاشة MIB',
        paragraphs: [
          'حدد رمز المحرك عند مناقشة تقطيع محرك TSI أو تحذير في نسخة مزودة بمحرك TDI. يساعد الرمز في تحديد مواصفة الزيت وبنود الصيانة والفحوص المناسبة لنظام الوقود أو الانبعاثات. إذا انطفأت شاشة MIB أو تجمدت، سجّل ما إذا ظل الصوت والتحكم متاحين وإن تغيرت الحالة بعد إعادة التشغيل.',
        ],
        links: [{ path: '/ar/brands/volkswagen-service-dubai/engine-diagnostics', label: 'فحص تحذيرات محرك فولكس فاجن' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
