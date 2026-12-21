import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, Phone, Send, ArrowUpRight } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, type Translations } from '../data/translations';

interface WhatsAppWidgetProps {
  t: Translations;
}

/** Friendly animated NaNu site engineer gesturing toward the chat button while relaxing with chai */
function RelaxingEngineerMascot() {
  return (
    <svg
      viewBox="0 0 72 68"
      fill="none"
      aria-hidden="true"
      className="w-[62px] h-[58px] sm:w-[70px] sm:h-[66px] overflow-visible drop-shadow-[0_6px_12px_rgba(4,31,59,0.28)] select-none pointer-events-none"
    >
      <g className="wa-mascot-body">
        {/* Subtle navy badge ground shadow behind torso */}
        <ellipse cx="36" cy="60" rx="20" ry="5" fill="#041F3B" fillOpacity="0.2" />

        {/* Viewer-left arm: relaxed, holding a warm steaming chai mug ("relax ho jaao") in clear view */}
        <g className="wa-mascot-relax">
          <path
            d="M24 42 C19 45, 17 50, 20 53"
            stroke="#062D55"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* Relaxing hand */}
          <circle cx="19.5" cy="52.5" r="3.6" fill="#F2B88B" stroke="#062D55" strokeWidth="1.3" />
          {/* Warm chai cup */}
          <g transform="translate(10.5, 44.5)">
            <rect
              x="0"
              y="2.5"
              width="7.8"
              height="8.4"
              rx="2"
              fill="#FFFFFF"
              stroke="#062D55"
              strokeWidth="1.4"
            />
            <path
              d="M0 4.4 C-2.6 4.4, -2.6 8.6, 0 8.6"
              stroke="#062D55"
              strokeWidth="1.3"
              fill="none"
              strokeLinecap="round"
            />
            <rect x="1.1" y="3.8" width="5.6" height="2" rx="0.8" fill="#B46E00" />
            {/* Tiny animated steam wisps */}
            <path
              className="wa-mascot-steam-1"
              d="M2.6 0.8 C1.6 -0.8, 3.6 -1.8, 2.5 -3.6"
              stroke="#FFFFFF"
              strokeWidth="1.3"
              strokeLinecap="round"
              fill="none"
            />
            <path
              className="wa-mascot-steam-2"
              d="M5.4 0.8 C6.4 -0.8, 4.4 -1.8, 5.5 -3.6"
              stroke="#F5A000"
              strokeWidth="1.2"
              strokeLinecap="round"
              fill="none"
            />
          </g>
        </g>

        {/* Torso: Navy engineering vest with Gold safety stripes */}
        <path
          d="M22 60 C22 44, 27 38, 36 38 C45 38, 50 44, 50 60 Z"
          fill="#062D55"
          stroke="#041F3B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Crisp white polo collar */}
        <path
          d="M31.5 38.4 L36 44 L40.5 38.4 Z"
          fill="#FFFFFF"
          stroke="#041F3B"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Gold safety reflective stripes */}
        <path
          d="M25.5 49 L46.5 49"
          stroke="#F5A000"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d="M29.5 41.5 L29.5 58 M42.5 41.5 L42.5 58"
          stroke="#F5A000"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Pocket badge */}
        <rect x="33" y="45" width="6" height="2.4" rx="1" fill="#25D366" />

        {/* Viewer-right arm: waves hello & gestures directly toward the WhatsApp chat button */}
        <g className="wa-mascot-beckon">
          <path
            d="M48 41 C54 39, 59 36, 62 31"
            stroke="#062D55"
            strokeWidth="7.2"
            strokeLinecap="round"
          />
          <path
            d="M48 41 C54 39, 59 36, 62 31"
            stroke="#F5A000"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeDasharray="2 5"
          />
          {/* Friendly open hand gesturing toward "Quick Chat" */}
          <circle cx="62.8" cy="29.6" r="4.1" fill="#F2B88B" stroke="#062D55" strokeWidth="1.4" />
          <path
            d="M60.6 27 L59.6 24.9 M62.5 26.2 L62.5 23.8 M64.4 26.8 L65.2 24.4"
            stroke="#062D55"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>

        {/* Head & Gold Construction Hard-Hat */}
        <g className="wa-mascot-head">
          {/* Neck */}
          <rect x="32.8" y="33.5" width="6.4" height="6" rx="2.5" fill="#E3A474" />
          {/* Ears */}
          <circle cx="24.6" cy="25.8" r="2.7" fill="#E8AC7E" stroke="#062D55" strokeWidth="1.2" />
          <circle cx="47.4" cy="25.8" r="2.7" fill="#E8AC7E" stroke="#062D55" strokeWidth="1.2" />
          {/* Face */}
          <circle cx="36" cy="25.5" r="11.2" fill="#F2B88B" stroke="#062D55" strokeWidth="1.6" />
          {/* Warm blush cheeks */}
          <ellipse cx="29.6" cy="28.3" rx="2" ry="1.1" fill="#E57A66" fillOpacity="0.4" />
          <ellipse cx="42.4" cy="28.3" rx="2" ry="1.1" fill="#E57A66" fillOpacity="0.4" />
          {/* Happy eyebrows */}
          <path
            d="M29.4 21.5 Q31.4 20.1 33.4 21.4"
            stroke="#062D55"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M38.6 21.4 Q40.6 20.1 42.6 21.5"
            stroke="#062D55"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          {/* Blinking friendly eyes */}
          <ellipse className="wa-mascot-eye" cx="31.5" cy="24.4" rx="1.5" ry="1.7" fill="#041F3B" />
          <ellipse className="wa-mascot-eye" cx="40.5" cy="24.4" rx="1.5" ry="1.7" fill="#041F3B" />
          <circle cx="32.0" cy="23.8" r="0.55" fill="#FFFFFF" />
          <circle cx="41.0" cy="23.8" r="0.55" fill="#FFFFFF" />
          {/* Friendly mustache & big calm smile */}
          <path
            d="M31.6 30.2 Q36 33.7 40.4 30.2"
            stroke="#062D55"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          {/* Gold safety hard-hat */}
          <path
            d="M23.5 19.6 C23.5 10.6, 48.5 10.6, 48.5 19.6 Z"
            fill="#F5A000"
            stroke="#041F3B"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Hat center ridge */}
          <path
            d="M33.2 12.2 C33.2 10.4, 38.8 10.4, 38.8 12.2 L39.5 18.8 L32.5 18.8 Z"
            fill="#FFB929"
            stroke="#041F3B"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
          {/* Hat brim */}
          <path
            d="M21 19.5 C26 17.8, 46 17.8, 51 19.5 C51.4 20.6, 50.6 21.4, 49.4 21.4 L22.6 21.4 C21.4 21.4, 20.6 20.6, 21 19.5 Z"
            fill="#DC8F00"
            stroke="#041F3B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Subtle helmet highlight */}
          <path
            d="M27.4 16.5 C28.6 14.3, 30.6 13.4, 31.8 13.2"
            stroke="#FFF4CC"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      </g>
    </svg>
  );
}

