import { useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  Compass,
  HardHat,
  Maximize2,
  MapPin,
  PhoneCall,
  ClipboardList,
} from 'lucide-react';
import type { Language, Translations } from '../data/translations';
import { isPlainLeftClick, type AppRoute } from '../lib/router';
import { PROJECT_IMAGES } from '../lib/images';
import { HeroSection } from '../components/HeroSection';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { TestimonialsSection } from '../components/ShowcaseSections';
import { TiltCard } from '../components/TiltCard';
import { ProjectLightbox } from '../components/ProjectLightbox';
import { SectionBrandMark } from '../components/SectionBrandMark';

interface HomePageProps {
  t: Translations;
  lang: Language;
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({ t, lang, onNavigate }: HomePageProps) {
  const isHi = lang === 'hi';
  const featuredProjects = t.projects.items.slice(0, 3);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const exploreCards: Array<{
    route: AppRoute;
    icon: typeof HardHat;
    label: string;
    title: string;
    desc: string;
    cta: string;
  }> = isHi
    ? [
        {
          route: '/services',
          icon: HardHat,
          label: 'सेवाएं',
          title: 'संपूर्ण निर्माण सेवाएं',
          desc: 'नया मकान, टर्नकी पैकेज, नक्शा व स्ट्रक्चर, और रिनोवेशन — सब एक जगह।',
          cta: 'सभी 6 सेवाएं देखें',
        },
        {
          route: '/process',
          icon: ClipboardList,
          label: 'प्रक्रिया',
          title: 'प्लॉट से चाबी तक 6 कदम',
          desc: 'लाइव निर्माण प्रगति और हर चरण पर स्पष्ट लिखित गुणवत्ता जांच।',
          cta: 'पूरी प्रक्रिया व FAQ देखें',
        },
        {
          route: '/about',
          icon: Compass,
          label: 'हमारे बारे में',
          title: 'प्रयागराज की भरोसेमंद टीम',
          desc: 'के.एल. कीडगंज से संचालित स्थानीय निर्माण टीम और सेवा क्षेत्र।',
          cta: 'हमारे बारे में जानें',
        },
        {
          route: '/contact',
          icon: PhoneCall,
          label: 'संपर्क करें',
          title: 'सीधे कॉल या व्हाट्सएप',
          desc: 'कोई लंबा फॉर्म नहीं — 9889585555 या 9670585555 पर तुरंत बात करें।',
          cta: 'संपर्क पेज खोलें',
        },
      ]
    : [
        {
          route: '/services',
          icon: HardHat,
          label: 'Services',
          title: 'Complete House Construction',
          desc: 'New homes, turnkey builds, structural planning, and renovations under one roof.',
          cta: 'Explore all 6 services',
        },
        {
          route: '/process',
          icon: ClipboardList,
          label: 'Process',
          title: '6 Clear Steps to Handover',
          desc: 'Track our transparent workflow from free consultation through final key handover.',
          cta: 'See process & FAQs',
        },
        {
          route: '/about',
          icon: Compass,
          label: 'About Us',
          title: 'Local Prayagraj Team',
          desc: 'Honest site supervision, written scopes, and coverage across Prayagraj.',
          cta: 'Meet NaNu Construction',
        },
        {
          route: '/contact',
          icon: PhoneCall,
          label: 'Contact',
          title: 'Direct Call or WhatsApp',
          desc: 'No forms to fill — speak directly on 9889585555 or 9670585555 anytime.',
          cta: 'Open contact page',
        },
      ];

  const handleRouteClick = (route: AppRoute) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (isPlainLeftClick(e)) {
      e.preventDefault();
      onNavigate(route);
    }
  };

