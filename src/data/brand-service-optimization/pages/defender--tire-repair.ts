import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: { sections: [{ heading: 'Pressure loss after a Defender off-road trip', paragraphs: [
    'On a Defender 90, 110 or 130, note the affected wheel, where you drove and whether a low-pressure warning followed an impact or a change in pressure. Include the tyre size and any change to wheels or load. Sidewall or bead damage, a bent wheel and a valve fault need different decisions. The fitted load and speed specification guides replacement options.',
  ], links: [{ path: '/brands/defender-service-dubai', label: 'Defender model and after-trip inspection guidance' }] }] },
  ar: { sections: [{ heading: 'نقص ضغط إطار ديفندر بعد رحلة برية', paragraphs: [
    'في ديفندر 90 أو 110 أو 130، حدّد العجلة المتأثرة ومكان القيادة، واذكر إن جاء التنبيه بعد صدمة أو تعديل الضغط. أرسل مقاس الإطار وأي تغيير في الجنوط أو الحمولة. تختلف الخيارات عند تلف الجنب أو قاعدة الإطار أو اعوجاج الجنط أو تعطل الصمام. يُراجع تصنيف الحمولة والسرعة قبل اقتراح الاستبدال.',
  ], links: [{ path: '/ar/brands/defender-service-dubai', label: 'فحص ديفندر حسب الطراز وطريقة الاستخدام' }] }] },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
