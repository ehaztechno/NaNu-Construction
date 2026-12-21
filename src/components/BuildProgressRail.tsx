import { useEffect, useState } from 'react';
import type { Language } from '../data/translations';
import { isPlainLeftClick, type AppRoute } from '../lib/router';

interface BuildStage {
  id: string;
  href: AppRoute;
  labelEn: string;
  labelHi: string;
  threshold: number;
}

const BUILD_STAGES: BuildStage[] = [
  { id: 'foundation', href: '/', labelEn: 'Foundation', labelHi: 'नींव', threshold: 0.08 },
  { id: 'structure', href: '/services', labelEn: 'Columns', labelHi: 'कॉलम / ढांचा', threshold: 0.24 },
  { id: 'slab', href: '/about', labelEn: 'Slab', labelHi: 'स्लैब ढलाई', threshold: 0.42 },
  { id: 'brickwork', href: '/process', labelEn: 'Brickwork', labelHi: 'ईंट चिनाई', threshold: 0.58 },
  { id: 'finishing', href: '/projects', labelEn: 'Finishing', labelHi: 'फ़िनिशिंग', threshold: 0.74 },
  { id: 'handover', href: '/contact', labelEn: 'Handover', labelHi: 'हैंडओवर', threshold: 0.88 },
];

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const next = docHeight > 0 ? Math.max(0, Math.min(1, y / docHeight)) : 0;
      setScrollY(y);
      setProgress(next);
      rafId = 0;
    };
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return { progress, scrollY };
}

/** Architectural SVG house that literally builds itself floor by floor with scroll progress (0..1) */
function FloorByFloorSvg({ progress }: { progress: number }) {
  const f1 = progress >= 0.08; // Foundation
  const f2 = progress >= 0.24; // Columns / Ground Frame
  const f3 = progress >= 0.42; // First Slab
  const f4 = progress >= 0.58; // Brickwork Walls
  const f5 = progress >= 0.74; // Upper Floor & Windows
  const f6 = progress >= 0.88; // Roof & Warm Handover Glow

  return (
    <svg
      viewBox="0 0 64 78"
      className="w-11 h-14 overflow-visible"
      fill="none"
      aria-hidden="true"
    >
      {/* Ground line */}
      <line x1="4" y1="74" x2="60" y2="74" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />

      {/* Stage 1: Foundation footing & plinth */}
      <rect
        x="10"
        y="65"
        width="44"
        height="8"
        rx="1.5"
        fill={f1 ? '#062D55' : '#E2E8F0'}
        stroke={f1 ? '#F5A000' : '#94A3B8'}
        strokeWidth="1.5"
        className="transition-all duration-300"
      />

      {/* Stage 2: Ground floor RCC columns */}
      <g className="transition-opacity duration-300" opacity={f2 ? 1 : 0.28}>
        <rect x="14" y="44" width="4" height="21" fill={f2 ? '#062D55' : '#CBD5E1'} />
        <rect x="30" y="44" width="4" height="21" fill={f2 ? '#062D55' : '#CBD5E1'} />
        <rect x="46" y="44" width="4" height="21" fill={f2 ? '#062D55' : '#CBD5E1'} />
      </g>

      {/* Stage 3: Middle floor slab */}
      <rect
        x="10"
        y="40"
        width="44"
        height="5"
        rx="1"
        fill={f3 ? '#F5A000' : '#CBD5E1'}
        className="transition-all duration-300"
      />

      {/* Stage 4: Ground & Upper Brickwork infill */}
      <rect
        x="18"
        y="45"
        width="12"
        height="20"
        fill={f4 ? '#0B3E73' : 'transparent'}
        stroke={f4 ? '#062D55' : '#CBD5E1'}
        strokeWidth="1"
        className="transition-all duration-300"
      />
      <rect
        x="34"
        y="45"
        width="12"
        height="20"
        fill={f4 ? '#0B3E73' : 'transparent'}
        stroke={f4 ? '#062D55' : '#CBD5E1'}
        strokeWidth="1"
        className="transition-all duration-300"
      />

      {/* Stage 5: Upper floor box + glowing windows */}
      <rect
        x="14"
        y="22"
        width="36"
        height="18"
        rx="1"
        fill={f5 ? '#062D55' : 'transparent'}
        stroke={f5 ? '#062D55' : '#CBD5E1'}
        strokeWidth="1.5"
        className="transition-all duration-300"
      />
      <rect
        x="20"
        y="27"
        width="8"
        height="7"
        rx="0.8"
        fill={f5 ? '#F5A000' : '#E2E8F0'}
        className="transition-all duration-300"
      />
      <rect
        x="36"
        y="27"
        width="8"
        height="7"
        rx="0.8"
        fill={f5 ? '#F5A000' : '#E2E8F0'}
        className="transition-all duration-300"
      />
      {/* Ground porch door lights up at handover */}
      <rect
        x="21"
        y="52"
        width="6"
        height="13"
        rx="0.6"
        fill={f6 ? '#F5A000' : f4 ? '#F8FAFC' : 'transparent'}
        className="transition-all duration-300"
      />

      {/* Stage 6: Pitched roof & golden apex beacon */}
      <path
        d="M8 22L32 7L56 22H8Z"
        fill={f6 ? '#F5A000' : 'transparent'}
        stroke={f6 ? '#062D55' : '#CBD5E1'}
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="transition-all duration-300"
      />
      {f6 && (
        <circle cx="32" cy="7" r="3" fill="#062D55" stroke="#F5A000" strokeWidth="1.5" />
      )}
    </svg>
  );
}

