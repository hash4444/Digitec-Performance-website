import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    title: 'Tesla Low-Voltage Electrical Assessment Dubai | DIGI-TEC',
    description: 'Discuss Tesla screen and auxiliary low-voltage faults in Al Quoz. The model, warning and hardware revision determine available checks.',
    heading: 'Tesla Screen and Low-Voltage Electrical Assessment',
    intro: 'Tesla screen or accessory problems begin with the model, hardware revision and exact behavior. DIGI-TEC reviews the enquiry in Al Quoz and confirms available low-voltage checks for that vehicle.',
    sections: [
      {
        heading: 'Model 3 or Model S centre screen fault',
        paragraphs: [
          'Use a parked vehicle to note whether the touchscreen image, touch input or several cabin functions are affected. The Tesla Model 3 manual describes centre-screen controls and notes that equipment and software vary. On a Model S with several simultaneous electrical warnings, include the exact message and let the workshop identify the auxiliary voltage and battery type before any check or part is discussed.',
          'The auxiliary supply has a separate diagnostic scope from the traction battery and charging system. High-voltage work, software access, module replacement and drive-unit operations need independent capability confirmation or an appropriate referral.',
        ],
        links: [{ path: '/brands/tesla-service-dubai', label: 'Tesla inspection and vehicle scope' }],
      },
    ],
  },
  ar: {
    title: 'فحص كهرباء تسلا منخفضة الجهد في دبي | ديجي-تك',
    description: 'ناقش في القوز أعطال شاشة تسلا وكهرباء الجهد المنخفض. يحدد الطراز ونص التحذير وإصدار العتاد الفحوص المتاحة.',
    heading: 'فحص شاشة تسلا وكهرباء الجهد المنخفض',
    intro: 'أرسل طراز تسلا وإصدار العتاد إن أمكن وصف الشاشة أو الملحق المتأثر. يراجع ديجي-تك الاستفسار في القوز ويؤكد ما يتوفر من فحوص الجهد المنخفض للسيارة.',
    sections: [
      {
        heading: 'عطل الشاشة الوسطية في Model 3 أو Model S',
        paragraphs: [
          'والسيارة متوقفة، دوّن هل تتأثر صورة الشاشة أو اللمس أو عدة وظائف داخل المقصورة. يوضح دليل Model 3 وظائف الشاشة الوسطية ويذكر اختلاف التجهيز والبرمجيات. إذا ظهرت عدة تحذيرات كهربائية معاً في Model S، أرسل نصها لتحديد جهد التغذية المساعدة ونوع البطارية قبل مناقشة الفحص أو القطع.',
          'للتغذية المساعدة نطاق فحص مختلف عن بطارية الجر والشحن. تحتاج أعمال الجهد العالي وإتاحة البرمجيات وتبديل الوحدات والعمل على وحدة الدفع إلى تحقق مستقل من القدرة أو إحالة مناسبة.',
        ],
        links: [{ path: '/ar/brands/tesla-service-dubai', label: 'الفحوص المتاحة حسب تجهيز تسلا' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
