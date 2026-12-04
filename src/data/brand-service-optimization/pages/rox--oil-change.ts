import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: { sections: [{ heading: 'What to send for ROX 01 generator-engine oil service', paragraphs: [
    'Include the model year, the exact service reminder and the last generator-engine oil or filter entry. A maintenance reminder and a report of fresh oil under the vehicle are different enquiries. Mention where the fluid appeared and whether a warning was present so the workshop can discuss inspection before quoting the scheduled work. Oil service applies to the range extender, while electric propulsion, charging and the traction battery have separate service requirements.',
  ], links: [{ path: '/brands/rox-service-dubai', label: 'ROX 01 service scope and generator architecture' }] }] },
  ar: { sections: [{ heading: 'ما المعلومات اللازمة لخدمة زيت مولد المدى في روكس 01؟', paragraphs: [
    'أرسل سنة الطراز ونص تنبيه الصيانة وآخر تسجيل لتغيير زيت محرك المولد أو الفلتر. يختلف طلب الصيانة الدورية عن ظهور زيت جديد أسفل السيارة. اذكر موضع السائل وأي تحذير حتى يناقش الفريق الفحص قبل تسعير الصيانة. يخص الزيت محرك مولد المدى، بينما تتبع منظومة الدفع الكهربائي والشحن وبطارية الجر مسارات خدمة منفصلة.',
  ], links: [{ path: '/ar/brands/rox-service-dubai', label: 'نطاق خدمة روكس 01 ومنظومة مولد المدى' }] }] },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