/** Floating desktop-only left-edge vertical house build rail */
export function BuildProgressRail({
  lang,
  onNavigate,
}: {
  lang: Language;
  onNavigate: (route: AppRoute) => void;
}) {
  const { progress, scrollY } = useScrollProgress();
  const isVisible = scrollY > 180;
  const pct = Math.round(progress * 100);
  const currentStage =
    [...BUILD_STAGES].reverse().find((s) => progress >= s.threshold) || BUILD_STAGES[0];

  return (
    <aside
      aria-label={lang === 'hi' ? 'मकान निर्माण प्रगति सूचक' : 'House construction scroll progress'}
      className={`hidden xl:flex fixed left-4 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-2.5 p-2.5 rounded-2xl bg-white/92 backdrop-blur-md border border-[#D0D0D0] shadow-[0_12px_28px_rgba(6,45,85,0.12)] transition-all duration-300 ${
        isVisible
          ? 'opacity-100 translate-x-0 pointer-events-auto'
          : 'opacity-0 -translate-x-5 pointer-events-none'
      }`}
    >
      <FloorByFloorSvg progress={progress} />

      <div className="text-center leading-tight">
        <p className="text-[11px] font-bold text-[#062D55] tabular-nums">{pct}%</p>
        <p className="text-[9px] font-semibold text-[#B46E00] uppercase tracking-wider max-w-[68px] truncate">
          {lang === 'hi' ? currentStage.labelHi : currentStage.labelEn}
        </p>
      </div>

      {/* Slim vertical track with clickable page stops */}
      <div className="relative h-24 w-1.5 rounded-full bg-[#E2E8F0] overflow-visible my-0.5">
        <div
          className="absolute top-0 inset-x-0 rounded-full bg-[#F5A000] transition-[height] duration-150"
          style={{ height: `${pct}%` }}
        />
        {BUILD_STAGES.map((stage) => {
          const reached = progress >= stage.threshold;
          return (
            <a
              key={stage.id}
              href={stage.href}
              onClick={(e) => {
                if (isPlainLeftClick(e)) {
                  e.preventDefault();
                  onNavigate(stage.href);
                }
              }}
              title={lang === 'hi' ? stage.labelHi : stage.labelEn}
              aria-label={lang === 'hi' ? stage.labelHi : stage.labelEn}
              className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full border transition-colors ${
                reached
                  ? 'bg-[#062D55] border-[#F5A000]'
                  : 'bg-white border-[#94A3B8] hover:border-[#062D55]'
              }`}
              style={{ top: `${stage.threshold * 100}%` }}
            />
          );
        })}
      </div>
    </aside>
  );
}

/** Compact horizontal floor-by-floor builder strip shown inside ProcessSection on ALL screen sizes (mobile + desktop) */
export function ProcessFloorProgress({ lang }: { lang: Language }) {
  const { progress } = useScrollProgress();
  const isHi = lang === 'hi';

  return (
    <div className="mb-10 rounded-2xl border border-white/15 bg-[#041F3B]/75 backdrop-blur-sm p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
      <div className="flex items-center gap-3.5 shrink-0">
        <div className="w-14 h-16 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
          <FloorByFloorSvg progress={Math.max(0.12, progress)} />
        </div>
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#F5A000]">
            {isHi ? 'स्क्रॉल के साथ निर्माण प्रगति' : 'Live build progress'}
          </p>
          <p className="text-sm font-bold text-white mt-0.5 tabular-nums">
            {isHi ? `मकान ${Math.round(progress * 100)}% तैयार` : `Home ${Math.round(progress * 100)}% built as you scroll`}
          </p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-3 sm:grid-cols-6 gap-2">
        {BUILD_STAGES.map((stage, idx) => {
          const done = progress >= stage.threshold;
          return (
            <div
              key={stage.id}
              className={`rounded-lg px-2 py-2 border text-center transition-colors ${
                done
                  ? 'border-[#F5A000] bg-[#F5A000]/15 text-white'
                  : 'border-white/15 bg-white/[0.03] text-[#CBD5E1]'
              }`}
            >
              <span className="block text-[10px] font-bold text-[#F5A000] tabular-nums">
                0{idx + 1}
              </span>
              <span className="block text-[11px] font-semibold truncate mt-0.5">
                {isHi ? stage.labelHi : stage.labelEn}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
