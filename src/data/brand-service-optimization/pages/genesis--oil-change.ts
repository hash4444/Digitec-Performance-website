import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: { title: 'Genesis Engine Oil & Filter Service Dubai | DIGI-TEC', description: 'Ask about engine oil and filter service for a compatible Genesis in Al Quoz. The fitted engine, service reminder and maintenance history guide the scope.', sections: [{ heading: 'Which Genesis models need an engine oil service?', paragraphs: [
    'A G80, GV70 or GV80 enquiry starts with the actual powertrain, the previous service entry and the current reminder. Engine oil and filter work is for combustion versions. A GV60 has separate battery-electric maintenance needs. Mention a fresh oil spot or unusual consumption when contacting the workshop so leak assessment can be discussed separately from scheduled service.',
  ], links: [{ path: '/brands/genesis-service-dubai', label: 'Genesis model and powertrain enquiries' }] }] },
  ar: { title: 'خدمة زيت محرك جينيسيس والفلتر في دبي | ديجي-تك', description: 'استفسر عن زيت محرك جينيسيس والفلتر في القوز. نراجع المحرك الفعلي وتنبيه الصيانة والسجل قبل تحديد البنود.', sections: [{ heading: 'متى تحتاج جينيسيس إلى خدمة زيت المحرك؟', paragraphs: [
    'لاستفسارات G80 أو GV70 أو GV80 نبدأ بتحديد منظومة الدفع ومراجعة آخر صيانة والتنبيه الحالي. تخص خدمة الزيت والفلتر نسخ محرك الاحتراق. تتبع GV60 الكهربائية برنامج صيانة مختلفاً. عند ظهور بقعة زيت جديدة أو زيادة الاستهلاك، اذكر ذلك للفريق لمناقشة فحص التسرب بشكل منفصل عن الصيانة الدورية.',
  ], links: [{ path: '/ar/brands/genesis-service-dubai', label: 'طرازات جينيسيس ونطاق الفحص حسب منظومة الدفع' }] }] },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
