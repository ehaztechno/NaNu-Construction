import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BUSINESS, type Language, type Translations } from '../data/translations';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  t: Translations;
  lang: Language;
  onClose: () => void;
}

export function LegalModal({ docType, t, lang, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [docType, onClose]);

  if (!docType) return null;

  const isPrivacy = docType === 'privacy';
  const address = lang === 'hi' ? BUSINESS.addressHi : BUSINESS.addressEn;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#041F3B]/70"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white border border-[#D0D0D0] shadow-2xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EAECEF]">
          <h3 id="legal-modal-title" className="text-xl font-bold text-[#062D55]">
            {isPrivacy ? t.legal.privacyTitle : t.legal.termsTitle}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-lg border border-[#D0D0D0] flex items-center justify-center text-[#292929] hover:bg-[#F5F7FA] cursor-pointer shrink-0"
            aria-label={t.legal.close}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm text-[#525860] leading-relaxed">
          <p className="font-semibold text-[#292929]">
            {isPrivacy ? t.legal.placeholderHeadingPrivacy : t.legal.placeholderHeadingTerms}
          </p>
          <p>{isPrivacy ? t.legal.privacyBody : t.legal.termsBody}</p>
          <p className="text-xs text-[#525860]">
            {t.legal.officePrefix}: {address} · {t.legal.phonePrefix}: {BUSINESS.primaryPhone} /{' '}
            {BUSINESS.secondaryPhone}
          </p>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 rounded-lg bg-[#062D55] hover:bg-[#0B3E73] text-white font-semibold text-sm cursor-pointer transition-colors"
          >
            {t.legal.close}
          </button>
        </div>
      </div>
    </div>
  );
}
