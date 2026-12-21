import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { MoveHorizontal, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, type Language, type Translations } from '../data/translations';
import { SITE_IMAGES } from '../lib/images';
import { SectionBrandMark } from './SectionBrandMark';

interface BeforeAfterSliderProps {
  t: Translations;
  lang: Language;
}

export function BeforeAfterSlider({ t, lang }: BeforeAfterSliderProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const interactedRef = useRef(false);
  const [percent, setPercent] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [hasAutoPlayed, setHasAutoPlayed] = useState(false);

  const clamp = (val: number) => Math.max(4, Math.min(96, val));

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(clamp(Math.round(raw * 10) / 10));
  }, []);

  // One-time gentle preview sweep when scrolled into view so visitors instantly see it's draggable
  useEffect(() => {
    if (hasAutoPlayed || interactedRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    let rafId = 0;
    let started = false;

    const runSweep = () => {
      if (started || interactedRef.current) return;
      started = true;
      setHasAutoPlayed(true);
      const startTime = performance.now();
      const duration = 2200;

      const tick = (now: number) => {
        if (interactedRef.current) return;
        const tNorm = Math.min(1, (now - startTime) / duration);
        // Smooth sine wave: 50 -> 72 -> 28 -> 50
        const eased = Math.sin(tNorm * Math.PI * 2) * (1 - tNorm * 0.25);
        setPercent(clamp(50 + eased * 24));
        if (tNorm < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setPercent(50);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          window.setTimeout(runSweep, 450);
          observer.disconnect();
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [hasAutoPlayed]);

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    interactedRef.current = true;
    draggingRef.current = true;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerEnd = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    interactedRef.current = true;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPercent((prev) => clamp(prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPercent((prev) => clamp(prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPercent(8);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPercent(92);
    }
  };

  const selectPreset = (val: number) => {
    interactedRef.current = true;
    setPercent(val);
  };

  if (imgFailed) return null;

  const isHi = lang === 'hi';

  return (
    <section
      id="transformation"
      className="py-14 sm:py-20 bg-[#F5F7FA] border-b border-[#D0D0D0]/70 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left column: Clear context + preset controls + direct CTA */}
          <div className="lg:col-span-4 anim-about-left" data-scroll-anim>
            <SectionBrandMark
              kicker={isHi ? 'स्लाइडर खींचकर देखें' : 'Interactive transformation'}
              className="mb-2.5"
            />
            <h2 className="text-3xl sm:text-4xl font-bold text-[#062D55] leading-tight">
              {isHi ? 'खाली ढांचे से तैयार घर तक' : 'From Raw Structure to Finished Home'}
            </h2>
            <span
              aria-hidden="true"
              data-scroll-anim
              className="anim-rule block w-16 h-[3px] bg-[#F5A000] mt-4 rounded-full"
            />
            <p className="mt-4 text-sm sm:text-base text-[#525860] leading-relaxed">
              {isHi
                ? 'सुनहरे हैंडल को बाएं–दाएं खींचें और देखें कि हम आरसीसी स्ट्रक्चर और चिनाई को कैसे एक सुंदर, तैयार मकान में बदलते हैं।'
                : 'Drag the golden handle left or right to see how active RCC framing and brick masonry transform into a move-in-ready family residence.'}
            </p>

            {/* Preset quick toggle buttons */}
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={isHi ? 'तुलना दृश्य चुनें' : 'Comparison view presets'}>
              {[
                { label: isHi ? 'कच्चा ढांचा' : 'Raw Structure', value: 88 },
                { label: '50 / 50', value: 50 },
                { label: isHi ? 'तैयार मकान' : 'Finished Home', value: 12 },
              ].map((preset) => {
                const active = Math.abs(percent - preset.value) < 6;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => selectPreset(preset.value)}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#062D55] text-white border-[#062D55]'
                        : 'bg-white text-[#062D55] border-[#D0D0D0] hover:border-[#062D55]'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-[#D0D0D0]/80 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  isHi
                    ? 'नमस्ते NaNu Construction, मैं अपने प्लॉट पर टर्नकी मकान निर्माण (कच्चे ढांचे से तैयार घर तक) के बारे में बात करना चाहता/चाहती हूँ।'
                    : 'Hello NaNu Construction, I saw the structure-to-finished home transformation on your website and want to discuss turnkey construction.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] font-bold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{isHi ? 'टर्नकी निर्माण पूछें' : 'Ask About Turnkey Build'}</span>
              </a>
              <a
                href={BUSINESS.primaryPhoneHref}
                className="inline-flex items-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl border border-[#062D55] text-[#062D55] hover:bg-[#062D55]/5 font-semibold text-sm transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{BUSINESS.primaryPhone}</span>
              </a>
            </div>
          </div>

          {/* Right column: Interactive drag comparison frame */}
          <div className="lg:col-span-8 anim-contact-zoom-in" data-scroll-anim>
            <div
              ref={containerRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              onKeyDown={handleKeyDown}
              role="slider"
              tabIndex={0}
              aria-label={
                isHi
                  ? 'कच्चा निर्माण और तैयार मकान तुलना स्लाइडर'
                  : 'Raw construction vs finished home comparison slider'
              }
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(percent)}
              className="relative aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#D0D0D0] bg-[#062D55] shadow-[0_16px_40px_rgba(6,45,85,0.14)] select-none touch-pan-y cursor-ew-resize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A000]"
            >
              {/* Base layer: AFTER — Completed Modern G+1 House */}
              <img
                src={SITE_IMAGES.modernG1}
                alt={
                  isHi
                    ? 'तैयार आधुनिक जी+1 पारिवारिक मकान'
                    : 'Completed modern G+1 independent family home'
                }
                draggable={false}
                onError={() => setImgFailed(true)}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
              />

              {/* Clipped top layer: BEFORE — Active RCC & Brick Structure */}
              <div
                className={`absolute inset-0 pointer-events-none ${
                  isDragging ? '' : 'transition-[clip-path] duration-300 ease-out'
                }`}
                style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
              >
                <img
                  src={SITE_IMAGES.activeStructure}
                  alt={
                    isHi
                      ? 'सक्रिय आरसीसी छत स्लैब और ईंट चिनाई निर्माण स्थल'
                      : 'Active RCC roof slab reinforcement and brick masonry site'
                  }
                  draggable={false}
                  onError={() => setImgFailed(true)}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                />
              </div>

              {/* Subtle top/bottom vignette for sharp label contrast */}
              <div
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#041F3B]/80 via-[#041F3B]/30 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#041F3B]/55 to-transparent pointer-events-none"
                aria-hidden="true"
              />

              {/* Quiet unboxed corner labels */}
              <span
                className="absolute bottom-3.5 left-4 text-xs sm:text-sm font-bold text-white drop-shadow-[0_1px_3px_rgba(4,31,59,0.9)] pointer-events-none transition-opacity duration-200"
                style={{ opacity: percent > 16 ? 1 : 0 }}
              >
                {isHi ? 'पहले · आरसीसी ढांचा' : 'BEFORE · Structure'}
              </span>
              <span
                className="absolute bottom-3.5 right-4 text-xs sm:text-sm font-bold text-[#F5A000] drop-shadow-[0_1px_3px_rgba(4,31,59,0.95)] pointer-events-none transition-opacity duration-200"
                style={{ opacity: percent < 84 ? 1 : 0 }}
              >
                {isHi ? 'बाद में · तैयार घर' : 'AFTER · Finished Home'}
              </span>

              <span className="absolute top-3 left-4 text-[10px] font-semibold tracking-[0.12em] uppercase text-white/90 drop-shadow pointer-events-none">
                {t.projects.representativeLabel}
              </span>
              <span className="absolute top-3 right-4 text-[10px] font-semibold tracking-[0.08em] uppercase text-white/90 drop-shadow pointer-events-none">
                {isHi ? 'खींचें ↔' : 'Drag ↔'}
              </span>

              {/* Golden divider line & tactile drag handle */}
              <div
                className={`absolute inset-y-0 w-[3px] bg-[#F5A000] shadow-[0_0_14px_rgba(245,160,0,0.65)] pointer-events-none ${
                  isDragging ? '' : 'transition-[left] duration-300 ease-out'
                }`}
                style={{ left: `calc(${percent}% - 1.5px)` }}
                aria-hidden="true"
              >
                <div
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#F5A000] text-[#062D55] border-[3px] border-white shadow-[0_8px_22px_rgba(4,31,59,0.45)] flex items-center justify-center transition-transform duration-150 ${
                    isDragging ? 'scale-110' : 'scale-100'
                  }`}
                >
                  <MoveHorizontal className="w-5 h-5 stroke-[2.4]" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
