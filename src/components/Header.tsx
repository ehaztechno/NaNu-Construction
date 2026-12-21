import { useState, useEffect, type CSSProperties } from 'react';
import { Menu, X, Phone, MessageCircle, ChevronRight, MapPin } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, type Language, type Translations } from '../data/translations';
import { isPlainLeftClick, type AppRoute } from '../lib/router';
import { LogoWorkerScene } from './LogoWorkerScene';

interface HeaderProps {
  t: Translations;
  lang: Language;
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onToggleLang: (next: Language) => void;
}

export function Header({ t, lang, currentRoute, onNavigate, onToggleLang }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const address = lang === 'hi' ? BUSINESS.addressHi : BUSINESS.addressEn;

  const navItems: Array<{ label: string; href: AppRoute }> = [
    { label: t.nav.home, href: '/' },
    { label: t.nav.services, href: '/services' },
    { label: t.nav.process, href: '/process' },
    { label: t.nav.projects, href: '/projects' },
    { label: t.nav.about, href: '/about' },
    { label: t.nav.contact, href: '/contact' },
  ];

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(scrollTop > 12);
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0);
      rafId = 0;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full bg-white border-b border-[#D0D0D0]/80 transition-shadow duration-200 ${
          scrolled ? 'shadow-[0_4px_20px_rgba(6,45,85,0.08)]' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-3 lg:gap-6">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => {
              if (isPlainLeftClick(e)) {
                e.preventDefault();
                onNavigate('/');
              }
            }}
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 rounded-md"
            aria-label="NaNu Construction"
          >
            <LogoWorkerScene />
          </a>

          {/* Primary Navigation (desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6"
          >
            {navItems.map((link) => {
              const isActive = currentRoute === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      onNavigate(link.href);
                    }
                  }}
                  className={`text-sm relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#F5A000] after:transition-all after:duration-200 ${
                    isActive
                      ? 'font-bold text-[#062D55] after:w-full'
                      : 'font-medium text-[#292929] hover:text-[#062D55] after:w-0 hover:after:w-full'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: EN / हिंदी Toggle + Phone + Gold WhatsApp CTA + Hamburger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div
              role="group"
              aria-label={t.langToggleLabel}
              className="inline-flex items-center p-0.5 rounded-lg bg-[#F5F7FA] border border-[#D0D0D0] shrink-0"
            >
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                aria-pressed={lang === 'en'}
                className={`min-h-[36px] px-2.5 rounded-md text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#062D55] text-white'
                    : 'text-[#292929] hover:text-[#062D55]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('hi')}
                aria-pressed={lang === 'hi'}
                className={`min-h-[36px] px-2.5 rounded-md text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  lang === 'hi'
                    ? 'bg-[#062D55] text-white'
                    : 'text-[#292929] hover:text-[#062D55]'
                }`}
              >
                हिंदी
              </button>
            </div>

            <a
              href={BUSINESS.primaryPhoneHref}
              className="hidden md:inline-flex items-center gap-2 text-sm font-bold text-[#062D55] hover:text-[#0B3E73] whitespace-nowrap shrink-0 tabular-nums py-2 px-1.5 transition-colors"
              aria-label={`Call ${BUSINESS.primaryPhone}`}
            >
              <Phone className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
              <span>{BUSINESS.primaryPhone}</span>
            </a>

            <a
              href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center gap-2 bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] text-sm font-bold px-4 py-2.5 rounded-lg whitespace-nowrap shrink-0 transition-colors min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.nav.whatsappBtn}</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="xl:hidden inline-flex items-center justify-center w-12 h-12 rounded-xl border border-[#D0D0D0] text-[#062D55] hover:bg-[#F5F7FA] active:scale-95 transition-all cursor-pointer shrink-0"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            >
              {menuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Subtle 2px Construction Gold scroll progress indicator */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-[2px] bg-[#F5A000] origin-left pointer-events-none"
          style={{ transform: `scaleX(${progress})` }}
        />
      </header>

      {/* Smooth Slide-In Mobile / Tablet Navigation Drawer */}
      <div
        className={`xl:hidden fixed inset-0 z-[60] mobile-drawer-backdrop ${
          menuOpen ? 'visible' : 'invisible'
        }`}
        data-open={menuOpen}
        aria-hidden={!menuOpen}
      >
        {/* Dark Navy Backdrop Overlay */}
        <div
          className="absolute inset-0 bg-[#041F3B]/65 backdrop-blur-[2px]"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />

        {/* Right Slide-In Panel */}
        <aside
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          data-open={menuOpen}
          className="mobile-drawer-panel absolute top-0 right-0 bottom-0 w-[min(88vw,360px)] bg-white shadow-2xl flex flex-col"
        >
          {/* Drawer Header */}
          <div className="h-[72px] px-5 border-b border-[#EAECEF] flex items-center justify-between gap-3 shrink-0">
            <img
              src={BUSINESS.logoLightBg}
              alt="NaNu Construction"
              className="h-8 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label={t.nav.closeMenu}
              className="w-12 h-12 rounded-xl border border-[#D0D0D0] text-[#062D55] hover:bg-[#F5F7FA] active:scale-95 flex items-center justify-center transition-all cursor-pointer shrink-0"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>

          {/* Page Links with Generous 58px Tap Targets & Staggered Slide-In */}
          <nav
            aria-label="Mobile page links"
            className="flex-1 overflow-y-auto px-4 py-4 divide-y divide-[#EAECEF]"
          >
            {navItems.map((link, idx) => {
              const isActive = currentRoute === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={(e) => {
                    if (isPlainLeftClick(e)) {
                      e.preventDefault();
                      setMenuOpen(false);
                      onNavigate(link.href);
                    }
                  }}
                  style={{ '--link-delay': `${menuOpen ? 50 + idx * 45 : 0}ms` } as CSSProperties}
                  className={`mobile-drawer-link group flex items-center justify-between gap-3 min-h-[58px] px-4 py-3.5 text-[17px] rounded-xl transition-colors ${
                    isActive
                      ? 'font-bold text-[#062D55] bg-[#F5F7FA]'
                      : 'font-semibold text-[#062D55] hover:bg-[#F5F7FA] active:bg-[#EDF1F6]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight
                    className={`w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform ${
                      isActive ? 'text-[#062D55]' : 'text-[#F5A000]'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Drawer Footer: Direct Call & WhatsApp Buttons + Address */}
          <div className="p-4 sm:p-5 bg-[#F5F7FA] border-t border-[#D0D0D0]/80 space-y-3 shrink-0">
            <a
              href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={menuOpen ? 0 : -1}
              className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] font-bold text-sm rounded-xl transition-colors"
            >
              <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t.nav.whatsappBtn}</span>
            </a>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={BUSINESS.primaryPhoneHref}
                tabIndex={menuOpen ? 0 : -1}
                className="min-h-[50px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#062D55] hover:bg-[#0B3E73] text-white font-semibold text-xs sm:text-sm tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F5A000] shrink-0" aria-hidden="true" />
                <span>{BUSINESS.primaryPhone}</span>
              </a>
              <a
                href={BUSINESS.secondaryPhoneHref}
                tabIndex={menuOpen ? 0 : -1}
                className="min-h-[50px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-white hover:bg-[#EDF1F6] border border-[#D0D0D0] text-[#062D55] font-semibold text-xs sm:text-sm tabular-nums transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F5A000] shrink-0" aria-hidden="true" />
                <span>{BUSINESS.secondaryPhone}</span>
              </a>
            </div>

            <p className="flex items-start gap-2 text-xs text-[#525860] pt-1 leading-snug">
              <MapPin className="w-3.5 h-3.5 text-[#F5A000] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{address}</span>
            </p>
          </div>
        </aside>
      </div>

      {/* Mobile Sticky Bottom Action Bar (Call 1 | WhatsApp | Call 2) */}
      <div
        role="region"
        aria-label="Quick mobile actions"
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#062D55] border-t border-white/15 shadow-[0_-4px_16px_rgba(6,45,85,0.22)]"
      >
        <div className="grid grid-cols-3 h-[58px]">
          <a
            href={BUSINESS.primaryPhoneHref}
            className="flex flex-col items-center justify-center gap-0.5 text-white hover:bg-[#0B3E73] text-[11px] font-semibold transition-colors border-r border-white/10"
            aria-label={`Call ${BUSINESS.primaryPhone}`}
          >
            <Phone className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
            <span className="tabular-nums">{t.nav.callPrimaryShort}</span>
          </a>
          <a
            href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-0.5 bg-[#F5A000] text-[#062D55] hover:bg-[#DC8F00] text-xs font-bold transition-colors border-r border-[#062D55]/10"
            aria-label={t.nav.whatsappBtn}
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>{t.nav.whatsapp}</span>
          </a>
          <a
            href={BUSINESS.secondaryPhoneHref}
            className="flex flex-col items-center justify-center gap-0.5 text-white hover:bg-[#0B3E73] text-[11px] font-semibold transition-colors"
            aria-label={`Call ${BUSINESS.secondaryPhone}`}
          >
            <Phone className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
            <span className="tabular-nums">{t.nav.callSecondaryShort}</span>
          </a>
        </div>
      </div>
    </>
  );
}
