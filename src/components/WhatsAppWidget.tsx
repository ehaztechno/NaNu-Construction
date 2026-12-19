import { useEffect, useRef, useState } from 'react';
import { MessageCircle, X, Phone, Send, ArrowUpRight } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, type Translations } from '../data/translations';

interface WhatsAppWidgetProps {
  t: Translations;
}

export function WhatsAppWidget({ t }: WhatsAppWidgetProps) {
  const [open, setOpen] = useState(false);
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
      className="fixed right-4 bottom-[72px] md:right-6 md:bottom-6 z-50 flex flex-col items-end"
    >
      {/* Quick-Chat Panel */}
      {open && (
        <div
          id="whatsapp-quick-chat-panel"
          role="dialog"
          aria-modal="false"
          aria-label="WhatsApp quick chat"
          className="wa-widget-panel mb-3 w-[min(calc(100vw-2rem),352px)] rounded-2xl bg-white border border-[#D0D0D0] shadow-[0_18px_48px_rgba(6,45,85,0.24)] overflow-hidden"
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

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="whatsapp-quick-chat-panel"
        aria-label={open ? t.whatsappWidget.closeLabel : t.whatsappWidget.openLabel}
        className={`group inline-flex items-center justify-center gap-2.5 h-12 sm:h-14 rounded-full shadow-[0_10px_28px_rgba(6,45,85,0.28)] border border-white/25 transition-all duration-200 cursor-pointer ${
          open
            ? 'w-12 sm:w-14 bg-[#062D55] text-white hover:bg-[#0B3E73]'
            : 'px-4 sm:px-5 bg-[#128C7E] text-white hover:bg-[#0E7468] hover:-translate-y-0.5'
        }`}
      >
        {open ? (
          <X className="w-5 h-5 sm:w-6 sm:h-6" aria-hidden="true" />
        ) : (
          <>
            <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-bold whitespace-nowrap">
              {t.whatsappWidget.buttonLabel}
            </span>
          </>
        )}
      </button>
    </div>
  );
}
