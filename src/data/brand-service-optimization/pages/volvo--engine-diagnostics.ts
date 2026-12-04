import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    title: 'Volvo Vehicle Fault Diagnostics Dubai | DIGI-TEC',
    description: 'Discuss Volvo engine, network and electrical warnings in Al Quoz. Checks depend on model and available diagnostic access, including EX30 scope.',
    heading: 'Volvo Warning and Fault Assessment in Dubai',
    sections: [
      {
        heading: 'Volvo dashboard warnings after a flat battery or restart',
        paragraphs: [
          'On a Volvo XC60 or XC90, report which warnings appeared together and whether they began after a flat battery, a restart or other electrical work. A combination of module communication faults may require checks of auxiliary voltage and network wiring before a module is considered. Available VIDA functions depend on the module, vehicle and access for the operation.',
          'Engine-running symptoms on combustion-equipped cars and EX30 propulsion alerts need separate pathways. A low-voltage enquiry can be reviewed against the exact vehicle. Traction, charging and other high-voltage alerts need a separately qualified route.',
        ],
        links: [{ path: '/services/auto-electrical-repair-dubai', label: 'Low-voltage and vehicle communication fault assessment' }],
      },
    ],
  },
  ar: {
    title: 'تشخيص تحذيرات وأعطال فولفو في دبي | ديجي-تك',
    description: 'ناقش تحذيرات المحرك والاتصال والكهرباء في فولفو بالقوز. يُحدد الفحص حسب الطراز والتجهيز وإمكانية الوصول.',
    heading: 'فحص تحذيرات وأعطال فولفو في دبي',
    sections: [
      {
        heading: 'ظهور تحذيرات فولفو بعد تفريغ البطارية أو إعادة التشغيل',
        paragraphs: [
          'في فولفو XC60 أو XC90، اذكر الرسائل التي ظهرت معاً وهل بدأت بعد تفريغ البطارية أو إعادة التشغيل أو عمل كهربائي. ظهور عدة أعطال اتصال قد يستدعي فحص الجهد المساعد وأسلاك الشبكة قبل بحث تبديل وحدة. تختلف وظائف VIDA المتاحة حسب السيارة والوحدة والصلاحية المطلوبة.',
          'تختلف فحوص أعراض تشغيل محرك الاحتراق عن مسار تحذيرات الدفع في EX30. يمكن مراجعة استفسار الجهد المنخفض حسب السيارة. تحتاج تنبيهات الجر والشحن والجهد العالي إلى مسار مختص منفصل.',
        ],
        links: [{ path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص الجهد المنخفض والاتصال بين الوحدات' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
