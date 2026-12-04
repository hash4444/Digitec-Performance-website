import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'What to share about heat, leakage or a warning on your McLaren',
      paragraphs: [
        'On a 720S or 570S, distinguish a level drop after parking from rising temperature when waiting in traffic. Send the warning and note any recent undertray or cooling work. A visual inspection may locate a leak or a fan or cooling-system concern, and access or parts estimates follow the findings.',
        'An Artura uses a hybrid powertrain. Note whether a warning appears during engine operation or while driving on electric power so the appropriate diagnostic scope can be confirmed. High-voltage battery, charging and electric-drive work require a separately qualified route.',
      ],
      links: [{ path: '/brands/mclaren-service-dubai', label: 'McLaren 720S, 570S and Artura service scope' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'ماذا تخبرنا عن الحرارة أو التسريب أو التحذير في ماكلارين؟',
      paragraphs: [
        'في 720S أو 570S، فرّق بين انخفاض المستوى بعد الوقوف وارتفاع الحرارة في الازدحام. أرسل نص التحذير واذكر أي عمل حديث على الغطاء السفلي أو دورة التبريد. قد يحدد الفحص موضع التسريب أو الحاجة لفحص المروحة، ويُراجع الوصول والقطع بعد معرفة النتيجة.',
        'أرتورا تعتمد على منظومة دفع هجينة. وضّح هل يظهر التحذير عند تشغيل محرك الاحتراق أم أثناء السير الكهربائي لتحديد نطاق الفحص المناسب. تتطلب أعمال بطارية الجر أو الشحن أو المحرك الكهربائي جهة مؤهلة بشكل مستقل.',
      ],
      links: [{ path: '/ar/brands/mclaren-service-dubai', label: 'نطاق الفحص لطرازات ماكلارين 720S و570S وأرتورا' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
