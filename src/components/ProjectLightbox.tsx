import { useEffect } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BUSINESS,
  buildWhatsAppUrl,
  type Language,
  type ProjectLocalized,
  type Translations,
} from '../data/translations';
import { PROJECT_IMAGES } from '../lib/images';

interface ProjectLightboxProps {
  projects: ProjectLocalized[];
  activeIndex: number | null;
  lang: Language;
  t: Translations;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function ProjectLightbox({
  projects,
  activeIndex,
  lang,
  t,
  onClose,
  onSelectIndex,
}: ProjectLightboxProps) {
  const isOpen = activeIndex !== null && projects[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + projects.length) % projects.length);
      } else if (e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % projects.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, projects.length, onClose, onSelectIndex]);

  if (!isOpen || activeIndex === null) return null;

  const project = projects[activeIndex];
  const photo = PROJECT_IMAGES[project.variant];
  const isHi = lang === 'hi';
  const waText = `${t.hero.defaultWhatsappMessage}\n\n${project.title} (${project.categoryLabel}, ${project.plotSize})`;

  const handlePrev = () => {
    onSelectIndex((activeIndex - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    onSelectIndex((activeIndex + 1) % projects.length);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-6 bg-[#041F3B]/90 backdrop-blur-sm lightbox-backdrop"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="lightbox-panel relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[#062D55] border border-white/15 shadow-2xl grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={isHi ? 'बंद करें' : 'Close photo viewer'}
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-[#041F3B]/85 hover:bg-[#F5A000] text-white hover:text-[#062D55] border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Left: Full sharp image viewer */}
        <div className="relative lg:col-span-8 bg-[#041F3B] flex items-center justify-center min-h-[260px] sm:min-h-[380px] lg:min-h-[480px] overflow-hidden">
          <img
            src={photo.src}
            alt={isHi ? photo.altHi : photo.altEn}
            referrerPolicy="no-referrer"
            className="w-full h-full max-h-[68vh] lg:max-h-[82vh] object-cover object-center"
          />

          <div
            className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#041F3B]/65 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          <span className="absolute top-4 left-4 text-[10px] font-semibold tracking-[0.12em] uppercase text-white/95 drop-shadow">
            {t.projects.representativeLabel} · {activeIndex + 1} / {projects.length}
          </span>

          {projects.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label={isHi ? 'पिछली फ़ोटो' : 'Previous photo'}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#041F3B]/80 hover:bg-[#F5A000] text-white hover:text-[#062D55] border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={isHi ? 'अगली फ़ोटो' : 'Next photo'}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#041F3B]/80 hover:bg-[#F5A000] text-white hover:text-[#062D55] border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {/* Right: Project Details + Direct WhatsApp / Call actions */}
        <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between text-white">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-[#F5A000]">
              {project.categoryLabel} · {project.plotSize}
            </p>
            <h3 className="mt-2 text-xl sm:text-2xl font-bold leading-snug text-white">
              {project.title}
            </h3>
            <p className="mt-2 text-xs text-[#CBD5E1] flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#F5A000] shrink-0" aria-hidden="true" />
              <span>{project.location}</span>
            </p>
            <p className="mt-4 text-sm text-[#E2E8F0] leading-relaxed">{project.description}</p>
          </div>

          <div className="mt-6 pt-5 border-t border-white/15 space-y-2.5">
            <a
              href={buildWhatsAppUrl(waText)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.projects.ctaLink}</span>
            </a>
            <a
              href={BUSINESS.primaryPhoneHref}
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-white/30 hover:border-white text-white font-semibold text-sm transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
              <span>{BUSINESS.primaryPhone}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
