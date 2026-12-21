import { useEffect, useState, type CSSProperties } from 'react';
import {
  Home,
  KeyRound,
  Compass,
  Layers,
  Paintbrush2,
  Hammer,
  FileSpreadsheet,
  ShieldCheck,
  Users,
  CalendarClock,
  MapPin,
  PhoneCall,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Phone,
  MessageCircle,
  Quote,
  Star,
  StarHalf,
  Maximize2,
} from 'lucide-react';
import {
  BUSINESS,
  buildWhatsAppUrl,
  type Language,
  type ServiceLocalized,
  type Translations,
  type WhyChooseLocalized,
} from '../data/translations';
import { ArchitecturalVisual } from './ArchitecturalVisual';
import { PROJECT_IMAGES, SITE_IMAGES } from '../lib/images';
import { SectionBrandMark } from './SectionBrandMark';
import { TiltCard } from './TiltCard';
import { ProjectLightbox } from './ProjectLightbox';
import { ProcessFloorProgress } from './BuildProgressRail';

const SERVICE_ICON_MAP: Record<ServiceLocalized['icon'], typeof Home> = {
  home: Home,
  key: KeyRound,
  compass: Compass,
  layers: Layers,
  paintbrush: Paintbrush2,
  hammer: Hammer,
};

const WHY_ICON_MAP: Record<WhyChooseLocalized['icon'], typeof ShieldCheck> = {
  file: FileSpreadsheet,
  shield: ShieldCheck,
  users: Users,
  calendar: CalendarClock,
  map: MapPin,
  phone: PhoneCall,
};

function SectionActionStrip({
  t,
  compactMobile = false,
}: {
  t: Translations;
  compactMobile?: boolean;
}) {
  return (
    <div
      className={`${
        compactMobile ? 'mt-6 pt-5 sm:mt-10 sm:pt-8 gap-3 sm:gap-4' : 'mt-10 pt-8 gap-4'
      } border-t border-[#EAECEF] flex flex-col sm:flex-row sm:items-center justify-between`}
    >
      <p className="text-sm font-medium text-[#525860]">{t.services.stripText}</p>
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] text-sm font-bold transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>{t.nav.whatsappBtn}</span>
        </a>
        <a
          href={BUSINESS.primaryPhoneHref}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-lg border border-[#D0D0D0] hover:border-[#062D55] text-[#062D55] text-sm font-semibold transition-colors whitespace-nowrap tabular-nums"
        >
          <Phone className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
          <span>{BUSINESS.primaryPhone}</span>
        </a>
      </div>
    </div>
  );
}

