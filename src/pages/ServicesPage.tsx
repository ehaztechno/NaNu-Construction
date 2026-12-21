import { CheckCircle2, MessageCircle, ShieldCheck, Droplets, Ruler, HardHat } from 'lucide-react';
import { buildWhatsAppUrl, type Language, type Translations } from '../data/translations';
import type { AppRoute } from '../lib/router';
import { SITE_IMAGES } from '../lib/images';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { ServicesSection } from '../components/ShowcaseSections';
import { SectionBrandMark } from '../components/SectionBrandMark';

interface ServicesPageProps {
  t: Translations;
  lang: Language;
  onNavigate: (route: AppRoute) => void;
}

export function ServicesPage({ t, lang, onNavigate }: ServicesPageProps) {
  const isHi = lang === 'hi';

  const scopes = isHi
    ? [
        {
          title: 'ग्रे स्ट्रक्चर (ढांचा)',
          tag: 'नींव से प्लास्टर तक',
          points: [
            'खुदाई, फुटिंग, कॉलम और बीम कार्य',
            'आरसीसी छत स्लैब और सरिया बांधाई जांच',
            'ईंट चिनाई और अंदर–बाहर प्लास्टर',
            'संपूर्ण तराई (क्योरिंग) और साइट निगरानी',
          ],
          waMsg: 'नमस्ते NaNu Construction, मुझे ग्रे स्ट्रक्चर (ढांचा) कार्य के बारे में जानकारी चाहिए।',
        },
        {
          title: 'टर्नकी (चाबी सहित)',
          tag: 'सबसे लोकप्रिय',
          featured: true,
          points: [
            'नक्शा व स्ट्रक्चरल ड्राइंग सहायता',
            'पूरा आरसीसी ढांचा, चिनाई और प्लास्टर',
            'प्लंबिंग, बिजली वायरिंग, टाइल और दरवाजे-खिड़की',
            'किचन प्लेटफॉर्म, वॉटरप्रूफ़िंग और अंतिम पेंट',
          ],
          waMsg: 'नमस्ते NaNu Construction, मुझे टर्नकी (चाबी सहित) मकान निर्माण का विवरण चाहिए।',
        },
        {
          title: 'रिनोवेशन व विस्तार',
          tag: 'पुराने घरों के लिए',
          points: [
            'ऊपर की नई मंजिल जोड़ना',
            'सीलन उपचार और छत वॉटरप्रूफ़िंग',
            'नया फ्रंट एलिवेशन और बाहरी पेंट',
            'कमरे, बाथरूम और किचन रिमॉडलिंग',
          ],
          waMsg: 'नमस्ते NaNu Construction, मुझे घर के रिनोवेशन या अतिरिक्त मंजिल निर्माण की जानकारी चाहिए।',
        },
      ]
    : [
        {
          title: 'RCC Grey Structure',
          tag: 'Foundation to plaster',
          points: [
            'Excavation, footing, columns & plinth beams',
            'Reinforcement checking before every slab cast',
            'Red brick masonry & internal/external plaster',
            'Supervised curing routines at every stage',
          ],
          waMsg: 'Hello NaNu Construction, I would like details on RCC Grey Structure construction in Prayagraj.',
        },
        {
          title: 'Complete Turnkey Home',
          tag: 'Most chosen',
          featured: true,
          points: [
            'Architectural layout & RCC structural planning',
            'Full grey structure, brickwork & plastering',
            'Plumbing, electrical conduits, tiling & joinery',
            'Kitchen platform, waterproofing & final paint',
          ],
          waMsg: 'Hello NaNu Construction, I want to enquire about Complete Turnkey House Construction in Prayagraj.',
        },
        {
          title: 'Renovation & Extension',
          tag: 'Upgrade existing homes',
          points: [
            'Upper-floor room or suite additions',
            'Dampness treatment & terrace waterproofing',
            'Modern front elevation & facade refreshes',
            'Living, kitchen & bathroom remodelling',
          ],
          waMsg: 'Hello NaNu Construction, I need renovation or upper-floor extension work in Prayagraj.',
        },
      ];

  const qualityChecks = isHi
    ? [
        { icon: ShieldCheck, title: 'मटेरियल की जांच', desc: 'सीमेंट, सरिया, बालू और गिट्टी की गुणवत्ता जांच।' },
        { icon: Ruler, title: 'सही नाप और लेवल', desc: 'हर कॉलम, बीम और दीवार की साहुल और लेवल जांच।' },
        { icon: Droplets, title: 'वॉटरप्रूफ़िंग और तराई', desc: 'छत, बाथरूम और दीवारों में सीलन रोकथाम और तराई।' },
        { icon: HardHat, title: 'रेगुलर साइट देखरेख', desc: 'काम की हर स्टेज पर अनुभवी टीम द्वारा निरीक्षण।' },
      ]
    : [
        { icon: ShieldCheck, title: 'Verified Materials', desc: 'Quality checks for cement, TMT steel, sand, and aggregates.' },
        { icon: Ruler, title: 'Plumb & Level Accuracy', desc: 'Strict alignment on footings, columns, beams, and walls.' },
        { icon: Droplets, title: 'Waterproofing & Curing', desc: 'Dedicated damp-proofing and scheduled concrete curing.' },
        { icon: HardHat, title: 'Supervised Site Teams', desc: 'Coordinated masons and trades under steady oversight.' },
      ];

  return (
    <>
      <PageHeroBanner
        imageSrc={SITE_IMAGES.activeStructure}
        breadcrumbLabel={t.nav.services}
        kicker={t.services.kicker}
        title={t.services.heading}
        subtitle={t.services.subheading}
        lang={lang}
        t={t}
        onNavigate={onNavigate}
        whatsappMessage={t.services.items[1].whatsappTopic}
      />

      {/* Full 6 Construction Services Grid */}
      <ServicesSection t={t} lang={lang} />

      {/* Clear Scope Comparison (Zero fake pricing) */}
      <section className="py-14 sm:py-20 bg-[#F5F7FA] border-y border-[#D0D0D0]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10" data-scroll-anim>
            <SectionBrandMark
              kicker={isHi ? 'काम का स्पष्ट दायरा' : 'Clear construction scopes'}
              className="mb-2.5"
            />
            <h2 className="text-3xl sm:text-4xl font-bold text-[#062D55] leading-tight">
              {isHi ? 'अपने बजट और ज़रूरत अनुसार चुनें' : 'Choose the Build Scope That Fits Your Plot'}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#525860] leading-relaxed">
              {isHi
                ? 'हम हर प्रोजेक्ट के लिए लिखित आइटम-वार एग्रीमेंट देते हैं—ताकि काम के बीच कोई भ्रम न रहे।'
                : 'Every project begins with a written, itemised scope document tailored to your plot and finish preferences.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {scopes.map((scope) => (
              <div
                key={scope.title}
                className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between border ${
                  scope.featured
                    ? 'bg-[#062D55] text-white border-[#062D55] shadow-[0_14px_34px_rgba(6,45,85,0.18)]'
                    : 'bg-white text-[#292929] border-[#D0D0D0]'
                }`}
              >
                <div>
                  <p
                    className={`text-xs font-bold uppercase tracking-[0.1em] mb-2 ${
                      scope.featured ? 'text-[#F5A000]' : 'text-[#B46E00]'
                    }`}
                  >
                    {scope.tag}
                  </p>
                  <h3
                    className={`text-2xl font-bold ${
                      scope.featured ? 'text-white' : 'text-[#062D55]'
                    }`}
                  >
                    {scope.title}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {scope.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <CheckCircle2
                          className="w-4 h-4 text-[#F5A000] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className={scope.featured ? 'text-[#E2E8F0]' : 'text-[#525860]'}>
                          {pt}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppUrl(scope.waMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl font-bold text-sm px-4 transition-colors ${
                    scope.featured
                      ? 'bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55]'
                      : 'bg-[#062D55] hover:bg-[#0B3E73] text-white'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{isHi ? 'व्हाट्सएप पर पूछें' : 'Discuss on WhatsApp'}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Supervision Strip */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionBrandMark
            kicker={isHi ? 'गुणवत्ता जांच मानक' : 'Site quality standards'}
            className="mb-6"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {qualityChecks.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#EAECEF] bg-[#F5F7FA] p-5 flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#062D55] text-[#F5A000] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#062D55]">{item.title}</h3>
                    <p className="mt-1 text-xs text-[#525860] leading-relaxed">{item.desc}</p>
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
