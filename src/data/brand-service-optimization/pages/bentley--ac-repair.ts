import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: { sections: [{ heading: 'Bentley rear-cabin cooling and zone controls', paragraphs: [
    'In a Flying Spur or Bentayga EWB, say whether only the rear or one side is affected, and whether any air is coming from those vents. If the front cools normally, the difference gives a starting point for checking zone controls and airflow before discussing system-wide refrigerant work. Confirm the exact climate equipment and any recent interior work.',
  ], links: [{ path: '/brands/bentley-service-dubai', label: 'Bentley cabin and model service scope' }] }] },
  ar: { sections: [{ heading: 'تبريد المقصورة الخلفية والتحكم بالمناطق في بنتلي', paragraphs: [
    'في فلاينغ سبر أو بنتايغا EWB، اذكر هل المشكلة في الخلف فقط أو في جهة واحدة، وهل يخرج هواء من الفتحات المتأثرة. إذا كان التبريد في الأمام طبيعياً، تساعد المقارنة على توجيه فحص التحكم بالمناطق وتدفق الهواء قبل بحث خدمة دورة التبريد كاملة. اذكر تجهيز التكييف وأي عمل حديث داخل المقصورة.',
  ], links: [{ path: '/ar/brands/bentley-service-dubai', label: 'خدمة مقصورة بنتلي حسب الطراز' }] }] },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
