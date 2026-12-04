import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Discovery shift concern or four-wheel-drive warning?',
      paragraphs: [
        'Identify the Discovery generation and full model designation. A Discovery that hesitates between gears and a four-wheel-drive vehicle that binds while turning slowly present different clues. Record the exact warning, whether it occurs straight ahead, and whether recent tyre or driveline work changed the symptom.',
        'On equipped vehicles, Terrain Response mode is useful context for the inspection rather than a diagnosis. The assessment can separate a fitted automatic gearbox complaint from the transfer case, differentials and other parts of the driveline. Confirm the gearbox code before quoting fluids, further tests or parts.',
      ],
      links: [
        { path: '/brands/land-rover-service-dubai', label: 'Land Rover Discovery and family ownership' },
        { path: '/brands/land-rover-service-dubai/mechanical-repair', label: 'Land Rover cooling and other mechanical concerns' },
      ],
    }],
  },
  ar: {
    sections: [{
      heading: 'هل المشكلة في تبديل قير ديسكفري أم في الدفع الرباعي؟',
      paragraphs: [
        'أرسل اسم ديسكفري كاملاً مع الجيل لأن تجهيزات الدفع تختلف. تردد القير أثناء النقل بين السرعات يختلف عن شدّة أو تقطيع يظهر عند الالتفاف ببطء. دوّن نص التحذير، وحدد إن كان يظهر عند السير بشكل مستقيم أو بعد تغيير الإطارات أو العمل على منظومة الدفع.',
        'وضع Terrain Response المختار يساعد في إعادة وصف الحالة على السيارة المجهزة. يفصل الفحص بين عطل محتمل في القير وفحص علبة التحويل أو الدفرنس. يُحدد رمز الناقل أولاً قبل تسعير الزيت أو القطع أو مراحل الفحص الإضافية.',
      ],
      links: [
        { path: '/ar/brands/land-rover-service-dubai', label: 'صفحة لاند روفر وديسكفري' },
        { path: '/ar/brands/land-rover-service-dubai/mechanical-repair', label: 'فحص التبريد والأعطال الميكانيكية في لاند روفر' },
      ],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
