import React from 'react';
import { electronicsServices } from '@/data/electronicsServices';
import { useParams, Navigate } from 'react-router-dom';
import { ServiceOptimizationContent, useOptimizedServiceSeo } from '@/components/ServiceOptimizationContent';
import { ServiceEditorialBoundary, type ServiceEditorialProps } from '@/components/ServiceEditorialBoundary';
import Header from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FinalCTA } from '@/components/FinalCTA';
import { getServiceBySlug, allServices } from '@/data/services';
import { brands } from '@/data/brands';
import { ChevronRight, Check, MessageCircle, Phone } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import {
  buildBreadcrumb,
  buildFAQ,
  buildService,
  buildWebPage,
  detectBrand,
  pageGraph,
} from '@/lib/schema';
import { LocalizedLink as Link } from '@/components/LocalizedLink';
import { useLocale } from '@/i18n/use-locale';
import { refineArabicProtectionService } from '@/i18n/ar-protection-services';
import { localizeServiceToArabic } from '@/i18n/ar-services';
import { refineGenericArabicService } from '@/i18n/ar-generic-services';
import PpfQuoteForm from '@/components/PpfQuoteForm';
import { DiagnosticAcEnquiryPanel } from '@/components/DiagnosticAcEnquiryPanel';
import { diagnosticAcMessage, getGeneralDiagnosticAcMode, refineDiagnosticAcGeneral } from '@/data/diagnosticsAcGeneralContent';
import { EcuElectronicsEnquiryPanel } from '@/components/EcuElectronicsEnquiryPanel';
import { getEcuElectronicsContent } from '@/data/ecuElectronicsContent';

// Map every legacy slug directly to its new slug (single-hop redirects, no chains).
// Also handles previously-indexed Google URLs.
const OLD_TO_NEW_SLUG: Record<string, string> = {
  // Original slugs → new H1-derived slugs
  'mercedes-repair': 'mercedes-repair-dubai',
  'mechanical-repair': 'mechanical-repair-dubai',
  'transmission-services': 'transmission-repair-dubai',
  'suspension-repair': 'suspension-repair-dubai',
  'steering-repair': 'steering-repair-dubai',
  'brake-system-repairs': 'brake-repair-dubai',
  'routine-maintenance': 'car-service-dubai',
  'oil-change-service': 'oil-change-dubai',
  'tire-repair': 'tire-repair-dubai',
  'battery-changes': 'battery-replacement-dubai',
  'exhaust-repair': 'exhaust-repair-dubai',
  'car-programming-diagnostic': 'car-diagnostics-dubai',
  'electrical-system-repairs': 'auto-electrical-repair-dubai',
  'fuel-system-repair': 'fuel-system-repair-dubai',
  'ac-repair-maintenance': 'car-ac-repair-dubai',
  'car-body-repair': 'car-body-repair-dubai',
  'car-paint-protection': 'paint-protection-dubai',
  // Legacy Google-indexed slugs → new slugs (flattened to one hop)
  'engine-diagnostics-dubai': 'car-diagnostics-dubai',
};

// External redirects (off /services/*)
const EXTERNAL_REDIRECTS: Record<string, string> = {
  'performance-tuning-dubai': '/tuning',
};

interface ServicePageProps {
  slugOverride?: string;
  canonicalPath?: string;
  brandPath?: string;
}

