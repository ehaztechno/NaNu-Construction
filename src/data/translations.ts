export type Language = 'en' | 'hi';

export const BUSINESS = {
  name: 'NaNu Construction',
  primaryPhone: '9889585555',
  primaryPhoneDisplay: '+91 98895 85555',
  primaryPhoneHref: 'tel:+919889585555',
  secondaryPhone: '9670585555',
  secondaryPhoneDisplay: '+91 96705 85555',
  secondaryPhoneHref: 'tel:+919670585555',
  addressEn: '182, K.L. Kydgunj, Prayagraj, Uttar Pradesh',
  addressHi: '182, के.एल. कीडगंज, प्रयागराज, उत्तर प्रदेश',
  whatsappNumber: '919889585555',
  whatsappSecondaryNumber: '919670585555',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=182+K.L.+Kydgunj+Prayagraj+Uttar+Pradesh',
  logoLightBg: '/assets/aistudio/NaNu-Construction-Primary-Transparent_288ff9bf.png',
} as const;

export function buildWhatsAppUrl(message: string, useSecondary = false): string {
  const number = useSecondary ? BUSINESS.whatsappSecondaryNumber : BUSINESS.whatsappNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export interface ProjectLocalized {
  id: string;
  title: string;
  location: string;
  plotSize: string;
  categoryKey: 'new' | 'turnkey' | 'renovation';
  categoryLabel: string;
  description: string;
  variant:
    | 'modern-g1'
    | 'duplex-turnkey'
    | 'corner-villa'
    | 'facade-remodel'
    | 'compact-family'
    | 'floor-extension';
}

export interface ServiceLocalized {
  id: string;
  title: string;
  description: string;
  scopeNote: string;
  whatsappTopic: string;
  icon: 'home' | 'key' | 'compass' | 'layers' | 'paintbrush' | 'hammer';
}

export interface WhyChooseLocalized {
  title: string;
  description: string;
  icon: 'file' | 'shield' | 'users' | 'calendar' | 'map' | 'phone';
}

export interface Translations {
  langToggleLabel: string;
  skipToContent: string;
  nav: {
    home: string;
    services: string;
    process: string;
    projects: string;
    about: string;
    contact: string;
    whatsappBtn: string;
    openMenu: string;
    closeMenu: string;
    callNow: string;
    whatsapp: string;
    callPrimaryShort: string;
    callSecondaryShort: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    secondaryAltCta: string;
    officeLabel: string;
    directCard: {
      kicker: string;
      title: string;
      subtitle: string;
      primaryLine: string;
      secondaryLine: string;
      whatsappPrimary: string;
      whatsappSecondary: string;
      note: string;
      topicsLabel: string;
      topics: Array<{ label: string; summary: string }>;
    };
    defaultWhatsappMessage: string;
    trustStrip: Array<{ label: string; detail: string }>;
  };
  services: {
    kicker: string;
    heading: string;
    subheading: string;
    ctaLink: string;
    stripText: string;
    items: ServiceLocalized[];
  };
  about: {
    kicker: string;
    heading: string;
    body: string;
    stats: Array<{ value: string; label: string }>;
    statsNote: string;
    primaryCta: string;
    secondaryCta: string;
    items: WhyChooseLocalized[];
  };
  process: {
    kicker: string;
    heading: string;
    subheading: string;
    ctaPrompt: string;
    primaryCta: string;
    secondaryCta: string;
    steps: Array<{ step: string; title: string; description: string }>;
  };
  projects: {
    kicker: string;
    heading: string;
    subheading: string;
    representativeLabel: string;
    filters: Array<{ key: 'all' | 'new' | 'turnkey' | 'renovation'; label: string }>;
    showingPrefix: string;
    showingSingular: string;
    showingPlural: string;
    showingIn: string;
    ctaLink: string;
    items: ProjectLocalized[];
  };
  testimonials: {
    kicker: string;
    heading: string;
    subheading: string;
    demoBanner: string;
    averageRating: string;
    outOfFive: string;
    basedOn: string;
    categories: Array<{ label: string; score: number }>;
    prevLabel: string;
    nextLabel: string;
    slideLabel: string;
    demoTag: string;
    items: Array<{
      id: string;
      name: string;
      location: string;
      projectType: string;
      rating: number;
      date: string;
      quote: string;
    }>;
  };
  faq: {
    kicker: string;
    heading: string;
    subheading: string;
    bottomPrompt: string;
    whatsappCta: string;
    callCta: string;
    items: Array<{ id: string; question: string; answer: string }>;
  };
  contact: {
    kicker: string;
    heading: string;
    subheading: string;
    phoneTitle: string;
    primaryTag: string;
    secondaryTag: string;
    addressTitle: string;
    hoursTitle: string;
    hoursPlaceholder: string;
    mapSubtitle: string;
    openMapsBtn: string;
    directCardTitle: string;
    directCardSubtitle: string;
    callPrimaryBtn: string;
    callSecondaryBtn: string;
    whatsappPrimaryBtn: string;
    whatsappSecondaryBtn: string;
    quickTopicsTitle: string;
    quickTopicsHint: string;
    quickTopics: Array<{ label: string; message: string }>;
    noFormsNote: string;
  };
  finalCta: {
    kicker: string;
    heading: string;
    subheading: string;
    callBtn: string;
    callSecondaryBtn: string;
    whatsappBtn: string;
  };
  footer: {
    description: string;
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    whatsappLink: string;
    copyright: string;
    privacy: string;
    terms: string;
  };
  legal: {
    privacyTitle: string;
    termsTitle: string;
    placeholderHeadingPrivacy: string;
    placeholderHeadingTerms: string;
    privacyBody: string;
    termsBody: string;
    officePrefix: string;
    phonePrefix: string;
    close: string;
  };
  backToTop: string;
  whatsappWidget: {
    openLabel: string;
    closeLabel: string;
    buttonLabel: string;
    bubbleHint: string;
    bubbleDismiss: string;
    subtitle: string;
    greeting: string;
    quickPromptsLabel: string;
    quickPrompts: Array<{ label: string; message: string }>;
    inputLabel: string;
    inputPlaceholder: string;
    sendBtn: string;
    sendSecondaryBtn: string;
    callInstead: string;
    defaultCustomMessage: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    langToggleLabel: 'Select language',
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      services: 'Services',
      process: 'Process',
      projects: 'Projects',
      about: 'About',
      contact: 'Contact',
      whatsappBtn: 'WhatsApp Us',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      callNow: 'Call Now',
      whatsapp: 'WhatsApp',
      callPrimaryShort: '9889585555',
      callSecondaryShort: '9670585555',
    },
    hero: {
      kicker: 'House construction in Prayagraj & nearby Uttar Pradesh',
      headline: 'Build Your Dream Home in Prayagraj with Confidence',
      subheadline:
        'NaNu Construction delivers quality house construction with transparent pricing, skilled craftsmanship, and a process you can trust.',
      primaryCta: 'WhatsApp Us Now',
      secondaryCta: `Call ${BUSINESS.primaryPhone}`,
      secondaryAltCta: `Or call ${BUSINESS.secondaryPhone}`,
      officeLabel: 'Office',
      defaultWhatsappMessage:
        'Hello NaNu Construction, I would like to enquire about house construction in Prayagraj.',
      directCard: {
        kicker: 'Speak directly with our team',
        title: 'Call or WhatsApp NaNu Construction',
        subtitle:
          'No long forms to fill out. Call us directly or send a ready-made WhatsApp message to discuss your plot and estimate.',
        primaryLine: 'Primary line',
        secondaryLine: 'Secondary line',
        whatsappPrimary: 'WhatsApp 9889585555',
        whatsappSecondary: 'WhatsApp 9670585555',
        note: 'Direct consultation in English or Hindi',
        topicsLabel: 'Quick WhatsApp enquiry',
        topics: [
          {
            label: 'New Home Build',
            summary:
              'Hello NaNu Construction, I want to enquire about building a new home in Prayagraj. Please share how we can plan a site visit and estimate.',
          },
          {
            label: 'Turnkey House',
            summary:
              'Hello NaNu Construction, I am interested in turnkey house construction in Prayagraj (design to handover). Please guide me on the scope and estimate.',
          },
          {
            label: 'Renovation',
            summary:
              'Hello NaNu Construction, I need renovation or upper-floor extension work for my home in Prayagraj. Please let me know when we can talk.',
          },
        ],
      },
      trustStrip: [
        { label: 'Local Prayagraj team', detail: 'Based in K.L. Kydgunj' },
        { label: 'Transparent estimates', detail: 'Itemised material & labour scope' },
        { label: 'Quality-first construction', detail: 'Stage-wise site supervision' },
        { label: 'On-time project planning', detail: 'Practical milestone scheduling' },
      ],
    },
    services: {
      kicker: 'What we build',
      heading: 'Complete House Construction Services',
      subheading:
        'Whether you are building from an empty plot or upgrading an existing family home, we coordinate every stage with clarity and accountability.',
      ctaLink: 'WhatsApp for Estimate',
      stripText: 'Planning a home in Prayagraj? Call or message our team directly for guidance.',
      items: [
        {
          id: 'new-home',
          title: 'New home construction',
          description:
            'Build a strong, well-planned family residence tailored to your plot size, ventilation needs, and future floor expansion.',
          scopeNote: 'Ground to multi-storey',
          whatsappTopic:
            'Hello NaNu Construction, I would like an estimate for New Home Construction in Prayagraj.',
          icon: 'home',
        },
        {
          id: 'turnkey',
          title: 'Turnkey house construction',
          description:
            'Single-responsibility delivery from excavation and structure through finishing, so you step into a move-in-ready home without chasing multiple vendors.',
          scopeNote: 'Design to key handover',
          whatsappTopic:
            'Hello NaNu Construction, I would like an estimate for Turnkey House Construction in Prayagraj.',
          icon: 'key',
        },
        {
          id: 'planning',
          title: 'Architectural and structural planning',
          description:
            'Practical floor plans, facade layouts, and engineered structural drawings that maximise natural light, usable space, and construction efficiency.',
          scopeNote: '2D layouts & RCC design',
          whatsappTopic:
            'Hello NaNu Construction, I would like to enquire about Architectural and Structural Planning in Prayagraj.',
          icon: 'compass',
        },
        {
          id: 'structure',
          title: 'Foundation and structural work',
          description:
            'Durable grey-structure execution covering excavation, footings, columns, beams, slab casting, brickwork, and curing supervised on site.',
          scopeNote: 'Soil-suited RCC frame',
          whatsappTopic:
            'Hello NaNu Construction, I would like an estimate for Foundation and Structural Work in Prayagraj.',
          icon: 'layers',
        },
        {
          id: 'interiors',
          title: 'Interior finishing and handover',
          description:
            'Clean finishing across flooring, plumbing, electrical wiring, kitchen counters, doors, windows, waterproofing, and final painting.',
          scopeNote: 'Quality-checked finishes',
          whatsappTopic:
            'Hello NaNu Construction, I would like to enquire about Interior Finishing and Handover in Prayagraj.',
          icon: 'paintbrush',
        },
        {
          id: 'renovation',
          title: 'Renovation and remodelling',
          description:
            'Upgrade older Prayagraj homes with room additions, extra floor extensions, dampness treatment, facade refreshes, and modernised layouts.',
          scopeNote: 'Extensions & upgrades',
          whatsappTopic:
            'Hello NaNu Construction, I would like an estimate for Home Renovation and Remodelling in Prayagraj.',
          icon: 'hammer',
        },
      ],
    },
    about: {
      kicker: 'Why homeowners trust us',
      heading: 'A Construction Partner You Can Rely On',
      body: `Building a home is one of your family's largest investments. From our office at ${BUSINESS.addressEn}, NaNu Construction focuses on straightforward communication, written cost clarity, and steady site supervision instead of shortcuts or hidden add-ons.`,
      stats: [
        { value: '[X]+', label: 'Projects Completed' },
        { value: '[X]+', label: 'Years in Prayagraj' },
        { value: '[X]', label: 'Ongoing Sites' },
      ],
      statsNote: 'Placeholder figures — replace with verified company records before publishing.',
      primaryCta: 'WhatsApp for Site Visit',
      secondaryCta: BUSINESS.primaryPhone,
      items: [
        {
          title: 'Clear, itemised estimates',
          description:
            'Every major work stage and material specification is written down before you commit, reducing mid-project surprises.',
          icon: 'file',
        },
        {
          title: 'Quality materials and supervision',
          description:
            'Cement, steel, aggregates, waterproofing, and curing routines are monitored on site to protect your home’s long-term strength.',
          icon: 'shield',
        },
        {
          title: 'Experienced site teams',
          description:
            'Coordinated masons, bar benders, carpenters, plumbers, and electricians work under structured supervision.',
          icon: 'users',
        },
        {
          title: 'Practical timelines',
          description:
            'We plan realistic milestone schedules around plot readiness, weather, and material lead times instead of making rushed promises.',
          icon: 'calendar',
        },
        {
          title: 'Local knowledge of Prayagraj',
          description:
            'Familiarity with Prayagraj neighbourhoods, narrow-lane material logistics, local suppliers, and climate-ready waterproofing.',
          icon: 'map',
        },
        {
          title: 'Single point of contact',
          description:
            'Communicate directly with the NaNu Construction team for progress updates, material decisions, and site walkthroughs.',
          icon: 'phone',
        },
      ],
    },
    process: {
      kicker: 'How we work',
      heading: 'From Plot to Possession, in Clear Steps',
      subheading:
        'You always know what happens next, what decisions are coming up, and how every stage is verified on site.',
      ctaPrompt: 'Ready to start Step 01? Call or message NaNu Construction directly.',
      primaryCta: `Call ${BUSINESS.primaryPhone}`,
      secondaryCta: 'WhatsApp Us',
      steps: [
        {
          step: '01',
          title: 'Free consultation',
          description:
            'Discuss your plot, family requirements, number of floors, and rough budget over a call, WhatsApp, or office meeting.',
        },
        {
          step: '02',
          title: 'Site visit and requirement study',
          description:
            'We visit your plot in Prayagraj to inspect dimensions, road access, drainage levels, and neighbouring structures.',
        },
        {
          step: '03',
          title: 'Design and detailed estimate',
          description:
            'Finalise floor plans and structural requirements alongside an itemised cost estimate covering structure and finish choices.',
        },
        {
          step: '04',
          title: 'Agreement and scheduling',
          description:
            'Sign a transparent scope document detailing material specifications, payment milestones, and a realistic work schedule.',
        },
        {
          step: '05',
          title: 'Construction and quality checks',
          description:
            'Execution moves stage by stage with reinforcement checks before slab casting, proper curing, and regular homeowner updates.',
        },
        {
          step: '06',
          title: 'Finishing and handover',
          description:
            'Complete electrical, plumbing, tiling, paint, and final snag inspection before handing over the keys to your new home.',
        },
      ],
    },
    projects: {
      kicker: 'Sample project showcase',
      heading: 'Homes Built for Real Life',
      subheading:
        'Explore representative home typologies suited for Prayagraj plots. Actual completed site photos and verified details should replace these visuals before publishing.',
      representativeLabel: 'REPRESENTATIVE VISUAL',
      filters: [
        { key: 'all', label: 'All' },
        { key: 'new', label: 'New Construction' },
        { key: 'turnkey', label: 'Turnkey' },
        { key: 'renovation', label: 'Renovation' },
      ],
      showingPrefix: 'Showing',
      showingSingular: 'representative layout',
      showingPlural: 'representative layouts',
      showingIn: 'in',
      ctaLink: 'WhatsApp About Similar Home',
      items: [
        {
          id: 'proj-civil-lines',
          title: 'G+1 Independent Family Residence',
          location: 'Civil Lines, Prayagraj (Sample)',
          plotSize: '1,800 sq. ft.',
          categoryKey: 'new',
          categoryLabel: 'New Construction',
          description:
            'Two-storey RCC residence planned with cross-ventilation, shaded sit-out, and covered car parking.',
          variant: 'modern-g1',
        },
        {
          id: 'proj-teliyarganj',
          title: 'Complete Turnkey Duplex Home',
          location: 'Teliyarganj, Prayagraj (Sample)',
          plotSize: '1,500 sq. ft.',
          categoryKey: 'turnkey',
          categoryLabel: 'Turnkey',
          description:
            'End-to-end delivery from foundation layout through modular kitchen prep, flooring, and exterior painting.',
          variant: 'duplex-turnkey',
        },
        {
          id: 'proj-jhunsi',
          title: 'Corner Plot Two-Unit House',
          location: 'Jhunsi, Prayagraj (Sample)',
          plotSize: '2,200 sq. ft.',
          categoryKey: 'turnkey',
          categoryLabel: 'Turnkey',
          description:
            'Practical dual-front elevation balancing privacy, balcony shade, and rental-ready upper floor layout.',
          variant: 'corner-villa',
        },
        {
          id: 'proj-kydgunj',
          title: 'Ground Floor Facade & Interior Remodel',
          location: 'Kydgunj, Prayagraj (Sample)',
          plotSize: '1,200 sq. ft.',
          categoryKey: 'renovation',
          categoryLabel: 'Renovation',
          description:
            'Refreshed front elevation, damp-proof wall treatment, new plumbing lines, and brighter living space.',
          variant: 'facade-remodel',
        },
        {
          id: 'proj-naini',
          title: 'Compact Urban Home Build',
          location: 'Naini, Prayagraj (Sample)',
          plotSize: '1,000 sq. ft.',
          categoryKey: 'new',
          categoryLabel: 'New Construction',
          description:
            'Smart narrow-plot structural plan delivering three bedrooms, natural stairwell light, and terrace access.',
          variant: 'compact-family',
        },
        {
          id: 'proj-george-town',
          title: 'Upper Floor Addition & Terrace Upgrade',
          location: 'George Town, Prayagraj (Sample)',
          plotSize: '1,650 sq. ft.',
          categoryKey: 'renovation',
          categoryLabel: 'Renovation',
          description:
            'Additional bedroom suite built above an existing structure with waterproofing and tiled parapet detailing.',
          variant: 'floor-extension',
        },
      ],
    },
    testimonials: {
      kicker: 'Homeowner feedback (Demo)',
      heading: 'What Homeowners Say',
      subheading:
        'Sample ratings and homeowner feedback shown for layout preview — replace with verified client reviews before launch.',
      demoBanner: 'Demo preview data',
      averageRating: '4.8',
      outOfFive: '/ 5',
      basedOn: 'Based on 3 sample homeowner reviews',
      categories: [
        { label: 'Workmanship quality', score: 4.9 },
        { label: 'Estimate transparency', score: 4.8 },
        { label: 'Site communication', score: 4.7 },
      ],
      prevLabel: 'Previous testimonial',
      nextLabel: 'Next testimonial',
      slideLabel: 'Show testimonial',
      demoTag: 'Sample review',
      items: [
        {
          id: 't1',
          name: 'Rajesh Verma (Sample)',
          location: 'Civil Lines, Prayagraj',
          projectType: 'Turnkey House Construction',
          rating: 5,
          date: 'February 2026',
          quote:
            'Getting an itemised list of materials before starting gave our family real peace of mind. We visited the site every weekend and saw the team checking reinforcement and curing carefully before each slab.',
        },
        {
          id: 't2',
          name: 'Sunita Mishra (Sample)',
          location: 'Teliyarganj, Prayagraj',
          projectType: 'New Home Construction',
          rating: 4.5,
          date: 'November 2025',
          quote:
            'Because we had one direct point of contact on phone and WhatsApp, decisions about tiles, plumbing points, and electrical fittings stayed straightforward. Any minor change was explained clearly before work moved ahead.',
        },
        {
          id: 't3',
          name: 'Amit Srivastava (Sample)',
          location: 'George Town, Prayagraj',
          projectType: 'Renovation & Upper Floor',
          rating: 5,
          date: 'August 2025',
          quote:
            'Adding an upper floor above an occupied home felt stressful at first, but the site team kept the staircase clean, handled dampness treatment properly, and completed the handover neatly.',
        },
      ],
    },
    faq: {
      kicker: 'Common questions',
      heading: 'Questions Homeowners Ask',
      subheading:
        'Honest answers to help you plan your construction budget, timeline, and scope in Prayagraj.',
      bottomPrompt: 'Have a question about your specific plot or building plan?',
      whatsappCta: 'Ask on WhatsApp',
      callCta: `Call ${BUSINESS.primaryPhone}`,
      items: [
        {
          id: 'faq-cost',
          question: 'How much does house construction cost in Prayagraj?',
          answer:
            'Construction cost in Prayagraj depends on your plot dimensions, soil condition, number of storeys, structural design, material brands, and interior finish level. Rather than offering a vague flat figure that changes later, we prepare a clear, itemised estimate after reviewing your plot and exact requirements.',
        },
        {
          id: 'faq-duration',
          question: 'How long does it take to build a house?',
          answer:
            'Project duration varies with built-up area, number of floors, monsoon weather, approval schedules, and custom finishing work. Once your floor plan and scope are finalised, we share a practical stage-wise timeline covering foundation, structure, plastering, services, and handover.',
        },
        {
          id: 'faq-design',
          question: 'Do you handle design and construction together?',
          answer:
            'Yes. You can work with us for both planning and execution so your architectural layout, structural drawings, elevation ideas, and site budget stay aligned from the start. If you already have approved drawings from an architect, we can estimate and build from those as well.',
        },
        {
          id: 'faq-visit',
          question: 'Can I visit an ongoing site?',
          answer:
            'Yes. Seeing workmanship firsthand helps you make a confident decision. Call 9889585555 or message us on WhatsApp to schedule a visit to an ongoing site in Prayagraj, subject to homeowner permission and standard site safety rules.',
        },
        {
          id: 'faq-turnkey',
          question: 'What is included in a turnkey package?',
          answer:
            'A typical turnkey scope includes excavation, foundation, RCC framing, brickwork, plastering, waterproofing, plumbing and electrical conduits, flooring, doors, windows, kitchen platform, painting, and final cleaning for handover. Specific material brands, fixtures, and any exclusions such as boundary walls, borewell, or government approvals are written clearly in your agreement.',
        },
        {
          id: 'faq-estimate',
          question: 'How do I get an accurate estimate?',
          answer:
            'Call us or tap any WhatsApp button with your plot location, approximate size, number of floors, and preferred finish level. We arrange a free consultation and site review, then provide a transparent cost breakdown tailored to your home.',
        },
      ],
    },
    contact: {
      kicker: 'Contact NaNu Construction',
      heading: "Let's Discuss Your Home",
      subheading:
        'Call or message us directly on WhatsApp — no forms required. We serve homeowners across Prayagraj and nearby areas of Uttar Pradesh.',
      phoneTitle: 'Phone Numbers',
      primaryTag: '(Primary)',
      secondaryTag: '(Secondary)',
      addressTitle: 'Office Address',
      hoursTitle: 'Business Hours',
      hoursPlaceholder: '[Add business hours]',
      mapSubtitle: 'Map embed placeholder — replace with live Google Maps iframe before publishing.',
      openMapsBtn: 'Open in Google Maps',
      directCardTitle: 'Reach Us Directly — Call or WhatsApp',
      directCardSubtitle:
        'Tap a phone number to call immediately, or pick a topic below to open WhatsApp with a clear summary message ready to send.',
      callPrimaryBtn: `Call ${BUSINESS.primaryPhone}`,
      callSecondaryBtn: `Call ${BUSINESS.secondaryPhone}`,
      whatsappPrimaryBtn: `WhatsApp ${BUSINESS.primaryPhone}`,
      whatsappSecondaryBtn: `WhatsApp ${BUSINESS.secondaryPhone}`,
      quickTopicsTitle: 'Start WhatsApp with a ready summary',
      quickTopicsHint: 'Opens WhatsApp directly with your selected requirement pre-filled:',
      noFormsNote: 'Direct phone & WhatsApp contact only — speak with a real person immediately.',
      quickTopics: [
        {
          label: 'New Home Construction',
          message:
            'Hello NaNu Construction, I want to build a new home in Prayagraj. Please let me know when we can speak and plan a site visit.',
        },
        {
          label: 'Turnkey House Package',
          message:
            'Hello NaNu Construction, I would like details on turnkey house construction in Prayagraj, from structure to final handover.',
        },
        {
          label: 'Floor Plan & Structure',
          message:
            'Hello NaNu Construction, I need architectural planning and structural drawings for my plot in Prayagraj.',
        },
        {
          label: 'Renovation / Extra Floor',
          message:
            'Hello NaNu Construction, I am planning renovation or an extra floor extension in Prayagraj. Please share how to get an estimate.',
        },
        {
          label: 'Schedule Ongoing Site Visit',
          message:
            'Hello NaNu Construction, I would like to visit an ongoing construction site in Prayagraj to see your work quality.',
        },
        {
          label: 'General Enquiry',
          message:
            'Hello NaNu Construction, I would like to enquire about house construction in Prayagraj.',
        },
      ],
    },
    finalCta: {
      kicker: 'Start planning today',
      heading: 'Ready to Plan Your New Home in Prayagraj?',
      subheading:
        'Call or message us on WhatsApp directly to discuss your plot, construction scope, and site visit.',
      callBtn: `Call ${BUSINESS.primaryPhone}`,
      callSecondaryBtn: `Call ${BUSINESS.secondaryPhone}`,
      whatsappBtn: 'WhatsApp Enquiry',
    },
    footer: {
      description:
        'Quality house construction, turnkey homes, planning, and renovation services for homeowners in Prayagraj, Uttar Pradesh.',
      quickLinksTitle: 'Quick Links',
      servicesTitle: 'Services',
      contactTitle: 'Contact',
      whatsappLink: 'WhatsApp Enquiry',
      copyright: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
    },
    legal: {
      privacyTitle: 'Privacy Policy',
      termsTitle: 'Terms of Use',
      placeholderHeadingPrivacy: '[Placeholder — Replace with reviewed Privacy Policy before publishing]',
      placeholderHeadingTerms: '[Placeholder — Replace with reviewed Terms of Use before publishing]',
      privacyBody:
        "This website does not collect or store enquiry forms online. Any information you choose to share during phone calls or WhatsApp messages with NaNu Construction is intended solely to respond to your house construction enquiry in Prayagraj. Update this notice with your exact policies before launch.",
      termsBody:
        'Website content, architectural visuals, and project examples shown on this page are representative and for general planning guidance only. Final construction scope, material specifications, timelines, and warranties are governed strictly by a signed written agreement with NaNu Construction.',
      officePrefix: 'Office',
      phonePrefix: 'Phone',
      close: 'Close',
    },
    backToTop: 'Back to top',
    whatsappWidget: {
      openLabel: 'Open WhatsApp quick chat',
      closeLabel: 'Close WhatsApp quick chat',
      buttonLabel: 'Quick Chat',
      bubbleHint: 'Chat & relax — we’ve got it!',
      bubbleDismiss: 'Dismiss message',
      subtitle: 'K.L. Kydgunj, Prayagraj',
      greeting:
        'Hello! Planning a home in Prayagraj? Tap a topic below or type a quick note to open WhatsApp directly with our team.',
      quickPromptsLabel: 'Quick topics',
      quickPrompts: [
        {
          label: 'New home construction',
          message:
            'Hello NaNu Construction, I would like to discuss building a new home in Prayagraj.',
        },
        {
          label: 'Turnkey house package',
          message:
            'Hello NaNu Construction, please share details about turnkey house construction in Prayagraj.',
        },
        {
          label: 'Renovation or extra floor',
          message:
            'Hello NaNu Construction, I am looking for renovation or floor extension work in Prayagraj.',
        },
        {
          label: 'Visit an ongoing site',
          message:
            'Hello NaNu Construction, I would like to schedule a visit to an ongoing site in Prayagraj.',
        },
      ],
      inputLabel: 'Optional message',
      inputPlaceholder: 'Type your plot location or question...',
      sendBtn: 'Chat on WhatsApp (9889585555)',
      sendSecondaryBtn: 'Chat on 9670585555',
      callInstead: 'Call 9889585555 directly',
      defaultCustomMessage:
        'Hello NaNu Construction, I would like to enquire about house construction in Prayagraj.',
    },
  },

  hi: {
    langToggleLabel: 'भाषा चुनें',
    skipToContent: 'मुख्य सामग्री पर जाएं',
    nav: {
      home: 'होम',
      services: 'सेवाएं',
      process: 'प्रक्रिया',
      projects: 'प्रोजेक्ट्स',
      about: 'हमारे बारे में',
      contact: 'संपर्क',
      whatsappBtn: 'व्हाट्सएप करें',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
      callNow: 'कॉल करें',
      whatsapp: 'व्हाट्सएप',
      callPrimaryShort: '9889585555',
      callSecondaryShort: '9670585555',
    },
    hero: {
      kicker: 'प्रयागराज और आसपास के उत्तर प्रदेश क्षेत्र में मकान निर्माण',
      headline: 'प्रयागराज में भरोसे के साथ बनवाएं अपने सपनों का घर',
      subheadline:
        'NaNu Construction पारदर्शी कीमत, कुशल कारीगरी और भरोसेमंद प्रक्रिया के साथ मजबूत और सुंदर मकान निर्माण सेवाएं देता है।',
      primaryCta: 'व्हाट्सएप पर बात करें',
      secondaryCta: `कॉल करें ${BUSINESS.primaryPhone}`,
      secondaryAltCta: `या कॉल करें ${BUSINESS.secondaryPhone}`,
      officeLabel: 'कार्यालय',
      defaultWhatsappMessage:
        'नमस्ते NaNu Construction, मैं प्रयागराज में मकान निर्माण के बारे में जानकारी और अनुमान लेना चाहता/चाहती हूँ।',
      directCard: {
        kicker: 'सीधे हमारी टीम से बात करें',
        title: 'NaNu Construction को कॉल या व्हाट्सएप करें',
        subtitle:
          'कोई लंबा फॉर्म भरने की ज़रूरत नहीं। अपने प्लॉट और बजट अनुमान के लिए सीधे कॉल करें या तैयार व्हाट्सएप संदेश भेजें।',
        primaryLine: 'मुख्य नंबर',
        secondaryLine: 'दूसरा नंबर',
        whatsappPrimary: 'व्हाट्सएप 9889585555',
        whatsappSecondary: 'व्हाट्सएप 9670585555',
        note: 'हिंदी या अंग्रेज़ी में सीधी बातचीत',
        topicsLabel: 'तुरंत व्हाट्सएप पूछताछ',
        topics: [
          {
            label: 'नया मकान निर्माण',
            summary:
              'नमस्ते NaNu Construction, मैं प्रयागराज में नया मकान बनवाना चाहता/चाहती हूँ। कृपया साइट विज़िट और अनुमान की प्रक्रिया बताएं।',
          },
          {
            label: 'टर्नकी (चाबी सहित)',
            summary:
              'नमस्ते NaNu Construction, मुझे प्रयागराज में टर्नकी मकान निर्माण (डिज़ाइन से हैंडओवर तक) की जानकारी चाहिए।',
          },
          {
            label: 'मरम्मत / विस्तार',
            summary:
              'नमस्ते NaNu Construction, मुझे प्रयागराज में अपने घर के रिनोवेशन या ऊपर की मंजिल बनवाने का अनुमान चाहिए।',
          },
        ],
      },
      trustStrip: [
        { label: 'प्रयागराज की स्थानीय टीम', detail: 'के.एल. कीडगंज में कार्यालय' },
        { label: 'पारदर्शी अनुमान', detail: 'मटेरियल व लेबर का साफ़ विवरण' },
        { label: 'गुणवत्ता पर ज़ोर', detail: 'हर चरण पर साइट देखरेख' },
        { label: 'व्यावहारिक समय-सीमा', detail: 'स्पष्ट योजना के साथ कार्य' },
      ],
    },
    services: {
      kicker: 'हमारी सेवाएं',
      heading: 'मकान निर्माण की संपूर्ण सेवाएं',
      subheading:
        'चाहे आप खाली प्लॉट पर नया घर बनवा रहे हों या पुराने मकान को नया रूप दे रहे हों, हम हर चरण की स्पष्ट और ज़िम्मेदार देखरेख करते हैं।',
      ctaLink: 'व्हाट्सएप पर अनुमान लें',
      stripText: 'प्रयागराज में घर बनाने की योजना है? सीधे कॉल या व्हाट्सएप करें।',
      items: [
        {
          id: 'new-home',
          title: 'नया मकान निर्माण',
          description:
            'आपके प्लॉट के आकार, हवा-रोशनी और भविष्य की ज़रूरत के अनुसार मज़बूत और सुव्यवस्थित पारिवारिक घर का निर्माण।',
          scopeNote: 'ग्राउंड से बहुमंज़िला',
          whatsappTopic:
            'नमस्ते NaNu Construction, मुझे प्रयागराज में नए मकान निर्माण का अनुमान चाहिए।',
          icon: 'home',
        },
        {
          id: 'turnkey',
          title: 'टर्नकी मकान निर्माण',
          description:
            'नींव की खुदाई और ढांचे से लेकर फ़िनिशिंग तक एक ही टीम की ज़िम्मेदारी, ताकि आपको अलग-अलग ठेकेदारों के पीछे भागना न पड़े।',
          scopeNote: 'डिज़ाइन से चाबी सौंपने तक',
          whatsappTopic:
            'नमस्ते NaNu Construction, मुझे प्रयागराज में टर्नकी मकान निर्माण का अनुमान चाहिए।',
          icon: 'key',
        },
        {
          id: 'planning',
          title: 'नक्शा एवं स्ट्रक्चरल प्लानिंग',
          description:
            'प्राकृतिक रोशनी, जगह के सही उपयोग और निर्माण बजट को ध्यान में रखकर व्यावहारिक फ़्लोर प्लान और आरसीसी ड्रॉइंग।',
          scopeNote: '2D लेआउट और आरसीसी डिज़ाइन',
          whatsappTopic:
            'नमस्ते NaNu Construction, मुझे प्रयागराज में नक्शा और स्ट्रक्चरल प्लानिंग के बारे में जानकारी चाहिए।',
          icon: 'compass',
        },
        {
          id: 'structure',
          title: 'नींव और स्ट्रक्चर का काम',
          description:
            'खुदाई, फुटिंग, कॉलम, बीम, स्लैब ढलाई, चिनाई और तराई तक हर कार्य साइट पर निगरानी के साथ।',
          scopeNote: 'मिट्टी अनुसार आरसीसी ढांचा',
          whatsappTopic:
            'नमस्ते NaNu Construction, मुझे नींव और स्ट्रक्चर कार्य का अनुमान चाहिए।',
          icon: 'layers',
        },
        {
          id: 'interiors',
          title: 'इंटीरियर फ़िनिशिंग और हैंडओवर',
          description:
            'फ़्लोरिंग, प्लंबिंग, इलेक्ट्रिकल वायरिंग, किचन प्लेटफॉर्म, दरवाजे-खिड़की, वॉटरप्रूफ़िंग और अंतिम पेंट का साफ़-सुथरा कार्य।',
          scopeNote: 'जांची-परखी फ़िनिशिंग',
          whatsappTopic:
            'नमस्ते NaNu Construction, मुझे इंटीरियर फ़िनिशिंग और हैंडओवर कार्य की जानकारी चाहिए।',
          icon: 'paintbrush',
        },
        {
          id: 'renovation',
          title: 'रिनोवेशन और रिमॉडलिंग',
          description:
            'पुराने घरों में कमरे बढ़ाना, ऊपर की मंजिल जोड़ना, सीलन का उपचार, फ्रंट एलिवेशन और आधुनिक लेआउट सुधार।',
          scopeNote: 'विस्तार और नवीनीकरण',
          whatsappTopic:
            'नमस्ते NaNu Construction, मुझे प्रयागराज में घर के रिनोवेशन/विस्तार का अनुमान चाहिए।',
          icon: 'hammer',
        },
      ],
    },
    about: {
      kicker: 'हम पर भरोसा क्यों करें',
      heading: 'एक भरोसेमंद निर्माण साथी',
      body: `घर बनाना आपके परिवार का सबसे बड़ा निवेश होता है। ${BUSINESS.addressHi} स्थित हमारे कार्यालय से NaNu Construction सीधी बातचीत, लिखित बजट स्पष्टता और नियमित साइट देखरेख पर काम करता है — बिना किसी छिपे खर्च या शॉर्टकट के।`,
      stats: [
        { value: '[X]+', label: 'पूर्ण प्रोजेक्ट्स' },
        { value: '[X]+', label: 'प्रयागराज में अनुभव वर्ष' },
        { value: '[X]', label: 'चालू साइट्स' },
      ],
      statsNote: 'प्लेसहोल्डर आंकड़े — प्रकाशित करने से पहले सत्यापित संख्या जोड़ें।',
      primaryCta: 'साइट विज़िट के लिए व्हाट्सएप',
      secondaryCta: BUSINESS.primaryPhone,
      items: [
        {
          title: 'साफ़ और आइटम-वार अनुमान',
          description:
            'काम शुरू होने से पहले हर चरण और मटेरियल का विवरण लिखित दिया जाता है ताकि बीच में अचानक खर्च न बढ़े।',
          icon: 'file',
        },
        {
          title: 'सही सामग्री और निगरानी',
          description:
            'सीमेंट, सरिया, गिट्टी, वॉटरप्रूफ़िंग और तराई की जांच साइट पर की जाती है ताकि मकान लंबे समय तक मज़बूत रहे।',
          icon: 'shield',
        },
        {
          title: 'अनुभवी कारीगरों की टीम',
          description:
            'राजमिस्त्री, सरिया बांधने वाले, बढ़ई, प्लंबर और इलेक्ट्रीशियन व्यवस्थित देखरेख में समन्वय के साथ काम करते हैं।',
          icon: 'users',
        },
        {
          title: 'व्यावहारिक समय योजना',
          description:
            'जल्दबाज़ी के झूठे वादों के बजाय प्लॉट की स्थिति, मौसम और मटेरियल की उपलब्धता के अनुसार सही समय-सीमा तय की जाती है।',
          icon: 'calendar',
        },
        {
          title: 'प्रयागराज की स्थानीय समझ',
          description:
            'शहर की गलियों में सामग्री पहुँचाने, स्थानीय सप्लायर और मौसम अनुसार वॉटरप्रूफ़िंग की व्यावहारिक जानकारी।',
          icon: 'map',
        },
        {
          title: 'संपर्क का एक ही केंद्र',
          description:
            'काम की प्रगति, सामग्री चयन और साइट निरीक्षण के लिए सीधे NaNu Construction की टीम से संवाद करें।',
          icon: 'phone',
        },
      ],
    },
    process: {
      kicker: 'हमारी कार्यप्रणाली',
      heading: 'प्लॉट से चाबी मिलने तक, आसान चरणों में',
      subheading:
        'आपको हर समय स्पष्ट रहता है कि आगे कौन सा चरण होगा और साइट पर काम की जांच कैसे की जाती है।',
      ctaPrompt: 'पहला चरण शुरू करने के लिए तैयार हैं? सीधे कॉल या व्हाट्सएप करें।',
      primaryCta: `कॉल करें ${BUSINESS.primaryPhone}`,
      secondaryCta: 'व्हाट्सएप करें',
      steps: [
        {
          step: '01',
          title: 'मुफ़्त परामर्श',
          description:
            'कॉल, व्हाट्सएप या ऑफिस मीटिंग में अपने प्लॉट, परिवार की ज़रूरतों, मंजिलों और अनुमानित बजट पर चर्चा करें।',
        },
        {
          step: '02',
          title: 'साइट विज़िट और अध्ययन',
          description:
            'हम प्रयागराज में आपके प्लॉट पर जाकर लंबाई-चौड़ाई, रास्ते की चौड़ाई, जल निकासी और आसपास के निर्माण देखते हैं।',
        },
        {
          step: '03',
          title: 'नक्शा और विस्तृत अनुमान',
          description:
            'फ़्लोर प्लान और स्ट्रक्चरल ज़रूरतों के साथ स्ट्रक्चर व फ़िनिशिंग का आइटम-वार खर्च अनुमान तैयार किया जाता है।',
        },
        {
          step: '04',
          title: 'समझौता और कार्ययोजना',
          description:
            'मटेरियल की सूची, भुगतान के चरण और व्यावहारिक समय-सीमा के साथ साफ़ लिखित समझौता।',
        },
        {
          step: '05',
          title: 'निर्माण और गुणवत्ता जांच',
          description:
            'स्लैब ढलाई से पहले सरिया जांच, उचित तराई और नियमित अपडेट के साथ चरणबद्ध निर्माण।',
        },
        {
          step: '06',
          title: 'फ़िनिशिंग और हैंडओवर',
          description:
            'इलेक्ट्रिकल, प्लंबिंग, टाइलिंग, पेंट और अंतिम जांच पूरी करके आपको नए घर की चाबी सौंपी जाती है।',
        },
      ],
    },
    projects: {
      kicker: 'नमूना प्रोजेक्ट झलक',
      heading: 'असली ज़रूरतों के लिए डिज़ाइन किए गए घर',
      subheading:
        'प्रयागराज के प्लॉट्स के उपयुक्त कुछ प्रतिनिधि डिज़ाइन देखें। प्रकाशित करने से पहले इन्हें असली साइट फोटो और जानकारी से बदलें।',
      representativeLabel: 'प्रतिनिधि चित्र',
      filters: [
        { key: 'all', label: 'सभी' },
        { key: 'new', label: 'नया निर्माण' },
        { key: 'turnkey', label: 'टर्नकी' },
        { key: 'renovation', label: 'रिनोवेशन' },
      ],
      showingPrefix: 'दिखा रहे हैं',
      showingSingular: 'प्रतिनिधि डिज़ाइन',
      showingPlural: 'प्रतिनिधि डिज़ाइन',
      showingIn: '— श्रेणी:',
      ctaLink: 'ऐसे घर के लिए व्हाट्सएप करें',
      items: [
        {
          id: 'proj-civil-lines',
          title: 'G+1 स्वतंत्र पारिवारिक आवास',
          location: 'सिविल लाइंस, प्रयागराज (नमूना)',
          plotSize: '1,800 वर्ग फ़ुट',
          categoryKey: 'new',
          categoryLabel: 'नया निर्माण',
          description:
            'हवादार क्रॉस-वेंटिलेशन, छायादार बरामदा और ढकी हुई कार पार्किंग के साथ दो मंजिला आरसीसी घर।',
          variant: 'modern-g1',
        },
        {
          id: 'proj-teliyarganj',
          title: 'संपूर्ण टर्नकी डुप्लेक्स होम',
          location: 'तेलियरगंज, प्रयागराज (नमूना)',
          plotSize: '1,500 वर्ग फ़ुट',
          categoryKey: 'turnkey',
          categoryLabel: 'टर्नकी',
          description:
            'नींव से लेकर मॉड्यूलर किचन तैयारी, फ़्लोरिंग और बाहरी पेंट तक पूरा टर्नकी कार्य।',
          variant: 'duplex-turnkey',
        },
        {
          id: 'proj-jhunsi',
          title: 'कॉर्नर प्लॉट दो-यूनिट मकान',
          location: 'झूंसी, प्रयागराज (नमूना)',
          plotSize: '2,200 वर्ग फ़ुट',
          categoryKey: 'turnkey',
          categoryLabel: 'टर्नकी',
          description:
            'निजता, बालकनी की छाया और ऊपर किराए के अनुकूल लेआउट के साथ व्यावहारिक दोहरा फ्रंट।',
          variant: 'corner-villa',
        },
        {
          id: 'proj-kydgunj',
          title: 'ग्राउंड फ़्लोर फ्रंट व इंटीरियर सुधार',
          location: 'कीडगंज, प्रयागराज (नमूना)',
          plotSize: '1,200 वर्ग फ़ुट',
          categoryKey: 'renovation',
          categoryLabel: 'रिनोवेशन',
          description:
            'नया बाहरी एलिवेशन, सीलन रोधी उपचार, नई प्लंबिंग लाइन और उजला लिविंग रूम।',
          variant: 'facade-remodel',
        },
        {
          id: 'proj-naini',
          title: 'कॉम्पैक्ट शहरी मकान निर्माण',
          location: 'नैनी, प्रयागराज (नमूना)',
          plotSize: '1,000 वर्ग फ़ुट',
          categoryKey: 'new',
          categoryLabel: 'नया निर्माण',
          description:
            'छोटे प्लॉट के लिए समझदारी भरा स्ट्रक्चरल प्लान जिसमें तीन कमरे, प्राकृतिक रोशनी और छत तक पहुंच है।',
          variant: 'compact-family',
        },
        {
          id: 'proj-george-town',
          title: 'ऊपरी मंजिल विस्तार व छत सुधार',
          location: 'जॉर्ज टाउन, प्रयागराज (नमूना)',
          plotSize: '1,650 वर्ग फ़ुट',
          categoryKey: 'renovation',
          categoryLabel: 'रिनोवेशन',
          description:
            'मौजूदा ढांचे के ऊपर अतिरिक्त बेडरूम सुइट, वॉटरप्रूफ़िंग और टाइल पैरापेट कार्य।',
          variant: 'floor-extension',
        },
      ],
    },
    testimonials: {
      kicker: 'ग्राहकों के विचार (डेमो)',
      heading: 'घर मालिक क्या कहते हैं',
      subheading:
        'डिज़ाइन झलक के लिए नमूना रेटिंग और फीडबैक दिखाए गए हैं — प्रकाशित करने से पहले इन्हें सत्यापित ग्राहक रिव्यू से बदलें।',
      demoBanner: 'डेमो प्रीव्यू डेटा',
      averageRating: '4.8',
      outOfFive: '/ 5',
      basedOn: '3 नमूना घर मालिक समीक्षाओं पर आधारित',
      categories: [
        { label: 'कारीगरी की गुणवत्ता', score: 4.9 },
        { label: 'अनुमान की स्पष्टता', score: 4.8 },
        { label: 'साइट पर संवाद', score: 4.7 },
      ],
      prevLabel: 'पिछली प्रतिक्रिया',
      nextLabel: 'अगली प्रतिक्रिया',
      slideLabel: 'प्रतिक्रिया देखें',
      demoTag: 'नमूना रिव्यू',
      items: [
        {
          id: 't1',
          name: 'राजेश वर्मा (नमूना)',
          location: 'सिविल लाइंस, प्रयागराज',
          projectType: 'टर्नकी मकान निर्माण',
          rating: 5,
          date: 'फरवरी 2026',
          quote:
            'काम शुरू करने से पहले सामग्री की आइटम-वार सूची मिलने से परिवार को काफ़ी भरोसा रहा। हम हर सप्ताहांत साइट देखने जाते थे और ढलाई से पहले सरिया व तराई की जांच खुद देख पाते थे।',
        },
        {
          id: 't2',
          name: 'सुनीता मिश्रा (नमूना)',
          location: 'तेलियरगंज, प्रयागराज',
          projectType: 'नया मकान निर्माण',
          rating: 4.5,
          date: 'नवंबर 2025',
          quote:
            'फ़ोन और व्हाट्सएप पर सीधे एक ही व्यक्ति से संपर्क रहने के कारण टाइल्स, प्लंबिंग और इलेक्ट्रिकल फ़िटिंग से जुड़े फ़ैसले आसान रहे। हर छोटे बदलाव की जानकारी काम से पहले स्पष्ट दी गई।',
        },
        {
          id: 't3',
          name: 'अमित श्रीवास्तव (नमूना)',
          location: 'जॉर्ज टाउन, प्रयागराज',
          projectType: 'रिनोवेशन व ऊपरी मंजिल',
          rating: 5,
          date: 'अगस्त 2025',
          quote:
            'रहते हुए घर के ऊपर एक मंजिल बनवाना शुरुआत में कठिन लग रहा था, लेकिन टीम ने सीढ़ियों को साफ़ रखा, सीलन का सही उपचार किया और काम साफ़-सुथरे तरीके से सौंपा।',
        },
      ],
    },
    faq: {
      kicker: 'सामान्य सवाल',
      heading: 'घर मालिकों के आम सवाल',
      subheading: 'प्रयागराज में बजट, समय-सीमा और काम के दायरे से जुड़े साफ़ और ईमानदार जवाब।',
      bottomPrompt: 'अपने प्लॉट या नक्शे से जुड़ा कोई सवाल है?',
      whatsappCta: 'व्हाट्सएप पर पूछें',
      callCta: `कॉल करें ${BUSINESS.primaryPhone}`,
      items: [
        {
          id: 'faq-cost',
          question: 'प्रयागराज में मकान निर्माण में कितना खर्च आता है?',
          answer:
            'लागत आपके प्लॉट के आकार, मिट्टी की स्थिति, मंजिलों की संख्या, स्ट्रक्चरल डिज़ाइन, मटेरियल ब्रांड और फ़िनिशिंग स्तर पर निर्भर करती है। हम बाद में बदलने वाले अस्पष्ट रेट के बजाय प्लॉट और ज़रूरत देखकर आइटम-वार स्पष्ट अनुमान देते हैं।',
        },
        {
          id: 'faq-duration',
          question: 'एक घर बनने में कितना समय लगता है?',
          answer:
            'समय निर्मित क्षेत्र, मंजिलों की संख्या, बारिश के मौसम, स्वीकृतियों और फ़िनिशिंग कार्यों पर निर्भर करता है। नक्शा तय होने के बाद हम नींव, ढांचा, प्लास्टर, फ़िटिंग और हैंडओवर की व्यावहारिक समय-सीमा साझा करते हैं।',
        },
        {
          id: 'faq-design',
          question: 'क्या आप डिज़ाइन और निर्माण दोनों एक साथ करते हैं?',
          answer:
            'हाँ। आप प्लानिंग और निर्माण दोनों के लिए हमारी टीम से जुड़ सकते हैं ताकि नक्शा, स्ट्रक्चरल ड्रॉइंग और बजट शुरुआत से संतुलित रहें। यदि आपके पास पहले से स्वीकृत नक्शा है, तो हम उस पर भी अनुमान और निर्माण करते हैं।',
        },
        {
          id: 'faq-visit',
          question: 'क्या मैं चालू निर्माण साइट देख सकता हूँ?',
          answer:
            'जी हाँ। काम की गुणवत्ता खुद देखना बेहतर निर्णय लेने में मदद करता है। मकान मालिक की अनुमति और सुरक्षा नियमों के साथ साइट विज़िट के लिए 9889585555 पर कॉल या व्हाट्सएप करें।',
        },
        {
          id: 'faq-turnkey',
          question: 'टर्नकी पैकेज में क्या-क्या शामिल होता है?',
          answer:
            'आमतौर पर टर्नकी कार्य में खुदाई, नींव, आरसीसी ढांचा, चिनाई, प्लास्टर, वॉटरप्रूफ़िंग, प्लंबिंग-इलेक्ट्रिकल, फ़्लोरिंग, दरवाजे-खिड़की, किचन प्लेटफॉर्म, पेंट और अंतिम सफ़ाई शामिल होती है। ब्रांड और बाहरी कार्य (जैसे बाउंड्री वॉल या बोरवेल) लिखित समझौते में स्पष्ट लिखे जाते हैं।',
        },
        {
          id: 'faq-estimate',
          question: 'सटीक अनुमान कैसे प्राप्त करें?',
          answer:
            'बस सीधे कॉल करें या व्हाट्सएप बटन दबाकर अपने प्लॉट का स्थान, अनुमानित आकार और मंजिलों की जानकारी भेजें। हम मुफ़्त परामर्श और साइट निरीक्षण के बाद विस्तृत बजट विवरण साझा करेंगे।',
        },
      ],
    },
    contact: {
      kicker: 'संपर्क करें',
      heading: 'आइए आपके घर की योजना पर बात करें',
      subheading:
        'कोई फॉर्म भरने की आवश्यकता नहीं — सीधे कॉल या व्हाट्सएप करें। हम प्रयागराज और आसपास के क्षेत्रों में सेवा देते हैं।',
      phoneTitle: 'फ़ोन नंबर',
      primaryTag: '(मुख्य)',
      secondaryTag: '(दूसरा)',
      addressTitle: 'कार्यालय का पता',
      hoursTitle: 'कार्य समय',
      hoursPlaceholder: '[कार्य समय जोड़ें]',
      mapSubtitle: 'मैप प्लेसहोल्डर — प्रकाशित करने से पहले लाइव Google Maps iframe जोड़ें।',
      openMapsBtn: 'Google Maps में खोलें',
      directCardTitle: 'सीधे जुड़ें — केवल कॉल या व्हाट्सएप',
      directCardSubtitle:
        'तुरंत बात करने के लिए फ़ोन नंबर दबाएं या नीचे दिए गए विषय चुनकर तैयार व्हाट्सएप संदेश भेजें।',
      callPrimaryBtn: `कॉल करें ${BUSINESS.primaryPhone}`,
      callSecondaryBtn: `कॉल करें ${BUSINESS.secondaryPhone}`,
      whatsappPrimaryBtn: `व्हाट्सएप ${BUSINESS.primaryPhone}`,
      whatsappSecondaryBtn: `व्हाट्सएप ${BUSINESS.secondaryPhone}`,
      quickTopicsTitle: 'तैयार सारांश के साथ व्हाट्सएप शुरू करें',
      quickTopicsHint: 'आपकी चुनी हुई ज़रूरत के साथ सीधे व्हाट्सएप खुलेगा:',
      noFormsNote: 'केवल सीधा फ़ोन और व्हाट्सएप संपर्क — तुरंत हमारी टीम से बात करें।',
      quickTopics: [
        {
          label: 'नया मकान निर्माण',
          message:
            'नमस्ते NaNu Construction, मैं प्रयागराज में नया मकान बनवाना चाहता/चाहती हूँ। कृपया बातचीत और साइट विज़िट के लिए समय बताएं।',
        },
        {
          label: 'टर्नकी पैकेज',
          message:
            'नमस्ते NaNu Construction, मुझे प्रयागराज में टर्नकी मकान निर्माण (ढांचे से हैंडओवर तक) का विवरण चाहिए।',
        },
        {
          label: 'नक्शा और स्ट्रक्चर',
          message:
            'नमस्ते NaNu Construction, मुझे अपने प्लॉट के लिए नक्शा और स्ट्रक्चरल प्लानिंग चाहिए।',
        },
        {
          label: 'रिनोवेशन / नई मंजिल',
          message:
            'नमस्ते NaNu Construction, मैं प्रयागराज में अपने घर का रिनोवेशन या ऊपर की मंजिल बनवाना चाहता/चाहती हूँ।',
        },
        {
          label: 'चालू साइट देखना',
          message:
            'नमस्ते NaNu Construction, मैं आपके काम की गुणवत्ता देखने के लिए प्रयागराज में किसी चालू साइट का दौरा करना चाहता/चाहती हूँ।',
        },
        {
          label: 'सामान्य पूछताछ',
          message:
            'नमस्ते NaNu Construction, मुझे प्रयागराज में मकान निर्माण के बारे में जानकारी चाहिए।',
        },
      ],
    },
    finalCta: {
      kicker: 'आज ही योजना शुरू करें',
      heading: 'प्रयागराज में अपना नया घर बनाने के लिए तैयार हैं?',
      subheading:
        'अपने प्लॉट, काम की रूपरेखा और साइट विज़िट पर सीधी बातचीत के लिए आज ही कॉल या व्हाट्सएप करें।',
      callBtn: `कॉल करें ${BUSINESS.primaryPhone}`,
      callSecondaryBtn: `कॉल करें ${BUSINESS.secondaryPhone}`,
      whatsappBtn: 'व्हाट्सएप पूछताछ',
    },
    footer: {
      description:
        'प्रयागराज, उत्तर प्रदेश के घर मालिकों के लिए गुणवत्तापूर्ण मकान निर्माण, टर्नकी होम, प्लानिंग और रिनोवेशन सेवाएं।',
      quickLinksTitle: 'त्वरित लिंक',
      servicesTitle: 'सेवाएं',
      contactTitle: 'संपर्क',
      whatsappLink: 'व्हाट्सएप पूछताछ',
      copyright: 'सर्वाधिकार सुरक्षित।',
      privacy: 'गोपनीयता नीति',
      terms: 'उपयोग की शर्तें',
    },
    legal: {
      privacyTitle: 'गोपनीयता नीति',
      termsTitle: 'उपयोग की शर्तें',
      placeholderHeadingPrivacy: '[प्लेसहोल्डर — प्रकाशित करने से पहले अपनी गोपनीयता नीति जोड़ें]',
      placeholderHeadingTerms: '[प्लेसहोल्डर — प्रकाशित करने से पहले उपयोग की शर्तें जोड़ें]',
      privacyBody:
        'यह वेबसाइट किसी ऑनलाइन फॉर्म के माध्यम से डेटा संग्रह नहीं करती। फ़ोन कॉल या व्हाट्सएप के ज़रिए आप जो जानकारी साझा करते हैं, उसका उपयोग केवल प्रयागराज में मकान निर्माण से जुड़े आपके सवालों का जवाब देने के लिए किया जाता है।',
      termsBody:
        'इस पेज पर दिखाए गए प्रतिनिधि चित्र और नमूना प्रोजेक्ट केवल सामान्य योजना के लिए हैं। अंतिम कार्य, सामग्री, समय-सीमा और शर्तें NaNu Construction के साथ लिखित समझौते से तय होंगी।',
      officePrefix: 'कार्यालय',
      phonePrefix: 'फ़ोन',
      close: 'बंद करें',
    },
    backToTop: 'ऊपर जाएं',
    whatsappWidget: {
      openLabel: 'व्हाट्सएप क्विक चैट खोलें',
      closeLabel: 'व्हाट्सएप क्विक चैट बंद करें',
      buttonLabel: 'क्विक चैट',
      bubbleHint: 'चैट करें और बेफ़िक्र रहें!',
      bubbleDismiss: 'संदेश छुपाएं',
      subtitle: 'के.एल. कीडगंज, प्रयागराज',
      greeting:
        'नमस्ते! प्रयागराज में घर बनवाने की योजना है? नीचे कोई विषय चुनें या छोटा संदेश लिखकर सीधे व्हाट्सएप पर हमसे जुड़ें।',
      quickPromptsLabel: 'त्वरित विषय',
      quickPrompts: [
        {
          label: 'नया मकान निर्माण',
          message:
            'नमस्ते NaNu Construction, मैं प्रयागराज में नया मकान बनवाने के बारे में बात करना चाहता/चाहती हूँ।',
        },
        {
          label: 'टर्नकी पैकेज',
          message:
            'नमस्ते NaNu Construction, कृपया प्रयागराज में टर्नकी मकान निर्माण की जानकारी दें।',
        },
        {
          label: 'रिनोवेशन / नई मंजिल',
          message:
            'नमस्ते NaNu Construction, मुझे प्रयागराज में घर के रिनोवेशन या ऊपर की मंजिल के काम के लिए बात करनी है।',
        },
        {
          label: 'चालू साइट देखना',
          message:
            'नमस्ते NaNu Construction, मैं प्रयागराज में आपकी कोई चालू साइट देखना चाहता/चाहती हूँ।',
        },
      ],
      inputLabel: 'अपना संदेश (वैकल्पिक)',
      inputPlaceholder: 'प्लॉट का स्थान या अपना सवाल लिखें...',
      sendBtn: 'व्हाट्सएप चैट (9889585555)',
      sendSecondaryBtn: '9670585555 पर चैट',
      callInstead: 'सीधे कॉल करें 9889585555',
      defaultCustomMessage:
        'नमस्ते NaNu Construction, मैं प्रयागराज में मकान निर्माण के बारे में जानकारी लेना चाहता/चाहती हूँ।',
    },
  },
};
