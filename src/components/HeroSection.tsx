import { useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  ClipboardList,
  HardHat,
  CalendarCheck,
  ArrowUpRight,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, type Language, type Translations } from '../data/translations';

interface HeroSectionProps {
  t: Translations;
  lang: Language;
}

const TRUST_ICONS = [HardHat, ClipboardList, ShieldCheck, CalendarCheck] as const;

export function HeroSection({ t, lang }: HeroSectionProps) {
  const address = lang === 'hi' ? BUSINESS.addressHi : BUSINESS.addressEn;
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        setParallaxY(Math.min(90, window.scrollY * 0.22));
        rafId = 0;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="home" className="relative bg-[#062D55] text-white overflow-hidden">
      {/* Architectural blueprint backdrop with gentle scroll-linked parallax */}
      <div
        className="absolute inset-0 blueprint-grid opacity-80 pointer-events-none"
        style={{ transform: `translate3d(0, ${parallaxY * 0.45}px, 0)` }}
        aria-hidden="true"
      />
      <svg
        className="hidden lg:block absolute left-0 bottom-0 w-[62%] h-auto text-white/[0.06] pointer-events-none"
        style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
        viewBox="0 0 800 380"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 360H800M60 360V210H240V110H460V210H640V150H760V360M240 110L350 40L460 110M110 250H190V300H110ZM290 155H410V210H290ZM290 250H340V360M370 250H420V310H370ZM500 245H600V305H500ZM680 190H730V250H680Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <line
          x1="240"
          y1="76"
          x2="460"
          y2="76"
          stroke="#F5A000"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="6 6"
        />
        <line
          x1="60"
          y1="184"
          x2="240"
          y2="184"
          stroke="#F5A000"
          strokeOpacity="0.3"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
      </svg>
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#041F3B]/80 via-[#062D55]/60 to-[#0B3E73]/85 pointer-events-none"
        aria-hidden="true"
      />

      {/* Main hero split */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left column: Value proposition & CTAs */}
          <div className="lg:col-span-7 anim-hero-text">
            <p className="text-sm font-semibold text-[#F5A000] tracking-wide mb-4">
              {t.hero.kicker}
            </p>

            <h1 className="text-[clamp(2.1rem,4vw,3.4rem)] font-bold leading-[1.15] tracking-[-0.02em] text-white max-w-2xl">
              {t.hero.headline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#E2E8F0] leading-relaxed max-w-xl">
              {t.hero.subheadline}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl min-h-[52px] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>{t.hero.primaryCta}</span>
              </a>

              <a
                href={BUSINESS.primaryPhoneHref}
                className="inline-flex items-center justify-center gap-2 border border-white/40 hover:border-white bg-white/5 hover:bg-white/10 text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl min-h-[52px] transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </a>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#CBD5E1]">
              <a
                href={BUSINESS.secondaryPhoneHref}
                className="inline-flex items-center gap-2 font-medium text-white hover:text-[#F5A000] transition-colors py-1 tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
                <span>{t.hero.secondaryAltCta}</span>
              </a>
              <span className="hidden sm:inline text-white/30" aria-hidden="true">
                ·
              </span>
              <span>
                {t.hero.officeLabel}: {address}
              </span>
            </div>
          </div>

          {/* Right column: Direct Call & WhatsApp Action Card (no forms!) */}
          <div className="lg:col-span-5 w-full anim-hero-card">
            <div className="bg-white text-[#292929] rounded-2xl border border-[#D0D0D0] shadow-[0_18px_45px_rgba(4,31,59,0.28)] p-6 sm:p-7">
              <div className="mb-5">
                <p className="text-xs font-bold text-[#B46E00] mb-1.5">{t.hero.directCard.kicker}</p>
                <h2 className="text-xl font-bold text-[#062D55] leading-snug">
                  {t.hero.directCard.title}
                </h2>
                <p className="mt-1.5 text-sm text-[#525860] leading-relaxed">
                  {t.hero.directCard.subtitle}
                </p>
              </div>

              {/* Both Phone Numbers Prominent & Clickable */}
              <div className="space-y-3">
                <a
                  href={BUSINESS.primaryPhoneHref}
                  className="flex items-center justify-between gap-3 w-full px-4 py-3.5 rounded-xl bg-[#F5F7FA] border border-[#D0D0D0] hover:border-[#062D55] hover:bg-[#EDF1F6] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#062D55] text-[#F5A000] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#525860]">
                        {t.hero.directCard.primaryLine}
                      </p>
                      <p className="text-lg font-bold text-[#062D55] tabular-nums leading-tight">
                        {BUSINESS.primaryPhoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#062D55] shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={BUSINESS.secondaryPhoneHref}
                  className="flex items-center justify-between gap-3 w-full px-4 py-3.5 rounded-xl bg-[#F5F7FA] border border-[#D0D0D0] hover:border-[#062D55] hover:bg-[#EDF1F6] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#062D55]/10 text-[#062D55] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-[#525860]">
                        {t.hero.directCard.secondaryLine}
                      </p>
                      <p className="text-lg font-bold text-[#062D55] tabular-nums leading-tight">
                        {BUSINESS.secondaryPhoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#525860] shrink-0" aria-hidden="true" />
                </a>
              </div>

              {/* Primary WhatsApp Buttons */}
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] font-bold text-xs sm:text-sm px-3 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{t.hero.directCard.whatsappPrimary}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage, true)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#062D55] hover:bg-[#0B3E73] text-white font-semibold text-xs sm:text-sm px-3 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#F5A000] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">{t.hero.directCard.whatsappSecondary}</span>
                </a>
              </div>

              {/* Quick Pre-filled WhatsApp Summary Topics */}
              <div className="mt-5 pt-4 border-t border-[#EAECEF]">
                <p className="text-xs font-semibold text-[#525860] mb-2.5">
                  {t.hero.directCard.topicsLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {t.hero.directCard.topics.map((topic) => (
                    <a
                      key={topic.label}
                      href={buildWhatsAppUrl(topic.summary)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-lg border border-[#D0D0D0] bg-white hover:border-[#062D55] hover:bg-[#F5F7FA] text-xs font-semibold text-[#062D55] transition-colors"
                    >
                      <span>{topic.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#F5A000]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
                <p className="mt-3 text-xs text-[#525860]">{t.hero.directCard.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width Trust Strip below hero */}
      <div className="relative bg-[#041F3B] border-t border-white/10 anim-hero-strip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {t.hero.trustStrip.map((item, idx) => {
              const Icon = TRUST_ICONS[idx];
              return (
                <li key={item.label} className="flex items-start gap-3">
                  <Icon className="w-5 h-5 text-[#F5A000] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-white leading-tight">{item.label}</p>
                    <p className="text-xs text-[#CBD5E1] mt-0.5">{item.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