const ServicePageContent: React.FC<ServicePageProps & ServiceEditorialProps> = ({ slugOverride, canonicalPath, brandPath, optimization }) => {
  const { isArabic, localizedPath } = useLocale();
  const { slug: routeSlug } = useParams<{ slug: string }>();
  const slug = slugOverride ?? routeSlug;

  const externalRedirect = slug ? EXTERNAL_REDIRECTS[slug] : undefined;
  const newSlug = slug ? OLD_TO_NEW_SLUG[slug] : undefined;
  const isElectronics = electronicsServices.some(item => item.slug === slug);
  const isProtectionService = !brandPath && ['paint-protection-dubai', 'paint-protection-film', 'ceramic-coating'].includes(slug ?? '');
  const sourceService = slug && !newSlug && !externalRedirect && !(isArabic && isElectronics) ? getServiceBySlug(slug) : undefined;
  const existingService = sourceService && isArabic ? (brandPath ? localizeServiceToArabic(sourceService) : refineArabicProtectionService(refineGenericArabicService(localizeServiceToArabic(sourceService))))
    : sourceService && !brandPath && sourceService.pageTitle ? { ...sourceService, title: sourceService.pageTitle } : sourceService;
  const diagnosticAcMode = !brandPath ? getGeneralDiagnosticAcMode(slug) : undefined;
  const service = existingService && diagnosticAcMode ? refineDiagnosticAcGeneral(existingService, isArabic) : existingService;
  const servicePath = service ? canonicalPath ?? `/services/${service.slug}` : undefined;
  const url = servicePath
    ? `https://digitecme.com${isArabic ? '/ar' : ''}${servicePath}`
    : undefined;
  const ecuElectronicsContent = getEcuElectronicsContent(servicePath?.replace(/^\/ar(?=\/)/, '') ?? '', isArabic);

  // Build the per-page JSON-LD @graph. Sitewide Organization / Business / WebSite
  // are declared in index.html; here we only add page-scoped entities and reference
  // the sitewide ones by @id.
  const serviceJsonLd = React.useMemo(() => {
    if (!service || !url) return undefined;
    const schemaDescription = diagnosticAcMode ? service.metaDescription ?? service.intro : isProtectionService ? service.intro : isArabic
      ? `${service.title} لدى مركز ديجي-تك بيرفورمانس في القوز، دبي. تواصل مع الورشة لترتيب الفحص أو الخدمة المناسبة.`
      : `${service.title} at Digi-Tec Performance Center in Al Quoz, Dubai. Contact the workshop to arrange the appropriate inspection or service.`;
    const breadcrumb = buildBreadcrumb(url, [
      { name: isArabic ? 'الرئيسية' : 'Home', url: isArabic ? 'https://digitecme.com/ar' : 'https://digitecme.com/' },
      { name: brandPath ? 'Mercedes-Benz' : isArabic ? 'الخدمات' : 'Services', url: `https://digitecme.com${isArabic ? '/ar' : ''}${brandPath ?? '/services'}` },
      { name: service.title, url },
    ]);
    const webPage = buildWebPage({
      url,
      name: service.metaTitle || `${service.title} | DIGI-TEC`,
      description: schemaDescription,
      breadcrumbId: `${url}#breadcrumb`,
      primaryImage: typeof service.image === 'string' ? service.image : undefined,
      mainEntityId: `${url}#service`,
    });
    const brand = detectBrand(service.slug, service.seoKeyword);
    // For the flagship Mercedes Repair page, expose the full offer catalog Google
    // uses to render service sub-links; other pages get a lean Service entity.
    const isMercedesRepair = service.slug === 'mercedes-repair-dubai';
    const svc = buildService({
      url,
      name: service.title,
      serviceType: service.seoKeyword,
      description: schemaDescription,
      image: typeof service.image === 'string' ? service.image : undefined,
      brand,
      ...(isMercedesRepair
        ? {
            offers: isArabic ? [
              'إصلاح محرك مرسيدس', 'إصلاح ناقل حركة مرسيدس', 'برمجة مرسيدس', 'إصلاح تعليق مرسيدس', 'إصلاح فرامل مرسيدس', 'إصلاح تكييف مرسيدس', 'تغيير زيت مرسيدس',
            ] : [
              'Mercedes Engine Repair',
              'Mercedes Transmission Repair',
              'Mercedes ECU Programming',
              'Mercedes ECU Remapping',
              'Mercedes Suspension Repair',
              'Mercedes Brake Repair',
              'Mercedes Air Conditioning Repair',
              'Mercedes Oil Service',
            ],
          }
        : {}),
    });
    const faq = !isElectronics && service.faqs && service.faqs.length > 0 ? buildFAQ(url, service.faqs) : null;
    return pageGraph([webPage, breadcrumb, svc, ...(faq ? [faq] : [])]);
  }, [service, brandPath, isArabic, isElectronics, isProtectionService, diagnosticAcMode, url]);

  useOptimizedServiceSeo({
    title: service?.metaTitle || (service ? `${service.seoKeyword} | DIGI-TEC Performance Center` : 'Service Not Found | DIGI-TEC'),
    description: service?.metaDescription || (service ? `${service.intro.slice(0, 155)}…` : ''),
    canonical: url,
    hasArabicVersion: !isElectronics,
    ogImage: isElectronics && service ? `https://digitecme.com${service.image}` : undefined,
    ogImageAlt: service?.imageAlt,
    noindex: !service && !newSlug && !externalRedirect,
    jsonLd: serviceJsonLd,
  }, optimization);

  if (externalRedirect) {
    return <Navigate to={localizedPath(externalRedirect)} replace />;
  }

  if (newSlug) {
    return <Navigate to={localizedPath(`/services/${newSlug}`)} replace />;
  }

  if (!service) {
    return (
      <div className="min-h-screen bg-black text-off-white">
        <Header />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">{isArabic ? 'الخدمة غير موجودة' : 'Service Not Found'}</h1>
            <Link to="/services" className="text-burnt-orange hover:underline">
              {isArabic ? 'العودة إلى الخدمات ←' : '← Back to Services'}
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const isMercedes = service.slug.startsWith('mercedes-');
  const protectionImage = isProtectionService ? (service.slug === 'ceramic-coating'
    ? { srcSet: '/images/ceramic-coating/black-mercedes-finish-640.webp 640w, /images/ceramic-coating/black-mercedes-finish-1024.webp 1024w', width: 1024, height: 1536 }
    : { srcSet: '/images/ppf/film-application-640.webp 640w, /images/ppf/film-application-1200.webp 1200w', width: 1200, height: 1200 }) : undefined;
  const enquiryLabel = isArabic ? (isProtectionService || diagnosticAcMode ? service.ctaLabel ?? 'اطلب عرض سعر لسيارتك' : 'ناقش الخدمة عبر واتساب') : service.ctaLabel;
  const enquiryHref = `https://wa.me/97143402223?text=${encodeURIComponent(diagnosticAcMode ? diagnosticAcMessage(diagnosticAcMode, isArabic) : isArabic ? `مرحباً ديجي-تك، أود مناقشة ${service.title}.` : `Hi DIGI-TEC, I would like to discuss ${service.title}. Model/year: Mileage: Concern: Preferred appointment:`)}`;
  const related = allServices
    .filter((s) => s.category === sourceService?.category && s.slug !== service.slug)
    .filter((s) => (isMercedes ? s.slug.startsWith('mercedes-') : !s.slug.startsWith('mercedes-')))
    .slice(0, 3);

  return (
    <div className={`site-page ${isProtectionService ? 'protection-service-page ' : ''}min-h-screen bg-black text-off-white`}>
      <Header hasArabicVersion={!isElectronics} />

      {/* Hero */}
      <main>
      <section className={`theme-dark-section ${isProtectionService ? 'protection-service-hero ' : ''}relative flex min-h-[56vh] items-end overflow-hidden border-b border-white/[0.08] pb-14 pt-32 sm:min-h-[62vh] sm:pb-20 sm:pt-36`}>
        <div className="absolute inset-0">
          <img
            src={service.image}
            srcSet={protectionImage?.srcSet ?? (isElectronics ? '/images/paint-correction/workshop-floor-540.webp 540w, /images/paint-correction/workshop-floor-960.webp 960w' : undefined)}
            sizes={isElectronics || isProtectionService ? '100vw' : undefined}
            width={protectionImage?.width ?? (isElectronics ? 960 : undefined)}
            height={protectionImage?.height ?? (isElectronics ? 1280 : undefined)}
            alt={service.imageAlt ?? service.title}
            fetchPriority="high"
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src =
                'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&h=600&fit=crop';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101113] via-black/65 to-black/20" />
        </div>
        <div className="relative z-10 mx-auto w-full max-w-[90rem] px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-white/48 sm:text-sm">
            <Link to="/" className="hover:text-burnt-orange transition-colors">{isArabic ? 'الرئيسية' : 'Home'}</Link>
            <ChevronRight className={`w-4 h-4 ${isArabic ? 'rotate-180' : ''}`} />
            <Link to={brandPath ?? '/services'} className="hover:text-burnt-orange transition-colors">{brandPath ? 'Mercedes-Benz' : isArabic ? 'الخدمات' : 'Services'}</Link>
            <ChevronRight className={`w-4 h-4 ${isArabic ? 'rotate-180' : ''}`} />
            <span className="text-burnt-orange">{service.title}</span>
          </nav>
          <span className="home-kicker mb-4 block">
            {service.category}
          </span>
          <h1 className="mb-5 max-w-4xl text-[clamp(2.75rem,5vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
            {optimization?.heading ?? service.title}
          </h1>
          <p className="max-w-2xl text-base leading-7 text-white/64 sm:text-lg">
            {service.description}
          </p>
          {(service.ctaLabel || isProtectionService) && <div className="mt-7 flex flex-col flex-wrap gap-3 sm:flex-row">
            <a href={enquiryHref} data-cta-placement="hero" target="_blank" rel="noopener noreferrer" className="btn-primary"><MessageCircle className="h-5 w-5 shrink-0" />{enquiryLabel}</a>
            <a href="tel:+97143402223" data-cta-placement="hero" className="btn-secondary"><Phone className="h-5 w-5 shrink-0" />{isArabic ? 'اتصل بالورشة' : 'Call the Al Quoz workshop'}</a>
          </div>}
        </div>
      </section>

      {/* Content */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="md:col-span-2 space-y-12">
              {/* Intro */}
              <div id={service.slug === 'paint-protection-dubai' ? 'paint-correction' : undefined}>
                <h2 className="text-2xl sm:text-3xl font-bold mb-5">{isArabic ? 'نظرة عامة' : 'Overview'}</h2>
                <p className="text-gray-300 leading-relaxed text-lg">{service.intro}</p>
                {!isArabic && service.relatedServiceLinks && <nav className="mt-5 flex flex-wrap gap-x-6 gap-y-3" aria-label="Related inspection and service options">
                  {service.relatedServiceLinks.map(link => <Link key={link.path} to={link.path} className="text-base text-burnt-orange underline">{link.label}</Link>)}
                </nav>}
                {isArabic && ['paint-protection-dubai', 'paint-protection-film', 'ceramic-coating'].includes(service.slug) && (
                  <p className="mt-5 text-gray-300 leading-relaxed text-lg">
                    قارن <Link to="/services/paint-protection-dubai" className="text-burnt-orange underline">خيارات حماية الطلاء</Link>،
                    وراجع <Link to="/services/paint-protection-film" className="text-burnt-orange underline">تغطية أفلام PPF</Link> أو
                    <Link to="/services/ceramic-coating" className="text-burnt-orange underline"> معالجة السيراميك والعناية</Link>.
                    يساعد <Link to="/blog/ceramic-coating-vs-ppf-dubai" className="text-burnt-orange underline">دليل المقارنة</Link> في اختيار الهدف؛
                    أما فقدان الطلاء أو الضرر العميق فيحتاج إلى <Link to="/services/car-body-repair-dubai" className="text-burnt-orange underline">تقييم إصلاح الهيكل والدهان</Link>.
                  </p>
                )}
                {!isArabic && service.slug === 'paint-protection-dubai' && (
                  <p className="mt-5 text-gray-300 leading-relaxed text-lg"><Link to="/services/car-polishing-dubai" className="text-burnt-orange underline">Car polishing and paint correction</Link> address existing surface defects before protection is selected. For a physical barrier against road debris, explore <Link to="/services/paint-protection-film" className="text-burnt-orange underline">PPF coverage and installation in Dubai</Link>. For water behaviour and finish maintenance, see our <Link to="/services/ceramic-coating" className="text-burnt-orange underline">ceramic coating service</Link>. Preparation and product compatibility are assessed for your car.</p>
                )}
                {!isArabic && service.slug === 'car-body-repair-dubai' && (
                  <p className="mt-5 text-gray-300 leading-relaxed text-lg">For shallow surface marks, <Link to="/services/car-polishing-dubai#paint-scratches" className="text-burnt-orange underline">assess whether polishing can improve the scratch</Link>. Deeper damage, missing paint and dents need a different repair approach.</p>
                )}
                {!isArabic && service.slug === 'ceramic-coating' && (
                  <p className="mt-5 text-gray-300 leading-relaxed text-lg">Looking for a physical barrier against stone chips? Compare <Link to="/services/paint-protection-film#ppf-comparison" className="text-burnt-orange underline">paint protection film with ceramic coating</Link> and review full-body or selected-panel film coverage. A compatible coating can complement suitable PPF.</p>
                )}
              </div>

              {/* Why It Matters */}
              <ServiceOptimizationContent copy={optimization} />
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-5">{isArabic ? 'لماذا هذه الخدمة مهمة؟' : 'Why It Matters'}</h2>
                <p className="text-gray-300 leading-relaxed text-lg">{service.whyImportant}</p>
              </div>

              {/* Models We Service (optional) */}
              {service.modelsSection && (
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-5">{service.modelsSection.heading}</h2>
                  <p className="text-gray-300 leading-relaxed text-lg mb-4">{service.modelsSection.intro}</p>
                  <ul className="space-y-3 mb-4">
                    {service.modelsSection.models.map((model, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300 text-lg">
                        <Check className="w-5 h-5 text-burnt-orange mt-1 shrink-0" />
                        {model}
                      </li>
                    ))}
                  </ul>
                  <p className="text-gray-300 leading-relaxed text-lg">{service.modelsSection.outro}</p>
                </div>
              )}

              {/* Why Choose Digi-Tec */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-5">{isArabic ? 'لماذا تختار ديجي-تك؟' : 'Why Choose Digi-Tec'}</h2>
                <p className="text-gray-300 leading-relaxed text-lg">{service.whyChoose}</p>
              </div>

              {/* Services Intro (optional) */}
              {service.servicesIntro && (
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-5">{service.servicesIntro.heading}</h2>
                  <p className="text-gray-300 leading-relaxed text-lg">{service.servicesIntro.text}</p>
                </div>
              )}

              {/* What's Included */}
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-5">{isArabic ? 'ماذا تشمل الخدمة؟' : "What's Included"}</h2>
                <ul className="space-y-3">
                  {service.includes.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300 text-lg">
                      <Check className="w-5 h-5 text-burnt-orange mt-1 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Extra Sections (optional) */}
              {diagnosticAcMode && <DiagnosticAcEnquiryPanel mode={diagnosticAcMode} isArabic={isArabic} whatsappHref={enquiryHref} />}
              {!diagnosticAcMode && !isArabic && service.quoteGuidance && <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
                <h2 className="mb-4 text-2xl font-bold">Discuss the inspection and quote</h2>
                <p className="mb-6 text-base leading-8 text-gray-300">{service.quoteGuidance}</p>
                <a href={enquiryHref} data-cta-placement="service_scope" target="_blank" rel="noopener noreferrer" className="btn-primary"><MessageCircle className="h-5 w-5 shrink-0" />{enquiryLabel}</a>
              </div>}
              {service.extraSections?.map((section, i) => (
                <div key={i}>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-5">{section.heading}</h2>
                  {section.text && <p className="text-gray-300 leading-relaxed text-lg mb-4">{section.text}</p>}
                  {section.items && (
                    <ul className="space-y-3">
                      {section.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3 text-gray-300 text-lg">
                          <Check className="w-5 h-5 text-burnt-orange mt-1 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {/* FAQs (optional) */}
              {service.faqs && service.faqs.length > 0 && (
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold mb-5">
                    {isArabic ? 'الأسئلة الشائعة' : service.slug === 'oil-change-dubai'
                      ? 'Oil Change FAQs'
                      : service.slug === 'car-service-dubai'
                      ? 'Car Service FAQs'
                      : 'Frequently Asked Questions'}
                  </h2>
                  <Accordion type="single" collapsible className="space-y-3">
                    {service.faqs.map((faq, i) => (
                      <AccordionItem
                        key={i}
                        value={`faq-${i}`}
                        className="bg-white/[0.03] border border-white/10 rounded-2xl px-5 sm:px-6 data-[state=open]:border-burnt-orange/40"
                      >
                        <AccordionTrigger className="text-left text-base sm:text-lg font-semibold hover:no-underline py-4">
                          {faq.question}
                        </AccordionTrigger>
                        <AccordionContent forceMount className="text-gray-300 text-base leading-relaxed pb-5">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              )}

              {/* Local Intent */}
              <div className="card-premium rounded-2xl p-6 sm:p-8">
                <p className="text-gray-300 leading-relaxed text-lg italic">{service.localIntent}</p>
                {ecuElectronicsContent && <div className="mt-7"><EcuElectronicsEnquiryPanel content={ecuElectronicsContent} isArabic={isArabic} /></div>}
              </div>

              {/* Related Blog: Battery */}
              {service.slug === 'battery-replacement-dubai' && (
                <div className="bg-gradient-to-br from-burnt-orange/10 to-charcoal/40 border border-burnt-orange/30 rounded-2xl p-6 sm:p-8">
                  <span className="text-burnt-orange text-xs font-bold uppercase tracking-widest mb-3 block">
                    {isArabic ? 'اعرف المزيد' : 'Learn More'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                    {isArabic ? 'هل تريد معرفة المزيد عن بطارية سيارتك؟' : 'Want to understand more about your car battery?'}
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg mb-5">
                    {isArabic ? 'اطّلع على دليلنا حول تأثير حرارة دبي في البطارية وعلامات الضعف والأسئلة الشائعة عن الاستبدال.' : "Check out our in-depth guide on why batteries fail in Dubai's heat, warning signs to watch for, and answers to the most common replacement questions."}
                  </p>
                  <Link
                    to="/blog/car-battery-replacement-dubai"
                    className="inline-flex items-center gap-2 bg-burnt-orange hover:bg-burnt-orange/90 text-black font-bold py-3 px-6 rounded-xl transition-all duration-300"
                  >
                    {isArabic ? 'اقرأ دليل البطارية' : 'Read the Battery Guide'}
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              )}

              {/* Related Blog: Brakes */}
              {service.slug === 'brake-repair-dubai' && (
                <div className="bg-gradient-to-br from-burnt-orange/10 to-charcoal/40 border border-burnt-orange/30 rounded-2xl p-6 sm:p-8">
                  <span className="text-burnt-orange text-xs font-bold uppercase tracking-widest mb-3 block">
                    {isArabic ? 'اعرف المزيد' : 'Learn More'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                    {isArabic ? 'هل تريد معرفة المزيد عن فرامل سيارتك؟' : 'Want to understand more about your brakes?'}
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg mb-5">
                    {isArabic ? 'اقرأ دليلنا عن أسباب تآكل الفرامل في دبي وعلامات التحذير وأهم أسئلة الإصلاح.' : 'Check out our in-depth guide on why brakes wear faster in Dubai, the warning signs to watch for, and answers to the most common brake repair questions.'}
                  </p>
                  <Link
                    to="/blog/brake-repair-dubai"
                    className="inline-flex items-center gap-2 bg-burnt-orange hover:bg-burnt-orange/90 text-black font-bold py-3 px-6 rounded-xl transition-all duration-300"
                  >
                    {isArabic ? 'اقرأ دليل الفرامل' : 'Read the Brake Guide'}
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              )}

              {/* Related Blog: Mercedes */}
              {service.slug === 'mercedes-repair-dubai' && (
                <div className="bg-gradient-to-br from-burnt-orange/10 to-charcoal/40 border border-burnt-orange/30 rounded-2xl p-6 sm:p-8">
                  <span className="text-burnt-orange text-xs font-bold uppercase tracking-widest mb-3 block">
                    {isArabic ? 'اعرف المزيد' : 'Learn More'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                    {isArabic ? 'هل تريد دليل مالك مرسيدس في دبي؟' : 'Want the complete Mercedes owner guide for Dubai?'}
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg mb-5">
                    {isArabic ? 'اقرأ دليل مرسيدس الذي يغطي الأعطال الشائعة وأنظمة AIRMATIC وAMG وعلامات التحذير واختيار الورشة المتخصصة.' : 'Read our 2026 Mercedes repair guide covering common UAE issues, AIRMATIC and AMG specifics, warning signs, and how to choose the right specialist workshop.'}
                  </p>
                  <Link
                    to="/blog/mercedes-repair-dubai-complete-guide"
                    className="inline-flex items-center gap-2 bg-burnt-orange hover:bg-burnt-orange/90 text-black font-bold py-3 px-6 rounded-xl transition-all duration-300"
                  >
                    {isArabic ? 'اقرأ دليل مرسيدس' : 'Read the Mercedes Guide'}
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              )}

              {/* Related Blog: Car AC */}
              {service.slug === 'car-ac-repair-dubai' && (
                <div className="bg-gradient-to-br from-burnt-orange/10 to-charcoal/40 border border-burnt-orange/30 rounded-2xl p-6 sm:p-8">
                  <span className="text-burnt-orange text-xs font-bold uppercase tracking-widest mb-3 block">
                    {isArabic ? 'اعرف المزيد' : 'Learn More'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                    {isArabic ? 'لماذا يتوقف تكييف السيارة عن التبريد في دبي؟' : 'Why does your car AC stop cooling in Dubai?'}
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg mb-5">
                    {isArabic ? 'اقرأ دليلنا عن تأثير حرارة دبي في التكييف وأعطال الضاغط وغاز التبريد والحلول طويلة المدى.' : "Read our specialist guide on why AC systems fail in Dubai's heat, the most common compressor and refrigerant issues, and what actually fixes them long term."}
                  </p>
                  <Link
                    to="/blog/car-ac-repair-dubai"
                    className="inline-flex items-center gap-2 bg-burnt-orange hover:bg-burnt-orange/90 text-black font-bold py-3 px-6 rounded-xl transition-all duration-300"
                  >
                    {isArabic ? 'اقرأ دليل إصلاح التكييف' : 'Read the AC Repair Guide'}
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              )}

              {/* ROX 01 soft-close page — a focused internal path for ROX owners */}
              {service.slug === 'soft-close-door-repair-dubai' && (
                <div className="bg-gradient-to-br from-burnt-orange/10 to-charcoal/40 border border-burnt-orange/30 rounded-2xl p-6 sm:p-8">
                  <span className="text-burnt-orange text-xs font-bold uppercase tracking-widest mb-3 block">
                    {isArabic ? 'خدمة ROX 01 المتخصصة' : 'ROX 01 Specialist Service'}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                    {isArabic ? 'هل تحتاج إلى تركيب الإغلاق الناعم لسيارة ROX 01؟' : 'Need ROX 01 soft close installation in Dubai?'}
                  </h3>
                  <p className="text-gray-300 leading-relaxed text-lg mb-5">
                    {isArabic ? 'تعرّف على خدمة ROX 01 المخصصة لتركيب الإغلاق الناعم وفحص التوافق وإصلاح الأقفال والأسلاك في ورشتنا بالقوز.' : 'Explore our dedicated ROX 01 page for soft close installation, compatibility checks, latch diagnosis and comfort-system repair at our Al Quoz workshop.'}
                  </p>
                  <Link
                    to="/brands/rox-service-dubai/soft-close-door-installation"
                    className="inline-flex items-center gap-2 bg-burnt-orange hover:bg-burnt-orange/90 text-black font-bold py-3 px-6 rounded-xl transition-all duration-300"
                  >
                    {isArabic ? 'استكشف خدمة ROX 01' : 'Explore ROX 01 Soft Close Service'}
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="card-premium rounded-2xl p-6 sticky top-24">
                <h3 className="text-lg font-bold mb-4 text-burnt-orange">{isArabic ? 'لماذا تختارنا؟' : 'Why Choose Us'}</h3>
                <ul className="space-y-3 text-gray-300 text-sm mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-burnt-orange mt-1">✓</span>
                    {isProtectionService ? (isArabic ? 'تحديد المنتج والتحضير والأسطح المشمولة' : 'Product, preparation and covered surfaces agreed') : (isArabic ? 'توضيح القطع والسوائل المقترحة قبل الموافقة' : 'Proposed parts and fluids explained before approval')}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-burnt-orange mt-1">✓</span>
                    {isProtectionService ? (isArabic ? 'تقييم حالة الطلاء والإصلاحات السابقة' : 'Paint condition and previous repairs assessed') : (isArabic ? 'فحص وتشخيص يناسب السيارة' : 'Vehicle-specific inspection and diagnostics')}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-burnt-orange mt-1">✓</span>
                    {isArabic ? 'شرح نطاق العمل والتكلفة قبل البدء' : 'Scope and pricing explained before work begins'}
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-burnt-orange mt-1">✓</span>
                    {isArabic ? 'نخدم دبي منذ عام 2002' : 'Serving Dubai since 2002'}
                  </li>
                </ul>

                <div className="space-y-3">
                  <a
                    href={enquiryHref}
                    data-cta-placement="service_details"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-burnt-orange hover:bg-[#ff7d4d] text-black font-bold text-sm uppercase tracking-[0.12em] py-3.5 rounded-lg transition-colors duration-300"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {isArabic ? 'راسلنا عبر واتساب' : 'WhatsApp Us'}
                  </a>
                  <a
                    href="tel:+97143402223"
                    data-cta-placement="service_details"
                    className="flex items-center justify-center gap-2 w-full border border-white/20 text-off-white hover:border-burnt-orange/70 hover:text-burnt-orange font-bold text-sm uppercase tracking-[0.12em] py-3.5 rounded-lg transition-all duration-300"
                  >
                    <Phone className="w-5 h-5" />
                    {isArabic ? 'اتصل الآن' : 'Call Now'}
                  </a>
                  <p className="text-[11px] text-gray-500 text-center leading-snug pt-1">
                    {isArabic ? 'تواصل معنا لمناقشة سيارتك وطلب موعد' : 'Contact us to discuss your vehicle and request an appointment'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {related.length > 0 && (
        <section className="py-16 border-t border-gray-800/50">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8">{isArabic ? 'خدمات ذات صلة' : 'Related Services'}</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              {related.map((sourceRelated) => {
                const localizedRelated = isArabic ? localizeServiceToArabic(sourceRelated) : sourceRelated;
                const s = isArabic && ['paint-protection-dubai', 'paint-protection-film', 'ceramic-coating'].includes(service.slug) ? refineArabicProtectionService(localizedRelated) : localizedRelated;
                return (
                <Link
                  key={s.slug}
                  to={`/services/${s.slug}`}
                  className="card-premium group rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      width={service.slug === 'paint-protection-film' ? 400 : undefined}
                      height={service.slug === 'paint-protection-film' ? 300 : undefined}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.currentTarget.src =
                          'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=400&h=300&fit=crop';
                      }}
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg group-hover:text-burnt-orange transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-gray-400 text-sm mt-2">{s.description}</p>
                  </div>
                </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {optimization ? (
        <nav className="mx-auto max-w-6xl px-5 py-8 sm:px-8" aria-label={isArabic ? 'دليل علامات السيارات' : 'Vehicle brand directory'}>
          <Link to="/brands" className="text-burnt-orange underline">
            {isArabic ? 'تصفح دليل علامات السيارات' : 'Browse the vehicle brand directory'}
          </Link>
        </nav>
      ) : <section className="py-14 border-t border-gray-800/50 bg-gradient-to-br from-charcoal/30 to-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">
              {isArabic ? <>متخصصون في العلامات بمدينة <span className="text-burnt-orange">دبي</span></> : <>Brand Specialists in <span className="text-burnt-orange">Dubai</span></>}
            </h2>
            <p className="text-gray-400 text-sm sm:text-base">
              {isArabic ? (['paint-protection-dubai', 'paint-protection-film', 'ceramic-coating'].includes(service.slug) ? 'استعرض صفحات العلامات، وأكد ملاءمة المنتج والسطح ونطاق العمل للسيارة المعنية قبل الحجز.' : 'استعرض صفحات العلامات. نؤكد نطاق الإصلاح أو الترقية حسب السيارة وتجهيزاتها قبل الحجز.') : 'Explore our brand service pages. Coverage for a particular repair or upgrade is confirmed for the exact vehicle and fitted equipment.'}
            </p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {brands.map((b) => (
              <Link
                key={b.slug}
                to={`/brands/${b.slug}`}
                aria-label={`${b.name} service Dubai`}
                className="group flex flex-col items-center gap-2 p-3 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-burnt-orange/40 rounded-2xl transition-all duration-300"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 p-1.5 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <img src={b.logo} alt={`${b.name} service Dubai`} width={service.slug === 'paint-protection-film' ? 56 : undefined} height={service.slug === 'paint-protection-film' ? 56 : undefined} loading="lazy" className="w-full h-full object-contain" />
                </div>
                <span className="text-[11px] sm:text-xs text-gray-300 group-hover:text-burnt-orange text-center font-medium leading-tight">
                  {isArabic ? `خدمة ${b.name}` : `${b.name} Service`}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>}

      {isArabic && !brandPath && service.slug === 'paint-protection-film' && (
        <section id="ppf-quote" className="mx-auto max-w-5xl px-5 py-16 sm:px-8" aria-labelledby="ppf-quote-heading">
          <h2 id="ppf-quote-heading" className="mb-5 text-2xl font-bold sm:text-3xl">اطلب عرض سعر لأفلام حماية الطلاء</h2>
          <p className="mb-8 leading-8 text-gray-300">شارك بيانات السيارة والتغطية المطلوبة ووسيلة التواصل المفضلة. اختر «غير متأكد» للمساعدة في تحديد التغطية. راجع الطلب وأرسله في واتساب؛ تُؤكّد التغطية والتحضير والمنتج في عرض السعر.</p>
          <PpfQuoteForm />
        </section>
      )}
      <FinalCTA title={service.ctaLabel ? service.title : undefined} label={enquiryLabel} href={enquiryHref} />
      </main>
      <Footer />
    </div>
  );
};

export default function ServicePage(props: ServicePageProps) {
  const { slug } = useParams<{ slug: string }>();
  return (
    <ServiceEditorialBoundary id={props.brandPath ? undefined : props.slugOverride ?? slug}>
      {optimization => <ServicePageContent {...props} optimization={optimization} />}
    </ServiceEditorialBoundary>
  );
}
