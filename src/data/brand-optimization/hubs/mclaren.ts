import type { BrandOptimization } from '../types';

const copy = {
  en: {
    sections: [
      {
        heading: '720S chassis warnings and front-lift symptoms',
        paragraphs: [
          'The McLaren 720S uses Proactive Chassis Control II. If there is a chassis warning, a change in ride or a front-lift fault where fitted, share the message and the time it appears, including whether the lift was in use. If the symptoms point to the dampers, the configuration determines which checks are appropriate. A 570S or 750S enquiry needs the same vehicle details to confirm which chassis equipment and tests apply.',
        ],
        links: [{ path: '/brands/mclaren-service-dubai/suspension-repair', label: 'McLaren suspension and front-lift assessment' }],
      },
      {
        heading: 'Artura hybrid enquiries and low-voltage scope',
        paragraphs: [
          'With an Artura, send the exact warning and describe whether there is also an issue with starting, the instrument display or another low-voltage function. Discuss the available inspection for that function or routine maintenance by model. Requests involving the traction battery, high-voltage system or charging need a separate capability decision.',
        ],
        links: [{ path: '/brands/mclaren-service-dubai/electrical-repair', label: 'McLaren electrical diagnosis enquiries' }],
      },
    ],
  },
  ar: {
    description: 'استفسر عن صيانة ماكلارين في القوز، دبي، وفحص تحذيرات الشاسيه أو نظام رفع المقدمة في 720S بحسب التجهيز. يُحدد نطاق العمل لكل سيارة.',
    sections: [
      {
        heading: 'تحذيرات الشاسيه ورفع مقدمة ماكلارين 720S',
        paragraphs: [
          'تستخدم ماكلارين 720S نظام Proactive Chassis Control II. إذا ظهر تحذير للشاسيه أو تغير إحساس الركوب أو تعطل رفع المقدمة عندما يكون مركباً، اذكر نص التحذير ووقت ظهوره وما إذا كان نظام الرفع قيد الاستخدام. إذا أشارت الأعراض إلى مخمدات التعليق، تحدد تجهيزات السيارة الفحوص المناسبة. وللاستفسار عن 570S أو 750S، تساعد بيانات السيارة على تحديد تجهيزات الشاسيه والفحوص المناسبة.',
        ],
        links: [{ path: '/ar/brands/mclaren-service-dubai/suspension-repair', label: 'فحص تعليق ونظام رفع مقدمة ماكلارين' }],
      },
      {
        heading: 'استفسارات أرتورا الهجينة ونطاق فحص الجهد المنخفض',
        paragraphs: [
          'في أرتورا، أرسل نص التحذير واذكر ما إذا كانت هناك مشكلة في بدء التشغيل أو لوحة العدادات أو وظيفة أخرى تعمل بالجهد المنخفض. يُناقش الفحص المتاح أو الصيانة الدورية وفق الطراز. تتطلب طلبات أعمال بطارية الدفع أو الجهد العالي أو الشحن تأكيد الإمكانية بشكل مستقل.',
        ],
        links: [{ path: '/ar/brands/mclaren-service-dubai/electrical-repair', label: 'استفسارات فحص كهرباء ماكلارين' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
