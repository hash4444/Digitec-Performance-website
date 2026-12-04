import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Oil or coolant loss after parking a Range Rover',
      paragraphs: [
        'On a Range Rover or Sport with a combustion engine, record the fluid level change, where a spot appears relative to the front wheels, and when the first warning came up. A dry undertray or a spot away from the engine does not identify the leak source. A pressure or visual check may help when the cooling circuit and variant are known.',
        'On a plug-in hybrid, identify the exact warning and whether the combustion engine was running. Cooling-system work for the generator or engine and work involving the high-voltage equipment must be scoped independently. Ask the workshop to distinguish the first diagnostic stage from any part replacement.',
      ],
      links: [{ path: '/brands/range-rover-service-dubai', label: 'Range Rover model and powertrain differences' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'نقص الزيت أو سائل التبريد بعد ركن رينج روفر',
      paragraphs: [
        'في رينج روفر أو سبورت بمحرك احتراق، سجّل مقدار نقص السائل وموقع البقعة بالنسبة للعجلات الأمامية ووقت ظهور أول تحذير. جفاف الغطاء السفلي أو وجود بقعة بعيدة عن المحرك لا يكفي لتحديد المصدر. قد يساعد اختبار الضغط أو الفحص البصري بعد تحديد الدائرة والنسخة.',
        'في الطراز الهجين القابل للشحن، اذكر نص التحذير وما إذا كان محرك الاحتراق يعمل. يُراجع نطاق تبريد المحرك أو المولد بشكل مستقل عن الأجزاء المرتبطة بالجهد العالي. اطلب توضيح مرحلة التشخيص وما يتبعها من عمل أو تبديل قطع.',
      ],
      links: [{ path: '/ar/brands/range-rover-service-dubai', label: 'طرازات رينج روفر ونوع منظومة الدفع' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
