import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    title: 'Volkswagen Electrical & MIB Fault Assessment | DIGI-TEC',
    description: 'Discuss Volkswagen MIB display, Bluetooth or low-voltage faults in Al Quoz, Dubai. The fitted equipment determines available checks.',
    heading: 'Volkswagen Electrical and Infotainment Assessment',
    sections: [
      {
        heading: 'A Golf MIB restart differs from a phone connection problem',
        paragraphs: [
          'Volkswagen documented MIB3 in certain Golf infotainment configurations. Check the version in settings, where accessible. A Bluetooth or voice-control complaint that affects only one phone can be investigated separately from a blank screen or a repeat restart with all audio cut off. An intermittent loss of power after accessory work should be reported as well.',
          'The sequence helps the workshop choose initial connection, supply, wiring or head-unit checks. The scope available for software or module work depends on the fitted system.',
        ],
        links: [{ path: '/services/head-unit-repair-dubai', label: 'Head unit fault assessment options' }],
      },
    ],
  },
  ar: {
    title: 'فحص كهرباء فولكس فاجن وشاشة MIB | ديجي-تك دبي',
    description: 'تقييم أعطال شاشة MIB أو البلوتوث أو تغذية الجهد المنخفض في فولكس فاجن بالقوز، حسب التجهيز.',
    heading: 'فحص كهرباء فولكس فاجن ونظام الترفيه',
    sections: [
      {
        heading: 'إعادة تشغيل MIB في جولف ومشاكل اتصال الهاتف',
        paragraphs: [
          'وثقت فولكس فاجن نظام MIB3 في تجهيزات ترفيه محددة من جولف. اذكر الإصدار من الإعدادات إذا أمكن. يمكن فحص خلل البلوتوث أو الأوامر الصوتية الذي يظهر مع هاتف واحد بمسار يختلف عن انطفاء الشاشة أو إعادة التشغيل مع انقطاع الصوت بالكامل. اذكر أيضاً أي انقطاع تغذية متقطع بعد تركيب ملحق.',
          'يساعد تسلسل الأعراض على تحديد الفحص الأولي للاتصال أو التغذية أو الأسلاك أو الوحدة الرئيسية. تختلف أعمال البرمجيات والوحدات بحسب التجهيز والوظائف المتاحة.',
        ],
        links: [{ path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص تغذية الوحدة الرئيسية والتوصيلات' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
