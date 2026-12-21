import { ClipboardCheck, Camera, FileText, KeyRound } from 'lucide-react';
import type { Language, Translations } from '../data/translations';
import type { AppRoute } from '../lib/router';
import { SITE_IMAGES } from '../lib/images';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { FaqSection, ProcessSection } from '../components/ShowcaseSections';
import { SectionBrandMark } from '../components/SectionBrandMark';

interface ProcessPageProps {
  t: Translations;
  lang: Language;
  onNavigate: (route: AppRoute) => void;
}

export function ProcessPage({ t, lang, onNavigate }: ProcessPageProps) {
  const isHi = lang === 'hi';

  const deliverables = isHi
    ? [
        {
          icon: FileText,
          title: 'लिखित कार्य विवरण',
          desc: 'शुरू करने से पहले हर चरण, सामग्री विनिर्देश और भुगतान पड़ाव लिखित मिलते हैं।',
        },
        {
          icon: ClipboardCheck,
          title: 'स्लैब ढलाई से पहले जांच',
          desc: 'हर छत ढलाई से पहले सरिया, कवर ब्लॉक और शटरिंग की पूरी जांच की जाती है।',
        },
        {
          icon: Camera,
          title: 'नियमित प्रगति अपडेट',
          desc: 'फ़ोन और व्हाट्सएप के ज़रिए साइट की स्थिति और अगले चरण की जानकारी मिलती रहती है।',
        },
        {
          icon: KeyRound,
          title: 'अंतिम निरीक्षण और चाबी',
          desc: 'प्लंबिंग, बिजली, दरवाजे, टाइल और पेंट की अंतिम जांच के बाद घर सौंपा जाता है।',
        },
      ]
    : [
        {
          icon: FileText,
          title: 'Written Scope Document',
          desc: 'Material specs, stage milestones, and inclusions are documented before excavation begins.',
        },
        {
          icon: ClipboardCheck,
          title: 'Pre-Slab Structural Checks',
          desc: 'Reinforcement spacing, cover blocks, and shuttering are reviewed before every slab cast.',
        },
        {
          icon: Camera,
          title: 'Direct Progress Updates',
          desc: 'Stay informed on upcoming decisions and site milestones via phone and WhatsApp.',
        },
        {
          icon: KeyRound,
          title: 'Final Snag Walkthrough',
          desc: 'Electrical, plumbing, joinery, tiles, and painting are inspected together before key handover.',
        },
      ];

  return (
    <>
      <PageHeroBanner
        imageSrc={SITE_IMAGES.aboutInspection}
        imageObjectClass="object-top"
        breadcrumbLabel={t.nav.process}
        kicker={t.process.kicker}
        title={t.process.heading}
        subtitle={t.process.subheading}
        lang={lang}
        t={t}
        onNavigate={onNavigate}
      />

      {/* Interactive 6-Step Construction Process + Live Floor-by-Floor Progress */}
      <ProcessSection t={t} lang={lang} />

      {/* What Homeowners Receive Strip */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#EAECEF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <SectionBrandMark
              kicker={isHi ? 'हर चरण पर पारदर्शिता' : 'Clarity at every stage'}
              className="mb-2.5"
            />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062D55]">
              {isHi ? 'काम के दौरान आपको क्या मिलता है' : 'What You Receive Throughout the Build'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {deliverables.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#D0D0D0] bg-[#F5F7FA] p-5 space-y-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#062D55] text-[#F5A000] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-[#062D55]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#525860] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete FAQ Accordion */}
      <FaqSection t={t} />
    </>
  );
}