export function WhatsAppWidget({ t }: WhatsAppWidgetProps) {
  const [open, setOpen] = useState(false);
  const [bubbleHidden, setBubbleHidden] = useState(false);
  const [draft, setDraft] = useState('');
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    window.setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 140);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  const outgoingMessage = draft.trim() || t.whatsappWidget.defaultCustomMessage;
  const primaryWaHref = buildWhatsAppUrl(outgoingMessage);
  const secondaryWaHref = buildWhatsAppUrl(outgoingMessage, true);

  return (
    <div
      ref={containerRef}
      className="fixed right-3 bottom-[68px] sm:right-5 md:right-6 md:bottom-6 z-50 flex flex-col items-end"
    >
      {/* Quick-Chat Panel */}
      {open && (
        <div
          id="whatsapp-quick-chat-panel"
          role="dialog"
          aria-modal="false"
          aria-label="WhatsApp quick chat"
          className="wa-widget-panel mb-3 w-[min(calc(100vw-1.5rem),356px)] rounded-2xl bg-white border border-[#D0D0D0] shadow-[0_18px_48px_rgba(6,45,85,0.24)] overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#062D55] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center p-1 shrink-0">
                <img
                  src="/assets/aistudio/NaNu-Construction-Icon-Transparent_13b22b8f.png"
                  alt="NaNu Construction"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white leading-tight truncate">
                  {BUSINESS.name}
                </p>
                <p className="text-xs text-[#CBD5E1] leading-tight truncate mt-0.5">
                  {t.whatsappWidget.subtitle}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.whatsappWidget.closeLabel}
              className="w-9 h-9 rounded-lg hover:bg-white/10 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="p-4 bg-[#F5F7FA] space-y-3.5 max-h-[60vh] overflow-y-auto">
            {/* Greeting bubble */}
            <div className="bg-white border border-[#EAECEF] rounded-2xl rounded-tl-sm px-3.5 py-3 shadow-xs">
              <p className="text-xs sm:text-[13px] text-[#292929] leading-relaxed">
                {t.whatsappWidget.greeting}
              </p>
            </div>

            {/* One-tap quick topic buttons */}
            <div>
              <p className="text-[11px] font-semibold text-[#525860] mb-2 px-0.5">
                {t.whatsappWidget.quickPromptsLabel}
              </p>
              <div className="grid grid-cols-1 gap-1.5">
                {t.whatsappWidget.quickPrompts.map((prompt) => (
                  <a
                    key={prompt.label}
                    href={buildWhatsAppUrl(prompt.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-2 min-h-[40px] px-3 py-2 rounded-xl bg-white border border-[#D0D0D0] hover:border-[#062D55] hover:bg-[#EDF2F7] text-xs font-semibold text-[#062D55] transition-colors"
                  >
                    <span>{prompt.label}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#128C7E] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Composer + Direct Launch Actions */}
          <div className="p-3.5 bg-white border-t border-[#EAECEF] space-y-2.5">
            <label htmlFor="wa-quick-draft" className="sr-only">
              {t.whatsappWidget.inputLabel}
            </label>
            <input
              ref={inputRef}
              id="wa-quick-draft"
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  const link = document.createElement('a');
                  link.href = primaryWaHref;
                  link.target = '_blank';
                  link.rel = 'noopener noreferrer';
                  link.click();
                }
              }}
              placeholder={t.whatsappWidget.inputPlaceholder}
              className="w-full min-h-[42px] px-3.5 py-2 rounded-xl border border-[#D0D0D0] text-xs sm:text-sm text-[#292929] placeholder:text-[#767D87] focus:outline-none focus:ring-2 focus:ring-[#F5A000]/40 focus:border-[#062D55]"
            />

            <a
              href={primaryWaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7468] text-white text-xs sm:text-sm font-bold px-4 transition-colors tabular-nums"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.whatsappWidget.sendBtn}</span>
            </a>

            <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px] font-semibold">
              <a
                href={secondaryWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#062D55] hover:text-[#128C7E] underline underline-offset-4 tabular-nums transition-colors"
              >
                {t.whatsappWidget.sendSecondaryBtn}
              </a>
              <a
                href={BUSINESS.primaryPhoneHref}
                className="inline-flex items-center gap-1 text-[#525860] hover:text-[#062D55] tabular-nums transition-colors"
              >
                <Phone className="w-3 h-3 text-[#F5A000]" aria-hidden="true" />
                <span>{t.whatsappWidget.callInstead}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toggle Button + Animated Gesturing Site Engineer */}
      {open ? (
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-expanded="true"
          aria-controls="whatsapp-quick-chat-panel"
          aria-label={t.whatsappWidget.closeLabel}
          className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#062D55] text-white hover:bg-[#0B3E73] border border-white/25 shadow-[0_12px_28px_rgba(6,45,85,0.34)] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
        </button>
      ) : (
        <div className="relative flex flex-col items-end">
          {/* Compact friendly speech bubble from the engineer */}
          {!bubbleHidden && (
            <div className="wa-speech-bubble relative mb-1.5 mr-4 sm:mr-6 flex items-center gap-1.5 rounded-2xl bg-white border border-[#D0D0D0] shadow-[0_10px_26px_rgba(6,45,85,0.18)] pl-3 pr-1.5 py-1.5">
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="text-left text-[11px] sm:text-xs font-bold text-[#062D55] hover:text-[#0F8A7B] leading-tight whitespace-nowrap transition-colors cursor-pointer"
              >
                {t.whatsappWidget.bubbleHint}
              </button>
              <button
                type="button"
                onClick={() => setBubbleHidden(true)}
                aria-label={t.whatsappWidget.bubbleDismiss}
                className="w-5 h-5 rounded-full text-[#767D87] hover:text-[#062D55] hover:bg-[#F5F7FA] flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
              {/* Small speech bubble tail pointing toward the engineer's helmet */}
              <span
                aria-hidden="true"
                className="absolute -bottom-[5px] right-16 sm:right-20 w-2.5 h-2.5 bg-white border-r border-b border-[#D0D0D0] rotate-45"
              />
            </div>
          )}

          {/* Animated engineer tucked cleanly beside & slightly above the green WhatsApp pill */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded="false"
            aria-controls="whatsapp-quick-chat-panel"
            aria-label={t.whatsappWidget.openLabel}
            className="group relative flex items-end cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A000] rounded-full"
          >
            {/* Friendly waving/gesturing engineer holding a warm chai mug */}
            <span className="-mr-4 sm:-mr-5 mb-1 relative z-20 transition-transform duration-200 group-hover:-translate-y-1">
              <RelaxingEngineerMascot />
            </span>

            {/* Emerald WhatsApp Quick Chat Pill with gentle outward glow ring */}
            <span className="relative z-10 inline-flex items-center justify-center">
              <span
                aria-hidden="true"
                className="wa-pulse-ring absolute inset-0 rounded-full bg-[#12A36E]/45 pointer-events-none"
              />
              <span className="relative inline-flex items-center justify-center gap-2 h-12 sm:h-13 pl-5 pr-4 sm:pl-6 sm:pr-5 rounded-full bg-gradient-to-r from-[#0F8A7B] to-[#12A36E] group-hover:from-[#0C7568] group-hover:to-[#0E8D5E] text-white border border-white/30 shadow-[0_12px_30px_rgba(18,140,126,0.42)] group-hover:-translate-y-0.5 transition-all duration-200">
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-bold whitespace-nowrap">
                  {t.whatsappWidget.buttonLabel}
                </span>
              </span>
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
