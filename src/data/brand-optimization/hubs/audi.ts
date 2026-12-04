import type { BrandOptimization } from '../types';

const copy = {
  en: {
    sections: [
      {
        heading: 'Audi MMI black screen and intermittent audio',
        paragraphs: [
          'When the MMI display goes black in a Q7, A6 or another Audi, check whether radio audio and the controls are still responding and share the model year. A fault that affects only the display calls for different first checks from a system that restarts at every ignition cycle. The MMI generation and fitted sound system guide which electrical checks are appropriate.',
        ],
        links: [{ path: '/brands/audi-service-dubai/electrical-repair', label: 'Audi MMI and electrical fault assessment' }],
      },
      {
        heading: 'S tronic, tiptronic and quattro enquiries',
        paragraphs: [
          'An Audi badge or quattro designation leaves the gearbox type open. For a Q5, Q7 or RS model that jerks when creeping or pauses before engaging reverse, record when it happens and any warning. Identify the fitted S tronic, tiptronic or other transmission before considering clutch, mechatronic, torque-converter or driveline checks.',
        ],
        links: [{ path: '/brands/audi-service-dubai/transmission-repair', label: 'Audi gearbox diagnosis and repair scope' }],
      },
    ],
  },
  ar: {
    title: 'صيانة وإصلاح أودي في القوز، دبي | ديجي-تك',
    description: 'صيانة أودي وفحص أعطال شاشة MMI وناقل S tronic أو tiptronic في القوز، دبي. يُحدّد نطاق الفحص بحسب الطراز والتجهيزات.',
    sections: [
      {
        heading: 'انطفاء شاشة MMI وانقطاع الصوت في أودي',
        paragraphs: [
          'عند انطفاء شاشة MMI في Q7 أو A6 أو طراز أودي آخر، سجّل سنة الطراز وما إذا كان صوت الراديو وأزرار التحكم يستجيبان. تختلف الفحوص الأولية بين انطفاء الشاشة وحدها وإعادة تشغيل النظام مع كل تشغيل للسيارة. يساعد تحديد جيل MMI وتجهيزات الصوت على توجيه الفحص الكهربائي.',
        ],
        links: [{ path: '/ar/brands/audi-service-dubai/electrical-repair', label: 'فحص شاشة MMI وأعطال كهرباء أودي' }],
      },
      {
        heading: 'أعطال S tronic وtiptronic ومنظومة quattro',
        paragraphs: [
          'تختلف نواقل الحركة في سيارات أودي المزودة بـ quattro بحسب الطراز والتجهيز. إذا ظهرت نتعة عند السير ببطء أو تأخر تعشيق الرجوع في Q5 أو Q7 أو إحدى فئات RS، اذكر ظروف تكرار العطل ونص التحذير. يساعد تحديد الناقل الفعلي على اختيار فحص القوابض أو الميكاترونيك أو محول العزم أو منظومة الدفع بحسب الحالة.',
        ],
        links: [{ path: '/ar/brands/audi-service-dubai/transmission-repair', label: 'تشخيص قير أودي ونطاق الإصلاح' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
