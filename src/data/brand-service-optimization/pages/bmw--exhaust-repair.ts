import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'BMW cold-start rattle or a noise after the engine warms up',
      paragraphs: [
        'For a combustion 3 Series or X5, describe a rattle at the first start separately from a louder exhaust under acceleration. Share whether work was recently done under the car. The fitted hangers, joints and exhaust valves can then be considered in relation to when the noise appears.',
        'A warning, smell or noise does not establish a failed catalyst. The stages are to identify the powertrain and leak or noise source, confirm parts and assess operation scope. For a plug-in hybrid, specify if the problem starts when the combustion engine cuts in. Electric-only models have no engine exhaust.',
      ],
      links: [{ path: '/services/exhaust-repair-dubai', label: 'How to describe a suspected exhaust leak or rattle' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'رجة عادم بي إم دبليو عند التشغيل البارد أم بعد سخونة المحرك؟',
      paragraphs: [
        'في الفئة الثالثة أو X5 بمحرك احتراق، صف رجة أول تشغيل بشكل منفصل عن ارتفاع صوت العادم أثناء الدعس. اذكر أي عمل قريب أسفل السيارة لتوجيه الفحص إلى الحوامل والوصلات وصمامات العادم المركبة عند الحاجة.',
        'لا يحدد الصوت أو الرائحة أو التحذير وحده حالة المحول الحفاز. تبدأ المراجعة بتحديد نوع الدفع ومصدر الصوت أو التسريب، ثم مطابقة القطع والنطاق. في النسخة الهجينة، حدّد إذا بدأ العرض عند دخول محرك الاحتراق. لا توجد منظومة عادم محرك في النسخة الكهربائية بالكامل.',
      ],
      links: [{ path: '/ar/services/exhaust-repair-dubai', label: 'فحص تسرب العادم أو الرجة في دبي' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
