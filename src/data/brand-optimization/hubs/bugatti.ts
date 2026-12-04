import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Bugatti Service Assessment Dubai | DIGI-TEC',
    description: 'Enquire about a preliminary Bugatti Veyron or Chiron assessment in Al Quoz. Workshop handling, diagnostic requirements and referral are reviewed first.',
    heading: 'Bugatti Veyron and Chiron Assessment Enquiries in Dubai',
    intro: 'For a Bugatti Veyron, Chiron or another Bugatti, contact DIGI-TEC in Al Quoz with the build details and requested work before arranging delivery. We review what can be assessed safely on the vehicle and whether specialist or manufacturer support is needed.',
    sections: [
      {
        heading: 'Ride-height warnings on the Chiron',
        paragraphs: [
          'The Chiron has an adaptive chassis with specifications that vary by version. A low corner, a height warning or a change in damping prompts a review of the fitted chassis equipment. Available damper and ride-height sensor checks depend on the variant and access to its service procedure.',
        ],
        links: [
          { path: '/services/car-diagnostics-dubai', label: 'How a vehicle fault is assessed' },
        ],
      },
      {
        heading: 'What we review before a Bugatti visit',
        paragraphs: [
          'For a Veyron or Chiron brake, driveline or cooling concern, share the warning or previous report. We confirm vehicle handling, lifting, relevant test procedures, parts and outside support before accepting an appointment. Proprietary calibration and major component work require a separate decision.',
        ],
      },
      {
        heading: 'Can I bring my Bugatti to the workshop without an appointment?',
        paragraphs: [
          'Arrange a preliminary review first. Send the VIN, variant, service history and requested work so we can confirm the setup for the inspection or explain an appropriate referral before transport.',
        ],
      },
    ],
  },
  ar: {
    title: 'استفسارات تقييم صيانة بوغاتي في دبي | ديجي-تك',
    description: 'استفسر في القوز عن تقييم أولي لسيارة بوغاتي Veyron أو Chiron. نراجع متطلبات التعامل مع السيارة والتشخيص والإحالة قبل الموعد.',
    heading: 'استفسارات فحص بوغاتي Veyron وChiron في دبي',
    intro: 'قبل ترتيب نقل بوغاتي Veyron أو Chiron أو طراز آخر، أرسل إلى ديجي-تك في القوز بيانات النسخة والعمل المطلوب. نراجع ما يمكن فحصه بأمان والحاجة إلى دعم متخصص أو دعم الشركة المصنعة.',
    sections: [
      {
        heading: 'تحذيرات ارتفاع التعليق في Chiron',
        paragraphs: [
          'يأتي Chiron بنظام هيكل متكيف تختلف مواصفاته حسب النسخة. يتطلب انخفاض أحد الجوانب أو ظهور تحذير ارتفاع أو تغير أداء المساعدات مراجعة تجهيزات السيارة. تعتمد فحوص المساعدات وحساسات الارتفاع على النسخة وإجراء الصيانة المتاح لها.',
        ],
        links: [
          { path: '/ar/services/car-diagnostics-dubai', label: 'خطوات تقييم أعطال السيارة' },
        ],
      },
      {
        heading: 'المتطلبات التي نراجعها قبل وصول بوغاتي',
        paragraphs: [
          'إذا كان الطلب يخص الفرامل أو مجموعة نقل الحركة أو التبريد في Veyron أو Chiron، أرسل التحذير أو تقرير الفحص السابق. نراجع طريقة التعامل والرفع وإجراءات الفحص والقطع والدعم الخارجي قبل قبول الموعد. تتطلب المعايرة الخاصة أو الأعمال على المكونات الرئيسية قراراً منفصلاً.',
        ],
      },
      {
        heading: 'هل يمكن إحضار بوغاتي من دون موعد؟',
        paragraphs: [
          'رتب مراجعة أولية قبل النقل. أرسل رقم الهيكل والنسخة وسجل الصيانة والعمل المطلوب، لنؤكد تجهيزات الفحص أو نوضح مسار الإحالة المناسب.',
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
