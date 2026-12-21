import { Compass, MapPin, Layers } from 'lucide-react';
import type { Language, Translations } from '../data/translations';
import type { AppRoute } from '../lib/router';
import { SITE_IMAGES } from '../lib/images';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { ContactSection } from '../components/ContactSection';
import { SectionBrandMark } from '../components/SectionBrandMark';

interface ContactPageProps {
  t: Translations;
  lang: Language;
  onNavigate: (route: AppRoute) => void;
}

export function ContactPage({ t, lang, onNavigate }: ContactPageProps) {
  const isHi = lang === 'hi';

  const prepTips = isHi
    ? [
        {
          icon: Compass,
          step: '01',
          title: 'प्लॉट का आकार बताएं',
          desc: 'लगभग लंबाई–चौड़ाई (जैसे 30×50 फ़ीट) या कुल वर्ग फ़ीट शेयर करें।',
        },
        {
          icon: MapPin,
          step: '02',
          title: 'लोकेशन या फ़ोटो भेजें',
          desc: 'प्रयागराज में क्षेत्र का नाम या प्लॉट की फ़ोटो व्हाट्सएप करें।',
        },
        {
          icon: Layers,
          step: '03',
          title: 'मंजिल की योजना बताएं',
          desc: 'ग्राउंड, G+1, डुप्लेक्स या रिनोवेशन — जो बनवाना है वह बताएं।',
        },
      ]
    : [
        {
          icon: Compass,
          step: '01',
          title: 'Share Approximate Plot Size',
          desc: 'Mention rough dimensions (e.g., 30×50 ft) or total square footage.',
        },
        {
          icon: MapPin,
          step: '02',
          title: 'Send Plot Location on WhatsApp',
          desc: 'Share the Prayagraj locality or a quick photo so we can plan a site visit.',
        },
        {
          icon: Layers,
          step: '03',
          title: 'Mention Floors or Scope',
          desc: 'Let us know if you need a new build, turnkey home, or upper-floor extension.',
        },
      ];

  return (
    <>
      <PageHeroBanner
        imageSrc={SITE_IMAGES.duplexTurnkey}
        breadcrumbLabel={t.nav.contact}
        kicker={t.contact.kicker}
        title={t.contact.heading}
        subtitle={t.contact.subheading}
        lang={lang}
        t={t}
        onNavigate={onNavigate}
      />

      {/* Full Direct Call & WhatsApp Contact Hub */}
      <ContactSection t={t} lang={lang} />

      {/* 3-Step Quick Consultation Prep */}
      <section className="py-12 sm:py-16 bg-[#F5F7FA] border-t border-[#D0D0D0]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <SectionBrandMark
              kicker={isHi ? 'तेज़ बातचीत के लिए' : 'For a faster estimate'}
              className="mb-2.5"
            />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062D55]">
              {isHi ? 'कॉल या व्हाट्सएप से पहले ये 3 बातें तैयार रखें' : '3 Helpful Details to Share on Your First Call'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {prepTips.map((tip) => {
              const Icon = tip.icon;
              return (
                <div
                  key={tip.step}
                  className="rounded-2xl border border-[#D0D0D0] bg-white p-6 flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#062D55] text-[#F5A000] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#B46E00] tabular-nums">
                      STEP {tip.step}
                    </p>
                    <h3 className="text-base font-bold text-[#062D55] mt-0.5">{tip.title}</h3>
                    <p className="mt-1.5 text-sm text-[#525860] leading-relaxed">{tip.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
