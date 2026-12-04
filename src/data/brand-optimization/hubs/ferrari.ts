import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Ferrari Service, Repair & Diagnostics Dubai | DIGI-TEC',
    description: 'Independent Ferrari service in Al Quoz. Request a review of maintenance, F1 or dual-clutch shift faults, brakes, adaptive dampers or fitted front lift.',
    heading: 'Independent Ferrari Service & Repair in Dubai',
    sections: [
      {
        heading: 'Ferrari F1 gearbox and shift complaints',
        paragraphs: [
          'The F1 name appears on older automated manuals and later dual-clutch gearboxes, including the eight-speed F1 DCT on Purosangue. If the vehicle delays selecting gear or jerks during a shift, record the temperature, drive setting and displayed warning. The installed transmission determines the diagnostic steps and available work.',
        ],
        links: [
          { path: '/brands/ferrari-service-dubai/transmission-repair', label: 'Ferrari gearbox and shift diagnosis' },
        ],
      },
      {
        heading: 'Front lift, dampers and fitted brakes',
        paragraphs: [
          'A low nose or a suspension warning calls for identification of the fitted dampers and front-lift equipment. A 296 GTB may have the optional front lift, which must be confirmed on the car. Brake inspection also starts by identifying the fitted steel or carbon-ceramic system before evaluating pads, discs or repair options.',
        ],
        links: [
          { path: '/brands/ferrari-service-dubai/suspension-repair', label: 'Ferrari suspension and front-lift assessment' },
          { path: '/brands/ferrari-service-dubai/296', label: 'Service notes for the Ferrari 296' },
        ],
      },
      {
        heading: 'What should I report if my Ferrari nose lift stops working?',
        paragraphs: [
          'Send the model, VIN, warning text and when the lift stops responding. The workshop confirms the fitted lift hardware and available height, hydraulic and calibration checks. High-voltage service on hybrid models requires separate scope confirmation.',
        ],
      },
    ],
  },
  ar: {
    title: 'صيانة فيراري وإصلاحها وتشخيص أعطالها في دبي | ديجي-تك',
    description: 'ورشة مستقلة لصيانة فيراري في القوز. اطلب فحص ناقل F1 أو ناقل القابض المزدوج أو الفرامل أو المساعدات المتكيفة أو نظام رفع المقدمة.',
    heading: 'ورشة مستقلة لصيانة وإصلاح فيراري في دبي',
    intro: 'ديجي-تك ورشة مستقلة لسيارات فيراري في القوز. عند طلب الصيانة أو الفحص، أرسل السجل واذكر متى ظهر التحذير أو تغير تبديل السرعات أو أداء التعليق. تختلف الفحوص والإجراءات بين 488 وRoma و296 وSF90 وPurosangue حسب رقم الهيكل والتجهيزات.',
    sections: [
      {
        heading: 'ناقل فيراري F1 وأعراض تبديل السرعات',
        paragraphs: [
          'استُخدم اسم F1 لناقلات يدوية مؤتمتة قديمة ولناقلات أحدث ثنائية القابض، ومنها ناقل F1 DCT بثماني سرعات في Purosangue. عند تأخر التعشيق أو حدوث نتعة، اذكر حرارة السيارة ووضع القيادة ونص التحذير. يحدد الناقل المركب خطوات التشخيص والعمل المتاح.',
        ],
        links: [
          { path: '/ar/brands/ferrari-service-dubai/transmission-repair', label: 'تشخيص أعطال ناقل الحركة في فيراري' },
        ],
      },
      {
        heading: 'رفع المقدمة والمساعدات والفرامل المركبة',
        paragraphs: [
          'يبدأ فحص انخفاض المقدمة أو تحذير التعليق بتحديد المساعدات وتجهيز رفع المقدمة. يتوفر الرفع اختيارياً لبعض سيارات 296 GTB ويُؤكد وجوده على السيارة. كما نحدد ما إذا كانت الفرامل فولاذية أو من الكربون والسيراميك قبل تقييم الفحمات والأقراص وخيارات الإصلاح.',
        ],
        links: [
          { path: '/ar/brands/ferrari-service-dubai/suspension-repair', label: 'فحص تعليق فيراري ونظام رفع المقدمة' },
        ],
      },
      {
        heading: 'ماذا أرسل عند توقف رفع مقدمة فيراري؟',
        paragraphs: [
          'أرسل الطراز ورقم الهيكل ونص التحذير ومتى يتوقف النظام عن الاستجابة. نؤكد نوع التجهيز والفحوص المتاحة للارتفاع والهيدروليك والمعايرة. يتطلب العمل على أنظمة الجهد العالي في الطرازات الهجينة تأكيداً منفصلاً.',
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
