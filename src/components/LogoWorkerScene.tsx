import { BUSINESS } from '../data/translations';

/**
 * Displays the exact, untouched original NaNu Construction logo with a subtle,
 * non-overlapping animated construction worker & mini brick-house scene right beside it.
 */
export function LogoWorkerScene() {
  return (
    <span className="inline-flex items-end gap-1.5 shrink-0 select-none">
      {/* Original Logo — 100% untouched, crisp, unmodified */}
      <img
        src={BUSINESS.logoLightBg}
        alt="NaNu Construction"
        className="h-8 sm:h-10 w-auto object-contain block"
        referrerPolicy="no-referrer"
      />

      {/* Miniature Animated Worker Building a Tiny House (sits beside logo, never covers it) */}
      <svg
        viewBox="0 0 46 38"
        className="w-9 h-7 sm:w-11 sm:h-9 shrink-0 overflow-visible pointer-events-none mb-[1px]"
        fill="none"
        aria-hidden="true"
      >
        {/* Solid baseline ground slab */}
        <line
          x1="1"
          y1="35"
          x2="45"
          y2="35"
          stroke="#062D55"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* Delicate micro crane jib lowering bricks from top-right */}
        <g className="logo-crane-boom">
          <path
            d="M40 35V6H24"
            stroke="#062D55"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="40"
            y1="6"
            x2="31"
            y2="6"
            stroke="#062D55"
            strokeOpacity="0.3"
            strokeWidth="0.9"
          />
          {/* Hoist cable & swinging gold brick */}
          <g className="logo-crane-hoist">
            <line
              x1="28"
              y1="6"
              x2="28"
              y2="16"
              stroke="#062D55"
              strokeOpacity="0.6"
              strokeWidth="0.8"
            />
            <rect
              x="25"
              y="16"
              width="6"
              height="3.4"
              rx="0.6"
              fill="#F5A000"
              stroke="#062D55"
              strokeWidth="0.6"
            />
          </g>
        </g>

        {/* Mini House Walls Being Built Brick-by-Brick */}
        <g>
          {/* Base course brick 1 (always seated) */}
          <rect
            x="20"
            y="30.6"
            width="6.5"
            height="3.8"
            rx="0.5"
            fill="#062D55"
          />
          {/* Base course brick 2 */}
          <rect
            x="27.2"
            y="30.6"
            width="6.5"
            height="3.8"
            rx="0.5"
            fill="#0B3E73"
          />
          {/* Course 2 brick 1 (snaps in smoothly) */}
          <rect
            x="21"
            y="26.2"
            width="6"
            height="3.8"
            rx="0.5"
            fill="#F5A000"
            stroke="#062D55"
            strokeWidth="0.5"
            className="logo-brick logo-brick-1"
          />
          {/* Course 2 brick 2 (snaps in smoothly) */}
          <rect
            x="27.8"
            y="26.2"
            width="5.5"
            height="3.8"
            rx="0.5"
            fill="#062D55"
            className="logo-brick logo-brick-2"
          />
          {/* Mini Roof Cap drops onto finished walls */}
          <path
            d="M19 25.8L27 20.5L35 25.8H19Z"
            fill="#F5A000"
            stroke="#062D55"
            strokeWidth="0.7"
            strokeLinejoin="round"
            className="logo-brick logo-brick-roof"
          />
        </g>

        {/* Animated Construction Worker (Hard hat, torso, legs, swinging hammer/trowel arm) */}
        <g className="logo-worker-body">
          {/* Legs */}
          <path
            d="M9.5 29.5L8.2 34.4M12.5 29.5L13.8 34.4"
            stroke="#062D55"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Navy overalls torso + gold safety vest stripe */}
          <rect x="7.8" y="21.5" width="6.4" height="8.2" rx="1.6" fill="#062D55" />
          <line x1="8.6" y1="25.5" x2="13.4" y2="25.5" stroke="#F5A000" strokeWidth="1.2" />
          {/* Head */}
          <circle cx="11" cy="18.2" r="2.7" fill="#F1C27D" stroke="#062D55" strokeWidth="0.6" />
          {/* Gold Construction Hard Hat */}
          <path
            d="M7.6 17.6C7.8 15.1 9.3 14 11 14C12.7 14 14.2 15.1 14.4 17.6H7.6Z"
            fill="#F5A000"
            stroke="#062D55"
            strokeWidth="0.6"
          />
          <line
            x1="6.8"
            y1="17.7"
            x2="15.2"
            y2="17.7"
            stroke="#062D55"
            strokeWidth="0.9"
            strokeLinecap="round"
          />

          {/* Swinging Worker Arm holding a tiny hammer/trowel */}
          <g className="logo-worker-arm">
            <path
              d="M13.5 23.2L18.4 24.4"
              stroke="#062D55"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            {/* Tool handle */}
            <line
              x1="18.2"
              y1="24.2"
              x2="20.4"
              y2="20.6"
              stroke="#7C4D1E"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Hammer head */}
            <rect
              x="18.7"
              y="19.3"
              width="4.2"
              height="2"
              rx="0.5"
              transform="rotate(-30 20.8 20.3)"
              fill="#F5A000"
              stroke="#062D55"
              strokeWidth="0.5"
            />
          </g>
        </g>

        {/* Subtle golden work-tap sparks beside the brick wall */}
        <g className="logo-sparks">
          <circle cx="19.5" cy="24.5" r="0.9" fill="#F5A000" />
          <circle cx="22.5" cy="22.5" r="0.7" fill="#F5A000" />
          <line x1="18" y1="22.8" x2="19.4" y2="23.6" stroke="#F5A000" strokeWidth="0.8" strokeLinecap="round" />
        </g>
      </svg>
    </span>
  );
}
