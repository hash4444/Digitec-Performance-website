import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Corvette Repair & Service Dubai | C6, C7 & C8 | DIGI-TEC',
    description: 'Arrange a Chevrolet Corvette inspection in Al Quoz, Dubai. Enquire about C6, C7 and C8 maintenance, brake, ride and transmission concerns.',
    heading: 'Chevrolet Corvette Repair and Service in Dubai',
    intro: 'The Corvette service hub covers Chevrolet’s sports-car family. Tell Digi-Tec in Al Quoz which generation and trim you drive and whether the concern arose during road use, a track session or after a modification.',
    sections: [
      {
        heading: 'What changes between C6, C7 and C8?',
        paragraphs: [
          'Identify the gearbox and any previous work for a C6 or C7 Stingray or Z06. A C8 Stingray uses an eight-speed dual-clutch transmission. For a C8 Stingray or Z06 with a low-speed jolt or gearbox warning, note whether it happens when selecting a gear or once the car is moving. Different fitted transmissions call for their own fluid, test and service decisions.',
          'The E-Ray combines a combustion engine with electric assistance at the front axle. An engine maintenance enquiry can be scoped separately from electric propulsion, traction-battery or high-voltage concerns.',
        ],
        links: [{ path: '/services/transmission-repair-dubai', label: 'Transmission fault and service enquiries' }],
      },
      {
        heading: 'Brake vibration and Magnetic Ride Control',
        paragraphs: [
          'If braking produces a vibration, note pedal feedback, the speed range and any recent pad or disc change. Confirm the fitted brake hardware before recommending parts for a Stingray or Z06. Magnetic Ride Control is documented on equipped C8 Stingrays. A ride warning needs the exact message and a check of the fitted damper hardware and its electrical connections.',
        ],
        links: [
          { path: '/brands/corvette-service-dubai/brake-repair', label: 'Brake and disc inspection' },
          { path: '/services/suspension-repair-dubai', label: 'Ride and damper assessment' },
        ],
      },
      {
        heading: 'Service records for a road or track car',
        paragraphs: [
          'Bring the oil and brake-fluid history, tyre details and any changes to the cooling or suspension setup. The vehicle’s handbook and actual use guide the maintenance enquiry. For a Tahoe, Silverado or other Chevrolet family, use the Chevrolet hub.',
        ],
        links: [{ path: '/brands/chevrolet-service-dubai', label: 'Chevrolet SUV, pickup and passenger-car service' }],
      },
    ],
  },
  ar: {
    title: 'صيانة وتصليح كورفيت C6 وC7 وC8 في دبي | ديجي-تك',
    description: 'فحص شيفروليه كورفيت في القوز بدبي. استفسر عن صيانة C6 وC7 وC8 وفحص الفرامل والتعليق والقير بحسب الجيل والتجهيز.',
    heading: 'صيانة وتصليح شيفروليه كورفيت في دبي',
    intro: 'يخص هذا الدليل عائلة شيفروليه كورفيت الرياضية. أرسل إلى ديجي-تك في القوز الجيل والفئة، واذكر هل ظهرت المشكلة على الطريق أو الحلبة أو بعد تعديل.',
    sections: [
      {
        heading: 'كيف يختلف الفحص بين C6 وC7 وC8؟',
        paragraphs: [
          'حدد نوع القير وأي عمل سابق في C6 أو C7 ستينغراي أو Z06. تستخدم C8 ستينغراي ناقلاً ثنائي الكلتش بثماني سرعات. إذا ظهرت نتعة على سرعة منخفضة أو تحذير في C8 ستينغراي أو Z06، اذكر هل يبدأ عند التعشيق أم بعد تحرك السيارة. تختلف الزيوت والفحوص والصيانة بحسب الناقل المركّب.',
          'تجمع E-Ray بين محرك احتراق ومساعدة كهربائية عند المحور الأمامي. يمكن تحديد نطاق خدمة المحرك بشكل مستقل عن أعطال الدفع الكهربائي أو بطارية الجر أو الجهد العالي.',
        ],
        links: [{ path: '/ar/services/transmission-repair-dubai', label: 'صيانة ناقل الحركة وفحص أعطاله' }],
      },
      {
        heading: 'اهتزاز الفرامل ونظام Magnetic Ride Control',
        paragraphs: [
          'عند اهتزاز السيارة وقت الفرملة، اذكر الإحساس في الدواسة والسرعة وأي تغيير حديث للفحمات أو الهوبات. يُحدد تجهيز الفرامل قبل اقتراح قطع ستينغراي أو Z06. تتوفر تقنية Magnetic Ride Control في بعض نسخ C8 ستينغراي. يساعد نص تحذير التعليق في تحديد الفحص المناسب للمساعدات وتوصيلاتها.',
        ],
        links: [
          { path: '/ar/brands/corvette-service-dubai/brake-repair', label: 'فحص الفرامل والهوبات' },
          { path: '/ar/services/suspension-repair-dubai', label: 'فحص المساعدات والتعليق' },
        ],
      },
      {
        heading: 'صيانة كورفيت للطريق أو الحلبة',
        paragraphs: [
          'أرفق تاريخ تغيير الزيت وسائل الفرامل ومواصفات الإطارات وأي تعديل على التبريد أو التعليق. يحدد دليل السيارة واستخدامها الفعلي بنود الصيانة المناسبة. لاستفسارات تاهو أو سيلفرادو أو عائلات شيفروليه الأخرى، راجع دليل شيفروليه.',
        ],
        links: [{ path: '/ar/brands/chevrolet-service-dubai', label: 'صيانة سيارات شيفروليه والبيك أب' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
