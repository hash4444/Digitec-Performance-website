import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    title: 'Cadillac Electrical Diagnostics Dubai | DIGI-TEC',
    description: 'Discuss Cadillac electrical faults in Al Quoz, Dubai, from CUE touch and audio symptoms to battery drain and wiring. Checks follow the fitted system.',
    heading: 'Cadillac Electrical Fault Assessment in Dubai',
    intro: 'Tell DIGI-TEC in Al Quoz which Cadillac functions have changed. A visible CUE picture with unresponsive touch, a display that stays dark, and an audio fault each give the workshop different starting points.',
    sections: [
      {
        heading: 'CUE touch, display and audio checks for SRX and XTS',
        paragraphs: [
          'Cadillac documents CUE in the 2013 XTS and the 2016 SRX. If the picture is clear and the volume controls still react, identify which areas of the touchscreen miss inputs or register touches on their own. If the display is dark or keeps restarting, tell us whether audio and other functions stop with it. That evidence helps determine whether to start with the touch layer, display, head unit, amplifier or the relevant supply and wiring.',
          'The workshop checks the vehicle year and installed part before discussing a compatible CUE screen replacement. A broader loss of electrical functions calls for circuit assessment first.',
        ],
        links: [{ path: '/services/cadillac-cue-screen-repair-dubai', label: 'Cadillac CUE screen assessment and replacement' }],
      },
    ],
  },
  ar: {
    title: 'فحص أعطال كهرباء كاديلاك في دبي | ديجي-تك',
    description: 'ناقش في القوز تعطل لمس شاشة CUE أو الصوت أو تفريغ البطارية في كاديلاك. تُحدد الفحوص حسب الطراز والتجهيز.',
    heading: 'فحص كهرباء كاديلاك في القوز، دبي',
    intro: 'أخبر ورشة ديجي-تك في القوز بالوظائف التي تغيّرت في سيارتك. فبقاء الصورة مع تعطل اللمس، وانطفاء الشاشة بالكامل، واختفاء الصوت حالات تبدأ بفحوص مختلفة.',
    sections: [
      {
        heading: 'لمس شاشة CUE والصوت في كاديلاك SRX وXTS',
        paragraphs: [
          'توضح وثائق كاديلاك وجود نظام CUE في XTS موديل 2013 وSRX موديل 2016. إذا بقيت الصورة واضحة واستجابت أزرار الصوت، حدّد مناطق الشاشة التي لا تستجيب أو تسجّل لمساً تلقائياً. وإذا انطفأت الشاشة أو تكرر تشغيلها، اذكر هل يتوقف الصوت أو تتأثر وظائف أخرى معها. تساعد هذه التفاصيل على توجيه الفحص إلى طبقة اللمس أو الشاشة أو الوحدة الرئيسية أو مضخم الصوت أو التغذية والتوصيلات.',
          'تُراجع سنة السيارة ورقم القطعة المركّبة قبل بحث تبديل شاشة متوافقة. عند تأثر أكثر من وظيفة كهربائية، يبدأ التقييم بفحص الدوائر المعنية.',
        ],
        links: [{ path: '/ar/services/auto-electrical-repair-dubai', label: 'تشخيص أعطال الشاشة والصوت وكهرباء السيارة' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
