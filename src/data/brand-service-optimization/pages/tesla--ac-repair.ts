import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: { sections: [{ heading: 'Low airflow and a high-voltage climate alert need different checks', paragraphs: [
    'On a Model 3 or Model Y, note whether the vents have low airflow or deliver a strong flow at the wrong temperature. Tell the workshop the outside temperature, any unusual noise and the exact alert. The vehicle specification establishes the fitted climate system. Electrical compressor or high-voltage climate work requires a separate qualified review.',
  ], links: [{ path: '/brands/tesla-service-dubai', label: 'Tesla vehicle-specific workshop scope' }] }] },
  ar: { sections: [{ heading: 'ضعف الهواء وتنبيه التكييف عالي الجهد يحتاجان إلى فحوص مختلفة', paragraphs: [
    'في Model 3 أو Model Y، صف ما إذا كان تدفق الهواء من الفتحات ضعيفاً أم قوياً بدرجة حرارة غير مناسبة. اذكر حرارة الجو وأي صوت غير معتاد ونص التنبيه. تحدد مواصفة السيارة تجهيز التكييف المركب. تتطلب أعمال الكمبروسر الكهربائي أو التكييف عالي الجهد مراجعة منفصلة لدى جهة مؤهلة.',
  ], links: [{ path: '/ar/brands/tesla-service-dubai', label: 'نطاق فحص تسلا وفق الطراز والتجهيزات' }] }] },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
