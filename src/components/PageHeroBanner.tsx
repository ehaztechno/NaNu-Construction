import { useState } from 'react';
import { ChevronRight, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, type Language, type Translations } from '../data/translations';
import { isPlainLeftClick, type AppRoute } from '../lib/router';
import { SectionBrandMark } from './SectionBrandMark';

interface PageHeroBannerProps {
  imageSrc: string;
  imageObjectClass?: string;
  breadcrumbLabel: string;
  kicker: string;
  title: string;
  subtitle: string;
  lang: Language;
  t: Translations;
  onNavigate: (route: AppRoute) => void;
  whatsappMessage?: string;
}

export function PageHeroBanner({
  imageSrc,
  imageObjectClass = 'object-center',
  breadcrumbLabel,
  kicker,
  title,
  subtitle,
  lang,
  t,
  onNavigate,
  whatsappMessage,
}: PageHeroBannerProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative bg-[#062D55] text-white overflow-hidden border-b border-white/10">
      {!imgFailed && (
        <img
          src={imageSrc}
          alt=""
          aria-hidden="true"
          onError={() => setImgFailed(true)}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 w-full h-full object-cover ${imageObjectClass} opacity-45 pointer-events-none`}
        />
      )}

      {/* Rich Navy gradient scrim preserving WCAG AA contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#041F3B]/96 via-[#062D55]/82 to-[#062D55]/52 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#041F3B]/75 via-transparent to-[#041F3B]/45 pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute inset-0 blueprint-grid opacity-25 pointer-events-none" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-medium text-[#CBD5E1] mb-5"
        >
          <a
            href="/"
            onClick={(e) => {
              if (isPlainLeftClick(e)) {
                e.preventDefault();
                onNavigate('/');
              }
            }}
            className="hover:text-[#F5A000] transition-colors"
          >
            {t.nav.home}
          </a>
          <ChevronRight className="w-3.5 h-3.5 text-[#F5A000]" aria-hidden="true" />
          <span className="text-white font-semibold" aria-current="page">
            {breadcrumbLabel}
          </span>
        </nav>

        <div className="max-w-3xl anim-hero-text">
          <SectionBrandMark tone="dark" kicker={kicker} className="mb-3" />
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.14] tracking-[-0.02em] text-white">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#E2E8F0] leading-relaxed max-w-2xl">
            {subtitle}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppUrl(whatsappMessage || t.hero.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] font-bold text-sm transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.nav.whatsappBtn}</span>
            </a>
            <a
              href={BUSINESS.primaryPhoneHref}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl border border-white/40 hover:border-white bg-white/5 hover:bg-white/10 text-white font-semibold text-sm transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
              <span>
                {lang === 'hi' ? `कॉल ${BUSINESS.primaryPhone}` : `Call ${BUSINESS.primaryPhone}`}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
