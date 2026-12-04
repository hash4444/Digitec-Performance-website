import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Tell us whether the Ferrari noise changes with temperature or driving mode',
      paragraphs: [
        'If a 488 or Roma develops an exhaust rattle, describe whether it begins on the first cold start, remains after warm-up or appears only during acceleration. Share any recent work and the exact warning. The fitted joints, mounts and valve equipment determine where inspection starts.',
        'On a hybrid 296, specify whether the sound starts when the combustion engine runs. A vehicle-specific exhaust check assesses the installed condition; tuning, mapping and emissions alterations are separate requests and are outside this diagnosis.',
      ],
      links: [{ path: '/brands/ferrari-service-dubai', label: 'Ferrari model and powertrain coverage' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'هل يتغير صوت عادم فيراري مع الحرارة أو وضع القيادة؟',
      paragraphs: [
        'إذا ظهر صوت معدني في 488 أو روما، اذكر هل يبدأ عند أول تشغيل بارد أو يستمر بعد سخونة المحرك أو يظهر أثناء التسارع فقط. أرسل التحذير وأي تفاصيل عن عمل حديث، لتحديد الوصلات أو الحوامل أو تجهيزات الصمام التي تحتاج فحصاً.',
        'في فيراري 296 الهجينة، وضّح إن بدأ الصوت عند تشغيل محرك الاحتراق. يركز الفحص على حالة العادم المركب؛ أما التعديل وبرمجة الأداء وتغيير أنظمة الانبعاثات فليست جزءاً من هذا الفحص.',
      ],
      links: [{ path: '/ar/brands/ferrari-service-dubai', label: 'طرازات فيراري ومواصفات منظومات الدفع' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
