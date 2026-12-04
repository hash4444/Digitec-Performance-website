import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'BYD Service & Diagnostics Dubai | DIGI-TEC',
    description: 'Request a BYD inspection in Al Quoz for DiLink screen faults, brakes or low-voltage warnings. We confirm the fitted EV or DM-i system and available checks.',
    heading: 'BYD Vehicle Service & Diagnostics in Dubai',
    intro: 'Tell DIGI-TEC in Al Quoz which BYD you drive and what changed. The ATTO 3, Dolphin, SEAL and SEALION 7 enquiries can involve battery-electric vehicles, while a SEAL U DM-i has a plug-in hybrid powertrain. We use the VIN and market specification to identify the systems involved and confirm the inspection available.',
    sections: [
      {
        heading: 'When the DiLink screen freezes or goes black',
        paragraphs: [
          'For an equipped BYD, share whether the screen restarts, the touchscreen stops responding or the reversing camera image disappears. The display, head unit, low-voltage feed and software version are separate checks. A screen symptom alone does not establish which unit has failed or whether software access is available.',
        ],
        links: [
          { path: '/services/head-unit-repair-dubai', label: 'Head unit and display fault diagnosis' },
        ],
      },
      {
        heading: 'Battery-electric and DM-i service enquiries',
        paragraphs: [
          'Brake, suspension and low-voltage checks are considered against the fitted vehicle. Engine oil and exhaust enquiries apply only to the combustion side of an applicable hybrid. Traction-battery work, battery rebuilding, electric drive repairs and charging-system work require separate confirmation before anything is booked.',
        ],
        links: [
          { path: '/brands/byd-service-dubai/brake-repair', label: 'BYD brake inspection enquiries' },
        ],
      },
      {
        heading: 'What should I send about a BYD screen fault?',
        paragraphs: [
          'Send the model, year, VIN and a photo or video showing when the display fails. Include whether audio, touch and the reversing camera still work so we can confirm the initial checks available for your DiLink configuration.',
        ],
      },
    ],
  },
  ar: {
    title: 'صيانة وتشخيص أعطال بي واي دي في دبي | ديجي-تك',
    description: 'اطلب فحص بي واي دي في القوز لأعطال شاشة DiLink أو الفرامل أو تحذيرات الجهد المنخفض. نحدد الفحص المتاح حسب تجهيزات السيارة الكهربائية أو الهجينة.',
    heading: 'صيانة سيارات بي واي دي وتشخيص أعطالها في دبي',
    intro: 'عند التواصل مع ديجي-تك في القوز، اذكر طراز بي واي دي والعطل الذي لاحظته. قد يكون طلب الفحص لسيارة كهربائية مثل ATTO 3 أو Dolphin أو SEAL أو SEALION 7، بينما يأتي SEAL U DM-i بمنظومة هجينة قابلة للشحن. نراجع رقم الهيكل ومواصفات السوق لتحديد التجهيزات والفحص المتاح.',
    sections: [
      {
        heading: 'تجمّد شاشة DiLink أو انطفاؤها',
        paragraphs: [
          'إذا كانت سيارتك مزودة بنظام DiLink، اذكر ما إذا كانت الشاشة تعيد التشغيل أو يتوقف اللمس أو تختفي صورة الكاميرا الخلفية. يختلف فحص الشاشة عن فحص وحدة الوسائط وتغذية الجهد المنخفض وإصدار البرنامج. نحدد موضع الخلل وإمكانية الوصول إلى البرنامج حسب تجهيزات السيارة ونتائج الفحص.',
        ],
        links: [
          { path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص تغذية الشاشة وأعطال الكهرباء' },
        ],
      },
      {
        heading: 'فحص الطراز الكهربائي أو الهجين DM-i',
        paragraphs: [
          'نراجع طلبات فحص الفرامل والتعليق والجهد المنخفض حسب ما هو مركب في السيارة. ينطبق تغيير زيت المحرك وفحص العادم على جانب الاحتراق في الطراز الهجين المناسب فقط. يتطلب العمل على بطارية الجر أو إعادة تأهيلها أو إصلاح الدفع الكهربائي أو منظومة الشحن تأكيداً منفصلاً قبل الحجز.',
        ],
        links: [
          { path: '/ar/brands/byd-service-dubai/brake-repair', label: 'طلب فحص فرامل بي واي دي' },
        ],
      },
      {
        heading: 'ما المعلومات المطلوبة لفحص شاشة بي واي دي؟',
        paragraphs: [
          'أرسل الطراز وسنة الصنع ورقم الهيكل وصورة أو مقطعاً يوضح متى يظهر العطل. اذكر حالة الصوت واللمس والكاميرا الخلفية كي نحدد الفحص الأولي المتاح لنظام DiLink في سيارتك.',
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
