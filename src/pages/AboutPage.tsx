import { MapPin } from 'lucide-react';
import type { Language, Translations } from '../data/translations';
import type { AppRoute } from '../lib/router';
import { SITE_IMAGES } from '../lib/images';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { TestimonialsSection, WhyChooseSection } from '../components/ShowcaseSections';
import { SectionBrandMark } from '../components/SectionBrandMark';

interface AboutPageProps {
  t: Translations;
  lang: Language;
  onNavigate: (route: AppRoute) => void;
}

export function AboutPage({ t, lang, onNavigate }: AboutPageProps) {
  const isHi = lang === 'hi';

  const serviceAreas = isHi
    ? [
        'सिविल लाइन्स',
        'के.एल. कीडगंज',
        'तेलियरगंज',
        'जॉर्ज टाउन',
        'झूंसी',
        'नैनी',
        'टैगोर टाउन',
        'राजापुर',
        'कटरा',
        'सुलेम सराय',
      ]
    : [
        'Civil Lines',
        'K.L. Kydgunj',
        'Teliyarganj',
        'George Town',
        'Jhunsi',
        'Naini',
        'Tagore Town',
        'Rajapur',
        'Katra',
        'Sulem Sarai',
      ];

  return (
    <>
      <PageHeroBanner
        imageSrc={SITE_IMAGES.aboutInspection}
        imageObjectClass="object-top"
        breadcrumbLabel={t.nav.about}
        kicker={t.about.kicker}
        title={t.about.heading}
        subtitle={
          isHi
            ? 'प्रयागराज में स्थानीय समझ, सीधी बातचीत और नियमित साइट देखरेख के साथ गुणवत्तापूर्ण मकान निर्माण।'
            : 'Local Prayagraj expertise, honest written scopes, and steady on-site supervision for lasting family homes.'
        }
        lang={lang}
        t={t}
        onNavigate={onNavigate}
      />

      {/* Full About / Why Choose Section */}
      <WhyChooseSection t={t} lang={lang} />

      {/* Local Service Areas Grid */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#EAECEF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <SectionBrandMark
              kicker={isHi ? 'प्रयागराज सेवा क्षेत्र' : 'Local coverage'}
              className="mb-2.5"
            />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#062D55]">
              {isHi ? 'प्रयागराज के प्रमुख क्षेत्रों में सेवा' : 'Areas We Serve Across Prayagraj'}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#525860]">
              {isHi
                ? 'शहर और आसपास के इलाकों में साइट विज़िट और मकान निर्माण परामर्श उपलब्ध।'
                : 'Site visits and house construction consultation available across Prayagraj and nearby areas.'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {serviceAreas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2 rounded-xl border border-[#D0D0D0] bg-[#F5F7FA] px-4 py-3 text-sm font-semibold text-[#062D55]"
              >
                <MapPin className="w-4 h-4 text-[#F5A000] shrink-0" aria-hidden="true" />
                <span>{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Ratings & Homeowner Feedback */}
      <TestimonialsSection t={t} />
    </>
  );
}
