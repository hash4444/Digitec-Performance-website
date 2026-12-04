import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Describe a mechanical noise without assuming an engine fault',
      paragraphs: [
        'For a Model 3 or Model Y, record whether a noise follows road speed, steering angle or braking instead of describing it as an engine problem. Tell us if it began after an impact or tyre work. Those details support a scoped physical inspection of accessible chassis or braking components.',
        'A traction, electric drive-unit or high-voltage warning requires a separately qualified path. This inspection does not include engine oil, conventional fuel or exhaust service.',
      ],
      links: [{ path: '/brands/tesla-service-dubai', label: 'Tesla inspection scope and high-voltage boundaries' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'صف الصوت الميكانيكي في تسلا من دون افتراض عطل في المحرك',
      paragraphs: [
        'في Model 3 أو Model Y، اذكر هل يتغير الصوت مع سرعة الطريق أو لف المقود أو الفرملة، وهل بدأ بعد صدمة أو عمل على الإطارات. تساعد التفاصيل في تحديد فحص الأجزاء المتاحة في الشاسيه أو الفرامل.',
        'تحتاج تحذيرات بطارية الجر أو وحدة الدفع أو الجهد العالي إلى جهة مؤهلة بشكل مستقل. لا يشمل هذا الفحص تغيير زيت محرك احتراق أو صيانة نظام وقود أو عادم تقليدي.',
      ],
      links: [{ path: '/ar/brands/tesla-service-dubai', label: 'نطاق فحص تسلا وحدود أعمال الجهد العالي' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
