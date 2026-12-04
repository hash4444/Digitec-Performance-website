import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Hummer H1, H2 & H3 Service Dubai | DIGI-TEC',
    description: 'Legacy Hummer H1, H2 and H3 checks in Al Quoz, Dubai. Identify 4WD, steering or cooling concerns or check the right route for a GMC HUMMER EV.',
    heading: 'Hummer H1, H2 and H3 Repair and Service in Dubai',
    intro: 'For older Hummer H1, H2 and H3 vehicles, Digi-Tec in Al Quoz reviews repair and maintenance enquiries using the exact engine and chassis configuration. Send the VIN and tell us about any lift, wheel or driveline modifications.',
    sections: [
      {
        heading: 'When a legacy Hummer gives a 4WD warning',
        paragraphs: [
          'The 2006 H3 manual documents a transfer case with selectable modes. If an indicator flashes or a clunk appears, tell us which mode was selected and whether it happened on sand, while turning or under acceleration. The transfer case, joints and other driveline components are assessed based on the fitted configuration and evidence from inspection.',
        ],
        links: [{ path: '/services/mechanical-repair-dubai', label: 'Legacy Hummer driveline and underbody inspection' }],
      },
      {
        heading: 'H1, H2 and H3 after off-road use',
        paragraphs: [
          'Mention impacts, tyre changes or unusual steering play before arranging an inspection. If the engine temperature rises at low speed, report the driving conditions and whether you saw coolant loss. The engine, cooling system and chassis fitted to the individual vehicle determine the checks and parts options.',
        ],
        links: [{ path: '/brands/hummer-service-dubai/engine-diagnostics', label: 'Overheating and warning diagnosis' }],
      },
      {
        heading: 'A separate enquiry for GMC HUMMER EV',
        paragraphs: [
          'The GMC HUMMER EV Pickup and SUV are battery-electric. Equipped versions use adaptive air suspension for Extract Mode, so report the exact ride-height message when asking about an inspection. The EV follows its own maintenance requirements. Refer charging, high-voltage and electric-drive faults to an EV-qualified service provider.',
        ],
        links: [{ path: '/brands/gmc-service-dubai', label: 'Find the GMC vehicle and service overview' }],
      },
    ],
  },
  ar: {
    title: 'صيانة وتصليح هامر H1 وH2 وH3 في دبي | ديجي-تك',
    description: 'فحص هامر H1 وH2 وH3 في القوز بدبي. استفسر عن الدفع الرباعي والتوجيه والتبريد، أو عن مسار الخدمة لهامر EV من جي إم سي.',
    heading: 'صيانة وتصليح هامر H1 وH2 وH3 في دبي',
    intro: 'يراجع ديجي-تك في القوز استفسارات صيانة وإصلاح هامر H1 وH2 وH3 القديمة بحسب المحرك والشاسيه المركّبين. أرسل رقم الهيكل واذكر أي تعديل على ارتفاع السيارة أو العجلات أو مجموعة الدفع.',
    sections: [
      {
        heading: 'عند ظهور تحذير الدفع الرباعي في هامر القديمة',
        paragraphs: [
          'يوثق دليل هامر H3 موديل 2006 وجود علبة تحويل بأوضاع متعددة. إذا ومض المؤشر أو ظهر صوت طرق، اذكر الوضع المختار وهل حصل ذلك على الرمل أو أثناء الانعطاف أو التسارع. يحدد التجهيز المركّب ونتائج الفحص ما يلزم مراجعته في علبة التحويل والمفاصل وبقية مجموعة الدفع.',
        ],
        links: [{ path: '/ar/services/mechanical-repair-dubai', label: 'فحص مجموعة الدفع وأسفل هامر القديمة' }],
      },
      {
        heading: 'فحص H1 وH2 وH3 بعد القيادة خارج الطريق',
        paragraphs: [
          'قبل حجز الفحص، أخبرنا بأي صدمة أو تغيير للإطارات أو زيادة في فراغ المقود. إذا ارتفعت حرارة المحرك على سرعة منخفضة، صف ظروف القيادة وأي نقص في سائل التبريد. يحدد المحرك ودورة التبريد والشاسيه المركّبة الفحوص والقطع المناسبة.',
        ],
        links: [{ path: '/ar/brands/hummer-service-dubai/engine-diagnostics', label: 'تشخيص ارتفاع الحرارة والتحذيرات' }],
      },
      {
        heading: 'مسار خدمة منفصل لهامر EV من جي إم سي',
        paragraphs: [
          'هامر EV بيك أب وSUV كهربائيتان بالكامل. تستخدم النسخ المجهزة بوضع Extract Mode تعليقاً هوائياً متكيّفاً. أرسل نص رسالة الارتفاع عند طلب الفحص. لهذه الطرازات متطلبات صيانة خاصة بها، وتُحال أعطال الشحن والجهد العالي والدفع الكهربائي إلى جهة مؤهلة.',
        ],
        links: [{ path: '/ar/brands/gmc-service-dubai', label: 'طرازات جي إم سي وخدماتها' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
