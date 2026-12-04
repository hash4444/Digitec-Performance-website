import type { BrandOptimization } from '../types';

const copy = {
  en: {
    sections: [
      {
        heading: 'BMW iDrive screen and audio faults',
        paragraphs: [
          'The 2023 update to the G05 X5 introduced BMW Operating System 8. Identify the iDrive generation before investigating a black or restarting screen on an X5, 3 Series or 5 Series. Tell the workshop if audio and the controller still work with the screen off. That helps start the inspection with the display, power supply or head unit as appropriate.',
        ],
        links: [{ path: '/brands/bmw-service-dubai/electrical-repair', label: 'BMW iDrive and electrical assessment' }],
      },
      {
        heading: 'Drivetrain warnings, rough idle and shift behaviour',
        paragraphs: [
          'A drivetrain warning with rough idle needs engine fault data and condition checks. On engines equipped with VANOS and Valvetronic, the diagnosis can consider cam timing and valve lift where the findings point to those systems. If an xDrive BMW shudders at low speed while turning, share any recent tyre work. The tyre setup and driveline checks guide whether to investigate the transfer case. For harsh or delayed shifts, identify the fitted transmission before discussing a ZF 8HP procedure.',
        ],
        links: [{ path: '/brands/bmw-service-dubai/x5', label: 'BMW X5 maintenance and common concerns' }],
      },
    ],
  },
  ar: {
    sections: [
      {
        heading: 'أعطال شاشة iDrive والصوت في بي إم دبليو',
        paragraphs: [
          'جاء تحديث X5 من جيل G05 عام 2023 بنظام التشغيل BMW 8. عند انطفاء الشاشة أو تكرار إعادة تشغيلها في X5 أو الفئة الثالثة أو الخامسة، نحدد أولاً إصدار iDrive المركب. أخبرنا إن كان الصوت ووحدة التحكم يستجيبان رغم انطفاء الشاشة. تساعد هذه التفاصيل على توجيه الفحص إلى الشاشة أو التغذية الكهربائية أو الوحدة الرئيسية بحسب الحالة.',
        ],
        links: [{ path: '/ar/brands/bmw-service-dubai/electrical-repair', label: 'فحص iDrive وكهرباء بي إم دبليو' }],
      },
      {
        heading: 'تحذير منظومة الدفع واضطراب دوران المحرك وتبديلات القير',
        paragraphs: [
          'ظهور تحذير منظومة الدفع مع اهتزاز المحرك عند الخمول يستدعي مراجعة بيانات الأعطال وفحص حالة المحرك. في المحركات المزودة بـ VANOS وValvetronic قد يتناول الفحص توقيت عمود الكامات ورفع الصمامات إذا أشارت النتائج إليهما. إن ظهرت رجفة في سيارة xDrive أثناء الالتفاف بسرعة منخفضة، اذكر أي تغيير حديث للإطارات. تساعد مراجعة الإطارات ومنظومة الدفع على تحديد الحاجة إلى فحص علبة التحويل. ومع قسوة التبديلات أو تأخرها، نحدد نوع القير قبل بحث أي إجراء لناقل ZF 8HP.',
        ],
        links: [{ path: '/ar/brands/bmw-service-dubai/engine-diagnostics', label: 'فحص تحذير منظومة الدفع في بي إم دبليو' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
