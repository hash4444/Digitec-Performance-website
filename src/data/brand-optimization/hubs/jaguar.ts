import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Jaguar Service & Repair in Dubai | DIGI-TEC',
    description: 'Jaguar service and inspection enquiries in Al Quoz, Dubai. Discuss F-PACE, F-TYPE or XF maintenance, warning lights, brakes and ride concerns.',
    sections: [
      {
        heading: 'F-TYPE Adaptive Dynamics and changes in ride quality',
        paragraphs: [
          'Adaptive Dynamics is fitted to selected Jaguar F-TYPE configurations. For a firm ride, knock or suspension warning, share the full model designation and whether the concern changes with the selected drive mode or road surface. The fitted dampers and the conditions that reproduce the concern guide the next check.',
        ],
        links: [{ path: '/services/suspension-repair-dubai', label: 'Suspension assessment for a Jaguar ride concern' }],
      },
      {
        heading: 'Maintenance enquiries for F-PACE, XF and electric I-PACE',
        paragraphs: [
          'For an F-PACE or XF, share the service reminder and engine details to identify the oil, filters and checks due for a compatible combustion model. For the battery-electric I-PACE, discuss brakes, chassis or other vehicle-specific checks using the model year and warning. Traction-battery, charging and other high-voltage requests require separate capability confirmation.',
        ],
        links: [{ path: '/brands/jaguar-service-dubai/brake-repair', label: 'Jaguar brake inspection and repair enquiries' }],
      },
    ],
  },
  ar: {
    title: 'صيانة وإصلاح جاغوار في دبي | ديجي-تك',
    intro: 'ناقش الصيانة أو الأعطال في جاغوار مع ورشة ديجي-تك المستقلة في القوز. أرسل طراز سيارتك وسنة الصنع والعرض الذي لاحظته لتأكيد الفحص المتاح للمحرك أو الفرامل أو التعليق أو الأنظمة الكهربائية بحسب التجهيز.',
    description: 'استفسر عن صيانة جاغوار F-PACE وF-TYPE وXF في القوز، دبي، وفحص الفرامل أو تحذيرات الطبلون أو تغير أداء التعليق.',
    sections: [
      {
        heading: 'نظام Adaptive Dynamics وتغير راحة الركوب في F-TYPE',
        paragraphs: [
          'يأتي نظام Adaptive Dynamics في بعض نسخ جاغوار F-TYPE. إذا أصبح التعليق قاسياً أو ظهر صوت طرق أو تحذير، أرسل اسم الفئة كاملاً واذكر ما إذا كان العرض يتغير مع وضع القيادة أو سطح الطريق. يساعد تحديد المخمدات المركبة وظروف تكرار المشكلة على اختيار الفحص التالي.',
        ],
        links: [{ path: '/ar/services/suspension-repair-dubai', label: 'فحص تعليق جاغوار عند تغير راحة الركوب' }],
      },
      {
        heading: 'صيانة جاغوار F-PACE وXF واستفسارات I-PACE الكهربائية',
        paragraphs: [
          'لصيانة F-PACE أو XF، أرسل تنبيه الصيانة وبيانات المحرك لتحديد بنود الزيت والفلاتر والفحص في طراز الاحتراق المتوافق. في I-PACE الكهربائية، أرسل سنة الطراز ونص التحذير لمناقشة فحص الفرامل أو الشاسيه حسب السيارة. يُؤكد نطاق العمل على بطارية الدفع أو الشحن أو الجهد العالي بشكل مستقل.',
        ],
        links: [{ path: '/ar/brands/jaguar-service-dubai/brake-repair', label: 'فحص الفرامل واستفسارات الإصلاح لجاغوار' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
