import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [
      {
        heading: 'Separate a Taycan warning from a combustion-engine symptom',
        paragraphs: [
          'For a 911 or Cayenne with a combustion engine, report when the check-engine light or a rough idle appears and whether the engine is cold or under load. For a Taycan, provide the exact message and say whether the problem happens at wake-up, while driving or during charging.',
          'A Taycan with a low-voltage warning follows a different check path from a traction or charging warning. Auxiliary supply assessment depends on the vehicle and available functions. Traction battery, electrified drive and charging work require a separately confirmed specialist route.',
        ],
        links: [
          { path: '/porsche/problems/check-engine-light', label: 'Porsche check-engine warning guide' },
          { path: '/porsche/problems/taycan-12v-battery', label: 'Taycan auxiliary 12-volt warning guide' },
        ],
      },
    ],
  },
  ar: {
    sections: [
      {
        heading: 'مسار فحص تحذيرات تايكان ومحركات الاحتراق في بورشه',
        paragraphs: [
          'إذا أضاء مؤشر فحص المحرك أو ظهرت رجفة في 911 أو كايين بمحرك احتراق، اذكر هل كان المحرك بارداً أو تحت الحمل. في تايكان الكهربائية، أرسل نص الرسالة بالضبط ووضّح هل تظهر عند تشغيل السيارة أو أثناء القيادة أو عند الشحن.',
          'تحذير الجهد المنخفض في تايكان له مسار فحص مختلف عن تحذير منظومة الجر أو الشحن. يُحدد فحص التغذية المساعدة وفق تجهيز السيارة والوظائف المتاحة. وتحتاج أعمال بطارية الجر أو الدفع الكهربائي أو الشحن إلى مسار مختص يُؤكّد بشكل منفصل.',
        ],
        links: [
          { path: '/ar/brands/porsche-service-dubai/mechanical-repair', label: 'فحص الأعطال الميكانيكية في طرازات بورشه المناسبة' },
          { path: '/ar/brands/porsche-service-dubai/battery-replacement', label: 'استفسار عن تغذية بورشه منخفضة الجهد' },
        ],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
