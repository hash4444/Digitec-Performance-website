import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'Chrysler Repair & Service Dubai | DIGI-TEC',
    description: 'Chrysler workshop enquiries in Al Quoz, Dubai. Discuss 300 or Pacifica maintenance, shifting, climate, Uconnect and cabin electrical concerns.',
    heading: 'Chrysler Repair and Maintenance in Dubai',
    intro: 'Digi-Tec in Al Quoz takes inspection and maintenance enquiries for the Chrysler 300 and 200 sedans, Pacifica and Voyager. The diagnosis starts with the particular system that stopped working and the equipment your car has.',
    sections: [
      {
        heading: 'Pacifica Uconnect, camera and electrical checks',
        paragraphs: [
          'Uconnect 5 is documented on equipped Pacifica versions. If the centre screen freezes, note whether the sound, reverse camera and physical controls still operate. If only a fitted sliding door or rear screen is affected, identify which side or display and whether a control, latch or obstruction warning appears. This helps separate a single circuit or mechanism from a wider supply problem.',
        ],
        links: [{ path: '/services/auto-electrical-repair-dubai', label: 'Cabin electrical and display assessment' }],
      },
      {
        heading: 'Sedan shift complaints and Pacifica powertrain differences',
        paragraphs: [
          'For a 300 or 200 that jolts while shifting, record whether it happens on the first cold start, when selecting Reverse or only when driving. Gearbox identification comes before fluid or repair decisions. Pacifica has combustion and plug-in hybrid versions. Send the VIN before booking engine maintenance and use an EV-qualified route for hybrid high-voltage or charging faults.',
        ],
        links: [{ path: '/services/transmission-repair-dubai', label: 'Chrysler shift and gearbox assessment' }],
      },
      {
        heading: 'Weak rear air conditioning in a Chrysler minivan',
        paragraphs: [
          'Tell us if cooling is missing only at the rear of your Pacifica or Voyager and whether the rear fan still moves air. Compare outlet temperature and airflow with the front cabin. That gives the inspection a way to distinguish a local airflow or control fault from a whole-cabin refrigeration concern.',
        ],
        links: [{ path: '/brands/chrysler-service-dubai/ac-repair', label: 'Front and rear cabin cooling assessment' }],
      },
    ],
  },
  ar: {
    title: 'صيانة وتصليح كرايسلر في دبي | ديجي-تك',
    description: 'استفسر في ديجي-تك بالقوز عن صيانة كرايسلر 300 أو باسيفيكا وفحص القير والتكييف وUconnect وكهرباء المقصورة.',
    heading: 'صيانة وتصليح كرايسلر في دبي',
    intro: 'يستقبل ديجي-تك في القوز استفسارات صيانة وفحص كرايسلر 300 و200 وباسيفيكا وفوياجر. يبدأ التشخيص بتحديد الوظيفة التي تعطلت وتجهيزات سيارتك.',
    sections: [
      {
        heading: 'فحص Uconnect والكاميرا وكهرباء باسيفيكا',
        paragraphs: [
          'يتوفر Uconnect 5 في بعض نسخ باسيفيكا. إذا تجمدت الشاشة الوسطية، اذكر هل ما زال الصوت وكاميرا الرجوع والأزرار تعمل. وإذا اقتصرت المشكلة على باب منزلق أو شاشة خلفية، حدد الجهة أو الشاشة ونص تنبيه القفل أو وجود عائق إن ظهر. تساعد هذه التفاصيل في التمييز بين عطل في دائرة أو آلية محددة ومشكلة تغذية عامة.',
        ],
        links: [{ path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص كهرباء المقصورة والشاشة' }],
      },
      {
        heading: 'نتعة القير في السيدان واختلاف منظومة دفع باسيفيكا',
        paragraphs: [
          'إذا ظهرت نتعة في كرايسلر 300 أو 200، فاذكر هل تحدث عند التشغيل البارد أو اختيار وضع الرجوع أو أثناء السير فقط. يسبق تحديد نوع الناقل اختيار الزيت أو الإصلاح. تتوفر باسيفيكا بمحرك احتراق أو بنظام هجين قابل للشحن. أرسل رقم الهيكل قبل حجز صيانة المحرك، وراجع جهة مؤهلة لأعطال الشحن والجهد العالي في النسخة الهجينة.',
        ],
        links: [{ path: '/ar/services/transmission-repair-dubai', label: 'فحص القير والتعشيق في كرايسلر' }],
      },
      {
        heading: 'ضعف التكييف الخلفي في باسيفيكا أو فوياجر',
        paragraphs: [
          'اذكر هل يقتصر ضعف التبريد على الخلف وهل تدفع المروحة الخلفية الهواء. قارن قوة الهواء ودرجة برودته مع فتحات الأمام. تساعد هذه الملاحظات في تمييز مشكلة تدفق أو تحكم محلية من ضعف دورة التبريد في المقصورة كلها.',
        ],
        links: [{ path: '/ar/brands/chrysler-service-dubai/ac-repair', label: 'فحص تبريد المقصورة الأمامية والخلفية' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
