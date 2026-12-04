import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Identify the BYD drive system before naming the fault',
      paragraphs: [
        'A battery-electric ATTO 3 and a SEAL U DM-i use different architectures. Share the model, exact warning and whether the symptom appeared while pulling away, slowing down or changing drive mode. For a DM-i vehicle also note whether the combustion engine started at the same moment. That context helps separate an ordinary mechanical concern from a hybrid or electric-drive referral.',
        'A label such as “gearbox” on a booking request does not establish a conventional transmission or fluid procedure. Diagnosis of a traction battery, electric drive unit or charging fault needs a confirmed qualified pathway.',
      ],
      links: [{ path: '/brands/byd-service-dubai', label: 'BYD electric and DM-i inspection scope' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'تحديد نوع الدفع في BYD قبل افتراض عطل في القير',
      paragraphs: [
        'تختلف بنية ATTO 3 الكهربائية عن SEAL U DM-i. اذكر الطراز ونص التحذير وما إذا بدأ العرض عند الانطلاق أو التهدئة أو تغيير وضع القيادة. في DM-i، سجّل أيضاً إن اشتغل محرك البنزين في اللحظة نفسها. تساعد التفاصيل في فصل العرض الميكانيكي عن مشكلة في منظومة كهربائية أو هجينة تحتاج إحالة.',
        'وصف المشكلة بأنها «قير» لا يثبت وجود ناقل تقليدي أو انطباق إجراء لتغيير الزيت. يتطلب فحص بطارية الدفع أو محرك الدفع الكهربائي أو الشحن مساراً مؤهلاً يُحدّد مسبقاً.',
      ],
      links: [{ path: '/ar/brands/byd-service-dubai', label: 'نطاق الفحص في سيارات BYD الكهربائية والهجينة' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
