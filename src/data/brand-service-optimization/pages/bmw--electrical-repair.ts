import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [
      {
        heading: 'BMW Curved Display and iDrive restart symptoms',
        paragraphs: [
          'The 2023 BMW X5 and X6 update introduced BMW Operating System 8 and a Curved Display with instrument and central control displays. Let us know which display goes dark, whether the radio continues and if the fault started after battery or accessory work. Loss of one display, a complete iDrive restart and loss of several functions suggest different first checks.',
          'We identify the fitted iDrive and display setup before considering the supply, wiring, head unit or communication path. Send the chassis or model year and a short recording taken while parked. Confirm any requested coding or screen replacement separately for that vehicle.',
        ],
        links: [{ path: '/brands/bmw-service-dubai/x5', label: 'BMW X5 generation and system guide' }],
      },
    ],
  },
  ar: {
    title: 'فحص كهرباء بي إم دبليو وشاشة iDrive في دبي | ديجي-تك',
    description: 'ناقش انطفاء الشاشة أو إعادة تشغيل iDrive أو تفريغ البطارية في بي إم دبليو بالقوز. يُحدد الفحص حسب الجيل والتجهيز.',
    sections: [
      {
        heading: 'اختلاف فحص الشاشة المنحنية وإعادة تشغيل iDrive',
        paragraphs: [
          'جاء تحديث X5 وX6 في 2023 بنظام التشغيل BMW 8 وشاشة Curved Display التي تضم عرض العدادات وشاشة التحكم الوسطية. أخبرنا أي شاشة تنطفئ، وهل يبقى الراديو شغّالاً، وهل بدأت المشكلة بعد عمل على البطارية أو تركيب ملحق. انطفاء شاشة واحدة وإعادة تشغيل iDrive بالكامل وتعطل عدة وظائف معاً توجّه إلى فحوص مختلفة.',
          'نحدد تجهيز الشاشة وإصدار iDrive قبل فحص التغذية أو الأسلاك أو الوحدة الرئيسية أو مسار الاتصال. أرسل سنة الطراز ووصف المشكلة أو مقطعاً قصيراً والسيارة متوقفة. تُؤكد إمكانية البرمجة أو تبديل الشاشة حسب تجهيز سيارتك.',
        ],
        links: [{ path: '/ar/brands/bmw-service-dubai/battery-replacement', label: 'فحص البطارية عند انطفاء وظائف متعددة' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
