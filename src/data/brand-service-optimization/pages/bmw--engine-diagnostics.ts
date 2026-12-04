import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [
      {
        heading: 'VANOS, Valvetronic and a rough idle on an equipped 3 Series',
        paragraphs: [
          'BMW lists Double-VANOS camshaft control and Valvetronic valve lift on the US-market 2025 330i and M340i. Check the engine and market specification of a Dubai vehicle before applying that information. With rough idle or hesitation, note whether the engine was cold, idling with the AC on or under acceleration.',
          'Available cam timing or valve-lift data, related fault codes and engine condition help decide whether to investigate those systems or look elsewhere. A drivetrain warning with changes tied to engine load calls for different checks from hesitation only during engagement. Share the warning and these conditions before asking for a parts quote.',
        ],
        links: [{ path: '/brands/bmw-service-dubai/3-series', label: 'BMW 3 Series model and engine notes' }],
      },
    ],
  },
  ar: {
    sections: [
      {
        heading: 'تذبذب دوران محرك الفئة الثالثة مع VANOS أو Valvetronic',
        paragraphs: [
          'تذكر بي إم دبليو نظام Double-VANOS لتوقيت أعمدة الكامات ونظام Valvetronic لرفع الصمامات في سيارتي 330i وM340i موديل 2025 للسوق الأمريكية. يجب تحديد المحرك ومواصفات السوق في سيارتك بدبي أولاً. عند الرجفة أو التردد، اذكر هل كان المحرك بارداً أو على السلانسيه مع تشغيل التكييف أو تحت التسارع.',
          'تساعد بيانات توقيت الكامات أو رفع الصمامات المتاحة، ورموز الأعطال وفحص حالة المحرك، على تحديد ما إذا كان الفحص يتجه إلى هذه الأنظمة أو إلى سبب آخر. التحذير الذي يظهر مع حمل المحرك يوجّه إلى فحوص تختلف عن التردد عند التعشيق. شارك نص التحذير وظروف ظهوره قبل طلب تسعير القطع.',
        ],
        links: [{ path: '/ar/brands/bmw-service-dubai/mechanical-repair', label: 'متابعة فحص محرك بي إم دبليو' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
