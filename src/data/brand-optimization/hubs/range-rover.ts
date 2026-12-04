import type { BrandOptimization } from '../types';

const copy = {
  en: {
    sections: [
      {
        heading: 'Range Rover height loss and repeated compressor operation',
        paragraphs: [
          'The L460 flagship Range Rover was introduced with electronic air suspension. For a Range Rover or Sport that settles overnight, send a photo before startup, note whether the whole vehicle or one corner drops and record how it returns to normal height. These details help assess the air spring, valve block, compressor and height sensor where fitted. For a Velar or Evoque, confirm the installed suspension before using the same checks.',
        ],
        links: [{ path: '/brands/range-rover-service-dubai/suspension-repair', label: 'Range Rover air suspension warning and low ride height' }],
      },
      {
        heading: 'Range Rover Sport shift symptoms and cabin screens',
        paragraphs: [
          'For a Sport that hesitates when selecting drive, report any transmission warning and say whether the symptom starts after the gearbox warms up. For a Velar or Evoque with an intermittent InControl or Pivi Pro display, share the screen, audio or camera functions affected and the exact model year. The transmission concern and display concern each need their own inspection path.',
        ],
        links: [{ path: '/brands/range-rover-service-dubai/transmission-repair', label: 'Range Rover transmission diagnosis' }],
      },
    ],
  },
  ar: {
    sections: [
      {
        heading: 'هبوط رينج روفر وتكرار تشغيل كمبروسر التعليق',
        paragraphs: [
          'طُرح طراز رينج روفر الكبير من جيل L460 بتعليق هوائي إلكتروني. إذا هبطت رينج روفر أو سبورت أثناء الليل، أرسل صورة قبل تشغيل السيارة واذكر هل الهبوط في جهة واحدة أم في كامل السيارة وكيف يعود الارتفاع إلى وضعه الطبيعي. تساعد التفاصيل على فحص النابض الهوائي وبلوك الصمامات والكمبروسر وحساس الارتفاع حسب التجهيز. في فيلار وإيفوك نحدد نوع التعليق المركب لاختيار الفحوص المناسبة.',
        ],
        links: [{ path: '/ar/brands/range-rover-service-dubai/suspension-repair', label: 'فحص تحذير التعليق الهوائي وهبوط رينج روفر' }],
      },
      {
        heading: 'تأخر تعشيق رينج روفر سبورت وأعطال الشاشة',
        paragraphs: [
          'عند تأخر التعشيق في رينج روفر سبورت، أرسل نص تحذير القير إن ظهر وحدد ما إذا كان العطل يبدأ بعد ارتفاع حرارة الناقل. إذا تعطلت شاشة InControl أو Pivi Pro بشكل متقطع في فيلار أو إيفوك، اذكر سنة الطراز ووظائف الشاشة أو الصوت أو الكاميرا التي تتأثر. لكل عطل مسار فحص مستقل.',
        ],
        links: [{ path: '/ar/brands/range-rover-service-dubai/transmission-repair', label: 'تشخيص ناقل حركة رينج روفر' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
