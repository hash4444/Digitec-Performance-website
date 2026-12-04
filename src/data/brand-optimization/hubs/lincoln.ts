import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Lincoln Service & Repair Dubai | Navigator & Aviator | DIGI-TEC',
    description: 'Lincoln workshop enquiries in Al Quoz. Ask about Navigator displays, Aviator or Corsair climate checks and Nautilus maintenance by powertrain.',
    heading: 'Lincoln Repair and Maintenance in Dubai',
    intro: 'Owners of Lincoln Navigator, Aviator, Nautilus, Corsair, Continental and MKZ can ask Digi-Tec in Al Quoz about maintenance and inspections. Send the exact model and a description of the cabin or driving function affected.',
    sections: [
      {
        heading: 'Which part of the Navigator display has stopped working?',
        paragraphs: [
          'The 2025 Navigator specifications list Lincoln Digital Experience. Note if a display is blank while sound, the reverse camera or physical controls remain available. That information helps separate a display issue from a power, connection or wider module problem. Market, model year and fitted hardware determine the available checks.',
        ],
        links: [{ path: '/services/auto-electrical-repair-dubai', label: 'Lincoln display and cabin electrical assessment' }],
      },
      {
        heading: 'Aviator or Corsair weak cabin cooling',
        paragraphs: [
          'Tell us which zone loses cooling, whether airflow decreases or only turns warm, and whether the problem appears while idling or driving. Comparing outlet temperatures and fan response helps decide if the next check concerns airflow controls or the refrigeration system.',
        ],
        links: [{ path: '/brands/lincoln-service-dubai/ac-repair', label: 'Lincoln cabin and rear AC assessment' }],
      },
      {
        heading: 'Nautilus hybrid and Lincoln sedan maintenance',
        paragraphs: [
          'Lincoln offers gasoline and hybrid 2026 Nautilus configurations. Confirm the exact powertrain before choosing engine maintenance or fluids. Refer hybrid high-voltage concerns to a qualified provider. For Continental or MKZ enquiries, include service history, year and VIN so the inspection and likely parts availability can be discussed.',
        ],
        links: [{ path: '/brands/lincoln-service-dubai/engine-diagnostics', label: 'Vehicle warning and fault assessment' }],
      },
    ],
  },
  ar: {
    title: 'صيانة وتصليح لينكون في دبي | نافيجيتور وأفياتور | ديجي-تك',
    description: 'استفسر في ديجي-تك بالقوز عن شاشات نافيجيتور، وتكييف أفياتور أو كورسير، وصيانة نوتيلوس حسب منظومة الدفع.',
    heading: 'صيانة وتصليح لينكون في دبي',
    intro: 'يستقبل ديجي-تك في القوز استفسارات صيانة وفحص لينكون نافيجيتور وأفياتور ونوتيلوس وكورسير وكونتيننتال وMKZ. أرسل الطراز وحدّد الوظيفة المتأثرة داخل المقصورة أو أثناء القيادة.',
    sections: [
      {
        heading: 'أي شاشة أو وظيفة توقفت في لينكون نافيجيتور؟',
        paragraphs: [
          'تذكر مواصفات نافيجيتور 2025 نظام Lincoln Digital Experience. إذا انطفأت شاشة، اذكر هل يستمر الصوت وتعمل كاميرا الرجوع والأزرار. تفيد هذه المعلومات في تمييز مشكلة تخص الشاشة من خلل بالتغذية أو التوصيلات أو وحدات أخرى. تحدد مواصفات السوق وسنة الصنع والتجهيز الفحص المتاح.',
        ],
        links: [{ path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص شاشات لينكون وكهرباء المقصورة' }],
      },
      {
        heading: 'ضعف تبريد أفياتور أو كورسير',
        paragraphs: [
          'حدد منطقة المقصورة التي تفقد التبريد، وهل يضعف تدفق الهواء أو يصبح دافئاً، وهل تظهر المشكلة أثناء الوقوف أو السير. تساعد مقارنة حرارة الهواء واستجابة المروحة في تحديد ما إذا كان الفحص التالي يخص التحكم بتدفق الهواء أو دورة التبريد.',
        ],
        links: [{ path: '/ar/brands/lincoln-service-dubai/ac-repair', label: 'فحص تكييف مقصورة لينكون والتبريد الخلفي' }],
      },
      {
        heading: 'صيانة نوتيلوس الهجينة وسيارات لينكون السيدان',
        paragraphs: [
          'تتوفر لينكون نوتيلوس 2026 بمحرك بنزين أو منظومة هجينة. حدّد منظومة الدفع قبل اختيار صيانة المحرك أو السوائل. تتطلب أعطال الجهد العالي في النسخة الهجينة جهة مؤهلة. لطرازات كونتيننتال وMKZ، أرسل سجل الصيانة وسنة الصنع ورقم الهيكل لمراجعة الفحص وإمكانية توفير القطع.',
        ],
        links: [{ path: '/ar/brands/lincoln-service-dubai/engine-diagnostics', label: 'فحص التحذيرات وتشخيص الأعطال' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
