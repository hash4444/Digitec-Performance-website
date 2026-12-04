import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Dodge Repair, Brakes & Service Dubai | DIGI-TEC',
    description: 'Dodge workshop enquiries in Al Quoz. Discuss Charger or Challenger brakes and drivability, Durango Uconnect and maintenance by powertrain.',
    heading: 'Dodge Repair and Maintenance in Dubai',
    intro: 'Book a Dodge inspection enquiry with Digi-Tec in Al Quoz for brake vibration, shifting complaints, electrical faults or routine maintenance. The model, trim and powertrain determine the available checks.',
    sections: [
      {
        heading: 'Charger and Challenger brakes and shifting',
        paragraphs: [
          'Brake packages vary by trim and previous upgrades. Tell us whether the pedal pulses, the steering wheel shakes or the issue appears only after the brakes warm up. The brake and wheel inspection guides the parts choice. For a jolt from Drive or Reverse, report the shift, engine temperature and any warning so the inspection can consider gearbox and driveline causes.',
        ],
        links: [
          { path: '/brands/dodge-service-dubai/brake-repair', label: 'Brake vibration and wear inspection' },
          { path: '/services/transmission-repair-dubai', label: 'Shift and gearbox assessment' },
        ],
      },
      {
        heading: 'What stops working with Durango Uconnect?',
        paragraphs: [
          'On a Durango with Uconnect, record whether the screen restarts, audio is missing on all inputs or only phone connection fails. If the camera or physical controls still work, mention that too. The symptoms help define checks of the fitted unit, amplifier, supply and connections. Confirm the equipment and available diagnostic scope before sourcing a part.',
        ],
        links: [{ path: '/services/auto-electrical-repair-dubai', label: 'Uconnect electrical fault enquiries' }],
      },
      {
        heading: 'Confirm Charger and Hornet powertrains before booking',
        paragraphs: [
          'The latest-generation Charger range includes gasoline SIXPACK and all-electric Daytona models. Hornet R/T is a plug-in hybrid. Oil and conventional exhaust enquiries apply to the fitted combustion engine. Share the exact model and warning, and use an EV-qualified route for charging, traction-battery and high-voltage concerns.',
        ],
        links: [{ path: '/services/car-diagnostics-dubai', label: 'Identify the relevant diagnostic inspection' }],
      },
    ],
  },
  ar: {
    title: 'صيانة وتصليح دودج وفحص الفرامل في دبي | ديجي-تك',
    description: 'استفسر في ديجي-تك بالقوز عن فرامل وأداء تشارجر أو تشالنجر، وفحص Uconnect في دورانغو والصيانة حسب منظومة الدفع.',
    heading: 'صيانة وتصليح دودج في دبي',
    intro: 'يستقبل ديجي-تك في القوز استفسارات فحص دودج عند اهتزاز الفرامل أو اضطراب تبديل السرعات أو وجود عطل كهربائي، وكذلك للصيانة الدورية. يحدد الطراز والفئة ومنظومة الدفع الفحص المناسب.',
    sections: [
      {
        heading: 'فرامل تشارجر وتشالنجر ونتعة القير',
        paragraphs: [
          'تختلف تجهيزات الفرامل حسب الفئة وأي تعديلات سابقة. اذكر هل تنبض الدواسة أو تهتز عجلة القيادة أو تظهر المشكلة بعد سخونة الفرامل. يساعد فحص الفرامل والعجلات في اختيار القطع. وإذا ظهرت نتعة عند اختيار القيادة أو الرجوع، صف وقتها وحرارة المحرك وأي تحذير للمساعدة في فحص القير ومجموعة الدفع.',
        ],
        links: [
          { path: '/ar/brands/dodge-service-dubai/brake-repair', label: 'فحص اهتزاز الفرامل وتآكلها' },
          { path: '/ar/services/transmission-repair-dubai', label: 'فحص القير والتعشيق' },
        ],
      },
      {
        heading: 'ماذا يتوقف عند تعطل Uconnect في دورانغو؟',
        paragraphs: [
          'في دورانغو المزودة بنظام Uconnect، اذكر هل تعيد الشاشة التشغيل، أو يغيب الصوت من كل المصادر، أو يتوقف اتصال الهاتف وحده. ووضح هل تعمل الكاميرا والأزرار. تحدد هذه الأعراض فحص الوحدة المركّبة أو مكبر الصوت أو التغذية والتوصيلات. يُؤكّد نوع التجهيز ونطاق الفحص المتاح قبل طلب القطعة.',
        ],
        links: [{ path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص أعطال كهرباء Uconnect' }],
      },
      {
        heading: 'حدد منظومة دفع تشارجر وهورنت قبل الموعد',
        paragraphs: [
          'تضم أجيال تشارجر الحديثة طرازات SIXPACK بمحرك بنزين وطرازات دايتونا الكهربائية بالكامل. هورنت R/T هجينة قابلة للشحن. يخص زيت المحرك والعادم التقليدي محرك الاحتراق المركّب. أرسل الفئة ونص التحذير، وراجع جهة مؤهلة للمركبات الكهربائية عند وجود مشكلة في الشحن أو بطارية الجر أو الجهد العالي.',
        ],
        links: [{ path: '/ar/services/car-diagnostics-dubai', label: 'تحديد فحص الأعطال المناسب' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
