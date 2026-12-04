import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: { sections: [{ heading: 'Porsche cabin cooling by climate equipment', paragraphs: [
    'If a 911 or Cayenne starts blowing warm air at idle, share whether cooling improves at driving speed and whether all zones react alike. This helps distinguish an airflow or heat-rejection check from a temperature-control concern. For a Taycan, give the exact warning and vehicle details so low-voltage or cabin checks can be separated from the high-voltage thermal system.',
  ], links: [{ path: '/porsche/taycan', label: 'Taycan model and service-scope guide' }] }] },
  ar: { sections: [{ heading: 'تبريد مقصورة بورشه حسب تجهيز التكييف', paragraphs: [
    'إذا أصبح هواء المكيف دافئاً عند التوقف في 911 أو كايين، اذكر هل يتحسن التبريد أثناء السير وهل تتأثر جميع المناطق بالطريقة نفسها. تساعد هذه التفاصيل على التفريق بين فحص تدفق الهواء أو تبديد الحرارة ومشكلة التحكم بدرجة الحرارة. في تايكان، أرسل التحذير وبيانات السيارة للفصل بين فحص المقصورة أو الجهد المنخفض والمنظومة الحرارية عالية الجهد.',
  ], links: [{ path: '/ar/brands/porsche-service-dubai', label: 'نطاق خدمة بورشه وتايكان' }] }] },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
