import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Genesis Service & Suspension Diagnostics Dubai | DIGI-TEC',
    description: 'Discuss Genesis G80, GV70, GV80 or GV60 inspection in Al Quoz. We review the fitted suspension, Road Preview warnings and powertrain before booking.',
    heading: 'Genesis Service and Vehicle Diagnostics in Dubai',
    intro: 'If your Genesis ride changes or a chassis message appears, share the model, trim and warning with DIGI-TEC in Al Quoz. G80, GV70, GV80 and electric GV60 enquiries require identification of the fitted suspension and powertrain before we confirm the available checks.',
    sections: [
      {
        heading: 'Road Preview and electronically controlled damping',
        paragraphs: [
          'Road Preview equipment depends on the model and trim. On an equipped Genesis, report any harsh ride, persistent suspension warning or change after work near the front camera. The camera inputs and damper response are reviewed with the fitted equipment and available functions.',
        ],
        links: [
          { path: '/services/suspension-repair-dubai', label: 'Suspension assessment for ride changes' },
        ],
      },
      {
        heading: 'Service scope for the electric GV60',
        paragraphs: [
          'Low-voltage, brake and suspension checks can be discussed for the battery-electric GV60. Engine oil and exhaust service apply only to models with a suitable combustion engine. A charging or traction-system warning needs a separate scope and referral review.',
        ],
        links: [
          { path: '/brands/genesis-service-dubai/brake-repair', label: 'Genesis brake inspection enquiries' },
        ],
      },
      {
        heading: 'What information helps diagnose a Genesis suspension warning?',
        paragraphs: [
          'Include the VIN, trim, warning text and whether the ride changes in a particular mode or on a particular surface. Share any recent suspension or front camera work so we can confirm which first checks are available.',
        ],
      },
    ],
  },
  ar: {
    title: 'صيانة جينيسيس وتشخيص أعطال التعليق في دبي | ديجي-تك',
    description: 'استفسر عن فحص جينيسيس G80 أو GV70 أو GV80 أو GV60 في القوز. نراجع تجهيزات التعليق وتحذيرات Road Preview ونوع الدفع.',
    heading: 'صيانة سيارات جينيسيس وتشخيص أعطالها في دبي',
    intro: 'إذا تغيرت راحة القيادة أو ظهرت رسالة تحذير في جينيسيس، أرسل الطراز والفئة ونص الرسالة إلى ديجي-تك في القوز. نحدد تجهيزات التعليق ونوع الدفع في G80 أو GV70 أو GV80 أو GV60 الكهربائية قبل تأكيد الفحص المتاح.',
    sections: [
      {
        heading: 'نظام Road Preview والمساعدات المتحكم بها إلكترونياً',
        paragraphs: [
          'يتوفر نظام معاينة الطريق Road Preview حسب الطراز والفئة. إذا كانت سيارتك مجهزة به، اذكر خشونة الركوب أو استمرار تحذير التعليق أو أي تغير بعد أعمال قرب الكاميرا الأمامية. نراجع بيانات الكاميرا واستجابة المساعدات حسب التجهيز ووظائف الفحص المتاحة.',
        ],
        links: [
          { path: '/ar/services/suspension-repair-dubai', label: 'فحص التعليق عند تغير راحة القيادة' },
        ],
      },
      {
        heading: 'نطاق فحص GV60 الكهربائية',
        paragraphs: [
          'يمكن مناقشة فحص الجهد المنخفض والفرامل والتعليق لسيارة GV60 الكهربائية بالبطارية. تنطبق خدمة زيت المحرك والعادم على الطرازات المزودة بمحرك احتراق مناسب فقط. تتطلب تحذيرات الشحن أو منظومة الجر مراجعة منفصلة للنطاق والإحالة.',
        ],
        links: [
          { path: '/ar/brands/genesis-service-dubai/brake-repair', label: 'طلب فحص فرامل جينيسيس' },
        ],
      },
      {
        heading: 'ما المعلومات التي تساعد في فحص تحذير التعليق في جينيسيس؟',
        paragraphs: [
          'أرسل رقم الهيكل والفئة ونص التحذير، واذكر ما إذا تغيرت القيادة في وضع معين أو على نوع معين من الطرق. اذكر أي أعمال حديثة على التعليق أو الكاميرا الأمامية لنحدد الفحص الأولي المتاح.',
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
