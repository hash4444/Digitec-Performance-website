import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Why the fitted Audi gearbox matters to a delayed start',
      paragraphs: [
        'The second-generation Q3 was described with S tronic on applicable configurations. The gearbox code is needed before investigating whether a delayed take-off is related to clutch engagement, mechatronic control or a different cause. On a Tiptronic-equipped Audi the torque converter and control circuit are separate areas of assessment.',
        'Mention whether the delay is specific to reversing, pulling away uphill or a traffic crawl after the car warms up. A shudder when cornering on an equipped quattro model needs its own driveline check; the steering angle and road speed may help distinguish it from a shift event.',
      ],
      links: [
        { path: '/brands/audi-service-dubai/engine-diagnostics', label: 'Audi fault assessment for warning or power-loss symptoms' },
        { path: '/brands/audi-service-dubai', label: 'Audi model and drivetrain notes' },
      ],
    }],
  },
  ar: {
    sections: [{
      heading: 'كيف يغيّر نوع قير أودي فحص تأخر الانطلاق؟',
      paragraphs: [
        'تضمنت بعض نسخ Q3 من الجيل الثاني ناقل S tronic. قبل فحص ارتباط تأخر الانطلاق بتعشيق القوابض أو وحدة الميكاترونيك، يُحدّد رمز القير. وفي سيارة أودي بناقل Tiptronic، قد يتجه الفحص إلى محول العزم ودائرة التحكم إذا دعمت نتائج الاختبارات ذلك.',
        'أخبرنا هل يظهر التأخر عند الرجوع أو عند الانطلاق على منحدر أو عند الزحف في الازدحام بعد ارتفاع حرارة القير. الرجفة في منعطف على سيارة quattro تحتاج فحصاً منفصلاً للدفع؛ تساعد سرعة السيارة وزاوية الالتفاف في تمييزها عن نتعة تبديل الغيار.',
      ],
      links: [{ path: '/ar/brands/audi-service-dubai', label: 'صفحة أودي وأنظمة ناقل الحركة حسب الطراز' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
