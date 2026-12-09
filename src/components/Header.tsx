import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { arabicPathForEnglishPath, englishPathForArabicPath, LOCALE_STORAGE_KEY, localeMessages } from '@/i18n/locale';
import { isEnglishMercedesModelPath } from '@/i18n/mercedes-language';

type MenuItem = { name: string; href: string };

const primaryLinks: MenuItem[] = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Brands', href: '/brands' },
  { name: 'GAD', href: '/tuning' },
  { name: 'VRX', href: '/vrx' },
  { name: 'Blog', href: '/blog' },
  { name: 'FAQ', href: '/faq' },
];

const whatsappHref = `https://wa.me/97143402223?text=${encodeURIComponent(
  'Hi DIGI-TEC, I would like to get in touch about my vehicle.',
)}`;

const THEME_STORAGE_KEY = 'digitec-color-theme';

type HeaderProps = {
  overlay?: boolean;
  hasArabicVersion?: boolean;
};

const Header = ({ overlay = false, hasArabicVersion = true }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  // Match the prerendered header on the first client render, then restore the
  // saved preference after hydration so the theme icon cannot invalidate SSR.
  const [colorTheme, setColorTheme] = useState<'dark' | 'light'>('dark');
  const [themeReady, setThemeReady] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuHeaderRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const closeMenuRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const isArabic = location.pathname === '/ar' || location.pathname.startsWith('/ar/');
  const isHome = location.pathname === '/' || location.pathname === '/ar';
  const englishPath = englishPathForArabicPath(location.pathname);
  const arabicPath = arabicPathForEnglishPath(location.pathname);
  const links = isArabic
    ? [
        { name: localeMessages.ar.nav.home, href: '/ar' },
        { name: localeMessages.ar.nav.about, href: '/ar/about' },
        { name: localeMessages.ar.nav.services, href: '/ar/services' },
        { name: localeMessages.ar.nav.brands, href: '/ar/brands' },
        { name: localeMessages.ar.nav.performance, href: '/ar/tuning' },
        { name: localeMessages.ar.nav.vrx, href: '/ar/vrx' },
        { name: localeMessages.ar.nav.blog, href: '/ar/blog' },
        { name: localeMessages.ar.nav.faq, href: '/ar/faq' },
      ]
    : primaryLinks;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsLanguageOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const menu = menuRef.current;
    if (!isMenuOpen || !menu) return;

    const previousOverflow = document.body.style.overflow;
    menu.showModal();
    closeMenuRef.current?.focus();
    document.body.style.overflow = 'hidden';

    return () => {
      menu.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isLanguageOpen) return;
    const activeHeader = isMenuOpen ? menuHeaderRef.current : headerRef.current;
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!activeHeader?.contains(event.target as Node)) {
        setIsLanguageOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsLanguageOpen(false);
      }
    };
    document.addEventListener('mousedown', closeOnOutsideClick);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [isLanguageOpen, isMenuOpen]);

  useEffect(() => {
    document.documentElement.lang = isArabic ? 'ar' : 'en';
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  }, [isArabic]);

  useEffect(() => {
    setColorTheme(window.localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark');
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    const isLight = colorTheme === 'light';
    document.documentElement.classList.toggle('theme-light', isLight);
    document.documentElement.style.colorScheme = isLight ? 'light' : 'dark';
    window.localStorage.setItem(THEME_STORAGE_KEY, colorTheme);
  }, [colorTheme, themeReady]);

  const selectLocale = (locale: 'en' | 'ar') => {
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    setIsLanguageOpen(false);
  };
  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsLanguageOpen(false);
  };
  const contactLabel = isArabic ? localeMessages.ar.nav.contact : localeMessages.en.nav.contact;

  const renderHeader = (inMenu = false) => (
    <header
      ref={inMenu ? menuHeaderRef : headerRef}
      className={cn(
        'pointer-events-none inset-x-0 top-0 px-3 pt-4 sm:px-6 sm:pt-5 lg:px-10 lg:pt-7',
        inMenu ? 'nav-overlay-header absolute z-10' : 'fixed z-[70]',
      )}
    >
      <div className="relative mx-auto flex max-w-[112rem] items-center justify-between">
        <Link
          to={isArabic ? '/ar' : '/'}
          onClick={inMenu ? closeMenu : undefined}
          className="pointer-events-auto flex h-[60px] w-11 shrink-0 items-center justify-center overflow-visible transition-transform hover:-translate-y-0.5 sm:w-14 lg:h-[70px] lg:w-[86px]"
          aria-label={isArabic ? 'الصفحة الرئيسية لديجي-تك' : 'DIGI-TEC home'}
        >
          {colorTheme === 'dark' ? (
            <span className="relative block h-12 w-11 overflow-hidden sm:w-14 lg:h-[70px] lg:w-[86px]" aria-hidden="true">
              <img
                src="/images/digitec-d-mark.png"
                alt=""
                width="1536"
                height="1024"
                decoding="async"
                className="absolute left-1/2 top-1/2 w-[220px] max-w-none -translate-x-1/2 -translate-y-1/2 mix-blend-screen sm:w-[250px] lg:w-[350px]"
              />
            </span>
          ) : (
            <span className="d-logo-mark block h-10 w-11 sm:h-11 sm:w-14 lg:h-[52px] lg:w-[70px]" aria-hidden="true" />
          )}
        </Link>

        <div className="pointer-events-auto relative w-fit lg:absolute lg:left-1/2 lg:-translate-x-1/2">
          <div className={cn(
            'flex h-[60px] w-fit items-center rounded-full border px-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.24)] transition-colors duration-300',
            colorTheme === 'light'
              ? 'border-black/[0.08] bg-white text-[#171819]'
              : 'border-white/[0.08] bg-[#171819] text-white',
            isScrolled && 'shadow-[0_14px_36px_rgba(0,0,0,0.36)]',
          )}>
            <button
              ref={inMenu ? closeMenuRef : undefined}
              type="button"
              onClick={() => {
                setIsMenuOpen(!inMenu);
                setIsLanguageOpen(false);
              }}
              className={cn(
                'flex h-11 shrink-0 items-center gap-2.5 rounded-full px-3 text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange',
                isArabic ? 'w-[104px]' : 'w-[92px]',
                colorTheme === 'light' ? 'hover:bg-black/[0.05]' : 'hover:bg-white/[0.05]',
              )}
              aria-expanded={isMenuOpen}
              aria-controls="site-navigation"
              aria-haspopup={inMenu ? undefined : 'dialog'}
              aria-label={inMenu ? (isArabic ? 'إغلاق القائمة' : 'Close menu') : undefined}
            >
              {inMenu ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4 opacity-70" aria-hidden="true" />}
              <span>{isArabic ? 'القائمة' : 'Menu'}</span>
            </button>

            <button
              type="button"
              onClick={() => setColorTheme((theme) => theme === 'dark' ? 'light' : 'dark')}
              className={cn(
                'mx-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange',
                colorTheme === 'light' ? 'border-black/15 hover:bg-black/[0.05]' : 'border-white/18 hover:bg-white/[0.05]',
              )}
              aria-label={colorTheme === 'dark' ? (isArabic ? 'تفعيل المظهر الفاتح' : 'Use light theme') : (isArabic ? 'تفعيل المظهر الداكن' : 'Use dark theme')}
              title={colorTheme === 'dark' ? (isArabic ? 'المظهر الفاتح' : 'Light theme') : (isArabic ? 'المظهر الداكن' : 'Dark theme')}
            >
              {colorTheme === 'dark' ? <Sun className="h-[17px] w-[17px]" strokeWidth={1.6} /> : <Moon className="h-[17px] w-[17px]" strokeWidth={1.6} />}
            </button>

            {hasArabicVersion ? <div className="relative ml-1">
              <button
                type="button"
                onClick={() => setIsLanguageOpen((open) => !open)}
                className={cn(
                  'flex h-11 min-w-[70px] items-center justify-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange',
                  colorTheme === 'light' ? 'bg-black/[0.06] hover:bg-black/[0.1]' : 'bg-white/[0.08] hover:bg-white/[0.13]',
                )}
                aria-label={isArabic ? localeMessages.ar.language.menu : localeMessages.en.language.menu}
                aria-expanded={isLanguageOpen}
              >
                {isArabic ? 'AR' : 'EN'}
                <ChevronDown className={cn('h-4 w-4 opacity-60 transition-transform', isLanguageOpen && 'rotate-180')} />
              </button>

              <div className={cn(
                'absolute right-0 top-[calc(100%+0.75rem)] w-36 origin-top-right overflow-hidden rounded-2xl border p-1.5 shadow-2xl transition-all',
                colorTheme === 'light' ? 'border-black/10 bg-white text-[#171819]' : 'border-white/10 bg-[#171922] text-white',
                isLanguageOpen ? 'visible scale-100 opacity-100' : 'invisible scale-95 opacity-0',
              )}>
                <Link to={englishPath} onClick={() => selectLocale('en')} className={cn('block rounded-xl px-4 py-2.5 text-sm font-semibold', colorTheme === 'light' ? 'hover:bg-black/[0.05]' : 'hover:bg-white/10', !isArabic && 'text-burnt-orange')}>English</Link>
                <Link to={arabicPath} onClick={() => selectLocale('ar')} className={cn('block rounded-xl px-4 py-2.5 text-sm font-semibold', colorTheme === 'light' ? 'hover:bg-black/[0.05]' : 'hover:bg-white/10', isArabic && 'text-burnt-orange')}>{isEnglishMercedesModelPath(englishPath) ? 'العربية — خدمات مرسيدس' : 'العربية'}</Link>
              </div>
            </div> : null}
          </div>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'pointer-events-auto hidden min-h-[52px] min-w-[156px] items-center justify-center rounded-full border px-6 text-sm font-semibold shadow-[0_12px_32px_rgba(0,0,0,0.16)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burnt-orange lg:flex',
            colorTheme === 'light' ? 'border-black/[0.08] bg-white text-[#171819] hover:bg-[#f4f4f2]' : 'border-transparent bg-[#171819] text-white hover:bg-[#202122]',
          )}
        >
          {contactLabel}
        </a>
      </div>
    </header>
  );

  return (
    <>
      {renderHeader()}

      <dialog
        ref={menuRef}
        id="site-navigation"
        className="nav-overlay"
        aria-label={isArabic ? 'القائمة' : 'Site menu'}
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
      >
        {isMenuOpen && renderHeader(true)}

        <div className="nav-overlay-scroll">
          <div className="nav-overlay-content">
            <nav aria-label={isArabic ? 'التنقل الرئيسي' : 'Main navigation'}>
              <ul className="nav-overlay-links">
                {links.map(({ href, name }) => (
                  <li key={href}>
                    <Link
                      to={href}
                      aria-current={location.pathname === href ? 'page' : undefined}
                      onClick={closeMenu}
                    >
                      {name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-overlay-contact"
              aria-label={isArabic ? 'تواصل معنا عبر واتساب' : 'Contact us on WhatsApp'}
            >
              {contactLabel}
              <span className="nav-overlay-contact-icon"><MessageCircle size={19} aria-hidden="true" /></span>
            </a>

            <div className="nav-overlay-details">
              <a href="tel:+97143402223" dir="ltr">+971 4 340 2223</a>
              <a href="mailto:info@digitecme.com" dir="ltr">info@digitecme.com</a>
            </div>
          </div>
        </div>
      </dialog>

      {!isHome && !overlay && <div className="h-[98px] lg:h-[126px]" />}
    </>
  );
};

export default Header;
