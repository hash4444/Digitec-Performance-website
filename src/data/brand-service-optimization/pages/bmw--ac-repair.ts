import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: { sections: [{ heading: 'Which BMW vents are warm or quiet?', paragraphs: [
    'If the air from a 3 Series or X5 is strong but one zone stays warm, report which zone and whether it responds to changes at the controls. Low airflow from all vents points to a different starting check, such as the filter or blower. Cooling that improves as the vehicle moves is useful context for checking heat rejection around the condenser. The fitted compressor and powertrain determine the work that can be agreed.',
  ], links: [{ path: '/brands/bmw-service-dubai/x5', label: 'BMW X5 model and maintenance guide' }] }] },
  ar: { sections: [{ heading: 'ما فتحات المكيف التي يضعف تبريدها في بي إم دبليو؟', paragraphs: [
    'إذا كان الهواء في الفئة الثالثة أو X5 قوياً لكن جهة واحدة تبقى دافئة، حدّد الجهة وما إذا كانت تستجيب عند تعديل الحرارة. ضعف تدفق الهواء من جميع الفتحات يستدعي بداية مختلفة مثل فحص الفلتر أو المروحة. وإذا تحسن التبريد أثناء السير، فاذكر ذلك ليساعد في تقييم تبديد الحرارة حول المكثف. يتحدد العمل الممكن من نوع الكمبروسر ومنظومة الدفع.',
  ], links: [{ path: '/ar/services/car-ac-repair-dubai', label: 'كيف يبدأ فحص تبريد المقصورة؟' }] }] },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