  return (
    <>
      {/* 1. High-Impact Construction Hero + Direct Call & WhatsApp Card */}
      <HeroSection t={t} lang={lang} />

      {/* 2. Interactive Wow Factor: Raw Structure -> Finished Home Slider */}
      <BeforeAfterSlider t={t} lang={lang} />

      {/* 3. Featured 3 Projects Highlight (Full gallery lives on /projects) */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div className="max-w-2xl">
              <SectionBrandMark kicker={t.projects.kicker} className="mb-2" />
              <h2 className="text-3xl sm:text-4xl font-bold text-[#062D55] leading-tight">
                {isHi ? 'प्रमुख प्रोजेक्ट झलक' : 'Featured Home Builds'}
              </h2>
            </div>

            <a
              href="/projects"
              onClick={handleRouteClick('/projects')}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#062D55] hover:bg-[#0B3E73] text-white text-sm font-bold transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <span>{isHi ? 'सभी 6 प्रोजेक्ट देखें' : 'View All 6 Projects'}</span>
              <ArrowRight className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {featuredProjects.map((project, idx) => {
              const photo = PROJECT_IMAGES[project.variant];
              return (
                <TiltCard
                  key={project.id}
                  maxTilt={4.5}
                  className="group flex flex-col rounded-2xl border border-[#D0D0D0] bg-white overflow-hidden hover:border-[#062D55]/50 hover:shadow-[0_14px_34px_rgba(6,45,85,0.12)] transition-[border-color,box-shadow] duration-200"
                >
                  <article className="flex flex-col h-full">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={
                        isHi
                          ? `${project.title} की फ़ोटो बड़ी करके देखें`
                          : `View larger photo of ${project.title}`
                      }
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#062D55] cursor-zoom-in block"
                    >
                      <img
                        src={photo.src}
                        alt={isHi ? photo.altHi : photo.altEn}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={`w-full h-full object-cover ${photo.objectClass} transition-transform duration-500 ease-out group-hover:scale-105`}
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#041F3B]/70 via-transparent to-[#041F3B]/35 pointer-events-none"
                        aria-hidden="true"
                      />
                      <span className="absolute top-3 left-3 text-[10px] font-semibold tracking-[0.12em] uppercase text-white/95 drop-shadow">
                        {t.projects.representativeLabel}
                      </span>
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#041F3B]/80 text-white border border-white/25 flex items-center justify-center group-hover:bg-[#F5A000] group-hover:text-[#062D55] group-hover:border-[#F5A000] transition-colors"
                      >
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </button>

                    <div className="p-5 flex flex-col flex-1">
                      <p className="text-xs font-semibold text-[#B46E00]">
                        {project.categoryLabel} · <span className="text-[#525860] font-medium tabular-nums">{project.plotSize}</span>
                      </p>
                      <h3 className="mt-1.5 text-lg font-bold text-[#062D55] leading-snug">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#525860] flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#F5A000] shrink-0" aria-hidden="true" />
                        <span>{project.location}</span>
                      </p>
                    </div>
                  </article>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Focused Navigation Strip into Dedicated Pages */}
      <section className="py-14 sm:py-18 bg-[#F5F7FA] border-y border-[#D0D0D0]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <SectionBrandMark
              kicker={isHi ? 'पूरी जानकारी अलग पेज पर' : 'Explore our work'}
              className="mb-2"
            />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062D55]">
              {isHi ? 'हर जानकारी अब साफ़ और विस्तृत पेज पर' : 'Everything You Need, One Click Away'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {exploreCards.map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.route}
                  href={card.route}
                  onClick={handleRouteClick(card.route)}
                  className="group rounded-2xl border border-[#D0D0D0] bg-white hover:border-[#062D55] hover:shadow-[0_12px_28px_rgba(6,45,85,0.08)] p-6 flex flex-col justify-between transition-all"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#062D55] text-[#F5A000] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#B46E00]">
                      {card.label}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-[#062D55] leading-snug">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#525860] leading-relaxed">{card.desc}</p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#062D55] group-hover:text-[#B46E00] transition-colors">
                    <span>{card.cta}</span>
                    <ArrowRight
                      className="w-4 h-4 text-[#F5A000] group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Homeowner Feedback & Demo Ratings Highlight */}
      <TestimonialsSection t={t} />

      <ProjectLightbox
        projects={featuredProjects}
        activeIndex={lightboxIndex}
        lang={lang}
        t={t}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
      />
    </>
  );
}
