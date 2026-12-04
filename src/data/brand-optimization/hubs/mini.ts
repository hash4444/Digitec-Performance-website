import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'MINI Service & Repair in Dubai | DIGI-TEC',
    heading: 'MINI Maintenance & Repair in Dubai',
    intro: 'Discuss maintenance or a fault on your MINI Cooper, Countryman or other model with DIGI-TEC in Al Quoz. Tell us the model year, powertrain and warning so we can confirm which checks are appropriate.',
    description: 'MINI service in Al Quoz, Dubai. Discuss Cooper, Countryman and other MINI maintenance, brake or dashboard concerns for the exact model and powertrain.',
    sections: [
      {
        heading: 'MINI centre display problems',
        paragraphs: [
          'The round OLED display with MINI Operating System 9 belongs to the newer MINI family. Share the model year and a photo of the centre display when reporting a freeze, blank screen or unavailable touch controls. Record whether audio continues so the assessment can focus on the display or the wider system.',
        ],
        links: [{ path: '/services/auto-electrical-repair-dubai', label: 'Electrical assessment for a MINI display fault' }],
      },
      {
        heading: 'Choosing a service for Cooper, Countryman or Aceman',
        paragraphs: [
          'A Cooper S, John Cooper Works model and Countryman can have different brake packages. For vibration at the pedal or noise at low speed, the fitted pads and discs and their condition guide the inspection. Share the powertrain before discussing scheduled work. An engine oil service is for compatible combustion models. Confirm the available brake, chassis and electrical assessment separately for an electric MINI such as the Aceman.',
        ],
        links: [{ path: '/brands/mini-service-dubai/brake-repair', label: 'MINI brake inspection' }],
      },
    ],
  },
  ar: {
    title: 'صيانة وإصلاح ميني في دبي | ديجي-تك',
    heading: 'صيانة سيارات ميني وفحص الأعطال في دبي',
    intro: 'تواصل مع ديجي-تك في القوز للاستفسار عن صيانة ميني كوبر أو كانتريمان أو فحص عطل في طراز آخر. أرسل سنة الطراز ونوع منظومة الدفع ونص التحذير لتحديد الفحوص المناسبة.',
    description: 'خدمة ميني في القوز، دبي. ناقش صيانة كوبر أو كانتريمان وفحص الفرامل والشاشة حسب سنة الطراز ونوع منظومة الدفع.',
    sections: [
      {
        heading: 'أعطال الشاشة الوسطية في ميني',
        paragraphs: [
          'تأتي الشاشة الدائرية OLED مع نظام التشغيل MINI 9 في الجيل الأحدث من سيارات ميني. إذا تجمدت الشاشة أو انطفأت أو توقف اللمس عن الاستجابة، أرسل سنة الطراز وصورة للشاشة. اذكر إن كان الصوت لا يزال يعمل لتحديد ما إذا كان الفحص سيبدأ بالشاشة أو يمتد إلى بقية النظام.',
        ],
        links: [{ path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص كهربائي لعطل شاشة ميني' }],
      },
      {
        heading: 'اختيار الصيانة لكوبر وكانتريمان وأيسمان',
        paragraphs: [
          'قد تختلف تجهيزات الفرامل بين كوبر S وفئات جون كوبر ووركس وكانتريمان. عند وجود رجفة في الدواسة أو صوت على سرعة منخفضة، يراعي الفحص نوع الفحمات والأقراص المركبة وحالتها. اذكر نوع منظومة الدفع عند طلب الصيانة. يقتصر تغيير زيت المحرك على الطرازات الملائمة بمحرك احتراق. ولنسخة كهربائية مثل أيسمان، يُؤكّد نطاق فحص الفرامل والشاسيه والكهرباء بحسب السيارة.',
        ],
        links: [{ path: '/ar/brands/mini-service-dubai/brake-repair', label: 'فحص فرامل ميني' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
