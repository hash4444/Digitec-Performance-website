import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Does the BMW shudder on a shift or while turning?',
      paragraphs: [
        'BMW’s X5 G05 update includes named xDrive variants. If a shudder on an equipped X5 happens at low speed with the steering turned, note any recent tyre work and whether the symptom remains in a straight line. Tyre rolling circumference and the fitted xDrive transfer case belong in the driveline assessment before the gearbox is blamed.',
        'A delayed response when selecting Drive or Reverse or engine speed rising during a shift requires a different check. The gearbox code establishes whether ZF 8HP information applies; a transmission control unit, valve body and torque converter may then be investigated where the findings justify it. A fluid service, a supported adaptation and internal work are separate decisions.',
      ],
      links: [
        { path: '/brands/bmw-service-dubai/x5', label: 'BMW X5 generation and driveline guide' },
        { path: '/services/transmission-repair-dubai', label: 'How a gearbox fault investigation is scoped' },
      ],
    }],
  },
  ar: {
    sections: [{
      heading: 'هل تظهر الرجفة مع تبديل القير أم عند لف المقود؟',
      paragraphs: [
        'تضم بي إم دبليو X5 من جيل G05 المحدّث نسخاً مزودة بـ xDrive. إذا ظهرت الرجفة في سيارة مجهزة بهذا النظام أثناء الالتفاف ببطء، اذكر أي تبديل حديث للإطارات وما إذا كانت الرجفة تختفي عند السير بشكل مستقيم. يُراجع محيط دوران الإطارات وتُفحص علبة التحويل عند الحاجة قبل اعتبار القير مصدر العطل.',
        'تأخر التعشيق عند اختيار D أو R، أو ارتفاع دورات المحرك أثناء تبديل السرعة، يستدعي فحوصاً مختلفة. يحدد رمز القير انطباق إجراءات ZF 8HP. وقد توجّه النتائج إلى مراجعة وحدة التحكم أو بلوك الصمامات أو محول العزم. تغيير الزيت وتهيئة القير والعمل الداخلي قرارات منفصلة.',
      ],
      links: [
        { path: '/ar/brands/bmw-service-dubai', label: 'طرازات بي إم دبليو ومنظوماتها' },
        { path: '/ar/services/transmission-repair-dubai', label: 'مراحل فحص أعطال ناقل الحركة' },
      ],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
