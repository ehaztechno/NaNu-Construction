import type { ProjectLocalized } from '../data/translations';

interface ArchitecturalVisualProps {
  variant: ProjectLocalized['variant'];
  title: string;
  representativeLabel: string;
}

/**
 * Clean architectural line-elevation SVGs in the NaNu Construction palette.
 * Used as clearly labeled representative visuals until real project photos are supplied.
 */
export function ArchitecturalVisual({
  variant,
  title,
  representativeLabel,
}: ArchitecturalVisualProps) {
  return (
    <div
      className="relative w-full aspect-[16/10] bg-[#F4F6F9] border-b border-[#D0D0D0]/70 overflow-hidden select-none"
      role="img"
      aria-label={`Representative architectural elevation drawing for ${title}`}
    >
      {/* Blueprint Grid Background */}
      <svg
        className="w-full h-full"
        viewBox="0 0 480 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#DCE3EC" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="480" height="300" fill="#F4F6F9" />
        <rect width="480" height="300" fill={`url(#grid-${variant})`} />

        {/* Subtle sky gradient wash */}
        <rect width="480" height="236" fill="#062D55" fillOpacity="0.035" />

        {/* Ground datum line */}
        <line x1="24" y1="238" x2="456" y2="238" stroke="#062D55" strokeWidth="2" />
        <line x1="24" y1="246" x2="456" y2="246" stroke="#9AA5B4" strokeWidth="0.8" strokeDasharray="4 4" />

        {variant === 'modern-g1' && (
          <g>
            {/* Elevation body */}
            <rect x="92" y="138" width="296" height="100" fill="#FFFFFF" stroke="#062D55" strokeWidth="2" />
            <rect x="128" y="66" width="224" height="72" fill="#FFFFFF" stroke="#062D55" strokeWidth="2" />
            {/* Cantilever roof slab */}
            <rect x="114" y="58" width="252" height="10" fill="#062D55" />
            <rect x="78" y="132" width="324" height="8" fill="#062D55" />
            {/* Gold architectural accent fin */}
            <rect x="262" y="68" width="10" height="170" fill="#F5A000" />
            {/* Windows upper */}
            <rect x="150" y="84" width="44" height="34" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.5" />
            <line x1="172" y1="84" x2="172" y2="118" stroke="#062D55" strokeWidth="1" />
            <rect x="206" y="84" width="44" height="34" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.5" />
            <rect x="286" y="80" width="48" height="44" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.5" />
            {/* Balcony railing */}
            <line x1="128" y1="120" x2="262" y2="120" stroke="#062D55" strokeWidth="1.5" />
            {/* Ground parking opening & door */}
            <rect x="114" y="162" width="96" height="76" fill="#E9EEF4" stroke="#062D55" strokeWidth="1.5" />
            <rect x="228" y="168" width="24" height="70" fill="#062D55" fillOpacity="0.14" stroke="#062D55" strokeWidth="1.5" />
            <rect x="292" y="166" width="66" height="40" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.5" />
            {/* Dimension arrow */}
            <line x1="92" y1="264" x2="388" y2="264" stroke="#525860" strokeWidth="1" />
            <line x1="92" y1="258" x2="92" y2="270" stroke="#525860" strokeWidth="1" />
            <line x1="388" y1="258" x2="388" y2="270" stroke="#525860" strokeWidth="1" />
          </g>
        )}

        {variant === 'duplex-turnkey' && (
          <g>
            {/* Left wing */}
            <rect x="86" y="72" width="144" height="166" fill="#FFFFFF" stroke="#062D55" strokeWidth="2" />
            {/* Right stepped wing */}
            <rect x="230" y="96" width="164" height="142" fill="#FFFFFF" stroke="#062D55" strokeWidth="2" />
            {/* Parapet caps */}
            <rect x="78" y="64" width="160" height="8" fill="#062D55" />
            <rect x="226" y="88" width="176" height="8" fill="#062D55" />
            {/* Gold vertical stairwell screen */}
            <rect x="196" y="72" width="22" height="166" fill="#F5A000" fillOpacity="0.9" />
            <line x1="203" y1="72" x2="203" y2="238" stroke="#062D55" strokeWidth="1" />
            <line x1="211" y1="72" x2="211" y2="238" stroke="#062D55" strokeWidth="1" />
            {/* Recessed glazing */}
            <rect x="108" y="96" width="68" height="44" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.5" />
            <rect x="108" y="168" width="68" height="70" fill="#E9EEF4" stroke="#062D55" strokeWidth="1.5" />
            <rect x="252" y="114" width="120" height="40" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.5" />
            <line x1="292" y1="114" x2="292" y2="154" stroke="#062D55" strokeWidth="1.2" />
            <line x1="332" y1="114" x2="332" y2="154" stroke="#062D55" strokeWidth="1.2" />
            <rect x="252" y="172" width="54" height="66" fill="#062D55" fillOpacity="0.1" stroke="#062D55" strokeWidth="1.5" />
            <rect x="322" y="172" width="50" height="36" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.5" />
            <line x1="86" y1="264" x2="394" y2="264" stroke="#525860" strokeWidth="1" />
            <line x1="86" y1="258" x2="86" y2="270" stroke="#525860" strokeWidth="1" />
            <line x1="394" y1="258" x2="394" y2="270" stroke="#525860" strokeWidth="1" />
          </g>
        )}

        {variant === 'corner-villa' && (
          <g>
            {/* Isometric-inspired dual front */}
            <polygon points="74,108 240,60 406,108 406,238 74,238" fill="#FFFFFF" stroke="#062D55" strokeWidth="2" />
            <line x1="240" y1="60" x2="240" y2="238" stroke="#062D55" strokeWidth="2" />
            {/* Floor slab line */}
            <polyline points="68,158 240,124 412,158" fill="none" stroke="#062D55" strokeWidth="6" />
            {/* Gold accent corner column */}
            <rect x="234" y="64" width="12" height="174" fill="#F5A000" />
            {/* Left windows */}
            <polygon points="104,112 162,96 162,126 104,140" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.4" />
            <polygon points="176,92 220,80 220,114 176,124" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.4" />
            <rect x="104" y="176" width="66" height="62" fill="#E9EEF4" stroke="#062D55" strokeWidth="1.5" />
            <rect x="184" y="176" width="38" height="36" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.5" />
            {/* Right windows */}
            <polygon points="260,80 308,94 308,124 260,114" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.4" />
            <polygon points="322,98 378,114 378,140 322,126" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.4" />
            <rect x="262" y="174" width="54" height="38" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.5" />
            <rect x="330" y="176" width="46" height="62" fill="#E9EEF4" stroke="#062D55" strokeWidth="1.5" />
            <line x1="74" y1="264" x2="406" y2="264" stroke="#525860" strokeWidth="1" />
            <line x1="74" y1="258" x2="74" y2="270" stroke="#525860" strokeWidth="1" />
            <line x1="406" y1="258" x2="406" y2="270" stroke="#525860" strokeWidth="1" />
          </g>
        )}

        {variant === 'facade-remodel' && (
          <g>
            {/* Existing frame dashed outline */}
            <rect x="98" y="96" width="284" height="142" fill="#FFFFFF" stroke="#062D55" strokeWidth="2" />
            {/* New facade pergola & frame overlay */}
            <rect x="128" y="88" width="224" height="14" fill="#062D55" />
            <rect x="98" y="146" width="284" height="8" fill="#F5A000" />
            {/* Slatted modern cladding */}
            <g stroke="#062D55" strokeWidth="1.4" opacity="0.7">
              <line x1="120" y1="102" x2="120" y2="238" />
              <line x1="132" y1="102" x2="132" y2="238" />
              <line x1="144" y1="102" x2="144" y2="238" />
            </g>
            {/* Wide renovated aperture */}
            <rect x="176" y="166" width="128" height="72" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.8" />
            <line x1="218" y1="166" x2="218" y2="238" stroke="#062D55" strokeWidth="1.3" />
            <line x1="262" y1="166" x2="262" y2="238" stroke="#062D55" strokeWidth="1.3" />
            {/* Entrance door */}
            <rect x="322" y="166" width="38" height="72" fill="#062D55" fillOpacity="0.14" stroke="#062D55" strokeWidth="1.5" />
            {/* Upper awning */}
            <rect x="176" y="108" width="184" height="28" fill="#E9EEF4" stroke="#062D55" strokeWidth="1.4" />
            <line x1="98" y1="264" x2="382" y2="264" stroke="#525860" strokeWidth="1" />
            <line x1="98" y1="258" x2="98" y2="270" stroke="#525860" strokeWidth="1" />
            <line x1="382" y1="258" x2="382" y2="270" stroke="#525860" strokeWidth="1" />
          </g>
        )}

        {variant === 'compact-family' && (
          <g>
            {/* Narrow vertical townhouse G+2 */}
            <rect x="164" y="42" width="152" height="196" fill="#FFFFFF" stroke="#062D55" strokeWidth="2" />
            {/* Horizontal bands */}
            <rect x="154" y="34" width="172" height="8" fill="#062D55" />
            <rect x="158" y="102" width="164" height="7" fill="#062D55" />
            <rect x="158" y="168" width="164" height="7" fill="#062D55" />
            {/* Gold stairwell feature tower */}
            <rect x="278" y="42" width="18" height="196" fill="#F5A000" />
            {/* Windows per floor */}
            <rect x="184" y="56" width="76" height="36" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.5" />
            <rect x="184" y="120" width="76" height="38" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.5" />
            <rect x="184" y="186" width="76" height="52" fill="#E9EEF4" stroke="#062D55" strokeWidth="1.5" />
            {/* Small architectural trees / context ticks */}
            <line x1="92" y1="238" x2="92" y2="206" stroke="#9AA5B4" strokeWidth="1.5" />
            <circle cx="92" cy="196" r="14" fill="#DCE6F2" stroke="#9AA5B4" strokeWidth="1.2" />
            <line x1="386" y1="238" x2="386" y2="210" stroke="#9AA5B4" strokeWidth="1.5" />
            <circle cx="386" cy="200" r="12" fill="#DCE6F2" stroke="#9AA5B4" strokeWidth="1.2" />
            <line x1="164" y1="264" x2="316" y2="264" stroke="#525860" strokeWidth="1" />
            <line x1="164" y1="258" x2="164" y2="270" stroke="#525860" strokeWidth="1" />
            <line x1="316" y1="258" x2="316" y2="270" stroke="#525860" strokeWidth="1" />
          </g>
        )}

        {variant === 'floor-extension' && (
          <g>
            {/* Existing ground structure (muted slate) */}
            <rect x="86" y="152" width="308" height="86" fill="#EAEFF5" stroke="#525860" strokeWidth="1.8" strokeDasharray="6 3" />
            <rect x="114" y="176" width="64" height="36" fill="#FFFFFF" stroke="#525860" strokeWidth="1.2" />
            <rect x="206" y="176" width="64" height="36" fill="#FFFFFF" stroke="#525860" strokeWidth="1.2" />
            <rect x="304" y="176" width="52" height="62" fill="#FFFFFF" stroke="#525860" strokeWidth="1.2" />
            {/* New upper floor addition (crisp navy + gold highlight) */}
            <rect x="118" y="64" width="214" height="88" fill="#FFFFFF" stroke="#062D55" strokeWidth="2.2" />
            <rect x="108" y="56" width="234" height="8" fill="#062D55" />
            <rect x="118" y="144" width="276" height="8" fill="#F5A000" />
            {/* New wide terrace glazing */}
            <rect x="142" y="84" width="96" height="46" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.6" />
            <line x1="190" y1="84" x2="190" y2="130" stroke="#062D55" strokeWidth="1.2" />
            <rect x="256" y="84" width="52" height="60" fill="#DCE6F2" stroke="#062D55" strokeWidth="1.6" />
            {/* Terrace railing right side */}
            <line x1="332" y1="122" x2="394" y2="122" stroke="#062D55" strokeWidth="1.6" />
            <line x1="394" y1="122" x2="394" y2="144" stroke="#062D55" strokeWidth="1.6" />
            <line x1="354" y1="122" x2="354" y2="144" stroke="#062D55" strokeWidth="1" />
            <line x1="374" y1="122" x2="374" y2="144" stroke="#062D55" strokeWidth="1" />
            <line x1="86" y1="264" x2="394" y2="264" stroke="#525860" strokeWidth="1" />
            <line x1="86" y1="258" x2="86" y2="270" stroke="#525860" strokeWidth="1" />
            <line x1="394" y1="258" x2="394" y2="270" stroke="#525860" strokeWidth="1" />
          </g>
        )}

        {/* Quiet architectural corner label */}
        <text
          x="16"
          y="22"
          fill="#525860"
          fontSize="10"
          fontFamily="Manrope, Noto Sans Devanagari, sans-serif"
          fontWeight="600"
          letterSpacing="0.06em"
        >
          {representativeLabel}
        </text>
      </svg>
    </div>
  );
}
