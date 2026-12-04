import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Separate Porsche exhaust control faults from an upgrade enquiry',
      paragraphs: [
        'On a 911 Carrera or a combustion Cayenne, tell us whether the noise changes between drive modes, during cold startup or under load. An equipped car can have an exhaust valve or actuator; a rattle, leak and warning need checks appropriate to the fitted assembly. Do not infer a missing or broken part from the sound alone.',
        'Identify the powertrain, any exhaust work already performed and the operation requested. Leak inspection, repair and a performance upgrade are separate decisions. Taycan has no conventional exhaust.',
      ],
      links: [{ path: '/services/exhaust-repair-dubai', label: 'Exhaust inspection and repair process' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'عطل التحكم في عادم بورشه أم طلب ترقية؟',
      paragraphs: [
        'في 911 كاريرا أو كايين بمحرك احتراق، اذكر هل يتبدل الصوت مع وضع القيادة أو التشغيل البارد أو تحت الحمل. قد يتضمن النظام المركب صمام عادم أو مشغلاً؛ وتحتاج الرجة أو التسرب أو التحذير إلى فحص يناسب التجهيز. لا يكفي الصوت وحده للحكم بتلف قطعة.',
        'تُراجع منظومة الدفع وأي أعمال سابقة ونوع الخدمة المطلوبة. فحص التسرب والإصلاح وتعديل الأداء أعمال منفصلة. تايكان الكهربائية ليس لها عادم احتراق تقليدي.',
      ],
      links: [{ path: '/ar/services/exhaust-repair-dubai', label: 'إجراءات فحص العادم وإصلاح الأعطال' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
