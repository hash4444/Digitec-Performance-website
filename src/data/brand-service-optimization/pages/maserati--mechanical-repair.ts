import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'A Grecale Trofeo misfire needs engine-specific checks',
      paragraphs: [
        'Maserati documents the Nettuno engine for the Grecale Trofeo. A Grecale badge alone does not identify that engine. For a combustion vehicle, tell us if the misfire happens only from cold, under acceleration or after extended idling and share the warning and any recent fuel or ignition work.',
        'That context may help choose between ignition checks, fuel pressure or injector monitoring, or an investigation of boost if there is a power loss under load. A blank fault screen or a single misfire code does not justify a turbocharger or injector replacement. Electric variants need a separate inspection scope.',
      ],
      links: [{ path: '/brands/maserati-service-dubai', label: 'Maserati Grecale, Levante and other model context' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'تقطيع غريكالي تروفيو يحتاج فحصاً يناسب المحرك',
      paragraphs: [
        'توثق مازيراتي محرك Nettuno في غريكالي تروفيو. اسم غريكالي وحده لا يحدد نوع المحرك. في سيارة بمحرك احتراق، اذكر هل يظهر التقطيع عند التشغيل البارد أو الدعس أو بعد وقوف طويل والمحرك يعمل. أرسل نص التحذير واذكر أي عمل حديث على الوقود أو الإشعال.',
        'تساعد التفاصيل في الاختيار بين مراجعة الإشعال أو مراقبة ضغط الوقود والبخاخات أو فحص ضغط الشحن عند فقدان القوة تحت الحمل. رمز تقطيع وحده أو عدم ظهور رمز لا يكفي لاستبدال التيربو أو البخاخ. وللنسخ الكهربائية نطاق فحص منفصل.',
      ],
      links: [{ path: '/ar/brands/maserati-service-dubai', label: 'غريكالي وليفانتي واختلاف تجهيزات مازيراتي' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
