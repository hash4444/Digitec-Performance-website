import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: { sections: [{ heading: 'H2 or H3 service history and engine identification', paragraphs: [
    'For an H2 or H3, tell us the engine, year and whether the warning appeared before or after a recent service. That distinguishes work due from an oil loss or warning that needs its own assessment. The GMC HUMMER EV is battery-electric and follows a different maintenance plan.',
  ], links: [{ path: '/brands/hummer-service-dubai', label: 'Hummer combustion and electric model scope' }] }] },
  ar: { sections: [{ heading: 'تحديد المحرك وسجل الصيانة في هامر H2 وH3', paragraphs: [
    'في H2 أو H3، اذكر نوع المحرك وسنة الصنع وهل ظهر التنبيه قبل آخر صيانة أم بعدها. يساعد ذلك على التفريق بين الصيانة المستحقة ونقص الزيت أو التحذير الذي يستدعي فحصاً منفصلاً. أما جي إم سي هامر الكهربائية فلها متطلبات صيانة مختلفة.',
  ], links: [{ path: '/ar/brands/hummer-service-dubai', label: 'نطاق خدمة هامر حسب منظومة الدفع' }] }] },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
