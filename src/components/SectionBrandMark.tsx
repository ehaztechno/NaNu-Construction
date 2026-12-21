interface SectionBrandMarkProps {
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  kicker?: string;
  className?: string;
}

/**
 * Animated exact-case "NaNu Construction" brand signature placed beside every
 * section title. Reveals word-by-word ("NaNu", then "Construction") like live
 * writing with a sleek gold nib cursor and zero layout shift.
 */
export function SectionBrandMark({
  tone = 'light',
  align = 'left',
  kicker,
  className = '',
}: SectionBrandMarkProps) {
  const isDark = tone === 'dark';

  return (
    <div
      className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 ${
        align === 'center' ? 'justify-center' : 'justify-start'
      } ${className}`}
    >
      <span
        aria-label="NaNu Construction"
        className="brand-mark-wrap inline-flex items-center gap-1.5 select-none"
      >
        {/* Precision roofline mark with subtle gold drafting stroke */}
        <svg
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden="true"
          className="w-4 h-4 shrink-0"
        >
          <path
            d="M2.5 9.2 L9 3.2 L15.5 9.2"
            stroke="#F5A000"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="brand-mark-roof"
          />
          <path
            d="M5 8.8 V14.5 H13 V8.8"
            stroke={isDark ? '#FFFFFF' : '#062D55'}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="brand-mark-walls"
          />
          <rect
            x="7.6"
            y="10.4"
            width="2.8"
            height="4.1"
            rx="0.4"
            fill="#F5A000"
            className="brand-mark-door"
          />
        </svg>

        {/* Exact-case "NaNu Construction" self-writing word by word (ghost layer locks width so nothing shifts) */}
        <span
          aria-hidden="true"
          className="inline-flex items-baseline gap-1 text-[13px] sm:text-sm leading-none whitespace-nowrap"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {/* Word 1: NaNu */}
          <span className="inline-grid items-baseline">
            <span className="invisible col-start-1 row-start-1 pr-[3px] font-extrabold tracking-[-0.015em]">
              NaNu
            </span>
            <span
              className={`brand-write-word brand-write-word-1 col-start-1 row-start-1 justify-self-start font-extrabold tracking-[-0.015em] ${
                isDark ? 'text-white' : 'text-[#062D55]'
              }`}
            >
              NaNu
            </span>
          </span>

          {/* Word 2: Construction */}
          <span className="inline-grid items-baseline">
            <span className="invisible col-start-1 row-start-1 pr-[3px] font-semibold tracking-[0.005em]">
              Construction
            </span>
            <span
              className={`brand-write-word brand-write-word-2 col-start-1 row-start-1 justify-self-start font-semibold tracking-[0.005em] ${
                isDark ? 'text-[#F5A000]' : 'text-[#B46E00]'
              }`}
            >
              Construction
            </span>
          </span>
        </span>
      </span>

      {kicker && (
        <>
          <span
            aria-hidden="true"
            className="brand-mark-rule inline-block h-[2px] w-5 rounded-full bg-[#F5A000]"
          />
          <span
            className={`text-xs sm:text-sm font-semibold tracking-wide ${
              isDark ? 'text-[#F5A000]' : 'text-[#B46E00]'
            }`}
          >
            {kicker}
          </span>
        </>
      )}
    </div>
  );
}
