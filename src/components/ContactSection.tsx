import { useState } from 'react';
import { Phone, MapPin, Clock, MessageCircle, ExternalLink, ArrowUpRight } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl, type Language, type Translations } from '../data/translations';
import { SITE_IMAGES } from '../lib/images';
import { SectionBrandMark } from './SectionBrandMark';

interface ContactSectionProps {
  t: Translations;
  lang: Language;
}

export function ContactSection({ t, lang }: ContactSectionProps) {
  const address = lang === 'hi' ? BUSINESS.addressHi : BUSINESS.addressEn;
  const [cardImgFailed, setCardImgFailed] = useState(false);

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="anim-contact-head max-w-2xl mb-12" data-scroll-anim>
          <SectionBrandMark kicker={t.contact.kicker} className="mb-2.5" />
          <h2 className="text-3xl sm:text-4xl font-bold text-[#062D55] leading-tight">
            {t.contact.heading}
          </h2>
          <span
            aria-hidden="true"
            data-scroll-anim
            className="anim-rule block w-16 h-[3px] bg-[#F5A000] mt-4 rounded-full"
          />
          <p className="mt-4 text-base text-[#525860] leading-relaxed">
            {t.contact.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left column: Address, Hours & Map placeholder */}
          <div className="lg:col-span-5 flex flex-col gap-6 anim-contact-zoom-in" data-scroll-anim>
            <div className="rounded-2xl border border-[#D0D0D0] bg-[#F5F7FA] overflow-hidden">
              {!cardImgFailed && (
                <div className="relative h-36 w-full bg-[#062D55] overflow-hidden">
                  <img
                    src={SITE_IMAGES.modernG1}
                    alt={
                      lang === 'hi'
                        ? 'आधुनिक स्वतंत्र पारिवारिक मकान निर्माण'
                        : 'Modern completed family residence construction'
                    }
                    onError={() => setCardImgFailed(true)}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#041F3B]/80 via-[#041F3B]/25 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <span className="absolute bottom-2.5 left-4 text-[11px] font-semibold text-white tracking-wide">
                    {lang === 'hi' ? 'के.एल. कीडगंज, प्रयागराज' : 'K.L. Kydgunj, Prayagraj'}
                  </span>
                </div>
              )}
              <div className="p-6 sm:p-7 space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#062D55] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#F5A000]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#062D55]">{t.contact.phoneTitle}</h3>
                  <div className="mt-1 space-y-1">
                    <a
                      href={BUSINESS.primaryPhoneHref}
                      className="block text-base font-bold text-[#292929] hover:text-[#062D55] tabular-nums"
                    >
                      {BUSINESS.primaryPhone}{' '}
                      <span className="text-xs font-medium text-[#525860]">
                        {t.contact.primaryTag}
                      </span>
                    </a>
                    <a
                      href={BUSINESS.secondaryPhoneHref}
                      className="block text-base font-semibold text-[#292929] hover:text-[#062D55] tabular-nums"
                    >
                      {BUSINESS.secondaryPhone}{' '}
                      <span className="text-xs font-medium text-[#525860]">
                        {t.contact.secondaryTag}
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#D0D0D0]/70">
                <div className="w-10 h-10 rounded-lg bg-[#062D55] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#F5A000]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#062D55]">{t.contact.addressTitle}</h3>
                  <p className="mt-1 text-sm text-[#292929] leading-relaxed">{address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-[#D0D0D0]/70">
                <div className="w-10 h-10 rounded-lg bg-[#062D55] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#F5A000]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#062D55]">{t.contact.hoursTitle}</h3>
                  <p className="mt-1 text-sm text-[#525860]">{t.contact.hoursPlaceholder}</p>
                </div>
              </div>
            </div>
            </div>

            {/* Embedded Google Map placeholder for K.L. Kydgunj, Prayagraj
                TODO: Replace this placeholder container with your official Google Maps <iframe> embed URL when publishing. */}
            <div className="rounded-2xl border border-[#D0D0D0] overflow-hidden bg-[#EEF2F6] flex-1 min-h-[230px] flex">
              <div className="relative w-full flex flex-col items-center justify-center text-center p-6">
                <svg
                  className="absolute inset-0 w-full h-full opacity-55 pointer-events-none"
                  viewBox="0 0 400 260"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 70H400M0 140H400M0 210H400M80 0V260M200 0V260M315 0V260"
                    stroke="#CBD5E1"
                    strokeWidth="2"
                  />
                  <path d="M0 105L400 185" stroke="#CBD5E1" strokeWidth="3" />
                  <path d="M135 0L245 260" stroke="#FFFFFF" strokeWidth="6" />
                  <circle cx="200" cy="130" r="34" fill="#062D55" fillOpacity="0.08" />
                </svg>

                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-11 h-11 rounded-full bg-[#062D55] text-[#F5A000] flex items-center justify-center shadow-md mb-3">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-bold text-[#062D55]">{address}</p>
                  <p className="mt-1 text-xs text-[#525860] max-w-xs">{t.contact.mapSubtitle}</p>
                  <a
                    href={BUSINESS.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#062D55] bg-white border border-[#D0D0D0] hover:border-[#062D55] px-4 py-2 rounded-lg transition-colors"
                  >
                    <span>{t.contact.openMapsBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Direct Call & WhatsApp Hub (zero contact forms!) */}
          <div className="lg:col-span-7 flex anim-contact-settle" data-scroll-anim>
            <div className="w-full rounded-2xl border border-[#D0D0D0] bg-white shadow-[0_8px_28px_rgba(6,45,85,0.05)] p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-[#062D55]">{t.contact.directCardTitle}</h3>
                <p className="mt-2 text-sm sm:text-base text-[#525860] leading-relaxed">
                  {t.contact.directCardSubtitle}
                </p>

                {/* Primary & Secondary Call + WhatsApp Action Grid */}
                <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-[#D0D0D0] bg-[#F5F7FA] p-5 flex flex-col gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#525860]">
                        {t.hero.directCard.primaryLine}
                      </p>
                      <p className="text-2xl font-bold text-[#062D55] tabular-nums mt-0.5">
                        {BUSINESS.primaryPhoneDisplay}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <a
                        href={BUSINESS.primaryPhoneHref}
                        className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#062D55] hover:bg-[#0B3E73] text-white font-bold text-sm px-4 transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-[#F5A000]" aria-hidden="true" />
                        <span>{t.contact.callPrimaryBtn}</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5A000] hover:bg-[#DC8F00] text-[#062D55] font-bold text-sm px-4 transition-colors tabular-nums"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{t.contact.whatsappPrimaryBtn}</span>
                      </a>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#D0D0D0] bg-[#F5F7FA] p-5 flex flex-col gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#525860]">
                        {t.hero.directCard.secondaryLine}
                      </p>
                      <p className="text-2xl font-bold text-[#062D55] tabular-nums mt-0.5">
                        {BUSINESS.secondaryPhoneDisplay}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2">
                      <a
                        href={BUSINESS.secondaryPhoneHref}
                        className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-[#062D55] text-[#062D55] hover:text-white border border-[#062D55] font-bold text-sm px-4 transition-colors tabular-nums"
                      >
                        <Phone className="w-4 h-4" aria-hidden="true" />
                        <span>{t.contact.callSecondaryBtn}</span>
                      </a>
                      <a
                        href={buildWhatsAppUrl(t.hero.defaultWhatsappMessage, true)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5A000]/90 hover:bg-[#F5A000] text-[#062D55] font-bold text-sm px-4 transition-colors tabular-nums"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>{t.contact.whatsappSecondaryBtn}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Ready-to-send WhatsApp Summary Topic Cards */}
                <div className="mt-8 pt-6 border-t border-[#EAECEF]">
                  <h4 className="text-sm font-bold text-[#062D55]">{t.contact.quickTopicsTitle}</h4>
                  <p className="mt-1 text-xs text-[#525860]">{t.contact.quickTopicsHint}</p>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {t.contact.quickTopics.map((topic) => (
                      <a
                        key={topic.label}
                        href={buildWhatsAppUrl(topic.message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-2 min-h-[46px] px-4 py-2.5 rounded-xl border border-[#D0D0D0] bg-white hover:border-[#062D55] hover:bg-[#F5F7FA] text-sm font-semibold text-[#062D55] transition-colors"
                      >
                        <span>{topic.label}</span>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#F5A000] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-6 pt-4 border-t border-[#EAECEF] text-xs font-medium text-[#525860]">
                {t.contact.noFormsNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
