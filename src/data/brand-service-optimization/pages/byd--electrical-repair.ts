import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    title: 'BYD Electrical & DiLink Assessment Dubai | DIGI-TEC',
    description: 'Discuss BYD DiLink display, reverse camera and low-voltage symptoms in Al Quoz. The workshop confirms available checks for the fitted vehicle.',
    heading: 'BYD DiLink and Low-Voltage Electrical Assessment',
    intro: 'Share whether the screen, camera image or another cabin function has stopped working. DIGI-TEC in Al Quoz checks the installed equipment and confirms which low-voltage or display checks are available for your BYD.',
    sections: [
      {
        heading: 'DiLink screen and camera faults',
        paragraphs: [
          'DiLink functions vary by model, market and software. Report whether the menus and audio still work when the reversing camera image disappears. If the whole screen goes black, also note when it happens and whether lights or other cabin functions behave differently. On an equipped BYD, the observations help separate a camera or signal issue from a display, head unit or low-voltage supply fault.',
          'Confirm the exact BYD configuration before applying any test, part or software procedure. Traction-battery, charging and high-voltage work need a separate specialist route.',
        ],
        links: [{ path: '/services/head-unit-repair-dubai', label: 'Head unit and camera-display fault assessment' }],
      },
    ],
  },
  ar: {
    title: 'فحص كهرباء BYD وشاشة DiLink في دبي | ديجي-تك',
    description: 'ناقش تعطل شاشة DiLink أو الكاميرا الخلفية أو كهرباء الجهد المنخفض في BYD بالقوز. تُحدد الفحوص حسب تجهيز السيارة.',
    heading: 'فحص شاشة DiLink وكهرباء BYD منخفضة الجهد',
    intro: 'اذكر هل توقفت الشاشة أو صورة الكاميرا أو وظيفة أخرى داخل المقصورة. تراجع ورشة ديجي-تك في القوز التجهيز وتؤكد فحوص الشاشة أو الجهد المنخفض المتاحة لسيارتك.',
    sections: [
      {
        heading: 'أعطال شاشة DiLink وصورة الكاميرا',
        paragraphs: [
          'تختلف وظائف DiLink حسب الطراز والسوق والبرمجيات. اذكر هل بقيت القوائم والصوت عند اختفاء صورة الكاميرا الخلفية. إذا انطفأت الشاشة كلها، سجّل متى يحدث ذلك وهل تتأثر الإنارة أو وظائف أخرى داخل السيارة. تساعد الملاحظات على فصل عطل الكاميرا أو الإشارة عن مشكلة في الشاشة أو الوحدة أو تغذية الجهد المنخفض، حسب التجهيز.',
          'تُراجع نسخة BYD الدقيقة قبل تطبيق أي فحص أو اقتراح قطعة أو إجراء برمجي. تحتاج أعمال بطارية الجر أو الشحن أو الجهد العالي إلى مسار خدمة مختص منفصل.',
        ],
        links: [{ path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص الكهرباء وأعطال الشاشة والكاميرا' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
