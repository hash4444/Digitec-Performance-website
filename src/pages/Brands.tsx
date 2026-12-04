import { LocalizedLink as Link } from '@/components/LocalizedLink';
import Header from '@/components/Header';
import { AnswerBlock } from '@/components/AnswerBlock';
import { Footer } from '@/components/Footer';
import { useSeo } from '@/hooks/use-seo';
import { brands } from '@/data/brands';
import { buildBreadcrumb, buildWebPage, pageGraph } from '@/lib/schema';
import { useLocale } from '@/i18n/use-locale';
import { PageIntro } from '@/components/PageIntro';
import { brandDirectoryName, brandGroups, familyDescriptions } from '@/data/brand-optimization/directory';

const groups = brandGroups.map(group => ({
  ...group,
  entries: brands.filter(brand => group.brands.includes(brand.slug.replace(/-service-dubai$/, ''))),
}));
const directoryBrands = groups.flatMap(group => group.entries);

const Brands = () => {
  const { isArabic } = useLocale();
  const language = isArabic ? 'ar' : 'en';
  const url = `https://digitecme.com${isArabic ? '/ar' : ''}/brands`;
  const title = isArabic ? 'علامات السيارات التي نخدمها في دبي | ديجي-تك القوز' : 'Car Brands We Service & Repair in Dubai | DIGI-TEC';
  const description = isArabic
    ? 'تصفّح صفحات علامات السيارات لدى ورشة ديجي-تك المستقلة في القوز، دبي. راجع الصيانة والتشخيص والإصلاح المتاح حسب طراز السيارة وتجهيزاتها.'
    : 'Find your car brand at DIGI-TEC, an independent multi-brand workshop in Al Quoz, Dubai. Review maintenance, diagnostics and repair enquiries by model.';
  const jsonLd = pageGraph([
      buildWebPage({
        url,
        name: title,
        description,
        type: 'CollectionPage',
        breadcrumbId: `${url}#breadcrumb`,
        mainEntityId: `${url}#brandlist`,
      }),
      buildBreadcrumb(url, [
        { name: isArabic ? 'الرئيسية' : 'Home', url: `https://digitecme.com${isArabic ? '/ar' : '/'}` },
        { name: isArabic ? 'العلامات' : 'Brands', url },
      ]),
      {
        '@type': 'ItemList',
        '@id': `${url}#brandlist`,
        name: isArabic ? 'علامات السيارات التي يخدمها مركز ديجي-تك' : 'Car brands serviced by DIGI-TEC Performance Center',
        numberOfItems: directoryBrands.length,
        itemListElement: directoryBrands.map((brand, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: isArabic ? `خدمة ${brandDirectoryName(brand, language)} في دبي` : `${brand.name} Service Dubai`,
          url: `https://digitecme.com${isArabic ? '/ar' : ''}/brands/${brand.slug}`,
        })),
      },
  ]);

  useSeo({
    title,
    description,
    canonical: url,
    jsonLd,
  });

  return (
    <div className="site-page min-h-screen bg-black text-off-white">
      <Header />
      <PageIntro
        eyebrow={isArabic ? 'القوز الصناعية 3' : 'Al Quoz Industrial Area 3'}
        title={isArabic ? 'صيانة وإصلاح السيارات حسب العلامة في دبي' : 'Car Brands We Service and Repair in Dubai'}
        description={isArabic
          ? 'ديجي-تك ورشة مستقلة متعددة العلامات في القوز الصناعية 3. اختر علامة سيارتك لمعرفة الفحوص المتاحة وما يحتاج إلى تأكيد حسب الطراز.'
          : 'DIGI-TEC is an independent multi-brand workshop in Al Quoz Industrial Area 3. Choose your vehicle brand to see what you can enquire about and which checks depend on the model.'}
      />
      <AnswerBlock
        showKicker={false}
        question={isArabic ? 'ما العلامات التي يخدمها ديجي-تك في دبي؟' : 'Which car brands does Digi-Tec service in Dubai?'}
        answer={isArabic
          ? 'تشمل الصفحات علامات أوروبية وأمريكية وآسيوية وفئات لها صفحات مستقلة مثل ديفندر وكورفيت. أرسل رقم الهيكل والطراز والسنة والعطل لنتأكد من الفحص والأدوات المناسبة قبل الحجز.'
          : 'The directory includes European, American and Asian brands and vehicle families such as Defender and Corvette. Send the VIN, model, year and concern so the team can confirm inspection scope and tooling before booking.'}
      />

      <div data-brand-optimization="true" className="mx-auto max-w-[90rem] space-y-10 px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        {groups.map(group => (
          <section key={group.id} aria-labelledby={`brands-${group.id}`}>
            <h2 id={`brands-${group.id}`} className="mb-4 text-xl font-semibold sm:text-2xl">{group[language]}</h2>
            <div className="grid grid-cols-1 border-t border-white/[0.1] min-[420px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {group.entries.map((brand) => (
              <Link
                key={brand.slug}
                to={`/brands/${brand.slug}`}
                className="group flex min-h-32 items-center gap-4 border-b border-white/[0.1] px-2 py-5 transition-colors hover:bg-white/[0.025] sm:min-h-36 sm:px-5"
                aria-label={isArabic ? `صيانة وإصلاح ${brandDirectoryName(brand, language)} في دبي` : `${brand.name} service and repair in Dubai`}
              >
                <div className="flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden bg-white/[0.94] p-2 sm:h-14 sm:w-20">
                  {brand.logo ? (
                    <img
                      src={brand.name === 'ROX' ? '/brand-logos/rox-card.png' : brand.logo}
                      alt={isArabic ? `شعار ${brandDirectoryName(brand, language)}` : `${brand.name} logo`}
                      className="h-full w-full object-contain"
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-lg font-semibold text-burnt-orange">{brand.name.charAt(0)}</span>
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="break-words text-sm font-semibold leading-tight tracking-[-0.01em] transition-colors group-hover:text-burnt-orange sm:text-base"><bdi>{brandDirectoryName(brand, language)}</bdi></h3>
                  {familyDescriptions[brand.name] && (
                    <p className="mt-1.5 text-xs leading-relaxed text-white/62">{familyDescriptions[brand.name][language]}</p>
                  )}
                </div>
              </Link>
            ))}
            </div>
          </section>
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default Brands;
