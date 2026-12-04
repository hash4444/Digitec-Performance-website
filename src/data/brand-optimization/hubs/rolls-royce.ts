import type { BrandOptimization } from '../types';

const copy = {
  en: {
    sections: [
      {
        heading: 'Ghost Planar suspension and ride symptoms',
        paragraphs: [
          'The newer Ghost uses the Planar suspension system. Record the year and whether the car sits low after parking or only feels different while moving. Ride height, warning text and the fitted components provide different starting points for the assessment. For Cullinan and Phantom enquiries, the exact chassis specification guides the checks.',
        ],
        links: [{ path: '/brands/rolls-royce-service-dubai/suspension-repair', label: 'Rolls-Royce ride-height and suspension enquiries' }],
      },
      {
        heading: 'Comfort Door operation and Spectre enquiries',
        paragraphs: [
          'If an equipped Rolls-Royce door stops short or fails to latch, describe whether the concern is powered movement, the final latch or the switch input. This helps identify whether the supply, actuator or comfort control needs assessment. For the battery-electric Spectre, specify the warning or function affected. High-voltage and charging work require an individual capability check.',
        ],
        links: [{ path: '/brands/rolls-royce-service-dubai/electrical-repair', label: 'Rolls-Royce comfort electronics assessment' }],
      },
    ],
  },
  ar: {
    description: 'صيانة رولز رويس غوست وكولينان وفانتوم في القوز، دبي. استفسر عن فحص التعليق والأبواب الكهربائية وأعطال المقصورة بحسب التجهيزات.',
    sections: [
      {
        heading: 'تعليق Planar وأعراض تغير الارتفاع في غوست',
        paragraphs: [
          'تستخدم غوست من الجيل الأحدث نظام تعليق Planar. سجّل سنة الطراز وما إذا كانت السيارة تهبط بعد الركن أو يتغير إحساس الركوب فقط أثناء القيادة. يساعد ارتفاع السيارة ونص التحذير والتجهيز المركب على تحديد الفحص الأول. وفي كولينان وفانتوم، تحدد مواصفات الشاسيه الفعلية الفحوص المناسبة.',
        ],
        links: [{ path: '/ar/brands/rolls-royce-service-dubai/suspension-repair', label: 'فحص ارتفاع وتعليق رولز رويس' }],
      },
      {
        heading: 'تشغيل الأبواب الكهربائية واستفسارات سبيكتر',
        paragraphs: [
          'عندما يتوقف الباب الكهربائي قبل اكتمال الحركة أو لا يقفل، وضّح هل العطل في حركة الباب أو في القفل النهائي أو في استجابة الزر. يساعد الوصف على تحديد فحص التغذية أو المشغّل أو وحدة التحكم. في سبيكتر الكهربائية، أرسل التحذير والوظيفة المتأثرة. وتُؤكّد إمكانية أعمال الشحن أو الجهد العالي لكل سيارة بشكل مستقل.',
        ],
        links: [{ path: '/ar/brands/rolls-royce-service-dubai/electrical-repair', label: 'فحص كهرباء وأنظمة الراحة في رولز رويس' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
