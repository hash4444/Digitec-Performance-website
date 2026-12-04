import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Diagnosing a fuel-pressure complaint on a Grecale Trofeo',
      paragraphs: [
        'The documented Grecale Trofeo uses Nettuno. Share the engine variant and whether a pressure warning appears at hot restart or under acceleration. The diagnosis may compare pressure demand and measured readings and check which circuit or injectors are relevant to the exact configuration. A warning does not identify a pump or injector on its own.',
        'A different Grecale engine needs its own fuel-system identification, and the fully electric model does not have combustion fuel hardware. Arrange recovery if there is a strong fuel smell or active leak.',
      ],
      links: [{ path: '/brands/maserati-service-dubai', label: 'Grecale engine and variant information' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'فحص تحذير ضغط الوقود في غريكالي تروفيو',
      paragraphs: [
        'تستخدم غريكالي تروفيو الموثقة محرك Nettuno. أرسل نسخة المحرك وهل يظهر تحذير الضغط عند إعادة التشغيل بعد سخونة السيارة أم عند الدعس. قد يراجع الفحص الضغط المطلوب والقراءات الفعلية، وتُحدد الدائرة أو البخاخات الملائمة حسب تجهيز السيارة. التحذير وحده لا يحدد المضخة أو البخاخ المعطل.',
        'قد تختلف منظومة الوقود في محركات غريكالي الأخرى، ولا توجد تجهيزات وقود احتراق في النسخة الكهربائية بالكامل. رتّب نقل السيارة بأمان عند وجود رائحة وقود قوية أو تسريب فعلي.',
      ],
      links: [{ path: '/ar/brands/maserati-service-dubai', label: 'غريكالي والفروق بين المحركات والنسخ' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
