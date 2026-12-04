import type { BrandOptimization } from '../types';

const copy = {
  en: {
    title: 'ROX 01 Service Enquiries in Dubai | DIGI-TEC',
    description: 'Discuss ROX 01 low-voltage, door or comfort-system concerns in Al Quoz. We review the extended-range specification and available inspection before booking.',
    heading: 'ROX 01 Service and Inspection Enquiries in Dubai',
    sections: [
      {
        heading: 'Soft-close door equipment and fitment',
        paragraphs: [
          'For a door that latches inconsistently, report which door is affected, what the lock does and whether a kit is already fitted. Soft-close installation is a separate fitment enquiry that depends on the door hardware and compatible equipment. A door symptom may require a fault assessment first.',
        ],
        links: [
          { path: '/brands/rox-service-dubai/soft-close-door-installation', label: 'ROX 01 soft-close door installation and compatibility' },
        ],
      },
      {
        heading: 'Range extender and electric drive',
        paragraphs: [
          'The ROX 01 is an extended-range electric vehicle with an engine used for range extension. A warning or loss of power may relate to different systems. Send the warning text and conditions to help confirm which checks can be offered. Range-extender service, charging, traction-battery and electric drive work each require separate scope confirmation.',
        ],
        links: [
          { path: '/services/auto-electrical-repair-dubai', label: 'Low-voltage electrical fault assessment' },
        ],
      },
      {
        heading: 'Can I enquire about a ROX 01 door that fails to latch?',
        paragraphs: [
          'Send the VIN, the affected door and a short description of what happens, including whether the soft-close equipment is factory-fitted or added later. We can confirm what can be inspected and discuss installation compatibility separately.',
        ],
      },
    ],
  },
  ar: {
    title: 'استفسارات صيانة روكس 01 في دبي | ديجي-تك',
    description: 'استفسر عن مشاكل أبواب روكس 01 وتجهيزات الراحة والجهد المنخفض في القوز. نراجع مواصفات السيارة الكهربائية ممتدة المدى والفحص المتاح.',
    heading: 'استفسارات صيانة وفحص روكس 01 في دبي',
    intro: 'تواصل مع ديجي-تك في القوز عند ظهور تحذير في روكس 01 أو عطل في تجهيزات الراحة، أو للاستفسار عن تركيب الإغلاق الناعم للأبواب. يساعدنا رقم الهيكل والتجهيز الفعلي على تحديد ما إذا كان الطلب يتعلق بالأبواب والملحقات الكهربائية أو بمحرك زيادة المدى أو بمنظومة الدفع الكهربائي.',
    sections: [
      {
        heading: 'ملاءمة تجهيزات الإغلاق الناعم للأبواب',
        paragraphs: [
          'عند عدم إغلاق أحد الأبواب بإحكام، اذكر الباب المتأثر وكيف يستجيب القفل وما إذا كانت مجموعة الإغلاق الناعم مركبة بالفعل. يُراجع طلب التركيب بشكل منفصل حسب آلية الباب وتوافق المجموعة. قد تتطلب مشكلة الإغلاق فحص العطل أولاً.',
        ],
        links: [
          { path: '/ar/services/soft-close-door-repair-dubai', label: 'فحص آلية الإغلاق الناعم للأبواب' },
        ],
      },
      {
        heading: 'ممدد المدى ومنظومة الدفع الكهربائي',
        paragraphs: [
          'روكس 01 سيارة كهربائية ممتدة المدى تستخدم محرك احتراق لإطالة المدى. قد يرتبط التحذير أو ضعف الأداء بأكثر من نظام. أرسل نص التحذير والظروف التي ظهر فيها لنحدد الفحص المتاح. يتطلب العمل على محرك زيادة المدى أو الشحن أو بطارية الجر أو وحدات الدفع الكهربائي تأكيد نطاق كل نظام على حدة.',
        ],
        links: [
          { path: '/ar/services/auto-electrical-repair-dubai', label: 'فحص أعطال كهرباء الجهد المنخفض' },
        ],
      },
      {
        heading: 'كيف أطلب فحص باب روكس 01 عند تعذر إغلاقه بإحكام؟',
        paragraphs: [
          'أرسل رقم الهيكل وحدد الباب المتأثر وصف ما يحدث. اذكر ما إذا كانت خاصية الإغلاق الناعم من المصنع أم أضيفت لاحقاً. نحدد الفحص الممكن ونراجع توافق التركيب بصورة منفصلة.',
        ],
      },
    ],
  },
} satisfies Pick<BrandOptimization, 'en' | 'ar'>;

export default copy;
