import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Audi exhaust rattle, leak or aftertreatment warning?',
      paragraphs: [
        'In a combustion Audi such as an A4 or Q7, note whether a metallic rattle starts at cold idle, over bumps or only on acceleration. Where fitted, a heat shield, bracket, flexible joint or exhaust valve can produce different clues. A warning on a diesel vehicle may need an assessment of the fitted aftertreatment system rather than a muffler repair.',
        'Confirm the engine and exhaust architecture before testing or ordering parts. For a plug-in hybrid, say whether the noise begins with the combustion engine. A battery-electric Audi has no conventional exhaust system.',
      ],
      links: [{ path: '/services/exhaust-repair-dubai', label: 'Exhaust noise, leakage and warning inspection' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'هل عادم أودي يصدر رجة أم يوجد تسرب أو تحذير انبعاثات؟',
      paragraphs: [
        'في أودي A4 أو Q7 بمحرك احتراق، اذكر متى يظهر الصوت المعدني: عند الخمول والمحرك بارد، أو على المطبات، أو عند زيادة السرعة. قد تُفحص الأغطية الحرارية أو الحوامل أو الوصلة المرنة أو صمام العادم حسب التجهيز. في الديزل قد يتطلب تحذير الانبعاثات مراجعة نظام المعالجة المركب بشكل منفصل عن فحص دبة الصوت.',
        'تُطابق القطع والفحوص مع المحرك وتصميم العادم. في السيارة الهجينة القابلة للشحن، اذكر إن بدأ الصوت عند تشغيل محرك الاحتراق. سيارة أودي الكهربائية بالكامل لا تستخدم عادم احتراق تقليدياً.',
      ],
      links: [{ path: '/ar/services/exhaust-repair-dubai', label: 'فحص ضوضاء العادم والتسريب والتحذيرات' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
