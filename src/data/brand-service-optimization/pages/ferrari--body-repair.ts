import type { ServiceLocaleCopy } from '@/data/service-optimization/types';

const copy = {
  en: { sections: [{ heading: 'Ferrari panel finish, trim damage and material review', paragraphs: [
    'For a 488 or 296 GTB, send photos of the panel, the surrounding gaps and any damaged trim. Mention a prior repaint, a film edge or a sensor warning. The workshop first distinguishes surface marks from a displaced panel or an impact that needs a separate structural assessment. Confirm the material and repair route before agreeing work on carbon fibre or structural assemblies.',
  ], links: [{ path: '/services/car-polishing-dubai', label: 'Paint correction for surface-level defects' }] }] },
  ar: { sections: [{ heading: 'فحص سطح ألواح فيراري والزخارف ومادة اللوح', paragraphs: [
    'في 488 أو 296 GTB، أرسل صور اللوح والفواصل حوله وأي قطعة زينة متضررة. اذكر الطلاء السابق أو وجود حافة لفيلم الحماية أو تحذير حساس. يميّز الفريق آثار السطح من تغيّر موضع اللوح أو الصدمة التي تستدعي تقييماً إنشائياً مستقلاً. تُؤكد المادة ومسار الخدمة قبل أي اتفاق على أعمال ألياف الكربون أو الأجزاء الإنشائية.',
  ], links: [{ path: '/ar/services/car-body-repair-dubai', label: 'فحص الهيكل والطلاء قبل تحديد العمل' }] }] },
} satisfies Record<'en' | 'ar', ServiceLocaleCopy>;

export default copy;
