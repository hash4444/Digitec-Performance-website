import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Fuel odor, a long crank or a pressure warning are different concerns',
      paragraphs: [
        'For a Range Rover or Sport, identify the engine and tell us whether the warning appears during startup, after refuelling or only under load. On a fitted combustion system, an inspection may trace an odor to the fuel line or assess supply and pressure readings as appropriate. With a strong fuel smell or an active leak, arrange recovery instead of driving.',
        'On a plug-in hybrid, separate the combustion-engine concern from electric-drive warnings. Powertrain and physical findings establish which procedures and parts can be considered.',
      ],
      links: [{ path: '/services/fuel-system-repair-dubai', label: 'Fuel odor and pressure warning assessment' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'رائحة الوقود وتأخر التشغيل وتحذير الضغط حالات مختلفة',
      paragraphs: [
        'في رينج روفر أو سبورت، حدّد المحرك ووقت ظهور الحالة: عند التشغيل أو بعد تعبئة الوقود أو تحت الحمل فقط. قد يتتبع الفحص رائحة الوقود إلى الخطوط أو يتحقق من التغذية والضغط في محرك الاحتراق المركب. عند وجود رائحة قوية أو تسريب فعلي، انقل السيارة بأمان من دون قيادتها.',
        'في النسخة الهجينة القابلة للشحن، صِف عطل محرك الاحتراق بشكل منفصل عن تحذير الدفع الكهربائي. تُحدد الإجراءات والقطع المناسبة بعد معرفة التجهيز ونتائج الفحص.',
      ],
      links: [{ path: '/ar/services/fuel-system-repair-dubai', label: 'فحص رائحة الوقود وتحذير الضغط' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
