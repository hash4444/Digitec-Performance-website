import type { BrandOptimization } from '../types';

const copy = {
  en: {
    sections: [
      {
        heading: 'Defender 90, 110 and 130 after towing or off-road use',
        paragraphs: [
          'For a modern Defender with a Terrain Response warning or driveline judder, note the mode selected, the surface and whether it began after towing or a trip off-road. Use that detail with the fitted drivetrain to choose checks for the transfer case, differential or another cause. When a Defender 130 on air suspension sits unevenly, identify which corner drops and whether it changes after a restart or when unloaded.',
        ],
        links: [{ path: '/brands/defender-service-dubai/mechanical-repair', label: 'Defender driveline and mechanical assessment' }],
      },
      {
        heading: 'Defender Pivi Pro and camera display faults',
        paragraphs: [
          'On an equipped Defender, note whether Pivi Pro restarts at startup, loses the reversing image or has a blank display with the audio still working. Recent battery or body work is useful context. The symptom and fitted modules determine which electrical and communication checks to discuss with the workshop.',
        ],
        links: [{ path: '/brands/defender-service-dubai/electrical-repair', label: 'Defender electrical and display fault assessment' }],
      },
    ],
  },
  ar: {
    sections: [
      {
        heading: 'فحص ديفندر 90 و110 و130 بعد السحب أو القيادة خارج الطريق',
        paragraphs: [
          'إذا ظهر تحذير Terrain Response أو رجفة في منظومة الدفع في ديفندر حديثة، سجّل وضع القيادة ونوع السطح وما إذا بدأت المشكلة بعد سحب مقطورة أو رحلة خارج الطريق. تُراجع هذه التفاصيل وتجهيزات السيارة قبل تحديد ما إذا كان الفحص سيشمل علبة التحويل أو الدفرنس أو مكوناً آخر. إذا مالت ديفندر 130 بتعليق هوائي، سجّل الجهة المنخفضة وما إذا تغير الارتفاع بعد إعادة التشغيل أو تفريغ الحمولة.',
        ],
        links: [{ path: '/ar/brands/defender-service-dubai/mechanical-repair', label: 'فحص منظومة الدفع وميكانيكا ديفندر' }],
      },
      {
        heading: 'أعطال شاشة Pivi Pro وصورة الكاميرا في ديفندر',
        paragraphs: [
          'في ديفندر المجهزة بنظام Pivi Pro، سجّل إن كان النظام يعيد التشغيل عند بدء تشغيل السيارة أو يفقد صورة الرجوع أو تنطفئ شاشته بينما يستمر الصوت. اذكر أي أعمال حديثة على البطارية أو الهيكل. تساعد الأعراض والوحدات المركبة في تحديد فحوص الكهرباء والاتصال المناسبة.',
        ],
        links: [{ path: '/ar/brands/defender-service-dubai/electrical-repair', label: 'فحص شاشة وكهرباء ديفندر' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
