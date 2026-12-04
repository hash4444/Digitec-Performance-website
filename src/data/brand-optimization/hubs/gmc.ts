import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'GMC Repair & Maintenance Dubai | Yukon & Sierra | DIGI-TEC',
    description: 'GMC inspection and scheduled service in Al Quoz. Discuss Yukon ride height, Sierra braking under load or Acadia and Terrain cooling.',
    heading: 'GMC Repair and Maintenance in Dubai',
    intro: 'Digi-Tec in Al Quoz takes GMC enquiries for SUVs and pickups, including Yukon, Yukon Denali, Sierra, Acadia and Terrain. Tell us whether the concern appears at start-up, under load or during everyday driving.',
    sections: [
      {
        heading: 'A Yukon sitting low overnight',
        paragraphs: [
          'GMC lists Air Ride Adaptive Suspension on selected Yukon configurations. Verify the package for your Yukon or Denali and report whether one corner or an entire axle drops, the height recovers at start-up and any warning appears. The fitted springs, supply and height signals guide the inspection.',
        ],
        links: [{ path: '/services/suspension-repair-dubai', label: 'Yukon ride-height and air suspension assessment' }],
      },
      {
        heading: 'Sierra braking and Acadia or Terrain cooling',
        paragraphs: [
          'On a Sierra used for towing, note whether vibration occurs only with a trailer, whether the pedal pulses and what work was done recently on wheels or brakes. Share whether it is a combustion truck or Sierra EV when requesting service. For Acadia or Terrain AC symptoms, note which vents lose cooling and whether air still flows while stationary.',
        ],
        links: [
          { path: '/brands/gmc-service-dubai/brake-repair', label: 'GMC brake and parking brake checks' },
          { path: '/brands/gmc-service-dubai/ac-repair', label: 'AC temperature and airflow checks' },
        ],
      },
      {
        heading: 'Where GMC HUMMER EV fits',
        paragraphs: [
          'The battery-electric HUMMER EV Pickup and SUV sit in the GMC range. An Extract Mode or ride-height message applies to equipped electric vehicles. The Hummer guide covers the difference between those enquiries and legacy H1, H2 or H3 work. Charging or electric-drive faults require an EV-qualified service provider.',
        ],
        links: [{ path: '/brands/hummer-service-dubai', label: 'Legacy Hummer and GMC HUMMER EV enquiries' }],
      },
    ],
  },
  ar: {
    title: 'صيانة وتصليح جي إم سي في دبي | يوكن وسييرا | ديجي-تك',
    description: 'فحص وصيانة جي إم سي في القوز. استفسر عن ارتفاع تعليق يوكن، واهتزاز فرامل سييرا مع الحمولة، وضعف تكييف أكاديا أو تيرين.',
    heading: 'صيانة وتصليح جي إم سي في دبي',
    intro: 'يستقبل ديجي-تك في القوز استفسارات صيانة جي إم سي، ومنها يوكن ويوكن دينالي وسييرا وأكاديا وتيرين. اذكر هل تظهر المشكلة عند التشغيل أو مع الحمولة أو خلال القيادة اليومية.',
    sections: [
      {
        heading: 'هبوط يوكن أثناء الوقوف ليلاً',
        paragraphs: [
          'يظهر التعليق الهوائي المتكيّف ضمن تجهيزات محددة من يوكن. حدّد فئة يوكن أو دينالي، واذكر هل تهبط زاوية واحدة أو جهة كاملة، وهل يعود الارتفاع بعد التشغيل أو يظهر تحذير. تحدد البالونات المركّبة وتغذية الهواء وإشارات حساسات الارتفاع الفحص المناسب.',
        ],
        links: [{ path: '/ar/services/suspension-repair-dubai', label: 'فحص ارتفاع يوكن والتعليق الهوائي' }],
      },
      {
        heading: 'فرامل سييرا وتبريد أكاديا أو تيرين',
        paragraphs: [
          'إذا كنت تستخدم سييرا للسحب، اذكر هل يحدث الاهتزاز مع المقطورة فقط، وهل تنبض الدواسة، ومتى جرى آخر عمل على العجلات أو الفرامل. حدّد عند الحجز ما إذا كانت سييرا بمحرك احتراق أو سييرا EV. عند ضعف تكييف أكاديا أو تيرين، اذكر الفتحات المتأثرة وما إذا كان الهواء يستمر في التدفق أثناء الوقوف.',
        ],
        links: [
          { path: '/ar/brands/gmc-service-dubai/brake-repair', label: 'فحص الفرامل وفرامل التوقف لسيارات جي إم سي' },
          { path: '/ar/brands/gmc-service-dubai/ac-repair', label: 'فحص برودة التكييف وتدفق الهواء' },
        ],
      },
      {
        heading: 'هامر الكهربائية ضمن عائلة جي إم سي',
        paragraphs: [
          'تندرج هامر EV بيك أب وSUV الكهربائية بالكامل ضمن طرازات جي إم سي. يخص تنبيه Extract Mode أو ارتفاع التعليق السيارات الكهربائية المجهزة بالنظام. يوضح دليل هامر الفرق بين هذه الاستفسارات وصيانة H1 وH2 وH3 القديمة. تتطلب أعطال الشحن والدفع الكهربائي جهة خدمة مؤهلة.',
        ],
        links: [{ path: '/ar/brands/hummer-service-dubai', label: 'استفسارات هامر القديمة وهامر EV من جي إم سي' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
