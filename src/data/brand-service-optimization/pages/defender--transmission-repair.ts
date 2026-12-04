import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Record what changed after towing or using Terrain Response',
      paragraphs: [
        'For a modern Defender 90, 110 or 130, tell us whether a delayed shift or driveline warning started under load, after towing, or only in a particular terrain mode. Explain whether the steering was turned and whether the symptom persists when driving on a different surface. Include the displayed warning and any recent tyre or underbody work.',
        'From the installed system and test results, the warning may call for checks of the automatic gearbox, transfer case or drivetrain rather than one assumed repair. The requested gearbox fluid service follows the fitted unit and schedule. It is scoped independently of the work needed to diagnose a warning.',
      ],
      links: [{ path: '/brands/defender-service-dubai', label: 'Defender model, Terrain Response and towing context' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'ما الذي تغيّر بعد سحب المقطورة أو تشغيل Terrain Response؟',
      paragraphs: [
        'في ديفندر 90 أو 110 أو 130 الحديثة، صِف إن كان تأخر النقل أو تحذير منظومة الدفع ظهر أثناء التحميل أو بعد السحب أو في وضع تضاريس معيّن فقط. اذكر وضع المقود ونوع السطح وما إذا استمر العرض على طريق مختلف. أرسل نص التحذير وتفاصيل أي عمل حديث على الإطارات أو أسفل السيارة.',
        'يساعد تحديد التجهيز المركب ونتائج الفحص على توجيه الاختبارات إلى القير الأوتوماتيكي أو علبة التحويل أو أجزاء الدفع الأخرى. تُطابق خدمة زيت القير المطلوبة مع الناقل المركب وجدول الصيانة. أما سبب التحذير فيحتاج فحصاً مستقلاً.',
      ],
      links: [{ path: '/ar/brands/defender-service-dubai', label: 'طرازات ديفندر واستخدام الدفع مع التضاريس والسحب' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
