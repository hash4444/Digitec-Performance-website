import type { Brand } from '@/data/brands';

export const brandGroups = [
  { id: 'german', en: 'German brands and families', ar: 'العلامات والفئات الألمانية', brands: ['mercedes-benz', 'maybach', 'bmw', 'audi', 'porsche', 'volkswagen'] },
  { id: 'british', en: 'British brands and families', ar: 'العلامات والفئات البريطانية', brands: ['mini', 'bentley', 'rolls-royce', 'aston-martin', 'mclaren', 'jaguar', 'land-rover', 'range-rover', 'defender'] },
  { id: 'italian', en: 'Italian brands', ar: 'العلامات الإيطالية', brands: ['ferrari', 'lamborghini', 'maserati', 'pagani'] },
  { id: 'american', en: 'American brands and families', ar: 'العلامات والفئات الأمريكية', brands: ['cadillac', 'chevrolet', 'corvette', 'chrysler', 'dodge', 'ford', 'gmc', 'hummer', 'jeep', 'lincoln', 'tesla'] },
  { id: 'chinese', en: 'Chinese brands', ar: 'العلامات الصينية', brands: ['byd', 'jetour', 'rox'] },
  { id: 'japanese-korean', en: 'Japanese and Korean brands', ar: 'العلامات اليابانية والكورية', brands: ['subaru', 'genesis'] },
  { id: 'other-european', en: 'Other European brands', ar: 'علامات أوروبية أخرى', brands: ['bugatti', 'koenigsegg', 'volvo'] },
];

export const familyDescriptions: Record<string, { en: string; ar: string }> = {
  Maybach: { en: 'Mercedes-Maybach and earlier Maybach', ar: 'مرسيدس-مايباخ ومايباخ الأقدم' },
  'Land Rover': { en: 'Land Rover workshop and Discovery enquiries', ar: 'استفسارات لاند روفر وديسكفري' },
  'Range Rover': { en: 'Range Rover, Sport, Velar and Evoque', ar: 'رينج روفر وسبورت وفيلار وإيفوك' },
  Defender: { en: 'Land Rover Defender', ar: 'لاند روفر ديفندر' },
  Corvette: { en: 'Chevrolet Corvette', ar: 'شيفروليه كورفيت' },
  Hummer: { en: 'H2, H3 and GMC HUMMER EV enquiries', ar: 'استفسارات H2 وH3 وجي إم سي هامر الكهربائية' },
  Tesla: { en: 'Vehicle-specific inspection enquiries', ar: 'استفسارات الفحص حسب الطراز' },
  ROX: { en: 'ROX 01', ar: 'روكس 01' },
};

const arabicNames: Record<string, string> = {
  'mercedes-benz': 'مرسيدس بنز', maybach: 'مايباخ', bmw: 'بي إم دبليو', audi: 'أودي', porsche: 'بورشه',
  volkswagen: 'فولكس فاجن', mini: 'ميني', bentley: 'بنتلي', 'rolls-royce': 'رولز رويس',
  'aston-martin': 'أستون مارتن', mclaren: 'ماكلارين', jaguar: 'جاغوار', 'land-rover': 'لاند روفر',
  'range-rover': 'رينج روفر', defender: 'ديفندر', ferrari: 'فيراري', lamborghini: 'لامبورغيني',
  maserati: 'مازيراتي', pagani: 'باغاني', cadillac: 'كاديلاك', chevrolet: 'شيفروليه',
  corvette: 'كورفيت', chrysler: 'كرايسلر', dodge: 'دودج', ford: 'فورد', gmc: 'جي إم سي',
  hummer: 'هامر', jeep: 'جيب', lincoln: 'لينكولن', tesla: 'تسلا', byd: 'بي واي دي',
  jetour: 'جيتور', rox: 'روكس', subaru: 'سوبارو', genesis: 'جينيسيس', bugatti: 'بوغاتي',
  koenigsegg: 'كونيغسيغ', volvo: 'فولفو',
};

export function brandDirectoryName(brand: Brand, language: 'en' | 'ar') {
  return language === 'ar' ? arabicNames[brand.slug.replace(/-service-dubai$/, '')] ?? brand.name : brand.name;
}
