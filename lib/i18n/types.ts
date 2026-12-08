export interface NavDict {
  home: string
  about: string
  howIHelp: string
  mySpecialties: string
  faq: string
  blog: string
  contact: string
  bookCall: string
  /**
   * Short labels for the My Specialties dropdown. Deliberately not reused from
   * `mySpecialties.services.*.title` — those run to a full sentence ("Parenting
   * support: parental anxiety, maternity, overwhelm…") and would wrap badly in a
   * menu. Each one anchors to the matching card id on /my-specialties.
   */
  specialties: {
    expats: string
    burnout: string
    parenting: string
  }
  /** Accessible names. Previously hardcoded English in Navigation.tsx. */
  mainNavigation: string
  openMenu: string
  closeMenu: string
  toggleSpecialties: string
}

export interface HomeDict {
  /** The h1 — carries the search keyword. */
  heroHeading: string
  /** Sarah's tagline, rendered as the lede under the h1. */
  heroTagline: string
  heroImageAlt: string
  heroSubhead: string
  heroPrimary: string
  heroSecondary: string
  introHeading: string
  introBody: string
  aboutStripHeading: string
  aboutStripBody: string
  credentialBadges: string[]
  audienceHeading: string
  audience: {
    expats: { label: string; description: string }
    professionals: { label: string; description: string }
    parents: { label: string; description: string }
    stuck: { label: string; description: string }
  }
  testimonialsHeading: string
  testimonials: Array<{
    quote: string
    fullQuote: string
    attribution: string
    readMoreUrl?: string
  }>
  testimonialsReadMore: string
  testimonialsViewOnGoogle: string
  testimonialsCloseLabel: string
  testimonialsDisclaimer: string
  ctaBannerHeading: string
  ctaBannerBody: string
  ctaBannerButton: string
}

export interface AboutDict {
  pageTitle: string
  pageSubtitle: string
  storyHeading: string
  storyParagraphs: string[]
  credentialsHeading: string
  credentials: string[]
}

export interface HowIHelpDict {
  pageTitle: string
  pageSubtitle: string
  intro: string
  cbt: {
    heading: string
    paragraphs: string[]
    helpsYouLead: string
    helpsYou: string[]
    closing: string
  }
  whoIWorkWith: {
    heading: string
    lead: string
    suitableLead: string
    suitable: string[]
    closing: string
  }
  commonIssues: {
    heading: string
    lead: string
    items: string[]
    closing: string
  }
  howItWorks: {
    heading: string
    lead: string
    firstSession: { heading: string; lead: string; items: string[] }
    ongoing: { heading: string; lead: string; items: string[]; closing: string }
    fees: {
      heading: string
      sessionLength: string
      feeLine: string
      packagesLead: string
      packages: string[]
    }
  }
}

export interface MySpecialtiesDict {
  pageTitle: string
  pageSubtitle: string
  services: {
    expats: { title: string; description: string; learnMore: string }
    burnout: { title: string; description: string; learnMore: string }
    parenting: { title: string; description: string; learnMore: string }
  }
}

export interface FaqDict {
  pageTitle: string
  pageSubtitle: string
  items: Array<{
    /** Stable anchor slug — order changes, links shouldn't. Used as the
     * element id so individual questions can be linked (e.g. /faq#pricing). */
    id: string
    question: string
    answer: string
    answerBullets?: string[]
  }>
}

export interface BlogDict {
  pageTitle: string
  pageSubtitle: string
  sections: {
    expats: { heading: string; intro: string }
    professionals: { heading: string; intro: string }
    parents: { heading: string; intro: string }
  }
  readMore: string
  readingTime: (minutes: number) => string
  relatedPosts: string
  publishedOn: string
}

export interface ContactDict {
  pageTitle: string
  pageSubtitle: string
  formHeading: string
  booking: {
    heading: string
    options: {
      discovery: { title: string; detail: string; availability?: string[] }
      online: { title: string; detail: string; availability?: string[] }
      inPerson: { title: string; detail: string; availability?: string[] }
    }
    /** Shown in place of the Calendly iframe when cookies have been refused —
     * the embed sets its own third-party cookies, so it cannot load first. */
    consentRequired: string
    consentCta: string
    consentDirectLink: string
  }
  practiceInfo: {
    heading: string
    intro: string
    bullets: string[]
    /** Postal address as displayed. Lives here, not in the component, so /fr
     * isn't served an English-punctuated string. */
    address: string
    entranceNote: string
    mapsCta: string
    areaHeading: string
    areaIntro: string
    /** Communes actually served from the Eysines cabinet. Mirrored by
     * `areaServed` in the ProfessionalService JSON-LD — keep the two in step. */
    areaCommunes: string[]
    photoAltExterior: string
    photoAltInterior: string
  }
  calendlyFallback: string
  fields: {
    name: string
    email: string
    message: string
    preferredLanguage: string
    languageEn: string
    languageFr: string
    submit: string
  }
  validation: {
    nameRequired: string
    emailRequired: string
    emailInvalid: string
    messageRequired: string
  }
  success: string
  error: string
}

export interface CtaDict {
  bookCall: string
  bookCallBody: string
  bookCallButton: string
}

export interface FormsDict {
  submitting: string
  tryAgain: string
}

export interface FooterDict {
  tagline: string
  scheduleInPerson: string
  scheduleOnline: string
  legalNotice: string
  privacyPolicy: string
  manageCookies: string
}

export interface CookieConsentDict {
  ariaLabel: string
  message: string
  learnMore: string
  accept: string
  refuse: string
}

export interface LegalSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface LegalPageDict {
  pageTitle: string
  pageSubtitle: string
  sections: LegalSection[]
}

export interface Dictionary {
  nav: NavDict
  home: HomeDict
  about: AboutDict
  howIHelp: HowIHelpDict
  mySpecialties: MySpecialtiesDict
  faq: FaqDict
  blog: BlogDict
  contact: ContactDict
  cta: CtaDict
  forms: FormsDict
  footer: FooterDict
  cookieConsent: CookieConsentDict
  legalNotice: LegalPageDict
  privacyPolicy: LegalPageDict
}
