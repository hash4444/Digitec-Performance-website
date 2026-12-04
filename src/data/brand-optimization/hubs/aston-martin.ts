import type { BrandOptimization } from '../types';

const copy = {
  en: {
    sections: [
      {
        heading: 'DBX triple-chamber air suspension',
        paragraphs: [
          'Aston Martin documented triple-chamber air springs on the DBX at launch. For a DBX or DBX707 with a suspension warning or a low corner, share the variant, exact warning and whether the height changes after parking or on startup. Identifying the fitted hardware helps choose the first checks for air springs, height sensors and their supply.',
        ],
        links: [{ path: '/brands/aston-martin-service-dubai/suspension-repair', label: 'DBX and Aston Martin suspension assessment' }],
      },
      {
        heading: 'DB11 and Vantage maintenance and cooling enquiries',
        paragraphs: [
          'Share the engine and service history when discussing maintenance for a DB11 or Vantage. A low coolant warning that returns after a drive gives a different inspection starting point from a leak noticed only while parked. Describe what changed, where any fluid is visible and whether there is a warning. The team can confirm the initial checks and parts requirements for that car.',
        ],
        links: [{ path: '/brands/aston-martin-service-dubai/mechanical-repair', label: 'Aston Martin mechanical and cooling enquiries' }],
      },
    ],
  },
  ar: {
    description: 'صيانة أستون مارتن فانتج وDB11 وDBX في القوز، دبي. ناقش أعراض نظام التبريد أو تعليق DBX ونطاق الفحص حسب الفئة.',
    sections: [
      {
        heading: 'التعليق الهوائي ثلاثي الحجرات في DBX',
        paragraphs: [
          'جهّزت أستون مارتن DBX عند طرحها بنوابض هوائية ثلاثية الحجرات. إذا ظهر تحذير تعليق أو هبطت إحدى جهات DBX أو DBX707، أرسل الفئة ونص التحذير واذكر هل يتغير الارتفاع بعد الركن أو عند التشغيل. يساعد تحديد التجهيزات على اختيار الفحوص الأولية للنوابض الهوائية وحساسات الارتفاع والتغذية المرتبطة بها.',
        ],
        links: [{ path: '/ar/brands/aston-martin-service-dubai/suspension-repair', label: 'فحص تعليق DBX وأستون مارتن' }],
      },
      {
        heading: 'صيانة DB11 وفانتج واستفسارات التبريد',
        paragraphs: [
          'اذكر نوع المحرك وسجل الخدمة عند الاستفسار عن صيانة DB11 أو فانتج. يختلف الفحص الأولي لتحذير نقص سائل التبريد الذي يعود بعد القيادة عن فحص تسرب يظهر أثناء الركن. وضّح ما تغيّر وموضع السائل الظاهر وأي تحذير لتأكيد الفحوص ومتطلبات القطع وفق السيارة.',
        ],
        links: [{ path: '/ar/brands/aston-martin-service-dubai/mechanical-repair', label: 'استفسارات ميكانيكا وتبريد أستون مارتن' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
