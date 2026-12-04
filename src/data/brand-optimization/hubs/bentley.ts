import type { BrandOptimization } from '../types';

const copy = {
  en: {
    sections: [
      {
        heading: 'Bentayga ride-height and Dynamic Ride enquiries',
        paragraphs: [
          'Bentley Dynamic Ride is available on applicable Bentayga configurations. A concern about excess body roll and a corner that drops while parked provide different clues. Send the model year and exact chassis warning, and say whether it appears after startup or on the road. The fitted equipment guides a Dynamic Ride or air suspension assessment and any decision on scope.',
        ],
        links: [{ path: '/brands/bentley-service-dubai/suspension-repair', label: 'Bentley ride-height and suspension assessment' }],
      },
      {
        heading: 'Continental GT and Flying Spur cabin electronics',
        paragraphs: [
          'For an intermittent Bentley infotainment screen, report whether audio and controls continue to work. For a soft-close door that latches without pulling in, name the affected door and note any recent battery or door work. This helps distinguish which actuator, latch or supply checks to discuss for the fitted comfort equipment.',
        ],
        links: [{ path: '/services/soft-close-door-repair-dubai', label: 'Soft-close door fault assessment' }],
      },
    ],
  },
  ar: {
    description: 'صيانة بنتلي كونتيننتال GT وفلاينغ سبير وبنتايغا في القوز، دبي. ناقش فحص التعليق وأنظمة المقصورة والأبواب بحسب تجهيز السيارة.',
    sections: [
      {
        heading: 'ارتفاع بنتايغا واستفسارات نظام Dynamic Ride',
        paragraphs: [
          'يتوفر نظام Bentley Dynamic Ride في بعض نسخ بنتايغا. يعطي ازدياد ميلان الهيكل في المنعطفات مؤشرات مختلفة عن هبوط جهة من السيارة أثناء الركن. أرسل سنة الطراز ونص تحذير الشاسيه ووقت ظهوره. تحدد التجهيزات الفعلية فحوص Dynamic Ride أو التعليق الهوائي ونطاق العمل الممكن.',
        ],
        links: [{ path: '/ar/brands/bentley-service-dubai/suspension-repair', label: 'فحص ارتفاع السيارة وتعليق بنتلي' }],
      },
      {
        heading: 'إلكترونيات المقصورة في كونتيننتال GT وفلاينغ سبير',
        paragraphs: [
          'عند تعطل شاشة بنتلي بشكل متقطع، سجّل إن كان الصوت والتحكم ما زالا يعملان. وإذا أمسك قفل الباب دون أن يكمل الإغلاق الهادئ، حدّد الباب المتأثر وأي أعمال حديثة على البطارية أو الباب. تساعد هذه المعلومات في اختيار فحص القفل أو المشغّل أو التغذية الكهربائية بحسب التجهيز.',
        ],
        links: [{ path: '/ar/services/soft-close-door-repair-dubai', label: 'فحص عطل الإغلاق الهادئ للباب' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