export function ServicesSection({ t, lang }: { t: Translations; lang: Language }) {
  const [bannerFailed, setBannerFailed] = useState(false);

  return (
    <section id="services" className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="anim-service-head max-w-2xl mb-10" data-scroll-anim>
          <SectionBrandMark kicker={t.services.kicker} className="mb-2.5" />
          <h2 className="text-3xl sm:text-4xl font-bold text-[#062D55] leading-tight">
            {t.services.heading}
          </h2>
          <span
            aria-hidden="true"
            data-scroll-anim
            className="anim-rule block w-16 h-[3px] bg-[#F5A000] mt-4 rounded-full"
          />
          <p className="mt-4 text-base text-[#525860] leading-relaxed">{t.services.subheading}</p>
        </div>

        {/* Construction Site Visual Strip */}
        <div
          data-scroll-anim
          className="anim-service-head relative mb-10 rounded-2xl overflow-hidden border border-[#D0D0D0] bg-[#062D55] h-44 sm:h-56"
        >
          {!bannerFailed && (
            <img
              src={SITE_IMAGES.activeStructure}
              alt={
                lang === 'hi'
                  ? 'प्रयागराज में सक्रिय आरसीसी छत स्लैब और ईंट चिनाई निर्माण कार्य'
                  : 'Active RCC roof slab reinforcement, shuttering, and brick masonry construction site'
              }
              onError={() => setBannerFailed(true)}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          )}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#041F3B]/90 via-[#062D55]/60 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8 max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#F5A000]">
              {lang === 'hi' ? 'सक्रिय निर्माण कार्य' : 'Active site execution'}
            </p>
            <p className="mt-1.5 text-lg sm:text-2xl font-bold text-white leading-snug">
              {lang === 'hi'
                ? 'आरसीसी ढांचा · ईंट चिनाई · टर्नकी फ़िनिशिंग'
                : 'RCC Structure · Brick Masonry · Turnkey Finishing'}
            </p>
          </div>
          <span className="hidden sm:block absolute top-4 right-5 text-[10px] font-semibold tracking-[0.12em] uppercase text-white/85 drop-shadow">
            {t.projects.representativeLabel}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.services.items.map((service, idx) => {
            const Icon = SERVICE_ICON_MAP[service.icon];
            const animStyle = { '--anim-delay': `${idx * 75}ms` } as CSSProperties;
            return (
              <TiltCard
                key={service.id}
                style={animStyle}
                maxTilt={4}
                className="anim-service-card group flex flex-col h-full rounded-2xl border border-[#D0D0D0] bg-white hover:border-[#062D55]/50 hover:shadow-[0_14px_32px_rgba(6,45,85,0.1)] transition-[border-color,box-shadow] duration-200"
              >
                <article className="flex flex-col h-full p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#F5F7FA] border border-[#EAECEF] flex items-center justify-center text-[#062D55] group-hover:bg-[#062D55] group-hover:text-[#F5A000] transition-colors">
                      <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-[#525860]">{service.scopeNote}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#062D55] leading-snug">{service.title}</h3>
                  <p className="mt-2.5 text-sm text-[#525860] leading-relaxed flex-1">
                    {service.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#EAECEF]">
                    <a
                      href={buildWhatsAppUrl(service.whatsappTopic)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#062D55] hover:text-[#B46E00] transition-colors min-h-[36px]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
                      <span>{t.services.ctaLink}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#525860]" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </TiltCard>
            );
          })}
        </div>

        <SectionActionStrip t={t} />
      </div>
    </section>
  );
}

export function WhyChooseSection({ t, lang }: { t: Translations; lang: Language }) {
  const [aboutImgFailed, setAboutImgFailed] = useState(false);

  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[#F5F7FA] border-y border-[#D0D0D0]/70 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column: Honest introduction, site inspection photo & placeholder proof counters */}
          <div className="anim-about-left lg:col-span-5 space-y-6" data-scroll-anim>
            <div>
              <SectionBrandMark kicker={t.about.kicker} className="mb-2.5" />
              <h2 className="text-3xl sm:text-4xl font-bold text-[#062D55] leading-tight">
                {t.about.heading}
              </h2>
              <span
                aria-hidden="true"
                data-scroll-anim
                className="anim-rule block w-16 h-[3px] bg-[#F5A000] mt-4 rounded-full"
              />
              <p className="mt-4 text-base text-[#525860] leading-relaxed">{t.about.body}</p>
            </div>

            {!aboutImgFailed && (
              <figure className="relative rounded-2xl overflow-hidden border border-[#D0D0D0] bg-[#062D55]">
                <img
                  src={SITE_IMAGES.aboutInspection}
                  alt={
                    lang === 'hi'
                      ? 'निर्माण स्थल पर नक्शे की जांच करते सिविल इंजीनियर और साइट सुपरवाइज़र'
                      : 'Civil engineer and site supervisor inspecting architectural blueprints on an active construction site'
                  }
                  onError={() => setAboutImgFailed(true)}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover object-top"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#041F3B]/85 via-[#041F3B]/45 to-transparent px-4 py-3 flex items-center justify-between gap-2 text-xs text-white">
                  <span className="font-semibold">
                    {lang === 'hi'
                      ? 'साइट निरीक्षण और गुणवत्ता जांच'
                      : 'On-site supervision & drawing checks'}
                  </span>
                  <span className="text-[10px] font-medium tracking-[0.08em] uppercase text-white/80 shrink-0">
                    {t.projects.representativeLabel}
                  </span>
                </figcaption>
              </figure>
            )}

            <div className="rounded-2xl border border-[#D0D0D0] bg-white p-6">
              <div className="grid grid-cols-3 gap-4 divide-x divide-[#EAECEF]">
                {t.about.stats.map((stat, idx) => (
                  <div
                    key={stat.label}
                    data-scroll-anim
                    style={{ '--anim-delay': `${180 + idx * 100}ms` } as CSSProperties}
                    className={`anim-about-stat ${idx > 0 ? 'pl-4' : ''}`}
                  >
                    <p className="text-2xl sm:text-3xl font-bold text-[#062D55] tabular-nums">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#292929] leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-4 pt-3 border-t border-[#EAECEF] text-xs text-[#525860]">
                {t.about.statsNote}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] text-sm font-bold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.about.primaryCta}</span>
              </a>
              <a
                href={BUSINESS.primaryPhoneHref}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg border border-[#062D55] text-[#062D55] hover:bg-[#062D55]/5 text-sm font-semibold transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{t.about.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Right column: 6 Benefit blocks */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
            {t.about.items.map((item, idx) => {
              const Icon = WHY_ICON_MAP[item.icon];
              return (
                <div
                  key={item.title}
                  data-scroll-anim
                  style={{ '--anim-delay': `${idx * 85}ms` } as CSSProperties}
                  className="anim-about-right flex items-start gap-4 pb-6 border-b border-[#D0D0D0]/70 sm:border-b-0 sm:pb-0"
                >
                  <div className="w-10 h-10 rounded-lg bg-white border border-[#D0D0D0] flex items-center justify-center text-[#062D55] shrink-0">
                    <Icon className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#062D55] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#525860] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProcessSection({ t, lang }: { t: Translations; lang: Language }) {
  const [bgFailed, setBgFailed] = useState(false);

  return (
    <section
      id="process"
      className="py-16 sm:py-24 bg-[#062D55] text-white relative overflow-hidden"
    >
      {!bgFailed && (
        <img
          src={SITE_IMAGES.activeStructure}
          alt=""
          aria-hidden="true"
          onError={() => setBgFailed(true)}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-20 pointer-events-none"
        />
      )}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#041F3B]/88 via-[#062D55]/82 to-[#041F3B]/92 pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute inset-0 blueprint-grid opacity-35 pointer-events-none" aria-hidden="true" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="anim-process-head max-w-2xl mb-10" data-scroll-anim>
          <SectionBrandMark tone="dark" kicker={t.process.kicker} className="mb-2.5" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            {t.process.heading}
          </h2>
          <span
            aria-hidden="true"
            data-scroll-anim
            className="anim-rule block w-16 h-[3px] bg-[#F5A000] mt-4 rounded-full"
          />
          <p className="mt-4 text-base text-[#CBD5E1] leading-relaxed">{t.process.subheading}</p>
        </div>

        {/* Live Floor-by-Floor House Builder strip (visible on mobile & desktop) */}
        <ProcessFloorProgress lang={lang} />

        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {t.process.steps.map((item, idx) => (
            <li
              key={item.step}
              data-scroll-anim
              style={{ '--anim-delay': `${idx * 90}ms` } as CSSProperties}
              className="anim-process-step relative flex md:flex-col gap-4 md:gap-0 rounded-2xl border border-white/15 bg-white/[0.04] p-6"
            >
              {idx < t.process.steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="md:hidden absolute left-[43px] top-[68px] -bottom-6 w-px bg-[#F5A000]/40"
                />
              )}

              <div className="flex items-center gap-3 md:mb-5 shrink-0">
                <span className="anim-step-badge w-10 h-10 rounded-full bg-[#F5A000] text-[#062D55] font-bold text-sm flex items-center justify-center tabular-nums">
                  {item.step}
                </span>
                <span aria-hidden="true" className="hidden md:block flex-1 h-px bg-white/15" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-white leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">{item.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#E2E8F0]">{t.process.ctaPrompt}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={BUSINESS.primaryPhoneHref}
              className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] font-bold text-sm transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{t.process.primaryCta}</span>
            </a>
            <a
              href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg border border-white/30 hover:border-white text-white font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
              <span>{t.process.secondaryCta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection({ t, lang }: { t: Translations; lang: Language }) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'new' | 'turnkey' | 'renovation'>('all');
  const [filterSwitched, setFilterSwitched] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredProjects =
    activeFilter === 'all'
      ? t.projects.items
      : t.projects.items.filter((project) => project.categoryKey === activeFilter);

  const activeFilterLabel = t.projects.filters.find((f) => f.key === activeFilter)?.label || '';

  useEffect(() => {
    if (!filterSwitched) return;
    // Immediately reveal freshly filtered cards so none ever get stuck hidden
    const cards = document.querySelectorAll('#projects .anim-project-curtain');
    cards.forEach((card) => {
      card.classList.remove('is-visible');
      void (card as HTMLElement).offsetWidth;
      card.classList.add('is-visible');
    });
  }, [activeFilter, filterSwitched]);

  return (
    <section id="projects" className="py-10 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-5 sm:mb-10">
          <div className="anim-projects-head max-w-2xl" data-scroll-anim>
            <SectionBrandMark kicker={t.projects.kicker} className="mb-1.5 sm:mb-2.5" />
            <h2 className="text-3xl sm:text-4xl font-bold text-[#062D55] leading-tight">
              {t.projects.heading}
            </h2>
            <p className="mt-2 sm:mt-3 text-sm sm:text-base text-[#525860] leading-relaxed">
              {t.projects.subheading}
            </p>
          </div>

          <div
            role="group"
            aria-label={t.projects.heading}
            className="inline-flex flex-wrap gap-1.5 p-1.5 bg-[#F5F7FA] border border-[#D0D0D0] rounded-xl self-start lg:self-auto"
          >
            {t.projects.filters.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => {
                    setFilterSwitched(true);
                    setActiveFilter(filter.key);
                  }}
                  aria-pressed={isActive}
                  className={`min-h-[38px] sm:min-h-[40px] px-3.5 sm:px-4 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#062D55] text-white shadow-sm'
                      : 'text-[#292929] hover:text-[#062D55] hover:bg-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="text-xs font-medium text-[#525860] mb-3 sm:mb-6" aria-live="polite">
          {t.projects.showingPrefix} {filteredProjects.length}{' '}
          {filteredProjects.length === 1
            ? t.projects.showingSingular
            : t.projects.showingPlural}
          {activeFilter !== 'all' ? ` ${t.projects.showingIn} ${activeFilterLabel}` : ''}.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredProjects.map((project, idx) => {
            const waText = `${t.hero.defaultWhatsappMessage}\n\n${project.title} (${project.categoryLabel}, ${project.plotSize})`;
            return (
              <TiltCard
                key={project.id}
                style={{ '--anim-delay': `${idx * 85}ms` } as CSSProperties}
                maxTilt={4.5}
                className="anim-project-curtain group flex flex-col rounded-2xl border border-[#D0D0D0] bg-white overflow-hidden hover:border-[#062D55]/50 hover:shadow-[0_14px_34px_rgba(6,45,85,0.12)] transition-[border-color,box-shadow] duration-200"
              >
                <article className="flex flex-col h-full">
                  {(() => {
                    const photo = PROJECT_IMAGES[project.variant];
                    const hasFailed = Boolean(failedImages[project.id]);
                    if (hasFailed) {
                      return (
                        <ArchitecturalVisual
                          variant={project.variant}
                          title={project.title}
                          representativeLabel={t.projects.representativeLabel}
                        />
                      );
                    }
                    return (
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={
                          lang === 'hi'
                            ? `${project.title} की फ़ोटो बड़ी करके देखें`
                            : `View larger photo of ${project.title}`
                        }
                        className="relative aspect-[4/3] w-full overflow-hidden bg-[#062D55] text-left cursor-zoom-in block focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#F5A000]"
                      >
                        <img
                          src={photo.src}
                          alt={lang === 'hi' ? photo.altHi : photo.altEn}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                          }
                          className={`w-full h-full object-cover ${photo.objectClass} transition-transform duration-500 ease-out group-hover:scale-105`}
                        />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-[#041F3B]/70 via-transparent to-[#041F3B]/35 pointer-events-none"
                          aria-hidden="true"
                        />
                        <span className="absolute top-3 left-3 text-[10px] font-semibold tracking-[0.12em] uppercase text-white/95 drop-shadow-[0_1px_2px_rgba(4,31,59,0.85)]">
                          {t.projects.representativeLabel}
                        </span>
                        <span
                          aria-hidden="true"
                          className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#041F3B]/80 text-white border border-white/25 flex items-center justify-center opacity-90 group-hover:bg-[#F5A000] group-hover:text-[#062D55] group-hover:border-[#F5A000] transition-colors"
                        >
                          <Maximize2 className="w-4 h-4" />
                        </span>
                      </button>
                    );
                  })()}

                  <div className="p-4 sm:p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#525860] mb-1.5 sm:mb-2">
                      <span className="text-[#062D55] font-semibold">{project.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{project.plotSize}</span>
                    </div>

                    <h3 className="text-lg font-bold text-[#062D55] leading-snug">{project.title}</h3>
                    <p className="mt-1 text-xs font-medium text-[#525860] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#F5A000] shrink-0" aria-hidden="true" />
                      <span>{project.location}</span>
                    </p>

                    <p className="mt-2 sm:mt-3 text-sm text-[#525860] leading-relaxed flex-1">
                      {project.description}
                    </p>

                    <div className="mt-3.5 pt-3 sm:mt-5 sm:pt-4 border-t border-[#EAECEF]">
                      <a
                        href={buildWhatsAppUrl(waText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#062D55] hover:text-[#B46E00] transition-colors min-h-[36px]"
                      >
                        <MessageCircle className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
                        <span>{t.projects.ctaLink}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#525860]" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </TiltCard>
            );
          })}
        </div>

        <SectionActionStrip t={t} compactMobile />
      </div>

      <ProjectLightbox
        projects={filteredProjects}
        activeIndex={lightboxIndex}
        lang={lang}
        t={t}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </section>
  );
}

function StarRow({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const iconClass = size === 'md' ? 'w-5 h-5' : 'w-4 h-4';
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div
      className="inline-flex items-center gap-0.5 text-[#F5A000]"
      role="img"
      aria-label={`Rated ${rating} out of 5 stars`}
    >
      {Array.from({ length: fullStars }).map((_, i) => (
        <Star key={`full-${i}`} className={`${iconClass} fill-[#F5A000]`} aria-hidden="true" />
      ))}
      {hasHalf && (
        <StarHalf className={`${iconClass} fill-[#F5A000]`} aria-hidden="true" />
      )}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <Star key={`empty-${i}`} className={`${iconClass} text-[#D0D0D0]`} aria-hidden="true" />
      ))}
    </div>
  );
}

export function TestimonialsSection({ t }: { t: Translations }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const items = t.testimonials.items;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-white border-b border-[#EAECEF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="anim-testi-head flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8"
          data-scroll-anim
        >
          <div className="max-w-xl">
            <SectionBrandMark kicker={t.testimonials.kicker} className="mb-2.5" />
            <h2 className="text-3xl sm:text-4xl font-bold text-[#062D55] leading-tight">
              {t.testimonials.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#525860]">{t.testimonials.subheading}</p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={t.testimonials.prevLabel}
              className="w-11 h-11 rounded-lg border border-[#D0D0D0] hover:border-[#062D55] text-[#062D55] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <span className="text-sm font-semibold text-[#062D55] tabular-nums px-2">
              {activeIndex + 1} / {items.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label={t.testimonials.nextLabel}
              className="w-11 h-11 rounded-lg border border-[#D0D0D0] hover:border-[#062D55] text-[#062D55] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Clean Demo Ratings Summary Bar */}
        <div
          data-scroll-anim
          style={{ '--anim-delay': '60ms', '--anim-tilt': '0deg' } as CSSProperties}
          className="anim-testi-card mb-8 rounded-2xl border border-[#D0D0D0] bg-[#F5F7FA] p-6 sm:p-7"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-4 flex items-center gap-5">
              <div className="leading-none">
                <p className="text-4xl sm:text-5xl font-bold text-[#062D55] tabular-nums">
                  {t.testimonials.averageRating}
                  <span className="text-lg font-medium text-[#525860] ml-1">
                    {t.testimonials.outOfFive}
                  </span>
                </p>
              </div>
              <div className="space-y-1.5 border-l border-[#D0D0D0] pl-5">
                <StarRow rating={4.8} size="md" />
                <p className="text-xs font-medium text-[#292929]">{t.testimonials.basedOn}</p>
                <p className="text-[11px] font-semibold text-[#B46E00]">
                  {t.testimonials.demoBanner}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {t.testimonials.categories.map((cat) => (
                <div key={cat.label} className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#292929]">{cat.label}</span>
                    <span className="font-bold text-[#062D55] tabular-nums">
                      {cat.score.toFixed(1)}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#DCE3EC] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#062D55]"
                      style={{ width: `${(cat.score / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const isActive = idx === activeIndex;
            const tiltDeg = idx === 0 ? '-2.2deg' : idx === 2 ? '2.2deg' : '0deg';
            const cardStyle = {
              '--anim-delay': `${120 + idx * 100}ms`,
              '--anim-tilt': tiltDeg,
            } as CSSProperties;
            return (
              <figure
                key={item.id}
                data-scroll-anim
                style={cardStyle}
                onClick={() => setActiveIndex(idx)}
                className={`anim-testi-card rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'block border-[#062D55] bg-[#F5F7FA] shadow-[0_8px_24px_rgba(6,45,85,0.08)]'
                    : 'hidden lg:flex border-[#D0D0D0] bg-white hover:border-[#062D55]/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2">
                      <StarRow rating={item.rating} />
                      <span className="text-xs font-bold text-[#062D55] tabular-nums">
                        {item.rating.toFixed(1)}
                      </span>
                    </div>
                    <Quote className="w-6 h-6 text-[#F5A000]/70 shrink-0" aria-hidden="true" />
                  </div>
                  <blockquote className="text-sm sm:text-[15px] text-[#292929] leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="mt-6 pt-4 border-t border-[#D0D0D0]/70">
                  <p className="text-sm font-bold text-[#062D55]">{item.name}</p>
                  <p className="text-xs text-[#525860] mt-0.5">
                    {item.location} <span aria-hidden="true">·</span> {item.projectType}
                  </p>
                  <p className="text-[11px] font-medium text-[#525860] mt-1">
                    {item.date} <span aria-hidden="true">·</span>{' '}
                    <span className="text-[#B46E00] font-semibold">{t.testimonials.demoTag}</span>
                  </p>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div
          className="mt-6 flex items-center justify-center gap-2"
          role="tablist"
          aria-label={t.testimonials.heading}
        >
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`${t.testimonials.slideLabel} ${idx + 1}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex ? 'w-8 bg-[#F5A000]' : 'w-2.5 bg-[#D0D0D0] hover:bg-[#062D55]/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection({ t }: { t: Translations }) {
  const [openId, setOpenId] = useState<string>(t.faq.items[0].id);

  return (
    <section id="faq" className="py-16 sm:py-24 bg-[#F5F7FA] border-b border-[#D0D0D0]/70">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="anim-faq-head text-center mb-12" data-scroll-anim>
          <SectionBrandMark kicker={t.faq.kicker} align="center" className="mb-2.5" />
          <h2 className="text-3xl sm:text-4xl font-bold text-[#062D55] leading-tight">
            {t.faq.heading}
          </h2>
          <p className="mt-3 text-base text-[#525860] max-w-2xl mx-auto">{t.faq.subheading}</p>
        </div>

        <div className="space-y-3 overflow-x-clip">
          {t.faq.items.map((faq, idx) => {
            const isOpen = openId === faq.id;
            const panelId = `${faq.id}-panel`;
            const buttonId = `${faq.id}-button`;
            const sideClass = idx % 2 === 0 ? 'anim-faq-left' : 'anim-faq-right';

            return (
              <div
                key={faq.id}
                data-scroll-anim
                style={{ '--anim-delay': `${idx * 65}ms` } as CSSProperties}
                className={`${sideClass} rounded-xl border border-[#D0D0D0] bg-white overflow-hidden`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId((prev) => (prev === faq.id ? '' : faq.id))}
                    className="w-full min-h-[58px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left font-bold text-base text-[#062D55] hover:bg-[#F5F7FA]/60 transition-colors cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#F5A000] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-open={isOpen}
                  className="accordion-content"
                >
                  <div className="accordion-inner">
                    <p className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-[15px] text-[#525860] leading-relaxed border-t border-[#EAECEF]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-[#525860] mb-4">{t.faq.bottomPrompt}</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-lg bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{t.faq.whatsappCta}</span>
            </a>
            <a
              href={BUSINESS.primaryPhoneHref}
              className="inline-flex items-center gap-2 min-h-[46px] px-5 py-2.5 rounded-lg border border-[#062D55] text-[#062D55] hover:bg-[#062D55]/5 font-semibold text-sm transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{t.faq.callCta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
