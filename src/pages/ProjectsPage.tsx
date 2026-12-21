import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, type Language, type Translations } from '../data/translations';
import type { AppRoute } from '../lib/router';
import { SITE_IMAGES } from '../lib/images';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { ProjectsSection } from '../components/ShowcaseSections';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { SectionBrandMark } from '../components/SectionBrandMark';

interface ProjectsPageProps {
  t: Translations;
  lang: Language;
  onNavigate: (route: AppRoute) => void;
}

export function ProjectsPage({ t, lang, onNavigate }: ProjectsPageProps) {
  const isHi = lang === 'hi';

  const plotGuides = isHi
    ? [
        { size: '1,000 वर्ग फ़ीट', title: 'कॉम्पैक्ट फैमिली होम', desc: 'शहरी प्लॉट के लिए 2BHK / 3BHK स्मार्ट लेआउट।', msg: 'नमस्ते NaNu Construction, मेरे पास लगभग 1,000 वर्ग फ़ीट का प्लॉट है, निर्माण सलाह चाहिए।' },
        { size: '1,500 वर्ग फ़ीट', title: 'टर्नकी डुप्लेक्स मकान', desc: 'पार्किंग, बालकनी और खुले लिविंग स्पेस के साथ।', msg: 'नमस्ते NaNu Construction, मेरे पास लगभग 1,500 वर्ग फ़ीट का प्लॉट है, डुप्लेक्स बनवाना चाहता/चाहती हूँ।' },
        { size: '1,800+ वर्ग फ़ीट', title: 'G+1 स्वतंत्र कोठी', desc: 'क्रॉस-वेंटिलेशन और दो मंजिला पारिवारिक डिज़ाइन।', msg: 'नमस्ते NaNu Construction, मुझे 1,800+ वर्ग फ़ीट प्लॉट पर G+1 मकान बनवाने की जानकारी चाहिए।' },
        { size: 'अतिरिक्त मंजिल', title: 'ऊपर की मंजिल विस्तार', desc: 'मौजूदा घर पर मज़बूत और वॉटरप्रूफ़ विस्तार।', msg: 'नमस्ते NaNu Construction, मैं अपने मौजूदा घर के ऊपर एक नई मंजिल बनवाना चाहता/चाहती हूँ।' },
      ]
    : [
        { size: '1,000 sq. ft.', title: 'Compact Urban Home', desc: 'Smart 2BHK / 3BHK plan maximising light and narrow-plot space.', msg: 'Hello NaNu Construction, I have a plot around 1,000 sq. ft. in Prayagraj and want construction guidance.' },
        { size: '1,500 sq. ft.', title: 'Turnkey Duplex', desc: 'Balanced family residence with covered parking and airy living rooms.', msg: 'Hello NaNu Construction, I am planning a turnkey duplex on a ~1,500 sq. ft. plot in Prayagraj.' },
        { size: '1,800+ sq. ft.', title: 'G+1 Independent Residence', desc: 'Spacious two-storey build with shaded balconies and future flexibility.', msg: 'Hello NaNu Construction, I want to build a G+1 family home on an 1,800+ sq. ft. plot in Prayagraj.' },
        { size: 'Existing Roof', title: 'Upper Floor Addition', desc: 'Waterproofed extra rooms built above an occupied ground floor.', msg: 'Hello NaNu Construction, I want to add an upper floor extension to my existing house in Prayagraj.' },
      ];

  return (
    <>
      <PageHeroBanner
        imageSrc={SITE_IMAGES.cornerVilla}
        breadcrumbLabel={t.nav.projects}
        kicker={t.projects.kicker}
        title={t.projects.heading}
        subtitle={t.projects.subheading}
        lang={lang}
        t={t}
        onNavigate={onNavigate}
      />

      {/* Full Filterable 6-Project Gallery with 3D Tilt & Lightbox */}
      <ProjectsSection t={t} lang={lang} />

      {/* Interactive Before / After Transformation */}
      <BeforeAfterSlider t={t} lang={lang} />

      {/* Plot Typology Quick Guide */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <SectionBrandMark
              kicker={isHi ? 'प्लॉट साइज गाइड' : 'Plan by plot size'}
              className="mb-2.5"
            />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062D55]">
              {isHi ? 'आपके प्लॉट के लिए सही विकल्प' : 'Quick Guide for Common Prayagraj Plots'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {plotGuides.map((g) => (
              <a
                key={g.title}
                href={buildWhatsAppUrl(g.msg)}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-[#D0D0D0] bg-[#F5F7FA] hover:border-[#062D55] hover:bg-white p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <p className="text-xs font-bold text-[#B46E00] tabular-nums">{g.size}</p>
                  <h3 className="mt-1.5 text-base font-bold text-[#062D55]">{g.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#525860] leading-relaxed">{g.desc}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#062D55] group-hover:text-[#B46E00]">
                  <MessageCircle className="w-3.5 h-3.5 text-[#F5A000]" aria-hidden="true" />
                  <span>{isHi ? 'व्हाट्सएप पर बात करें' : 'Discuss this plot'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
