import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Porsche coolant loss, heat and the fitted powertrain',
      paragraphs: [
        'On a combustion-engined Cayenne, tell us whether coolant level falls while parked, temperature rises in stationary traffic, or the warning occurs under load. The distinction helps decide when to inspect the fitted water pump, thermostat, fan operation or another leak source, after checking the model and engine.',
        'A Cayenne E-Hybrid still has a combustion engine; identify the specific cooling circuit before discussing permissible tests. A Taycan has its own electric thermal-management system. Battery, charging and high-voltage thermal work need separate qualification.',
      ],
      links: [
        { path: '/porsche/problems/coolant-leak', label: 'Porsche coolant leak guide' },
        { path: '/porsche/problems/engine-overheating', label: 'Porsche overheating warning and first checks' },
      ],
    }],
  },
  ar: {
    sections: [{
      heading: 'نقص سائل التبريد أو ارتفاع الحرارة حسب منظومة دفع بورشه',
      paragraphs: [
        'في كايين بمحرك احتراق، سجّل هل ينخفض مستوى سائل التبريد أثناء الوقوف، أم ترتفع الحرارة في الازدحام، أم يظهر التحذير تحت الحمل. تحدد هذه التفاصيل والطراز والمحرك متى يلزم فحص مضخة الماء أو الثرموستات أو عمل المروحة، أو البحث عن مصدر تسرب آخر.',
        'تحمل كايين E-Hybrid محرك احتراق أيضاً، لكن يجب تحديد دائرة التبريد المعنية قبل بحث الاختبارات المتاحة. لتايكان نظام إدارة حرارة كهربائي مختلف. تحتاج أعمال تبريد بطارية الدفع والشحن والجهد العالي جهة مؤهلة ونطاقاً مستقلاً.',
      ],
      links: [{ path: '/ar/blog/engine-overheating-dubai-what-to-do', label: 'ما العمل عند ارتفاع حرارة السيارة في دبي؟' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
