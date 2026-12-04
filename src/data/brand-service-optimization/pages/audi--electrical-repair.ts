import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    title: 'Audi Electrical & MMI Diagnostics Dubai | DIGI-TEC',
    description: 'Discuss Audi MMI screen faults, battery drain and intermittent electrics at DIGI-TEC in Al Quoz. Assessment follows the installed equipment.',
    heading: 'Audi Electrical and MMI Fault Assessment in Dubai',
    intro: 'For an Audi MMI screen that cuts out or restarts, note what the instrument cluster, radio and console controls do at the same time. If only one phone disconnects while the menus still respond, report the connection type and whether the issue also affects radio or the cameras.',
    sections: [
      {
        heading: 'What remains working when Audi MMI goes blank?',
        paragraphs: [
          'Audi documented optional MMI navigation plus on the second-generation Q3 (F3). Confirm the fitted setup before comparing symptoms across model years. A working instrument display alongside a black centre screen guides different checks from a system restart that also interrupts media and Bluetooth. Record whether the issue appears on startup, after the cabin warms up or only in reverse.',
          'The sequence helps narrow the first checks to the display and its feed, the head unit or the communication network. Hardware replacement, integration and software access depend on the exact MMI version and the findings.',
        ],
        links: [{ path: '/services/head-unit-repair-dubai', label: 'Head unit and touchscreen diagnostic scope' }],
      },
    ],
  },
  ar: {
    title: 'فحص كهرباء أودي وأعطال شاشة MMI في دبي | ديجي-تك',
    description: 'فحص انطفاء شاشة MMI وتفريغ البطارية وأعطال كهرباء أودي المتقطعة في القوز. يتحدد الفحص حسب تجهيز السيارة.',
    heading: 'فحص كهرباء أودي ونظام MMI في دبي',
    intro: 'عند انطفاء شاشة MMI أو تكرار إعادة تشغيلها في أودي، سجّل حالة لوحة العدادات والراديو وأزرار الكونسول في الوقت نفسه. وإذا انقطع اتصال هاتف واحد بينما بقيت القوائم تعمل، اذكر نوع الاتصال وهل تأثر الراديو أو الكاميرات أيضاً.',
    sections: [
      {
        heading: 'ما الوظائف التي تبقى عند انطفاء شاشة MMI؟',
        paragraphs: [
          'وثقت أودي خيار MMI navigation plus في الجيل الثاني من Q3 المعروف بـ F3. نتحقق من تجهيز السيارة عند مقارنة الأعراض بين السنوات. استمرار لوحة العدادات مع انطفاء الشاشة الوسطية يوجّه إلى فحوص تختلف عن إعادة تشغيل النظام مع انقطاع الصوت والبلوتوث. سجّل إن كان الخلل يظهر عند التشغيل أو بعد ارتفاع حرارة المقصورة أو عند الرجوع فقط.',
          'يساعد وصف التسلسل على اختيار فحص الشاشة وتغذيتها أو الوحدة الرئيسية أو شبكة الاتصال بين الوحدات. يتحدد تبديل القطع أو التهيئة أو الوصول إلى وظائف البرمجيات بحسب إصدار MMI والنتيجة.',
        ],
        links: [{ path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص تغذية الشاشة والاتصال بوحدات التحكم' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
