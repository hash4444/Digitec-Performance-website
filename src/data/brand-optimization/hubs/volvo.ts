import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Volvo Service & Electrical Diagnostics Dubai | DIGI-TEC',
    description: 'Enquire about Volvo XC40, XC60, XC90 or EX30 service in Al Quoz. We review dashboard warnings, diagnostic access and the fitted powertrain.',
    heading: 'Volvo Maintenance and Diagnostic Assessment in Dubai',
    intro: 'A Volvo XC60 warning after a restart or an EX30 electrical message needs the details behind the alert. Send the VIN, powertrain and exact wording to DIGI-TEC in Al Quoz. We review the fitted systems to confirm the appropriate inspection for your XC40, XC60, XC90 or EX30.',
    sections: [
      {
        heading: 'VIDA and Volvo network warning enquiries',
        paragraphs: [
          'VIDA is Volvo’s diagnostic platform. A module communication warning can require checks of the low-voltage battery and supply, wiring or the vehicle network gateway alongside the available fault data. Reading codes and carrying out programming or calibration require separate access checks for the vehicle.',
        ],
        links: [
          { path: '/services/auto-electrical-repair-dubai', label: 'Electrical and module communication checks' },
          { path: '/services/car-diagnostics-dubai', label: 'What a diagnostic appointment covers' },
        ],
      },
      {
        heading: 'Volvo petrol, hybrid and battery-electric servicing',
        paragraphs: [
          'Badge and model name alone may leave the powertrain unclear. Applicable petrol and hybrid engines have vehicle-specific oil and filter requirements. The battery-electric EX30 has a different maintenance scope. Traction-battery work and charging-system repairs require separate capability and referral review.',
        ],
      },
      {
        heading: 'Can a Volvo warning be checked before replacing a module?',
        paragraphs: [
          'Share the text, when it appeared and any recent battery or electrical work. The supported fault data and low-voltage checks can help determine whether the module, its power supply or the vehicle network needs further investigation.',
        ],
      },
    ],
  },
  ar: {
    title: 'صيانة فولفو وتشخيص أعطال الكهرباء في دبي | ديجي-تك',
    description: 'استفسر في القوز عن صيانة فولفو XC40 أو XC60 أو XC90 أو EX30. نراجع رسائل التحذير وصلاحيات التشخيص والتجهيزات الفعلية لمنظومة الدفع.',
    heading: 'صيانة فولفو وتقييم أعطالها في دبي',
    intro: 'يحتاج التحذير الذي يظهر بعد إعادة تشغيل فولفو XC60 أو رسالة الكهرباء في EX30 إلى معرفة الظروف التي ظهر فيها. أرسل رقم الهيكل ونوع الدفع ونص الرسالة إلى ديجي-تك في القوز. نراجع التجهيزات لتحديد الفحص المناسب لطراز XC40 أو XC60 أو XC90 أو EX30.',
    sections: [
      {
        heading: 'تشخيص VIDA وتحذيرات شبكة فولفو',
        paragraphs: [
          'VIDA منصة تشخيص فولفو. قد تستلزم رسالة انقطاع الاتصال مع إحدى الوحدات فحص بطارية الجهد المنخفض وتغذيتها أو الأسلاك أو بوابة شبكة السيارة إلى جانب بيانات الأعطال المتاحة. نؤكد صلاحيات قراءة الرموز والبرمجة والمعايرة كلّاً على حدة حسب السيارة.',
        ],
        links: [
          { path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص الكهرباء والاتصال بوحدات التحكم' },
          { path: '/ar/services/car-diagnostics-dubai', label: 'ما الذي يتضمنه موعد تشخيص الأعطال؟' },
        ],
      },
      {
        heading: 'صيانة فولفو البنزين والهجينة والكهربائية',
        paragraphs: [
          'قد يشترك أكثر من نظام دفع في اسم الطراز نفسه. تختلف مواصفات الزيت والفلاتر بين محركات البنزين والأنظمة الهجينة التي تتضمن محرك احتراق. لسيارة EX30 الكهربائية بالبطارية نطاق صيانة مختلف. يتطلب العمل على بطارية الجر أو منظومة الشحن مراجعة مستقلة للإمكانات أو الإحالة.',
        ],
      },
      {
        heading: 'هل يمكن فحص تحذير فولفو قبل استبدال وحدة التحكم؟',
        paragraphs: [
          'أرسل نص التحذير ومتى ظهر وأي أعمال حديثة على البطارية أو الكهرباء. تساعد بيانات الأعطال المتاحة وفحوص الجهد المنخفض على تحديد ما إذا كانت الوحدة أو تغذيتها أو شبكة السيارة تحتاج إلى فحص إضافي.',
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
