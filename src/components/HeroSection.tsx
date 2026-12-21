import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  ClipboardList,
  HardHat,
  CalendarCheck,
  ArrowUpRight,
  ChevronDown,
} from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, type Language, type Translations } from '../data/translations';
import { SITE_IMAGES } from '../lib/images';
import { SectionBrandMark } from './SectionBrandMark';

interface HeroSectionProps {
  t: Translations;
  lang: Language;
}

const TRUST_ICONS = [HardHat, ClipboardList, ShieldCheck, CalendarCheck] as const;

const HEADER_HEIGHT = 72;

const STAGE_TARGETS = [0, 0.49, 0.96] as const;

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function HeroSection({ t, lang }: HeroSectionProps) {
  const isHi = lang === 'hi';
  const address = isHi ? BUSINESS.addressHi : BUSINESS.addressEn;

  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activeStage, setActiveStage] = useState<0 | 1 | 2>(0);

  const trackRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const imgLayerRef = useRef<HTMLDivElement | null>(null);
  const scrimLayerRef = useRef<HTMLDivElement | null>(null);
  const gridLayerRef = useRef<HTMLDivElement | null>(null);
  const scrollCueRef = useRef<HTMLButtonElement | null>(null);
  const leftRef = useRef<HTMLDivElement | null>(null);
  const rightRef = useRef<HTMLDivElement | null>(null);
  const trustRef = useRef<HTMLDivElement | null>(null);
  const stageRefValue = useRef<0 | 1 | 2>(0);
  const isDesktopRef = useRef(true);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopQuery = window.matchMedia('(min-width: 1024px)');

    setReducedMotion(motionQuery.matches);
    isDesktopRef.current = desktopQuery.matches;

    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onDesktopChange = (e: MediaQueryListEvent) => {
      isDesktopRef.current = e.matches;
    };

    motionQuery.addEventListener('change', onMotionChange);
    desktopQuery.addEventListener('change', onDesktopChange);
    return () => {
      motionQuery.removeEventListener('change', onMotionChange);
      desktopQuery.removeEventListener('change', onDesktopChange);
    };
  }, []);

  const scrollToProgress = useCallback(
    (progress: number) => {
      if (reducedMotion || !trackRef.current || !stageRef.current) return;
      const trackTop = trackRef.current.getBoundingClientRect().top + window.scrollY - HEADER_HEIGHT;
      const maxScroll = Math.max(1, trackRef.current.offsetHeight - stageRef.current.offsetHeight);
      window.scrollTo({
        top: Math.max(0, trackTop + clamp01(progress) * maxScroll),
        behavior: 'smooth',
      });
    },
    [reducedMotion],
  );

  // Smooth RAF lerp scroll engine updating GPU transforms & opacity directly via refs (60fps, zero re-renders per frame)
  useEffect(() => {
    if (reducedMotion) return;

    const applyProgress = (p: number) => {
      const desktop = isDesktopRef.current;

      // Subtle cinematic zoom-out & vertical drift on the seamless full-bleed photograph
      if (imgLayerRef.current) {
        const scale = 1.07 - p * 0.06;
        const driftY = -p * 24;
        imgLayerRef.current.style.transform = `translate3d(0, ${driftY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      }

      // Navy scrim fades in right as the left headline enters so Stage 1 stays crystal-clear photography
      const scrimOpacity = smoothstep(0.14, 0.44, p);
      if (scrimLayerRef.current) {
        scrimLayerRef.current.style.opacity = scrimOpacity.toFixed(4);
      }

      if (gridLayerRef.current) {
        gridLayerRef.current.style.opacity = (scrimOpacity * 0.3).toFixed(4);
      }

      // Minimal bottom scroll cue disappears immediately on first scroll
      if (scrollCueRef.current) {
        const cueOpacity = 1 - smoothstep(0.0, 0.12, p);
        scrollCueRef.current.style.opacity = cueOpacity.toFixed(4);
        scrollCueRef.current.style.transform = `translate3d(-50%, ${((1 - cueOpacity) * 14).toFixed(2)}px, 0)`;
        scrollCueRef.current.style.pointerEvents = cueOpacity > 0.1 ? 'auto' : 'none';
      }

      // Stage 2: Left column content glides in smoothly
      const leftEnter = smoothstep(0.17, 0.48, p);
      // On mobile/tablet (< 1024px), gently lift left text away before Contact Card enters so nothing overlaps
      const leftExitMobile = desktop ? 0 : smoothstep(0.54, 0.67, p);
      const leftOpacity = leftEnter * (1 - leftExitMobile);
      const leftX = desktop ? (1 - leftEnter) * -32 : 0;
      const leftY = (1 - leftEnter) * 28 - leftExitMobile * 26;
      if (leftRef.current) {
        leftRef.current.style.opacity = leftOpacity.toFixed(4);
        leftRef.current.style.transform = `translate3d(${leftX.toFixed(2)}px, ${leftY.toFixed(2)}px, 0)`;
        leftRef.current.style.pointerEvents = leftOpacity > 0.28 ? 'auto' : 'none';
      }

      // Stage 3: Contact Information Card glides in smoothly
      const rightEnter = smoothstep(0.57, 0.87, p);
      const rightX = desktop ? (1 - rightEnter) * 44 : 0;
      const rightY = (1 - rightEnter) * 34;
      const rightScale = 0.94 + rightEnter * 0.06;
      if (rightRef.current) {
        rightRef.current.style.opacity = rightEnter.toFixed(4);
        rightRef.current.style.transform = `translate3d(${rightX.toFixed(2)}px, ${rightY.toFixed(2)}px, 0) scale(${rightScale.toFixed(4)})`;
        rightRef.current.style.pointerEvents = rightEnter > 0.28 ? 'auto' : 'none';
      }

      // Desktop Trust Strip slides up neatly to anchor the completed Hero
      const trustEnter = smoothstep(0.74, 0.94, p);
      if (trustRef.current) {
        trustRef.current.style.opacity = trustEnter.toFixed(4);
        trustRef.current.style.transform = `translate3d(0, ${((1 - trustEnter) * 28).toFixed(2)}px, 0)`;
        trustRef.current.style.pointerEvents = trustEnter > 0.28 ? 'auto' : 'none';
      }

      // Update discrete stage indicator only when crossing a threshold
      const nextStage: 0 | 1 | 2 = p < 0.22 ? 0 : p < 0.62 ? 1 : 2;
      if (nextStage !== stageRefValue.current) {
        stageRefValue.current = nextStage;
        setActiveStage(nextStage);
      }
    };

    const getTargetProgress = () => {
      if (!trackRef.current || !stageRef.current) return 0;
      const rect = trackRef.current.getBoundingClientRect();
      const maxScroll = Math.max(1, trackRef.current.offsetHeight - stageRef.current.offsetHeight);
      return clamp01((HEADER_HEIGHT - rect.top) / maxScroll);
    };

    let current = getTargetProgress();
    let target = current;
    let rafId = 0;

    applyProgress(current);

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) < 0.0007) {
        current = target;
        applyProgress(current);
        rafId = 0;
        return;
      }
      current += diff * 0.12;
      applyProgress(current);
      rafId = window.requestAnimationFrame(tick);
    };

    const scheduleTick = () => {
      target = getTargetProgress();
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', scheduleTick, { passive: true });
    window.addEventListener('resize', scheduleTick, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleTick);
      window.removeEventListener('resize', scheduleTick);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const stageLabels = isHi
    ? ['फ़ोटो', 'परिचय', 'संपर्क']
    : ['Photo', 'Overview', 'Contact'];

  const leftContent = (
    <>
      <SectionBrandMark tone="dark" kicker={t.hero.kicker} className="mb-3 sm:mb-4 drop-shadow-[0_1px_8px_rgba(4,31,59,0.7)]" />

      <h1 className="text-[clamp(2rem,4vw,3.35rem)] font-bold leading-[1.13] tracking-[-0.02em] text-white max-w-2xl drop-shadow-[0_2px_16px_rgba(4,31,59,0.55)]">
        {t.hero.headline}
      </h1>

      <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg text-[#E2E8F0] leading-relaxed max-w-xl">
        {t.hero.subheadline}
      </p>

      <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
        <a
          href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] font-bold text-sm sm:text-base px-6 py-3.5 rounded-xl min-h-[50px] transition-colors whitespace-nowrap shadow-[0_8px_24px_rgba(4,31,59,0.3)]"
        >
          <MessageCircle className="w-5 h-5" aria-hidden="true" />
          <span>{t.hero.primaryCta}</span>
        </a>

        <a
          href={BUSINESS.primaryPhoneHref}
          className="inline-flex items-center justify-center gap-2 border border-white/45 hover:border-white bg-[#041F3B]/45 hover:bg-[#041F3B]/65 backdrop-blur-xs text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl min-h-[50px] transition-colors whitespace-nowrap tabular-nums"
        >
          <Phone className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
          <span>{t.hero.secondaryCta}</span>
        </a>
      </div>

      <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm text-[#CBD5E1]">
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
    </>
  );

  const contactCardContent = (
    <div className="bg-white/98 backdrop-blur-sm text-[#292929] rounded-2xl border border-[#D0D0D0] shadow-[0_22px_54px_rgba(4,31,59,0.42)] p-4 sm:p-6 lg:p-7">
      <div className="mb-3.5 sm:mb-5">
        <p className="text-[11px] sm:text-xs font-bold text-[#B46E00] mb-1">
          {t.hero.directCard.kicker}
        </p>
        <h2 className="text-lg sm:text-xl font-bold text-[#062D55] leading-snug">
          {t.hero.directCard.title}
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[#525860] leading-relaxed line-clamp-2 sm:line-clamp-none">
          {t.hero.directCard.subtitle}
        </p>
      </div>

      {/* Both Phone Numbers Prominent & Clickable */}
      <div className="space-y-2 sm:space-y-3">
        <a
          href={BUSINESS.primaryPhoneHref}
          className="flex items-center justify-between gap-3 w-full px-3.5 py-2.5 sm:px-4 sm:py-3.5 rounded-xl bg-[#F5F7FA] border border-[#D0D0D0] hover:border-[#062D55] hover:bg-[#EDF1F6] transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#062D55] text-[#F5A000] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] sm:text-xs font-medium text-[#525860]">
                {t.hero.directCard.primaryLine}
              </p>
              <p className="text-base sm:text-lg font-bold text-[#062D55] tabular-nums leading-tight">
                {BUSINESS.primaryPhoneDisplay}
              </p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#062D55] shrink-0" aria-hidden="true" />
        </a>

        <a
          href={BUSINESS.secondaryPhoneHref}
          className="flex items-center justify-between gap-3 w-full px-3.5 py-2.5 sm:px-4 sm:py-3.5 rounded-xl bg-[#F5F7FA] border border-[#D0D0D0] hover:border-[#062D55] hover:bg-[#EDF1F6] transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#062D55]/10 text-[#062D55] flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[11px] sm:text-xs font-medium text-[#525860]">
                {t.hero.directCard.secondaryLine}
              </p>
              <p className="text-base sm:text-lg font-bold text-[#062D55] tabular-nums leading-tight">
                {BUSINESS.secondaryPhoneDisplay}
              </p>
            </div>
          </div>
          <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#525860] shrink-0" aria-hidden="true" />
        </a>
      </div>

      {/* Primary WhatsApp Buttons */}
      <div className="mt-3 sm:mt-4 grid grid-cols-2 gap-2 sm:gap-2.5">
        <a
          href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[42px] sm:min-h-[46px] inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] font-bold text-[11px] sm:text-sm px-2.5 sm:px-3 transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="tabular-nums truncate">{t.hero.directCard.whatsappPrimary}</span>
        </a>
        <a
          href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage, true)}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[42px] sm:min-h-[46px] inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-[#062D55] hover:bg-[#0B3E73] text-white font-semibold text-[11px] sm:text-sm px-2.5 sm:px-3 transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 text-[#F5A000] shrink-0" aria-hidden="true" />
          <span className="tabular-nums truncate">{t.hero.directCard.whatsappSecondary}</span>
        </a>
      </div>

      {/* Quick Pre-filled WhatsApp Summary Topics */}
      <div className="mt-3 sm:mt-5 pt-3 sm:pt-4 border-t border-[#EAECEF]">
        <p className="text-[11px] sm:text-xs font-semibold text-[#525860] mb-2">
          {t.hero.directCard.topicsLabel}
        </p>
        <div className="flex flex-wrap gap-1.5 sm:gap-2">
          {t.hero.directCard.topics.map((topic) => (
            <a
              key={topic.label}
              href={buildWhatsAppUrl(topic.summary)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[32px] sm:min-h-[36px] px-2.5 sm:px-3 py-1 rounded-lg border border-[#D0D0D0] bg-white hover:border-[#062D55] hover:bg-[#F5F7FA] text-[11px] sm:text-xs font-semibold text-[#062D55] transition-colors"
            >
              <span>{topic.label}</span>
              <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F5A000]" aria-hidden="true" />
            </a>
          ))}
        </div>
        <p className="hidden sm:block mt-3 text-xs text-[#525860]">{t.hero.directCard.note}</p>
      </div>
    </div>
  );

  // Reduced-motion fallback: immediately displays complete hero without scroll pinning
  if (reducedMotion) {
    return (
      <section id="home" className="relative bg-[#062D55] text-white overflow-hidden">
        {!heroImgFailed && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            <img
              src={SITE_IMAGES.heroConstruction}
              alt=""
              onError={() => setHeroImgFailed(true)}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
        )}
        <div
          className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#041F3B]/95 via-[#062D55]/82 to-[#062D55]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-y-0 left-0 w-full lg:w-[55%] blueprint-grid opacity-25 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">{leftContent}</div>
            <div className="lg:col-span-5 w-full">{contactCardContent}</div>
          </div>
        </div>
        <div className="relative bg-[#041F3B] border-t border-white/10">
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

  return (
    <section
      id="home"
      ref={trackRef}
      className="relative bg-[#041F3B] text-white h-[275vh] lg:h-[290vh]"
    >
      {/* Sticky full-viewport stage pinned right beneath the 72px header */}
      <div
        ref={stageRef}
        className="sticky top-[72px] h-[calc(100dvh-72px)] w-full overflow-hidden bg-[#041F3B]"
      >
        {/* Seamless full-bleed golden-hour house construction photograph */}
        {!heroImgFailed && (
          <div
            ref={imgLayerRef}
            className="absolute inset-0 pointer-events-none will-change-transform origin-center"
            style={{ transform: 'translate3d(0, 0, 0) scale(1.07)' }}
            aria-hidden="true"
          >
            <img
              src={SITE_IMAGES.heroConstruction}
              alt=""
              fetchPriority="high"
              decoding="async"
              onError={() => setHeroImgFailed(true)}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
        )}

        {/* Very subtle permanent bottom vignette solely so Stage 1 scroll cue stays legible */}
        <div
          className="absolute inset-x-0 bottom-0 h-44 pointer-events-none bg-gradient-to-t from-[#041F3B]/70 via-[#041F3B]/20 to-transparent"
          aria-hidden="true"
        />

        {/* Progressive Navy scrim that smoothly fades in during Stage 2 for crisp WCAG AA contrast */}
        <div
          ref={scrimLayerRef}
          className="absolute inset-0 pointer-events-none will-change-[opacity]"
          style={{ opacity: 0 }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#041F3B]/94 via-[#062D55]/78 to-[#062D55]/42" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#041F3B]/78 via-transparent to-[#041F3B]/42" />
        </div>

        {/* Delicate blueprint grid fades in subtly alongside the text */}
        <div
          ref={gridLayerRef}
          className="absolute inset-y-0 left-0 w-full lg:w-[55%] blueprint-grid pointer-events-none will-change-[opacity]"
          style={{ opacity: 0 }}
          aria-hidden="true"
        />

        {/* Stage 2 & Stage 3 content layers */}
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center pb-[68px] lg:pb-[82px]">
          <div className="relative w-full lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-12 lg:items-center">
            {/* Left content: glides in smoothly on first scroll */}
            <div
              ref={leftRef}
              onFocusCapture={() => {
                if (stageRefValue.current < 1) scrollToProgress(STAGE_TARGETS[1]);
              }}
              className="lg:col-span-7 will-change-[transform,opacity]"
              style={{
                opacity: 0,
                transform: 'translate3d(0, 28px, 0)',
                pointerEvents: 'none',
              }}
            >
              {leftContent}
            </div>

            {/* Right Contact Card: glides in smoothly on next scroll (centered over mobile stage without overlap) */}
            <div className="absolute inset-x-0 inset-y-0 flex items-center pointer-events-none lg:static lg:block lg:col-span-5 lg:pointer-events-auto">
              <div
                ref={rightRef}
                onFocusCapture={() => {
                  if (stageRefValue.current < 2) scrollToProgress(STAGE_TARGETS[2]);
                }}
                className="w-full will-change-[transform,opacity]"
                style={{
                  opacity: 0,
                  transform: 'translate3d(0, 34px, 0) scale(0.94)',
                  pointerEvents: 'none',
                }}
              >
                {contactCardContent}
              </div>
            </div>
          </div>
        </div>

        {/* Stage 1 minimal scroll prompt (fades out immediately on first scroll) */}
        <button
          ref={scrollCueRef}
          type="button"
          onClick={() => scrollToProgress(STAGE_TARGETS[1])}
          className="absolute bottom-[98px] lg:bottom-8 left-1/2 z-20 inline-flex flex-col items-center gap-1 text-white/95 hover:text-[#F5A000] transition-colors cursor-pointer will-change-[transform,opacity] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A000] rounded-lg px-3 py-1"
          style={{ transform: 'translate3d(-50%, 0, 0)', opacity: 1 }}
        >
          <span className="text-[11px] font-semibold tracking-[0.14em] uppercase drop-shadow-[0_1px_8px_rgba(4,31,59,0.9)]">
            {isHi ? 'नीचे स्क्रॉल करें' : 'Scroll to explore'}
          </span>
          <ChevronDown
            className="w-4 h-4 text-[#F5A000] drop-shadow-[0_1px_6px_rgba(4,31,59,0.9)] animate-bounce"
            aria-hidden="true"
          />
        </button>

        {/* Discreet clickable 3-stage vertical progress dots (desktop right edge) */}
        <nav
          aria-label={isHi ? 'हीरो सेक्शन चरण' : 'Hero view stages'}
          className="hidden md:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
        >
          {stageLabels.map((label, idx) => {
            const isActive = activeStage === idx;
            return (
              <button
                key={label}
                type="button"
                onClick={() => scrollToProgress(STAGE_TARGETS[idx])}
                aria-label={label}
                aria-current={isActive ? 'step' : undefined}
                className="group flex items-center gap-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A000] rounded"
              >
                <span
                  className={`text-[10px] font-semibold tracking-[0.12em] uppercase transition-opacity duration-200 drop-shadow-[0_1px_6px_rgba(4,31,59,0.9)] ${
                    isActive
                      ? 'text-[#F5A000] opacity-100'
                      : 'text-white/80 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {label}
                </span>
                <span
                  className={`block w-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'h-6 bg-[#F5A000] shadow-[0_0_10px_rgba(245,160,0,0.55)]'
                      : 'h-1.5 bg-white/55 group-hover:bg-white'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Mobile compact 3-stage horizontal progress indicator safely above the sticky bottom action bar */}
        <nav
          aria-label={isHi ? 'हीरो सेक्शन चरण' : 'Hero view stages'}
          className="flex md:hidden absolute bottom-[68px] left-1/2 -translate-x-1/2 z-30 items-center gap-2"
        >
          {stageLabels.map((label, idx) => {
            const isActive = activeStage === idx;
            return (
              <button
                key={label}
                type="button"
                onClick={() => scrollToProgress(STAGE_TARGETS[idx])}
                aria-label={label}
                aria-current={isActive ? 'step' : undefined}
                className="p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A000] rounded"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    isActive ? 'w-6 bg-[#F5A000]' : 'w-1.5 bg-white/55'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Full-width Desktop Trust Strip slides up smoothly as Stage 3 settles */}
        <div
          ref={trustRef}
          className="hidden lg:block absolute inset-x-0 bottom-0 z-20 bg-[#041F3B]/92 backdrop-blur-sm border-t border-white/12 will-change-[transform,opacity]"
          style={{ opacity: 0, transform: 'translate3d(0, 28px, 0)', pointerEvents: 'none' }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <ul className="grid grid-cols-4 gap-6">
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
      </div>
    </section>
  );
}
