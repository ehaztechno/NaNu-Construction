import { useEffect, useState } from 'react';
import { ArrowUp, Phone, MessageCircle, MapPin } from 'lucide-react';
import {
  BUSINESS,
  TRANSLATIONS,
  buildWhatsAppUrl,
  type Language,
} from './data/translations';
import { Header } from './components/Header';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { SITE_IMAGES } from './lib/images';
import { BlueprintPreloader } from './components/BlueprintPreloader';
import { BuildProgressRail } from './components/BuildProgressRail';
import { SectionBrandMark } from './components/SectionBrandMark';
import { isPlainLeftClick, useAppRoute, type AppRoute } from './lib/router';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProcessPage } from './pages/ProcessPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

const LANG_STORAGE_KEY = 'nanu_construction_lang';

function getInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'hi') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export default function App() {
  const { route, navigate } = useAppRoute();
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [ctaImgFailed, setCtaImgFailed] = useState(false);

  const t = TRANSLATIONS[lang];
  const address = lang === 'hi' ? BUSINESS.addressHi : BUSINESS.addressEn;

  const handleToggleLang = (next: Language) => {
    setLang(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Dynamic page titles per route
  useEffect(() => {
    const titleMap: Record<AppRoute, string> = {
      '/':
        lang === 'hi'
          ? 'NaNu Construction | प्रयागराज में भरोसेमंद मकान निर्माण'
          : 'NaNu Construction | House Construction in Prayagraj',
      '/services': `${t.nav.services} | NaNu Construction`,
      '/process': `${t.nav.process} | NaNu Construction`,
      '/projects': `${t.nav.projects} | NaNu Construction`,
      '/about': `${t.nav.about} | NaNu Construction`,
      '/contact': `${t.nav.contact} | NaNu Construction`,
    };
    document.title = titleMap[route];
  }, [route, lang, t.nav]);

  // Re-run scroll reveal observer whenever the active page changes
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = document.querySelectorAll('[data-scroll-anim]');

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    // Reveal items already in viewport immediately after route mount
    const safetyTimer = window.setTimeout(() => {
      elements.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.05) {
          el.classList.add('is-visible');
          observer.unobserve(el);
        }
      });
    }, 180);

    return () => {
      observer.disconnect();
      window.clearTimeout(safetyTimer);
    };
  }, [route]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: Array<{ label: string; href: AppRoute }> = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.services, href: '/services' },
    { label: t.nav.process, href: '/process' },
    { label: t.nav.projects, href: '/projects' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.contact, href: '/contact' },
  ];

  const renderPage = () => {
    switch (route) {
      case '/services':
        return <ServicesPage t={t} lang={lang} onNavigate={navigate} />;
      case '/process':
        return <ProcessPage t={t} lang={lang} onNavigate={navigate} />;
      case '/projects':
        return <ProjectsPage t={t} lang={lang} onNavigate={navigate} />;
      case '/about':
        return <AboutPage t={t} lang={lang} onNavigate={navigate} />;
      case '/contact':
        return <ContactPage t={t} lang={lang} onNavigate={navigate} />;
      case '/':
      default:
        return <HomePage t={t} lang={lang} onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#292929] pb-[58px] md:pb-0">
      {/* Opening Blueprint Curtain Reveal (~1s) */}
      <BlueprintPreloader lang={lang} />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#F5A000] focus:text-[#062D55] focus:font-bold"
      >
        {t.skipToContent}
      </a>

      <Header
        t={t}
        lang={lang}
        currentRoute={route}
        onNavigate={navigate}
        onToggleLang={handleToggleLang}
      />

      <main key={route} id="main-content" className="flex-1">
        {renderPage()}

        {/* Final Full-Width CTA Section — Shown on every page */}
        <section id="final-cta" className="relative bg-[#062D55] text-white overflow-hidden">
          {!ctaImgFailed && (
            <img
              src={SITE_IMAGES.duplexTurnkey}
              alt=""
              aria-hidden="true"
              onError={() => setCtaImgFailed(true)}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-30 pointer-events-none"
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#041F3B]/95 via-[#062D55]/85 to-[#041F3B]/80 pointer-events-none"
            aria-hidden="true"
          />
          <div className="absolute inset-0 blueprint-grid opacity-25 pointer-events-none" aria-hidden="true" />
          <div
            data-scroll-anim
            className="anim-cta-aperture relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <SectionBrandMark tone="dark" kicker={t.finalCta.kicker} className="mb-2.5" />
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                  {t.finalCta.heading}
                </h2>
                <p className="mt-3 text-base text-[#CBD5E1] leading-relaxed">
                  {t.finalCta.subheading}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 shrink-0">
                <a
                  href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-xl bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] font-bold text-sm sm:text-base transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>{t.finalCta.whatsappBtn}</span>
                </a>
                <a
                  href={BUSINESS.primaryPhoneHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3 rounded-xl border border-white/40 hover:border-white text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
                  <span>{t.finalCta.callBtn}</span>
                </a>
                <a
                  href={BUSINESS.secondaryPhoneHref}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm sm:text-base transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
                  <span>{t.finalCta.callSecondaryBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer — Calm Grounded Elevation Fade */}
      <footer className="bg-[#041F3B] text-[#E2E8F0] border-t border-white/10">
        <div
          data-scroll-anim
          className="anim-footer-ground max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <a
                href="/"
                onClick={(e) => {
                  if (isPlainLeftClick(e)) {
                    e.preventDefault();
                    navigate('/');
                  }
                }}
                className="inline-flex items-center bg-white rounded-xl px-3.5 py-2 mb-4"
                aria-label="NaNu Construction"
              >
                <img
                  src={BUSINESS.logoLightBg}
                  alt="NaNu Construction"
                  className="h-8 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </a>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">{t.footer.description}</p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-4">{t.footer.quickLinksTitle}</h3>
              <ul className="space-y-2.5 text-sm">
                {navItems.map((link) => {
                  const isActive = route === link.href;
                  return (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          if (isPlainLeftClick(e)) {
                            e.preventDefault();
                            navigate(link.href);
                          }
                        }}
                        className={`transition-colors ${
                          isActive
                            ? 'text-[#F5A000] font-semibold'
                            : 'text-[#CBD5E1] hover:text-[#F5A000]'
                        }`}
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-4">{t.footer.servicesTitle}</h3>
              <ul className="space-y-2.5 text-sm">
                {t.services.items.map((service) => (
                  <li key={service.id}>
                    <a
                      href={buildWhatsAppUrl(service.whatsappTopic)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#CBD5E1] hover:text-[#F5A000] transition-colors"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-4">{t.footer.contactTitle}</h3>
              <ul className="space-y-3 text-sm text-[#CBD5E1]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F5A000] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="w-4 h-4 text-[#F5A000] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <a
                      href={BUSINESS.primaryPhoneHref}
                      className="block hover:text-[#F5A000] font-semibold text-white tabular-nums"
                    >
                      {BUSINESS.primaryPhone}
                    </a>
                    <a
                      href={BUSINESS.secondaryPhoneHref}
                      className="block hover:text-[#F5A000] tabular-nums"
                    >
                      {BUSINESS.secondaryPhone}
                    </a>
                  </div>
                </li>
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#F5A000] shrink-0" aria-hidden="true" />
                  <a
                    href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F5A000] font-medium text-white"
                  >
                    {t.footer.whatsappLink}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#CBD5E1]">
            <p>
              © {new Date().getFullYear()} {BUSINESS.name}. {t.footer.copyright}
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalDoc('privacy')}
                className="hover:text-[#F5A000] transition-colors cursor-pointer"
              >
                {t.footer.privacy}
              </button>
              <button
                type="button"
                onClick={() => setLegalDoc('terms')}
                className="hover:text-[#F5A000] transition-colors cursor-pointer"
              >
                {t.footer.terms}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t.backToTop}
          className="fixed left-4 bottom-[72px] md:left-auto md:right-6 md:bottom-[92px] z-40 w-11 h-11 rounded-full bg-[#062D55] hover:bg-[#0B3E73] text-[#F5A000] border border-white/20 shadow-lg flex items-center justify-center transition-colors cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}

      <BuildProgressRail lang={lang} onNavigate={navigate} />

      <WhatsAppWidget t={t} />

      <LegalModal
        docType={legalDoc}
        t={t}
        lang={lang}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}
