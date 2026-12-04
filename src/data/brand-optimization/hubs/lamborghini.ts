import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Lamborghini Service & Diagnostics Dubai | DIGI-TEC',
    description: 'Ask about Huracán, Aventador or Urus service in Al Quoz. We review LDF and ISR shift faults, fitted suspension or carbon-ceramic brake concerns.',
    heading: 'Independent Lamborghini Service in Dubai',
    sections: [
      {
        heading: 'Huracán LDF and Aventador ISR enquiries',
        paragraphs: [
          'Lamborghini specifies the LDF dual-clutch gearbox for Huracán Coupé and ISR for Aventador S. The Urus has a different transmission layout. A shift delay, clutch warning or failure to select a gear is assessed against the gearbox and diagnostic functions fitted to that vehicle.',
        ],
        links: [
          { path: '/brands/lamborghini-service-dubai/transmission-repair', label: 'Lamborghini gearbox and clutch assessment' },
        ],
      },
      {
        heading: 'A low corner on Urus or lift warning on Aventador',
        paragraphs: [
          'When the fitted Urus air suspension drops on one side, note whether the change follows parking or operation. The Aventador front lift is reviewed against its own equipment and hydraulic requirements. Carbon-ceramic brake measurement, suspension calibration and Revuelto high-voltage work each need separate confirmation of scope.',
        ],
        links: [
          { path: '/brands/lamborghini-service-dubai/suspension-repair', label: 'Lamborghini suspension and lift checks' },
        ],
      },
      {
        heading: 'Does a Lamborghini shift warning identify the part that failed?',
        paragraphs: [
          'Warning details and shift behaviour guide the inspection. The model, fitted gearbox, fault data and checks for the supported functions determine what needs further testing before parts are proposed.',
        ],
      },
    ],
  },
  ar: {
    title: 'صيانة لامبورغيني وتشخيص أعطالها في دبي | ديجي-تك',
    description: 'استفسر عن صيانة Huracán أو Aventador أو Urus في القوز. نراجع مشاكل تبديل LDF وISR والتعليق والفرامل حسب تجهيزات السيارة.',
    heading: 'صيانة لامبورغيني لدى ورشة مستقلة في دبي',
    sections: [
      {
        heading: 'ناقل LDF في هوراكان وISR في أفينتادور',
        paragraphs: [
          'توضح مواصفات لامبورغيني أن Huracán Coupé تستخدم ناقل LDF ثنائي القابض وأن Aventador S تستخدم ناقل ISR. ويختلف ناقل Urus عنهما. نراجع تأخر التبديل أو تحذير القابض أو تعذر التعشيق حسب الناقل المركب ووظائف التشخيص المتاحة له.',
        ],
        links: [
          { path: '/ar/brands/lamborghini-service-dubai/transmission-repair', label: 'فحص ناقل الحركة والقابض في لامبورغيني' },
        ],
      },
      {
        heading: 'انخفاض أحد جوانب أوروس أو تحذير رفع أفينتادور',
        paragraphs: [
          'إذا انخفض جانب واحد في Urus المجهزة بتعليق هوائي، اذكر ما إذا حدث الانخفاض بعد الوقوف أم أثناء الاستخدام. يُفحص طلب رفع مقدمة Aventador حسب تجهيزاتها ومتطلبات نظامها الهيدروليكي. ويُؤكد نطاق فحص الفرامل الكربون سيراميك ومعايرة التعليق والعمل على الجهد العالي في Revuelto كلّاً على حدة.',
        ],
        links: [
          { path: '/ar/brands/lamborghini-service-dubai/suspension-repair', label: 'فحص التعليق ونظام رفع المقدمة' },
        ],
      },
      {
        heading: 'هل يحدد تحذير ناقل لامبورغيني القطعة المتعطلة؟',
        paragraphs: [
          'يساعد نص التحذير وطريقة تبديل السرعات على توجيه الفحص. نراجع الطراز والناقل المركب وبيانات العطل والفحوص المتاحة لتحديد ما يحتاج إلى اختبار قبل اقتراح القطع.',
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
