import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Ford Repair & Service Dubai | F-150, Mustang & SUVs | DIGI-TEC',
    description: 'Ford service in Al Quoz, Dubai. Enquire about F-150 and Ranger faults, Mustang exhaust noise, SYNC faults or SUV cooling issues.',
    heading: 'Ford Repair and Maintenance in Dubai',
    intro: 'From Mustang to F-150, Ranger, Bronco, Explorer and Expedition, the Ford badge covers very different equipment. At Digi-Tec in Al Quoz, describe how your Ford is used and when the problem appears so we can scope the right inspection.',
    sections: [
      {
        heading: 'EcoBoost and exhaust checks on combustion Ford models',
        paragraphs: [
          'Ford documents EcoBoost options on the 2026 F-150. If a combustion F-150 or Mustang ticks on a cold start or grows louder under load, describe the sound and where it seems to come from. A leak can occur at the manifold or a joint. Sound alone cannot confirm which part needs attention. Towing history or an aftermarket exhaust can help decide what to inspect.',
        ],
        links: [{ path: '/services/exhaust-repair-dubai', label: 'Combustion-engine exhaust leak assessment' }],
      },
      {
        heading: 'SYNC 4 display and reverse camera symptoms',
        paragraphs: [
          'Selected F-150 equipment includes SYNC 4. If the reverse camera loses its image while the main screen works, mention whether it happens only with the gear selected. If the entire screen goes blank or all audio stops, describe that separately. The year and fitted display establish which connections, camera or power supply to check.',
        ],
        links: [{ path: '/services/auto-electrical-repair-dubai', label: 'Screen, camera and electrical fault assessment' }],
      },
      {
        heading: 'Pickups, SUVs and electrified Ford models',
        paragraphs: [
          'For Bronco or Ranger four-wheel-drive concerns, share the selected mode and surface. For an Explorer or Expedition with weak AC, explain what happens in traffic and whether rear vents are affected. F-150 PowerBoost is a hybrid, while F-150 Lightning and Mustang Mach-E are battery-electric. Specify the variant before requesting maintenance. Use an EV-qualified route for charging and high-voltage faults.',
        ],
        links: [
          { path: '/services/mechanical-repair-dubai', label: 'Mechanical and driveline inspection' },
          { path: '/brands/ford-service-dubai/ac-repair', label: 'Front and rear AC performance checks' },
        ],
      },
    ],
  },
  ar: {
    title: 'صيانة وتصليح فورد في دبي | F-150 وموستانج | ديجي-تك',
    description: 'صيانة فورد في القوز بدبي. استفسر عن فحص أداء F-150 ورينجر، أو صوت عادم موستانج، أو أعطال الشاشة والتكييف.',
    heading: 'صيانة وتصليح فورد في دبي',
    intro: 'تختلف تجهيزات موستانج وF-150 ورينجر وبرونكو وإكسبلورر وإكسبيديشن. اذكر لديجي-تك في القوز طريقة استخدام سيارتك ومتى تظهر المشكلة لتحديد الفحص المناسب.',
    sections: [
      {
        heading: 'فحص EcoBoost والعادم في نسخ فورد بمحرك احتراق',
        paragraphs: [
          'تذكر فورد محركات EcoBoost ضمن خيارات F-150 موديل 2026. إذا سمعت تكتكة في F-150 أو موستانج عند التشغيل البارد أو ارتفع الصوت تحت الحمل، صف الصوت ومصدره المحتمل. قد يكون التسريب عند مجمع العادم أو إحدى الوصلات. لا يكفي الصوت وحده لاختيار القطعة. تفيد معرفة سجل السحب أو أي تعديل للعادم في تحديد الفحص.',
        ],
        links: [{ path: '/ar/services/exhaust-repair-dubai', label: 'فحص تسريب العادم في محركات الاحتراق' }],
      },
      {
        heading: 'أعطال شاشة SYNC 4 وكاميرا الرجوع',
        paragraphs: [
          'يتوفر SYNC 4 في تجهيزات محددة من F-150. إذا اختفت صورة كاميرا الرجوع مع بقاء الشاشة الرئيسية تعمل، اذكر هل يحدث ذلك عند اختيار الرجوع فقط. واذكر بشكل منفصل إذا انطفأت الشاشة بالكامل أو انقطع الصوت من كل المصادر. تحدد سنة الصنع والشاشة المركّبة التوصيلات والكاميرا والتغذية التي تشملها الفحوص.',
        ],
        links: [{ path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص أعطال الشاشة والكاميرا والكهرباء' }],
      },
      {
        heading: 'اختلاف الفحص بين البيك أب والدفع الرباعي وطرازات فورد الكهربائية',
        paragraphs: [
          'عند وجود مشكلة بالدفع الرباعي في برونكو أو رينجر، صف الوضع المختار والسطح الذي ظهرت عليه. وإذا ضعف التكييف في إكسبلورر أو إكسبيديشن، اذكر ما يحدث في الزحام وهل تتأثر الفتحات الخلفية. طراز F-150 PowerBoost هجين، أما F-150 Lightning وموستانج Mach-E فكهربائيان بالكامل. حدّد النسخة قبل الحجز، وراجع جهة مؤهلة لأعطال الشحن والجهد العالي.',
        ],
        links: [
          { path: '/ar/services/mechanical-repair-dubai', label: 'الفحص الميكانيكي وفحص مجموعة الدفع' },
          { path: '/ar/brands/ford-service-dubai/ac-repair', label: 'فحص أداء التكييف الأمامي والخلفي' },
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
