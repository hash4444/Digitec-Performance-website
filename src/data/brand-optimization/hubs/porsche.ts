import type { BrandOptimization } from '../types';

const copy = {
  en: {
    sections: [
      {
        heading: '911 PDK warnings and Porsche chassis equipment',
        paragraphs: [
          'Porsche offered PDK on 997.2 Carrera configurations. For jerking, slipping or delayed engagement, use the exact generation, gearbox and fault message to choose the first check. PASM damper control, PDCC roll control and air suspension also depend on fitted equipment. If a Cayenne sits low after parking, record which corner drops and how long the car was parked.',
        ],
        links: [
          { path: '/porsche/problems/pdk-warning-message', label: 'Porsche PDK warning message guide' },
          { path: '/porsche/911/997', label: 'Porsche 997 generation service guide' },
          { path: '/porsche/problems/cayenne-air-suspension', label: 'Cayenne air suspension symptom guide' },
        ],
      },
      {
        heading: 'PCM display faults and Taycan enquiry scope',
        paragraphs: [
          'If Porsche Communication Management shows a black screen or restarts, share whether the sound or controls still respond and whether the fault follows startup. The fitted PCM version guides the assessment. A Taycan enquiry starts with the exact warning and the affected system. Low-voltage assessment and traction-battery or charging requests are handled as separate scopes and high-voltage work requires capability confirmation.',
        ],
        links: [{ path: '/porsche/problems/taycan-12v-battery', label: 'Taycan 12V battery warning guide' }],
      },
    ],
  },
  ar: {
    sections: [
      {
        heading: 'تحذيرات PDK في 911 وتجهيزات الشاسيه في بورشه',
        paragraphs: [
          'طرحت بورشه ناقل PDK في بعض نسخ كاريرا من جيل 997.2. عند حدوث نتعة أو انزلاق أو تأخر التعشيق، تساعد معرفة الجيل ونوع الناقل ونص التحذير على اختيار الفحص الأول. ويعتمد فحص مخمدات PASM ونظام PDCC للحد من ميلان الهيكل والتعليق الهوائي على التجهيزات الموجودة. إذا هبطت كايين بعد ركنها، سجّل الجهة التي تنخفض والمدة التي بقيت فيها السيارة متوقفة.',
        ],
        links: [
          { path: '/ar/brands/porsche-service-dubai/transmission-repair', label: 'فحص ناقل PDK والقير في بورشه' },
          { path: '/ar/brands/porsche-service-dubai/suspension-repair', label: 'فحص نظام التعليق في بورشه' },
        ],
      },
      {
        heading: 'أعطال شاشة PCM ونطاق الاستفسار عن تايكان',
        paragraphs: [
          'إذا انطفأت شاشة PCM أو تكررت إعادة تشغيلها، وضّح إن كان الصوت أو أزرار التحكم لا يزالان يعملان وإن كان العطل يظهر بعد التشغيل. ويبدأ التقييم بتحديد نسخة PCM. لاستفسارات تايكان نراجع نص التحذير والنظام المعني ونحدد نطاق فحص الجهد المنخفض بشكل مستقل. تتطلب أعمال بطارية الدفع أو الشحن أو الجهد العالي تأكيد الإمكانية لكل سيارة.',
        ],
        links: [{ path: '/ar/brands/porsche-service-dubai/electrical-repair', label: 'فحص شاشة PCM وكهرباء بورشه' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
