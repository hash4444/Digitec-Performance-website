import type { BrandOptimization } from '../types';

const copy = {
  en: {
    description: 'Maybach inspection and maintenance in Al Quoz, Dubai. Tell us about S 580, S 680 or GLS 600 suspension, rear-cabin, climate or service concerns.',
    sections: [
      {
        heading: 'A Maybach visit starts with the exact S-Class or GLS',
        paragraphs: [
          'Share whether your Maybach is an S 580, S 680 or GLS 600, plus the year and VIN. The S-Class and GLS have different vehicle and equipment configurations. Service history, warning text and the fitted equipment help define which inspections and parts enquiries are appropriate.',
        ],
        links: [
          { path: '/blog/maybach-s580-service-dubai-guide', label: 'Maybach S 580 model and service guide' },
          { path: '/blog/maybach-best-workshop-dubai', label: 'Maybach workshop and ownership guide' },
        ],
      },
      {
        heading: 'When a rear seat or display stops responding',
        paragraphs: [
          'On an MBUX-equipped Maybach S-Class, tell us which screen is blank and whether the front display or other rear controls still work. If the concern is a rear seat, note whether it affects movement, ventilation or a single seat position. A check can then focus on the relevant control, power supply, wiring or mechanism. Module access and any setup are confirmed for the exact equipment.',
        ],
        links: [{ path: '/brands/maybach-service-dubai/electrical-repair', label: 'Electrical and comfort-system assessment' }],
      },
      {
        heading: 'Low ride height after parking',
        paragraphs: [
          'Mercedes-Maybach S-Class launch specifications list AIRMATIC and optional E-ACTIVE BODY CONTROL. Identify the system before comparing ride heights or investigating an air spring, height sensor or active suspension warning. Note which corner sits low and whether the height changes after start-up. Work on the fitted 48 V active system requires a separately agreed scope.',
        ],
        links: [
          { path: '/brands/maybach-service-dubai/suspension-repair', label: 'Maybach suspension assessment' },
          { path: '/brands/mercedes-benz-service-dubai', label: 'Mercedes-Benz system and repair resources' },
        ],
      },
    ],
    enquiry: 'For a Maybach appointment in Al Quoz, send the VIN, model and a photo of the warning or exact rear-cabin control involved. Include any recent repairs or when the car began sitting low.',
  },
  ar: {
    description: 'فحص وصيانة مايباخ في القوز بدبي. أرسل تفاصيل مشكلة التعليق أو تجهيزات المقصورة الخلفية أو التكييف في S 580 أو S 680 أو GLS 600.',
    sections: [
      {
        heading: 'تحديد طراز مايباخ وتجهيزاته قبل الموعد',
        paragraphs: [
          'أرسل رقم الهيكل وسنة الصنع وحدد الفئة، مثل S 580 أو S 680 أو GLS 600. تختلف تجهيزات مايباخ الفئة S عن GLS. يوضح سجل الصيانة ونص التحذير والتجهيز المتأثر الفحوص المناسبة والقطع المطلوب الاستفسار عنها.',
        ],
        links: [
          { path: '/ar/blog/maybach-s580-service-dubai-guide', label: 'دليل طراز مايباخ S 580 وصيانته' },
          { path: '/ar/blog/maybach-best-workshop-dubai', label: 'دليل اختيار ورشة صيانة مايباخ' },
        ],
      },
      {
        heading: 'عند توقف المقعد الخلفي أو الشاشة عن الاستجابة',
        paragraphs: [
          'في مايباخ الفئة S المزودة بنظام MBUX، حدّد أي شاشة انطفأت وهل تعمل الشاشة الأمامية وبقية أدوات التحكم الخلفية. إذا كانت المشكلة في المقعد، اذكر هل تشمل الحركة أو التهوية أو وضعية معينة. يساعد ذلك في تحديد الفحص المناسب لوحدة التحكم أو التغذية أو الأسلاك أو آلية المقعد. يتحدد الوصول إلى الوحدات وإجراءات التهيئة حسب تجهيز السيارة.',
        ],
        links: [{ path: '/ar/brands/maybach-service-dubai/electrical-repair', label: 'فحص كهرباء وتجهيزات المقصورة' }],
      },
      {
        heading: 'هبوط التعليق أثناء الوقوف',
        paragraphs: [
          'تذكر مواصفات إطلاق مايباخ الفئة S نظام AIRMATIC، ونظام E-ACTIVE BODY CONTROL ضمن التجهيزات الاختيارية. يحدد نوع التعليق طريقة قياس الارتفاع وفحص البالونات الهوائية أو حساسات الارتفاع أو التحذير. أخبرنا أي زاوية تهبط وهل يتغير الارتفاع بعد التشغيل. يُتفق بشكل منفصل على نطاق أي عمل في نظام التعليق النشط بجهد 48 فولت.',
        ],
        links: [
          { path: '/ar/brands/maybach-service-dubai/suspension-repair', label: 'فحص تعليق مايباخ' },
          { path: '/ar/brands/mercedes-benz-service-dubai', label: 'أنظمة مرسيدس بنز وخدمات الفحص' },
        ],
      },
    ],
    enquiry: 'لحجز فحص مايباخ في القوز، أرسل رقم الهيكل والطراز وصورة التحذير أو حدد زر التحكم الخلفي المتأثر. اذكر أي إصلاح حديث أو متى بدأ هبوط السيارة أثناء الوقوف.',
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
