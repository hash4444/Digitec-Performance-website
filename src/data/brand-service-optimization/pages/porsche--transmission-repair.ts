import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'A PDK warning, an all-wheel-drive shudder or an electric-drive concern',
      paragraphs: [
        'Porsche offered PDK on the 997.2 Carrera; the fitted gearbox still determines the test and fluid procedure. When a warning comes with a missed shift or intermittent engagement, record the gear and temperature at the time. The supported inspection may compare requested and actual gear and related fault data before deciding whether to investigate controls, mechatronics or clutch operation.',
        'Shudder through a Macan at low speed calls for a separate driveline assessment, including whether a transfer case is fitted. A Taycan powertrain message belongs to an electric-drive assessment with a separately confirmed workshop or referral scope.',
      ],
      links: [
        { path: '/porsche/problems/pdk-warning-message', label: 'What to record from a Porsche PDK warning' },
        { path: '/porsche/problems/macan-transfer-case', label: 'Macan transfer-case symptom guide' },
      ],
    }],
  },
  ar: {
    sections: [{
      heading: 'تحذير PDK أم رجفة من الدفع الرباعي أم عطل في الدفع الكهربائي؟',
      paragraphs: [
        'طُرح ناقل PDK في نسخ من بورشه كاريرا 997.2. يُعتمد على القير المركب لتحديد الاختبار وإجراء الزيت. إذا تزامن التحذير مع فقدان إحدى السرعات أو تعشيق متقطع، سجّل السرعة المختارة وما إذا كان القير بارداً أم بعد أن سخن. قد تشمل الفحوص المتاحة مقارنة وضع النقل المطلوب والفعلي وبيانات الأعطال قبل تحديد الحاجة لفحص التحكم أو الميكاترونيك أو القوابض.',
        'للرجفة البطيئة في ماكان مسار فحص منفصل لمنظومة الدفع، ويشمل التحقق من وجود علبة تحويل. يُناقش تحذير منظومة الدفع في تايكان الكهربائية ضمن نطاق مختلف، مع تأكيد الفحص المتاح أو الحاجة إلى الإحالة.',
      ],
      links: [
        { path: '/ar/brands/porsche-service-dubai', label: 'طرازات بورشه ونطاق الفحص حسب التجهيز' },
        { path: '/ar/services/transmission-repair-dubai', label: 'متى يحتاج خلل التعشيق إلى فحص القير؟' },
      ],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
