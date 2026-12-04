import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'A TDI warning can need a different test from a TSI rattle',
      paragraphs: [
        'Identify the engine fitted to your Volkswagen before describing the repair. On a TSI petrol model, record whether a rattle follows cold start, road bumps or acceleration. On an equipped TDI diesel, provide the warning as shown so the technician can assess whether the fitted particulate filter, sensors or another system need testing.',
        'The model badge alone does not establish the aftertreatment package. Physical leaks and emissions warnings call for different first checks. Battery-electric vehicles have no combustion exhaust, and removing emissions equipment is outside this assessment.',
      ],
      links: [{ path: '/brands/volkswagen-service-dubai', label: 'Volkswagen petrol, diesel and electric model scope' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'يختلف فحص تحذير عادم TDI عن صوت الرجة في TSI',
      paragraphs: [
        'يُعرف المحرك قبل تحديد نوع العمل. في طراز TSI البنزين، اذكر هل تظهر الرجة عند التشغيل البارد أو على المطبات أو عند زيادة السرعة. في سيارة TDI المجهزة بنظام معالجة، أرسل نص التحذير لبحث فحص فلتر الجسيمات أو الحساسات المركبة أو نظام آخر.',
        'لا يكفي اسم الطراز لتحديد تجهيزات الانبعاثات. يختلف فحص التسريب الفعلي عن فحص تحذير الانبعاثات. السيارات الكهربائية بالكامل ليس لها عادم احتراق، ولا يشمل الفحص إزالة تجهيزات الانبعاثات.',
      ],
      links: [{ path: '/ar/brands/volkswagen-service-dubai', label: 'الفروق بين فولكس فاجن البنزين والديزل والكهربائية' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
