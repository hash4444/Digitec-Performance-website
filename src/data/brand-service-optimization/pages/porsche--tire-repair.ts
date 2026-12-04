import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: { sections: [{ heading: 'Confirm axle fitment and wheel hardware', paragraphs: [
    'For a 911 Carrera, GT3 or Cayenne, send the marked size from the affected tyre and note the axle and any wheel change. Check both axles when sizes differ. A pressure warning, vibration and inner-edge wear call for different checks. If the car has centre-lock wheels, confirm the fitted hardware and required procedure before scheduling removal.',
  ], links: [{ path: '/porsche/911/992', label: '992 model and vehicle-specific service considerations' }] }] },
  ar: { sections: [{ heading: 'تأكيد مقاس كل محور وتجهيزات تثبيت العجلة', paragraphs: [
    'في 911 كاريرا أو GT3 أو كايين، أرسل المقاس المكتوب على الإطار المتأثر وحدد المحور وأي تغيير سابق في الجنوط. راجع المحورين عند اختلاف المقاسات. تختلف فحوص تحذير الضغط والرجفة وتآكل الحافة الداخلية. وإذا كانت العجلات بتثبيت مركزي، يُؤكد التجهيز والإجراء المطلوب قبل حجز الفك.',
  ], links: [{ path: '/ar/brands/porsche-service-dubai', label: 'فحوص بورشه حسب الطراز والتجهيزات' }] }] },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
