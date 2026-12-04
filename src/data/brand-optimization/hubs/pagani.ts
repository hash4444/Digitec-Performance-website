import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Pagani Inspection Enquiries in Dubai | DIGI-TEC',
    description: 'Discuss Pagani Huayra, Zonda or Utopia concerns with DIGI-TEC in Al Quoz. We review handling, documentation and specialist requirements before booking.',
    heading: 'Pagani Inspection and Service Enquiries in Dubai',
    intro: 'Tell DIGI-TEC in Al Quoz the exact Huayra, Zonda or Utopia build and what has changed. A preliminary review covers the fault, handling requirements and any manufacturer-supported procedure or referral needed before the vehicle is accepted.',
    sections: [
      {
        heading: 'Huayra active aerodynamic warnings',
        paragraphs: [
          'Pagani documents active aerodynamic flaps on the Huayra. If a flap behaves unexpectedly or the dash shows a warning, record the affected area and the circumstances without trying to reproduce the fault. Actuator, control or calibration work needs the procedure and access for the specific build.',
        ],
        links: [
          { path: '/services/car-diagnostics-dubai', label: 'What a vehicle diagnostic assessment covers' },
        ],
      },
      {
        heading: 'Checks before arranging transport',
        paragraphs: [
          'Share the service record and any prior work. We review suitable lift points, vehicle handling, diagnostic access and parts before recommending an inspection or referral. Structural carbon work and active aerodynamic repairs require a separate specialist decision.',
        ],
      },
      {
        heading: 'What should I provide about a Huayra warning?',
        paragraphs: [
          'Send the VIN, exact dash message and when it appeared. Include any recent service notes. We can review the information and explain the appropriate first inspection or referral before arranging transport.',
        ],
      },
    ],
  },
  ar: {
    title: 'استفسارات فحص باغاني في دبي | ديجي-تك',
    description: 'استفسر لدى ديجي-تك في القوز عن باغاني Huayra أو Zonda أو Utopia. نراجع متطلبات التعامل مع السيارة والوثائق والإحالة قبل الحجز.',
    heading: 'استفسارات فحص وصيانة باغاني في دبي',
    intro: 'أرسل إلى ديجي-تك في القوز بيانات نسخة Huayra أو Zonda أو Utopia وما لاحظته من تغير. نراجع العطل ومتطلبات التعامل مع السيارة وأي إجراء موثق من الشركة أو إحالة لازمة قبل تأكيد استقبالها.',
    sections: [
      {
        heading: 'تحذيرات الأجزاء الهوائية المتحركة في Huayra',
        paragraphs: [
          'توثق باغاني وجود ألواح هوائية متحركة في Huayra. إذا تغيرت حركة أحدها أو ظهر تحذير، اذكر الجزء المتأثر والظروف التي ظهر فيها العطل دون محاولة تكراره. يحتاج فحص المشغل أو نظام التحكم أو المعايرة إلى الإجراء والصلاحيات المناسبة لتجهيز السيارة.',
        ],
        links: [
          { path: '/ar/services/car-diagnostics-dubai', label: 'ما الذي يشمله تشخيص أعطال السيارة؟' },
        ],
      },
      {
        heading: 'ما يُراجع قبل ترتيب نقل السيارة',
        paragraphs: [
          'أرسل سجل الصيانة وأي أعمال سابقة. نراجع نقاط الرفع وطريقة التعامل مع السيارة وصلاحيات التشخيص والقطع قبل التوصية بالفحص أو الإحالة. تتطلب أعمال هيكل الكربون وإصلاح الأجزاء الهوائية المتحركة مراجعة تخصصية منفصلة.',
        ],
      },
      {
        heading: 'ما المعلومات اللازمة عند ظهور تحذير في Huayra؟',
        paragraphs: [
          'أرسل رقم الهيكل ونص التحذير ووقت ظهوره وأي ملاحظات من الصيانة الأخيرة. نراجع المعلومات لنوضح الفحص الأولي أو الإحالة المناسبة قبل ترتيب نقل السيارة.',
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
