import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    title: 'BYD Vehicle Warning & Diagnostics Dubai | DIGI-TEC',
    description: 'BYD warning assessment in Al Quoz for battery-electric and DM-i hybrid configurations. Share the exact alert to confirm available checks.',
    heading: 'BYD EV and DM-i Warning-Light Assessment in Dubai',
    intro: 'Start with the model, exact warning and when it appears. The battery-electric BYD ATTO 3 and the SEAL U DM-i plug-in hybrid have different propulsion systems and need different diagnostic paths.',
    sections: [
      {
        heading: 'Identify which BYD system is reporting a fault',
        paragraphs: [
          'If a SEAL U DM-i runs roughly when the combustion engine starts, tell us the vehicle mode and whether the warning also appears while driving in EV mode. If a battery-electric vehicle shows a charging or propulsion warning, record when it occurs and whether any low-voltage functions stopped working. This helps route the complaint to a combustion, auxiliary electrical or qualified high-voltage assessment.',
          'DIGI-TEC reviews the exact vehicle and available read or test functions before confirming a booking. Internal electric-drive work, high-voltage battery work and charging-system service require independent capability confirmation.',
        ],
        links: [{ path: '/brands/byd-service-dubai', label: 'BYD model and supported inspection enquiries' }],
      },
    ],
  },
  ar: {
    title: 'فحص تحذيرات BYD الكهربائية والهجينة في دبي | ديجي-تك',
    description: 'تقييم تحذيرات BYD الكهربائية وطرازات DM-i الهجينة في القوز. أرسل نص الرسالة والطراز لتأكيد الفحص المتاح.',
    heading: 'تشخيص تحذيرات BYD الكهربائية والهجينة في دبي',
    intro: 'ابدأ بالطراز ونص التحذير ووقت ظهوره. تختلف منظومة الدفع ومسار الفحص بين ATTO 3 الكهربائية بالبطارية وSEAL U DM-i الهجينة القابلة للشحن.',
    sections: [
      {
        heading: 'تحديد مصدر رسالة التحذير في BYD',
        paragraphs: [
          'إذا رجّ محرك SEAL U DM-i عند بدء عمله، اذكر وضع القيادة وما إذا كانت الرسالة تظهر أيضاً عند السير كهربائياً. وإذا ظهر تحذير الدفع أو الشحن في سيارة كهربائية بالبطارية، سجّل وقت ظهوره وما إذا توقفت أي وظيفة منخفضة الجهد. يساعد الوصف على توجيه الاستفسار إلى فحص محرك الاحتراق أو الكهرباء المساعدة أو جهة مؤهلة للجهد العالي.',
          'يراجع ديجي-تك تجهيز السيارة والوظائف المتاحة لقراءة البيانات والفحص قبل تأكيد الموعد. تحتاج أعمال وحدة الدفع الكهربائية من الداخل أو بطارية الجر أو منظومة الشحن إلى تأكيد قدرة منفصل.',
        ],
        links: [{ path: '/ar/brands/byd-service-dubai', label: 'طرازات BYD والفحوص المناسبة لكل منظومة' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
