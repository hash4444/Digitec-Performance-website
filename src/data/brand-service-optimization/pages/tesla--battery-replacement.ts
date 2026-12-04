import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: { title: 'Tesla Low-Voltage Battery Assessment Dubai | DIGI-TEC', heading: 'Tesla Low-Voltage Battery Assessment in Dubai', description: 'Discuss a Tesla low-voltage warning in Al Quoz. Exact model and fitted battery determine the available checks and compatible replacement options.', sections: [{ heading: 'A low-voltage warning or a separate charging fault?', paragraphs: [
    'For Model 3, Model Y or Model S, send the exact alert and say whether the car powers on and whether screen or lock functions changed. Confirm the fitted auxiliary battery specification from the vehicle before ordering a replacement. A charging-port or traction-battery warning needs a separate qualified review.',
  ], links: [{ path: '/brands/tesla-service-dubai', label: 'Tesla inspection scope and powertrain limits' }] }] },
  ar: { title: 'فحص بطارية تسلا منخفضة الجهد في دبي | ديجي-تك', heading: 'فحص البطارية منخفضة الجهد في تسلا بدبي', description: 'استفسر عن تحذير البطارية منخفضة الجهد في تسلا بالقوز. يحدد الطراز والبطارية المركبة الفحوص وخيارات الاستبدال المتاحة.', sections: [{ heading: 'تحذير الجهد المنخفض أم عطل شحن منفصل؟', paragraphs: [
    'في Model 3 أو Model Y أو Model S، أرسل نص التنبيه واذكر إن كانت السيارة تعمل وما إذا تغيرت استجابة الشاشة أو الأقفال. تُؤكد مواصفة البطارية المساعدة من بيانات السيارة قبل طلب البديل. تتطلب تحذيرات منفذ الشحن أو بطارية الجر مراجعة منفصلة لدى جهة مؤهلة.',
  ], links: [{ path: '/ar/brands/tesla-service-dubai', label: 'نطاق فحص تسلا وحدود فحص منظومة الدفع' }] }] },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
