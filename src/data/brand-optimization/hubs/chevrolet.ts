import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Chevrolet Repair & Maintenance Dubai | DIGI-TEC',
    description: 'Chevrolet servicing in Al Quoz, Dubai. Request Tahoe, Suburban and Silverado gearbox, brake, cooling or suspension checks for the fitted equipment.',
    heading: 'Chevrolet Repair and Maintenance in Dubai',
    intro: 'Digi-Tec in Al Quoz handles Chevrolet maintenance and repair enquiries for full-size SUVs, pickups and passenger models. Begin with the model year, VIN and what changes when the vehicle is cold, in traffic or carrying a load.',
    sections: [
      {
        heading: 'Tahoe and Suburban ride faults',
        paragraphs: [
          'Selected 2025 Tahoe and Suburban configurations use Magnetic Ride Control, and certain trims can also have Air Ride Adaptive Suspension. An uneven parked stance calls for different checks from repeated bouncing at speed. Verify the fitted equipment before testing the dampers, height signals or air hardware.',
        ],
        links: [{ path: '/services/suspension-repair-dubai', label: 'Tahoe and Suburban suspension enquiries' }],
      },
      {
        heading: 'Silverado gearbox shudder or delayed drive',
        paragraphs: [
          'Tell us whether a Silverado shudders at steady speed, shifts harshly with a trailer or delays engagement after sitting. Confirm the engine, gearbox and whether it is a 1500 or HD before choosing fluid or interpreting transmission data. A fluctuating engine speed, a driveline vibration and a slipping gearbox can feel similar from the driver’s seat. Silverado EV enquiries follow a separate electric-vehicle service route.',
        ],
        links: [{ path: '/services/transmission-repair-dubai', label: 'Gearbox shudder and slipping assessment' }],
      },
      {
        heading: 'Brakes, cooling and service by model',
        paragraphs: [
          'For a Camaro with brake vibration, identify the fitted brake package and conditions that reproduce it. For a Traverse or Captiva with weak AC in traffic, report whether the cooling improves while moving and which vents are affected. Maintenance for combustion versions follows the fitted engine and service schedule. Corvette has its own generation-specific repair and maintenance guide.',
        ],
        links: [
          { path: '/brands/chevrolet-service-dubai/brake-repair', label: 'Brake vibration, wear and parking brake checks' },
          { path: '/brands/chevrolet-service-dubai/ac-repair', label: 'Cabin cooling assessment' },
          { path: '/brands/corvette-service-dubai', label: 'Chevrolet Corvette service and generation guide' },
        ],
      },
    ],
  },
  ar: {
    title: 'صيانة وتصليح شيفروليه في دبي | ديجي-تك',
    description: 'صيانة شيفروليه في القوز بدبي. استفسر عن فحص التعليق والقير والفرامل والتبريد في تاهو وسوبربان وسيلفرادو حسب تجهيز السيارة.',
    heading: 'صيانة وتصليح شيفروليه في دبي',
    intro: 'يستقبل ديجي-تك في القوز استفسارات إصلاح وصيانة سيارات شيفروليه، من سيارات الدفع الرباعي الكبيرة والبيك أب إلى سيارات الركاب. أرسل موديل السيارة ورقم الهيكل وصف ما يتغير وهي باردة أو أثناء الزحام أو مع الحمولة.',
    sections: [
      {
        heading: 'مشاكل التعليق في تاهو وسوبربان',
        paragraphs: [
          'تستخدم تجهيزات مختارة من تاهو وسوبربان 2025 نظام Magnetic Ride Control، وقد يتوفر أيضاً تعليق هوائي متكيّف في فئات محددة. يختلف فحص ميلان السيارة أثناء الوقوف عن فحص الارتداد المتكرر أثناء السير. نحدد التجهيز قبل فحص المساعدات أو إشارات الارتفاع أو مكونات التعليق الهوائي.',
        ],
        links: [{ path: '/ar/services/suspension-repair-dubai', label: 'فحص تعليق تاهو وسوبربان' }],
      },
      {
        heading: 'رجّة القير أو تأخر التعشيق في سيلفرادو',
        paragraphs: [
          'حدد هل الرجّة تظهر عند سرعة ثابتة أو تحدث النتعة أثناء السحب أو يتأخر التعشيق بعد الوقوف. نحتاج معرفة المحرك والقير وما إذا كانت السيارة سيلفرادو 1500 أو HD قبل تحديد الزيت أو تفسير بيانات الناقل. قد تتشابه أحاسيس تذبذب دورات المحرك واهتزاز مجموعة الدفع وانزلاق القير. تتبع سيلفرادو EV مسار خدمة خاصاً بالسيارات الكهربائية.',
        ],
        links: [{ path: '/ar/services/transmission-repair-dubai', label: 'فحص رجّة القير وانزلاقه' }],
      },
      {
        heading: 'الفرامل والتبريد والصيانة بحسب الطراز',
        paragraphs: [
          'إذا اهتزت كامارو عند الفرملة، اذكر تجهيز الفرامل والظروف التي يتكرر فيها الاهتزاز. وإذا ضعف تكييف ترافيرس أو كابتيفا في الزحام، اذكر هل يتحسن أثناء السير وأي فتحات تتأثر. يحدد المحرك المركّب وجدول الصيانة بنود صيانة نسخ الاحتراق. لكورفيت دليل مستقل للصيانة والإصلاح بحسب الجيل.',
        ],
        links: [
          { path: '/ar/brands/chevrolet-service-dubai/brake-repair', label: 'فحص اهتزاز الفرامل وفرامل التوقف' },
          { path: '/ar/brands/chevrolet-service-dubai/ac-repair', label: 'فحص تبريد المقصورة' },
          { path: '/ar/brands/corvette-service-dubai', label: 'صيانة شيفروليه كورفيت بحسب الجيل' },
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
