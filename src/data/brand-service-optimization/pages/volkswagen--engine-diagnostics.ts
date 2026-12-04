import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [
      {
        heading: 'Golf TSI, TDI and electrified warnings need different checks',
        paragraphs: [
          'Volkswagen documented different TSI, TDI and hybrid versions of the Golf. Check the exact engine and market before using an example from another Golf. For a TSI with a misfire or low power, tell us whether the problem appears from cold or under acceleration. For a fitted TDI with an exhaust warning, identify the warning text and mention any change in drivability.',
          'The first checks can involve the indicated engine or emission system and supported module data. A code or warning alone is insufficient to select an injector, turbocharger or diesel particulate filter. Charging and traction work on electrified versions have separate scope requirements.',
        ],
        links: [{ path: '/services/exhaust-repair-dubai', label: 'Assessment of exhaust warnings and their causes' }],
      },
    ],
  },
  ar: {
    title: 'تشخيص أعطال محرك فولكس فاجن في دبي | ديجي-تك',
    description: 'فحص تحذيرات EPC وأعطال TSI وTDI في القوز. نحدد محرك فولكس فاجن المطابق قبل توجيه الفحوص.',
    heading: 'تشخيص تحذيرات محرك فولكس فاجن في دبي',
    sections: [
      {
        heading: 'فحص تحذيرات جولف حسب محرك TSI أو TDI أو التجهيز الهجين',
        paragraphs: [
          'توثق فولكس فاجن نسخاً مختلفة من جولف بمحركات TSI وTDI وتجهيزات هجينة. حدّد المحرك ومواصفات السوق قبل الاستناد إلى مثال من سيارة أخرى. عند التقطيع أو ضعف العزم في TSI، اذكر هل يظهر العطل والمحرك بارد أو مع التسارع. وإذا ظهر تحذير عادم في TDI مجهزة بالنظام المعني، أرسل نصه واذكر أي تغير في أداء السيارة.',
          'تبدأ الفحوص بالنظام الذي يشير إليه العطل والبيانات المتاحة. لا تكفي رسالة التحذير وحدها لاتخاذ قرار بتغيير بخاخ أو تيربو أو فلتر جسيمات الديزل. لأعمال الشحن والجر في النسخ المكهربة نطاق يُراجع بصورة مستقلة.',
        ],
        links: [{ path: '/ar/services/exhaust-repair-dubai', label: 'فحص تحذيرات العادم وأسبابها' }],
      },
    ],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
