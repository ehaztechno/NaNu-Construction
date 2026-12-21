import { useEffect, useState } from 'react';
import type { Language } from '../data/translations';

interface BlueprintPreloaderProps {
  lang: Language;
}

const WHITE_LOGO_SRC = '/assets/aistudio/NaNu-Construction-White_6fbeb6b9.png';

export function BlueprintPreloader({ lang }: BlueprintPreloaderProps) {
  const [phase, setPhase] = useState<'draw' | 'lift' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'done';
    return 'draw';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const liftTimer = window.setTimeout(() => setPhase('lift'), 950);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1600);

    return () => {
      window.clearTimeout(liftTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  const isLifting = phase === 'lift';

  return (
    <div
      onClick={() => setPhase('lift')}
      role="presentation"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#041F3B] text-white blueprint-grid transition-transform duration-600 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        isLifting ? '-translate-y-full pointer-events-none' : 'translate-y-0 cursor-pointer'
      }`}
    >
      {/* Crisp Blueprint Elevation Frame drawing itself */}
      <div className="relative flex flex-col items-center px-8 py-8">
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 320 156"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M8 144V26L160 6L312 26V144H8Z"
            stroke="#F5A000"
            strokeWidth="1.5"
            strokeOpacity="0.65"
            className="preloader-blueprint-path"
          />
          <line
            x1="28"
            y1="144"
            x2="292"
            y2="144"
            stroke="#FFFFFF"
            strokeOpacity="0.28"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        </svg>

        <img
          src={WHITE_LOGO_SRC}
          alt="NaNu Construction"
          className="preloader-logo h-12 sm:h-14 w-auto object-contain mb-3"
          referrerPolicy="no-referrer"
        />

        <p className="preloader-subtitle text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5A000]">
          {lang === 'hi' ? 'प्रयागराज · मकान निर्माण' : 'Prayagraj · House Construction'}
        </p>

        {/* Crisp horizontal build progress bar */}
        <div className="mt-5 w-44 h-[2px] bg-white/15 overflow-hidden rounded-full">
          <div className="preloader-bar h-full bg-[#F5A000]" />
        </div>
      </div>

      {/* Subtle gold edge accent at bottom of lifting curtain */}
      <div
        className="absolute inset-x-0 bottom-0 h-[3px] bg-[#F5A000]"
        aria-hidden="true"
      />
    </div>
  );
}
