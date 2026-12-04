import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'What changes the first test for a BMW rough idle?',
      paragraphs: [
        'BMW documents Double-VANOS camshaft timing and Valvetronic variable valve lift on the specified 2025 US 330i and M340i. On a locally presented 3 Series, confirm engine code and market first. If idle is uneven after the first start and improves as the engine warms, that timing and any check-engine warning help decide whether to examine ignition, camshaft timing, valve lift or another area.',
        'An external oil leak, coolant loss or a warning under load needs its own physical checks. One misfire or camshaft code is not evidence that a coil, timing adjuster or actuator is the failed component.',
      ],
      links: [{ path: '/brands/bmw-service-dubai/3-series', label: 'BMW 3 Series engine and model context' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'ما الذي يحدد أول اختبار لرجفة محرك بي إم دبليو عند الوقوف؟',
      paragraphs: [
        'تذكر وثائق بي إم دبليو لـ 330i وM340i موديل 2025 في السوق الأمريكي Double-VANOS لتوقيت عمود الكامات وValvetronic لرفع الصمامات. في الفئة الثالثة التي تصل إلى الورشة هنا، نطابق رمز المحرك ومواصفات السوق أولاً. إذا اهتز المحرك عند أول تشغيل ثم استقر بعد أن يسخن، اذكر وقت ظهور الحالة وتحذير المحرك لتحديد ما إذا كان الفحص يتجه إلى الإشعال أو التوقيت أو رفع الصمامات أو سبب آخر.',
        'لتسرب الزيت الخارجي أو نقص سائل التبريد أو التحذير تحت الحمل اختبارات فعلية مستقلة. لا يكفي رمز الاحتراق المتقطع أو توقيت الكامات للحكم بتلف الكويل أو منظم التوقيت أو المشغل.',
      ],
      links: [{ path: '/ar/brands/bmw-service-dubai/engine-diagnostics', label: 'فحص تحذيرات المحرك والرجفة في بي إم دبليو' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
