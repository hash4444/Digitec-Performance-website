import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [
      {
        heading: 'Range Rover wakes slowly or loses a display after parking',
        paragraphs: [
          'If a Range Rover or Range Rover Sport first shows a dark screen or an electrical warning after overnight parking, tell us how long it was parked and which other functions failed. Mention recent battery work or an accessory that remains powered with the vehicle parked. The combination of symptoms helps distinguish a display issue from an auxiliary battery or circuit that needs further checks.',
          'Land Rover publishes separate guidance for Touch Pro or Touch Pro Duo and Pivi Pro installations. The fitted controls and the behavior of each display guide testing and any discussion of a supported replacement or setup.',
        ],
        links: [{ path: '/brands/range-rover-service-dubai/battery-replacement', label: 'Range Rover battery and charging assessment' }],
      },
    ],
  },
  ar: {
    sections: [
      {
        heading: 'تأخر استجابة رينج روفر أو انطفاء شاشة بعد الركن',
        paragraphs: [
          'إذا ظهرت شاشة منطفئة أو رسالة كهرباء عند تشغيل رينج روفر أو رينج روفر سبورت بعد الركن طوال الليل، اذكر مدة الوقوف والوظائف الأخرى المتأثرة. اذكر أي عمل حديث على البطارية أو ملحق يبقى شغّالاً أثناء الوقوف. يساعد اجتماع الأعراض على فصل عطل الشاشة عن مشكلة في البطارية المساعدة أو دائرة تحتاج إلى فحص.',
          'توضح الشركة طرق إعداد مختلفة لـ Touch Pro وTouch Pro Duo وPivi Pro. يحدد التجهيز وسلوك كل شاشة الفحوص وإمكانية تبديل القطع أو التهيئة عند الحاجة.',
        ],
        links: [{ path: '/ar/brands/range-rover-service-dubai/battery-replacement', label: 'فحص البطارية والشحن في رينج روفر' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
