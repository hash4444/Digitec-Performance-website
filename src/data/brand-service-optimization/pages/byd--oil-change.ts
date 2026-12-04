import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: { sections: [{ heading: 'Does a BYD service reminder refer to engine oil?', paragraphs: [
    'For a SEAL U DM-i, share the model year and the maintenance entry for the combustion engine. The workshop checks the exact powertrain and oil approval before quoting. An ATTO 3 or Dolphin in its battery-electric configuration has no combustion-engine oil change. If an unidentified fluid appears under the vehicle, share the location and warning first so the appropriate assessment can be discussed.',
  ], links: [{ path: '/brands/byd-service-dubai', label: 'BYD battery-electric and DM-i workshop scope' }] }] },
  ar: { sections: [{ heading: 'هل يخص تنبيه الصيانة في BYD زيت المحرك؟', paragraphs: [
    'لسيارة SEAL U DM-i، أرسل سنة الطراز وآخر صيانة لمحرك الاحتراق. يراجع الفريق منظومة الدفع واعتماد الزيت قبل عرض السعر. لا تحتوي النسخ الكهربائية بالكامل من ATTO 3 أو Dolphin على محرك احتراق يحتاج إلى تغيير الزيت. عند ظهور سائل مجهول أسفل السيارة، اذكر موضعه ونص التحذير أولاً لمناقشة الفحص المناسب.',
  ], links: [{ path: '/ar/brands/byd-service-dubai', label: 'نطاق فحص طرازات BYD الكهربائية والهجينة DM-i' }] }] },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
