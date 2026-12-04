import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: {
    sections: [{
      heading: 'Report whether the ROX 01 range extender was running',
      paragraphs: [
        'The ROX 01 uses electric drive and carries a combustion engine that serves as a range extender. When a noise or warning occurs, tell us whether the generator engine had just started and whether the symptom follows road speed even when it is off. The observations can help direct assessment toward the generator, the chassis or a separately qualified electric-drive enquiry.',
        'A workshop check of the generator side does not establish availability for traction, isolation or charging repairs. Confirm the affected system and available provider before approving work.',
      ],
      links: [{ path: '/brands/rox-service-dubai', label: 'ROX 01 range-extender and inspection scope' }],
    }],
  },
  ar: {
    sections: [{
      heading: 'هل كان محرك مولد المدى يعمل عند ظهور العرض في روكس 01؟',
      paragraphs: [
        'تستخدم روكس 01 منظومة دفع كهربائية مع محرك احتراق لمولد المدى. إذا ظهر صوت أو تحذير، اذكر هل اشتغل محرك المولد للتو وهل يتغير الصوت مع سرعة السيارة عندما يتوقف المولد. قد تساعد الإجابة في تحديد ما إذا كان الفحص يخص المولد أو الشاسيه أو منظومة الدفع الكهربائية التي تحتاج مساراً مؤهلاً.',
        'فحص الجهة المرتبطة بالمولد لا يعني توفر إصلاح أعمال الجر أو العزل أو الشحن. حدد النظام المتأثر والجهة المناسبة قبل اعتماد العمل.',
      ],
      links: [{ path: '/ar/brands/rox-service-dubai', label: 'مولد المدى ونطاق فحص روكس 01' }],
    }],
  },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
