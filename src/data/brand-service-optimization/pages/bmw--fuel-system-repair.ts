import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'BMW hard starting and fuel pressure need the fitted engine code',
      paragraphs: [
        'For a 3 Series or X5 with a combustion engine, note whether it cranks for longer from cold, restarts poorly once hot or hesitates only under load. Report the original warning and any recent ignition or fuel work. Where applicable, the investigation compares measured versus requested pressure and checks fuel supply, sensor readings or injector performance rather than ordering a pump from a code.',
        'Petrol, diesel and hybrid engine hardware calls for vehicle-specific checks. Electric-only BMWs have no combustion fuel system. If there is a strong fuel smell or active leak, stop using the vehicle and arrange safe recovery.',
      ],
      links: [{ path: '/services/fuel-system-repair-dubai', label: 'Fuel-pressure and leak assessment process' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'تأخر تشغيل بي إم دبليو وقراءة ضغط الوقود حسب المحرك',
      paragraphs: [
        'في الفئة الثالثة أو X5 بمحرك احتراق، سجّل هل يطول التدوير على البارد أو يصعب التشغيل بعد سخونة السيارة أو يظهر التردد تحت الحمل فقط. أرسل نص التحذير وأعمال الإشعال والوقود الحديثة. عند انطباق الفحص قد تُراجع قراءة الضغط الفعلية مقارنة بالمطلوبة وتغذية الوقود والحساس والبخاخات قبل اقتراح استبدال المضخة.',
        'تختلف فحوص البنزين والديزل ومحرك الاحتراق في النسخة الهجينة حسب التجهيز. لا توجد دائرة وقود لمحرك احتراق في النسخة الكهربائية بالكامل. عند وجود رائحة وقود قوية أو تسريب فعلي، أوقف استخدام السيارة ورتب نقلها بأمان.',
      ],
      links: [{ path: '/ar/services/fuel-system-repair-dubai', label: 'فحص ضغط الوقود وتتبع التسريب' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
