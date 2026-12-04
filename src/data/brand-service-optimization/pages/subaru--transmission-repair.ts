import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Separate Subaru Lineartronic behavior from driveline binding',
      paragraphs: [
        'If an Outback has Lineartronic, a change in engine speed under steady load needs context such as recent service, road grade and a warning. A jerk or binding sensation when steering tightly is worth reporting separately, including any recent tyre replacement on an AWD car. The inspection can then distinguish a gearbox symptom from behaviour elsewhere in the driveline.',
        'The BRZ is rear-wheel drive. Its transmission and test procedure must be identified separately from Subaru AWD and CVT applications. Available fluid checks, control data and further procedures depend on the particular unit.',
      ],
      links: [{ path: '/brands/subaru-service-dubai', label: 'Subaru Outback and BRZ drivetrain distinctions' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'تغير سلوك قير Lineartronic أم شدّة في مجموعة الدفع؟',
      paragraphs: [
        'إذا كانت أوتباك مجهزة بـ Lineartronic وتغيرت دورات المحرك أثناء حمل ثابت، اذكر سجل الصيانة وطبيعة الطريق وأي تحذير ظهر. صف الرجفة أو التقطيع أثناء الالتفاف بشكل منفصل، خاصة بعد تبديل الإطارات في سيارة ذات دفع رباعي، لتحديد ما إذا كان العرض من القير أم من جزء آخر في نظام الدفع.',
        'سوبارو BRZ تعمل بالدفع الخلفي. تُحدد مواصفة ناقلها وطريقة فحصه بشكل منفصل عن تجهيزات الدفع الرباعي وناقل CVT. يتوقف فحص الزيت وبيانات التحكم وأي إجراء إضافي على الوحدة المركبة.',
      ],
      links: [{ path: '/ar/brands/subaru-service-dubai', label: 'اختلاف تجهيزات الدفع في سوبارو أوتباك وBRZ' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
