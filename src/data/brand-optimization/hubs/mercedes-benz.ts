import type { BrandOptimization } from '../types';

const copy = {
  en: {
    sections: [
      {
        heading: 'COMAND and MBUX screen, sound and control faults',
        paragraphs: [
          'A COMAND controller appears in the W221 S-Class, while MBUX is a separate infotainment family. The model year, equipment and fitted unit establish the version, including the COMAND NTG generation where applicable. An S-Class, E-Class or C-Class badge alone cannot identify a replacement head unit.',
          'When the screen goes black, note whether the radio still plays, the controller responds or the unit starts again after a few seconds. A silent system with a working display can require checks of the amplifier, speaker circuits or supply. If your aim is better audio, identify the factory equipment and controls you want to keep before planning an upgrade.',
        ],
        links: [
          { path: '/services/head-unit-repair-dubai', label: 'COMAND and MBUX infotainment fault checks' },
          { path: '/services/mercedes-audio-upgrade-dubai', label: 'Plan a Mercedes audio upgrade' },
        ],
      },
      {
        heading: 'Suspension height and gearbox behaviour',
        paragraphs: [
          'AIRMATIC air springs, air supply and height signals are checked according to the fitted system. W220 S-Class documentation includes AIRMATIC applications. The W221 S 600 example uses hydraulic ABC and follows a different diagnostic route. Tell us whether one corner drops after parking and how the car rises after starting.',
          'If the gearbox hesitates, jerks or slips, describe the shift and whether the car is warm. The transmission code separates 7G-TRONIC, 9G-TRONIC and AMG SPEEDSHIFT applications. The updated W205 AMG C 63 MCT, for example, uses a wet start-off clutch. XENTRY guided tests and data can inform the inspection where supported, with adaptation or programming access confirmed for the fitted control unit.',
        ],
        links: [
          { path: '/mercedes/problems/suspension-dropping-overnight', label: 'Mercedes drops after parking' },
          { path: '/mercedes/problems/gearbox-jerking', label: 'Mercedes gearbox jerking guide' },
          { path: '/services/mercedes-transmission-repair-dubai', label: 'Mercedes transmission diagnosis' },
        ],
      },
      {
        heading: 'Maintenance depends on the model and powertrain',
        paragraphs: [
          'Use the ASSYST display, service history and VIN to plan maintenance on an applicable combustion-engine Mercedes. G-Class, GLE and GLS owners can check their existing model guides for the relevant mechanical and chassis concerns. An electric EQS has its own maintenance requirements, including the fitted brakes and chassis. Engine-oil and exhaust services apply to combustion equipment. Electric-drive or traction-battery warnings require a separate service route.',
        ],
        links: [
          { path: '/blog/mercedes-benz-maintenance-guide-dubai', label: 'Mercedes-Benz maintenance in Dubai' },
          { path: '/mercedes/models/g-class-service-repair-dubai', label: 'G-Class model and service guide' },
        ],
      },
    ],
  },
  ar: {
    sections: [
      {
        heading: 'أعطال الشاشة والصوت في COMAND وMBUX',
        paragraphs: [
          'يظهر نظام COMAND في بعض سيارات الفئة S من جيل W221، بينما ينتمي MBUX إلى عائلة مختلفة من أنظمة الترفيه. تحدد سنة السيارة وتجهيزاتها ووحدة التشغيل المركّبة إصدار النظام، ومنها جيل NTG عند وجود COMAND. اسم الفئة C أو E أو S وحده لا يكفي لاختيار الوحدة.',
          'إذا أصبحت الشاشة سوداء، اذكر هل يستمر صوت الراديو وهل تستجيب أزرار التحكم أو يعيد النظام التشغيل. غياب الصوت مع بقاء الصورة قد يستدعي فحص مكبر الصوت أو أسلاك السماعات أو التغذية الكهربائية. وعند الرغبة في تحسين الصوت، وضّح تجهيزات المصنع والوظائف التي ترغب في الاحتفاظ بها.',
        ],
        links: [{ path: '/ar/services/mercedes-electrical-repair-dubai', label: 'فحص كهرباء وأنظمة مرسيدس' }],
      },
      {
        heading: 'هبوط التعليق ونتعة ناقل الحركة',
        paragraphs: [
          'يتحدد فحص البالونات الهوائية والكمبروسر وإشارات حساسات الارتفاع بحسب تجهيز السيارة. تتضمن وثائق الفئة S من جيل W220 تجهيز AIRMATIC في بعض النسخ، ويحتاج نظام ABC الهيدروليكي في W221 S 600 إلى فحوص مختلفة. اذكر إن كانت زاوية واحدة تهبط بعد الوقوف وكيف تستعيد السيارة ارتفاعها بعد التشغيل.',
          'صف وقت ظهور النتعة أو الانزلاق وما إذا كان القير ساخناً وقتها. يميز رمز الناقل بين تجهيزات 7G-TRONIC و9G-TRONIC وAMG SPEEDSHIFT. يستخدم ناقل MCT في النسخة المحدّثة من AMG C 63 W205 كلتش انطلاق مغموراً بالزيت. يستفاد من بيانات XENTRY والفحوص الموجهة المتاحة، ويُؤكّد توفر إجراءات التهيئة أو البرمجة بحسب وحدة التحكم.',
        ],
        links: [
          { path: '/ar/services/mercedes-suspension-repair-dubai', label: 'فحص تعليق مرسيدس' },
          { path: '/ar/services/mercedes-transmission-repair-dubai', label: 'فحص قير مرسيدس' },
          { path: '/ar/services/mercedes-diagnostics-dubai', label: 'تشخيص أعطال مرسيدس' },
        ],
      },
      {
        heading: 'صيانة مرسيدس بحسب الطراز ومنظومة الدفع',
        paragraphs: [
          'تساعد بيانات ASSYST وسجل الصيانة ورقم الهيكل في تحديد الخدمة المناسبة للطرازات ذات محرك الاحتراق، ومنها نسخ من الفئة G وGLE وGLS. تختلف بنود صيانة EQS الكهربائية وتشمل الفرامل والشاسيه حسب تجهيز السيارة. يخص زيت المحرك والعادم تجهيزات الاحتراق، وتتطلب تحذيرات الدفع الكهربائي أو بطارية الجر مسار خدمة منفصلاً.',
        ],
        links: [{ path: '/ar/blog/mercedes-benz-maintenance-guide-dubai', label: 'دليل صيانة مرسيدس بنز في دبي' }],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
