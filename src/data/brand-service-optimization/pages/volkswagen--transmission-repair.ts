import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'A DSG clutch symptom depends on the gearbox code',
      paragraphs: [
        'Volkswagen describes a DSG on the documented Polo GTI. A Golf owner with a similar hesitation should check the fitted gearbox independently. A judder leaving a car-park ramp is useful information when assessing clutch engagement; a missing gear or warning can instead direct a compatible inspection toward mechatronic control.',
        'Determine whether the DSG uses wet or dry clutches before discussing fluid, a basic setting or parts. Record whether the symptom is worse from cold, in slow traffic or in Reverse. A diagram or code that names a mechatronic unit is a clue for testing, not confirmation that replacement is needed.',
      ],
      links: [{ path: '/brands/volkswagen-service-dubai', label: 'Volkswagen model and DSG scope' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'رمز القير يحدد مسار فحص نتعة DSG',
      paragraphs: [
        'توثق فولكس فاجن استخدام DSG في نسخة بولو GTI المعنية. وفي غولف يجب تأكيد الناقل المركب بشكل مستقل. الرجفة أثناء الصعود من مخرج موقف قد تساعد في مراجعة تعشيق القابض، بينما قد يوجّه فقدان غيار أو ظهور تحذير إلى فحص الميكاترونيك بحسب البيانات المتاحة.',
        'يُحدد نوع قوابض DSG أولاً، مغمورة بالزيت أم جافة، قبل بحث تغيير الزيت أو إعدادات الضبط أو القطع. اذكر هل يزداد العرض على البارد أو عند الزحف أو في الرجوع. رمز العطل الذي يشير لوحدة الميكاترونيك يوجّه الفحص ولا يكفي للحكم باستبدالها.',
      ],
      links: [{ path: '/ar/brands/volkswagen-service-dubai', label: 'طرازات فولكس فاجن وتجهيزات DSG' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
