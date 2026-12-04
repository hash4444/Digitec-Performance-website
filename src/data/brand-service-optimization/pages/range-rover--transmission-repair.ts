import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Is the Range Rover vibration tied to a shift or road speed?',
      paragraphs: [
        'On a Range Rover or Range Rover Sport, state whether the vibration begins during an upshift, at a constant road speed, or while making a tight turn. Recent tyre work and unequal wear are relevant where the fitted driveline uses a transfer case. A road-speed-related vibration needs a separate check from one that repeats during a particular shift.',
        'Velar and Evoque should be identified separately. Model name, year, powertrain and the gearbox code determine whether a transmission service procedure, fluid check or a driveline inspection is appropriate. A plug-in hybrid concern can also need a separate electric-drive assessment.',
      ],
      links: [{ path: '/brands/range-rover-service-dubai', label: 'Range Rover, Sport, Velar and Evoque model coverage' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'هل ترتبط رجفة رينج روفر بتبديل القير أم بسرعة السيارة؟',
      paragraphs: [
        'في رينج روفر أو رينج روفر سبورت، سجّل ما إذا كانت الرجفة تبدأ عند تبديل الغيار للأعلى أو على سرعة ثابتة أو أثناء منعطف ضيق. اذكر أي تغيير حديث للإطارات أو تفاوت في تآكلها، خاصةً إذا كانت السيارة مجهزة بعلبة تحويل. تختلف خطوات الفحص لرجفة ترتبط بسرعة الطريق مقارنة بنتعة تتكرر عند نقلة معينة.',
        'لفيلار وإيفوك تجهيزات مختلفة. يُراجع الطراز والسنة ونوع الدفع ورمز القير لتحديد موعد خدمة الزيت أو الحاجة لفحص القير أو مجموعة الدفع. وقد تحتاج سيارة هجينة قابلة للشحن إلى فصل تقييم الدفع الكهربائي عن فحص القير.',
      ],
      links: [{ path: '/ar/brands/range-rover-service-dubai', label: 'اختلاف تجهيزات رينج روفر وسبورت وفيلار وإيفوك' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
