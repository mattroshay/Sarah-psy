import type { Dictionary } from './types'
import { FEES } from '../fees'

const en: Dictionary = {
  nav: {
    home: "Home",
    about: "About",
    howIHelp: "How I Help",
    mySpecialties: "My Specialties",
    faq: "Questions & Fees",
    blog: "Blog",
    contact: "Contact",
    bookCall: "Book",
    specialties: {
      expats: "Expats",
      burnout: "Burnout & Work Stress",
      parenting: "Parenting Support",
    },
    mainNavigation: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    toggleSpecialties: "Show specialties",
  },

  home: {
    heroHeading: "English-Speaking CBT Therapist in Bordeaux & Online",
    heroTagline: "Feel better. Think clearer. Build a more balanced life.",
    heroImageAlt: "Sarah Cousin Roshay, CBT therapist in Bordeaux",
    heroSubhead:
      "Online CBT therapy in English & French — for adults and teens navigating anxiety, stress, and life transitions. My specialties: expats, parents and professionals dealing with work stress & burnout.",
    heroPrimary: "Book a free discovery call",
    heroSecondary: "Learn more about me",
    introHeading:
      "Are you experiencing anxiety, stress, low self-esteem, or emotional difficulties?",
    introBody:
      "You don't need to go through it by yourself. Therapy can help you better understand what you are going through and develop practical tools to regain balance and wellbeing.",
    aboutStripHeading: "A therapy that speaks to you",
    aboutStripBody:
      "I'm a Cognitive Behavioural Therapy (CBT) therapist working in English and French, who has lived the expat life, navigated corporate pressure, and is a mother. My approach is collaborative, practical, and solution-focused, providing a safe, supportive, and non-judgmental space where you can explore your challenges and move forward at your own pace. My diverse background, my corporate experience and my certifications in psychotherapy allow me to provide you a tailored approach according to your needs and objectives.",
    credentialBadges: [
      "CBT Certified",
      "Lived Expat Experience",
      "15 Years Corporate",
      "Parenthood Support Certification",
    ],
    audienceHeading: "Who I work with",
    audience: {
      expats: {
        label: "Expats looking for a therapist who speaks their language",
        description:
          "Isolation, culture shock, identity and the invisible weight of building a life somewhere new.",
      },
      professionals: {
        label: "Those struggling with work pressure or burnout",
        description:
          "Anxiety, perfectionism, imposter syndrome — and the exhaustion of pushing through it.",
      },
      parents: {
        label: "Parents feeling overwhelmed",
        description:
          "Perinatal anxiety, the identity shift of new parenthood, and the pressure of doing it all.",
      },
      stuck: {
        label: "Anyone feeling stuck",
        description:
          "Those who feel something is off but can't quite name it — they want to understand themselves better, break old patterns and live with more intention.",
      },
    },
    testimonialsHeading: "What patients say",
    testimonials: [
      {
        quote:
          "I have worked with Sarah using both CBT and psychodynamic approaches, and the experience has been incredibly valuable. Sarah has a remarkable ability to balance insight with actionable strategies, which has made a real difference to my day-to-day life. I genuinely feel that I have gained a new perspective on myself and the world around me. I would highly recommend her to anyone seeking a thoughtful, skilled, and compassionate therapist.",
        fullQuote:
          "I have worked with Sarah using both CBT and psychodynamic approaches, and the experience has been incredibly valuable. Although all of our sessions have taken place via video call, I have still felt the same benefits and connection that I would expect from face-to-face therapy. Together, we have explored my anxiety, self-esteem, and confidence, helping me understand both the deeper roots of these challenges and practical ways to manage them in the present moment. Sarah has a remarkable ability to balance insight with actionable strategies, which has made a real difference to my day-to-day life. Sarah is an excellent listener — empathetic, supportive, and highly knowledgeable in her field. She is able to draw upon a wide range of psychological theories and frameworks, explaining them in a way that deepens understanding and helps make sense of personal experiences. Outside of sessions, Sarah is flexible, accommodating, and always willing to work together to find appointment times that suit us both. Since beginning therapy with Sarah, I have come a long way in my personal development. I genuinely feel that I have gained a new perspective on myself and the world around me. I would highly recommend her to anyone seeking a thoughtful, skilled, and compassionate therapist.",
        attribution: "Lucy",
        readMoreUrl: "https://share.google/2FQMS2R2yzy6qvsug",
      },
      {
        quote:
          "I have tried therapy with a few professionals before, but I never truly felt comfortable enough to fully open up due to differences in cultural background, beliefs, and personal values. Sarah is different. Being bilingual and deeply understanding both Arab and Western perspectives allows her to create a safe and balanced space where you feel genuinely understood rather than judged. Her approach is gentle, insightful, and eye-opening, especially for women who often carry emotional burdens while feeling misunderstood or judged.",
        fullQuote:
          "I have tried therapy with a few professionals before, but I never truly felt comfortable enough to fully open up due to differences in cultural background, beliefs, and personal values. Sarah is different. Being bilingual and deeply understanding both Arab and Western perspectives allows her to create a safe and balanced space where you feel genuinely understood rather than judged. She takes the time to understand who you are, where you come from, and what truly matters to you. Her approach is gentle, insightful, and eye-opening, especially for women who often carry emotional burdens while feeling misunderstood or judged. She helped me work through difficult personal and family-related challenges in a way that felt supportive and empowering. I truly appreciate her professionalism, kindness, and ability to make therapy feel approachable and comfortable. I would go back to her in a heartbeat, and I highly recommend her to anyone looking for a therapist who combines compassion, cultural awareness, and practical guidance.",
        attribution: "Anonymous patient",
      },
      {
        quote:
          "Sarah combines professional expertise and extensive experience with authentic compassion and emotional presence. She not only helps people navigate their challenges but also creates a space where they feel truly seen, heard, and understood. That is Sarah's most valuable gift — and one that remains genuinely irreplaceable.",
        fullQuote:
          "In today's world, knowledge is everywhere. Answers to almost any question can be found online, and even AI can provide guidance and information within seconds. Yet empathy, patience, heartfelt support, sincere encouragement, and the willingness to walk beside someone through their darkest moments while witnessing their growth — these are expressions of human kindness that no technology can truly replace. I feel incredibly fortunate to have experienced all of these qualities with Sarah. As AI becomes increasingly integrated into every aspect of our lives, both now and in the future, what we need is not merely answers to our questions. We need someone who genuinely understands us, who can deeply empathize with our experiences, and who can connect with us on a human level. Sarah combines professional expertise and extensive experience with authentic compassion and emotional presence. She not only helps people navigate their challenges but also creates a space where they feel truly seen, heard, and understood. That is Sarah's most valuable gift — and one that remains genuinely irreplaceable.",
        attribution: "Ocindy",
        readMoreUrl: "https://share.google/fjZeXblM74ygGscs5",
      },
    ],
    testimonialsReadMore: "Read full review",
    testimonialsViewOnGoogle: "View on Google",
    testimonialsCloseLabel: "Close",
    testimonialsDisclaimer:
      "Testimonials originally written in English. Translations are provided for this website. Names are published with the individuals' consent or have been anonymised to protect their confidentiality preferences.",
    ctaBannerHeading: "Ready to take the first step?",
    ctaBannerBody:
      "A free 15-minute discovery call lets you ask questions and feel whether working together is the right fit — no pressure.",
    ctaBannerButton: "Book your free discovery call",
  },

  about: {
    pageTitle: "About me",
    pageSubtitle:
      "English-speaking CBT therapist with lived experience of expat life, corporate stress, and parenthood.",
    storyHeading: "From corporate to psychology",
    storyParagraphs: [
      "For fifteen years, I worked in corporate environments — in roles that demanded performance, resilience, and an ability to absorb pressure without showing it. I know what it means to succeed on the outside while quietly struggling on the inside. As I worked in internal communication and employee engagement, my job was to support individuals navigating organisational change, professional pressure, and increasing challenges related to stress, burnout, and work-life balance.",
      "This experience gave me a deep understanding of the psychological and emotional impact of modern professional environments and naturally led me to train in psychology and psychotherapy, earning a certification in Cognitive Behavioural Therapy and building a practice grounded in both clinical rigour and real-world experience.",
      "I am also certified in parenting support. I believe that supporting parents is particularly important in today's world. Being a parent is not easy — I am one myself, and I understand. When parents feel supported, it helps children grow in a healthier and more confident way. Today, I combine evidence-based therapeutic tools with a strong understanding of professional and family dynamics to offer a practical and personalised approach to therapy.",
      "Having grown up in an international environment and lived abroad for many years, I have a multicultural background. I work comfortably with expats and culturally diverse patients, offering therapy in both English and French.",
    ],
    credentialsHeading: "My Certifications and affiliations",
    credentials: [
      "Certified CBT Therapist from the EFPP e-faculty of Psychology and Psychoanalysis, a France-based leading institute",
      "Certification in Parenthood support from the EFPP",
      "FAA Level 3 Award in supervising First Aid for Mental Health by the FFA First Aid Awards Ltd",
      "Member of the FNP Fédération Nationale de Psychothérapie, a France-based National Federation of Psychotherapy",
      "Bachelor in Business Administration (BBA) from ESSEC Business School, France",
    ],
  },

  howIHelp: {
    pageTitle: "How I Help",
    pageSubtitle:
      "I use Cognitive Behavioural Therapy (CBT) to help you understand anxiety or the challenges you are facing, reduce overwhelm and build healthier patterns.",
    intro:
      "I use Cognitive Behavioural Therapy (CBT) to help you understand anxiety or the challenges you are facing, reduce overwhelm and build healthier patterns. I support professionals, expats, parents navigating anxiety, stress, emotional challenges and burnout to regain balance in life.",
    cbt: {
      heading: "What is Cognitive Behavioural Therapy (CBT)?",
      paragraphs: [
        "Cognitive Behavioural Therapy (CBT) is a scientifically validated therapeutic approach widely used to treat anxiety, stress, and many emotional difficulties.",
        "CBT focuses on the interaction between thoughts, emotions, and behaviours. Sometimes, unhelpful thinking patterns or behaviours can maintain or intensify distress.",
      ],
      helpsYouLead: "CBT helps you:",
      helpsYou: [
        "identify patterns that maintain difficulties",
        "better understand how your mind works",
        "develop healthier coping strategies",
        "create practical and sustainable changes in daily life",
      ],
      closing: "CBT is a structured, practical, and goal-oriented therapy.",
    },
    whoIWorkWith: {
      heading: "Who I work with",
      lead:
        "I work with adults and teenagers who want to better understand themselves and develop tools to improve their emotional wellbeing.",
      suitableLead: "Online therapy may be particularly suitable if you:",
      suitable: [
        "feel overwhelmed by stress or anxiety",
        "are going through a challenging life period",
        "want to build confidence and emotional resilience",
        "are looking for practical strategies to cope better",
      ],
      closing:
        "Sessions take place online — accessible wherever you are — or in person at my office in Eysines, near Bordeaux, on Tuesdays.",
    },
    commonIssues: {
      heading: "Common issues I support",
      lead: "I commonly support people experiencing:",
      items: [
        "anxiety and anxiety-related difficulties",
        "stress and chronic stress",
        "burnout and work-related pressure",
        "low self-esteem and lack of confidence",
        "emotional regulation difficulties",
        "relationship challenges",
        "life transitions and personal changes",
        "expat-related challenges",
        "phobias and addictions",
      ],
      closing:
        "Each therapeutic process is tailored to your individual background, needs, and goals.",
    },
    howItWorks: {
      heading: "How Therapy Works",
      lead: "Therapy is a collaborative process.",
      firstSession: {
        heading: "First Session",
        lead: "The first session is an opportunity to:",
        items: [
          "explore what you are currently experiencing",
          "understand your needs and goals",
          "answer your questions",
          "see whether this approach feels right for you",
        ],
      },
      ongoing: {
        heading: "Ongoing Sessions",
        lead: "In the following sessions, we will work together to:",
        items: [
          "identify patterns of thinking or behaviour that maintain difficulties",
          "understand emotional responses",
          "develop practical coping strategies",
        ],
        closing:
          "CBT often includes practical tools and exercises to try between sessions, helping create lasting change.",
      },
      fees: {
        heading: "Fees",
        sessionLength:
          "Sessions typically last 45 to 60 minutes and take place via secure video consultation, or in person at my office in Eysines (Maison Thérapeia) on Tuesdays.",
        feeLine: `Fee: ${FEES.singleSession}€ per session`,
        packagesLead:
          "I also offer packages designed to ease the financial side of therapy.",
        packages: [
          `4 sessions at ${FEES.package4}€`,
          `8 sessions at ${FEES.package8}€`,
        ],
      },
    },
  },

  mySpecialties: {
    pageTitle: "My Specialties",
    pageSubtitle:
      "Areas where I specialise — each drawing on both professional training and personal experience.",
    services: {
      expats: {
        title: "Expats",
        description:
          "Isolation, culture shock, identity shifts and the strain of building a life in a new country — this is complex, and often invisible. I've lived it.",
        learnMore: "Read more",
      },
      burnout: {
        title: "Burnout & Work Stress",
        description:
          "Anxiety, perfectionism, and the exhaustion of high performance. Fifteen years in corporate means I understand your world from the inside.",
        learnMore: "Read more",
      },
      parenting: {
        title: "Parenting support: parental anxiety, maternity, overwhelm…",
        description:
          "Perinatal anxiety, ambivalence of motherhood, overwhelm, and the invisible weight of modern parenthood. Certified in parenting support and a parent myself.",
        learnMore: "Read more",
      },
    },
  },

  faq: {
    pageTitle: "Questions & Fees",
    pageSubtitle: "Fees first, then everything else worth knowing before you book.",
    items: [
      {
        id: "pricing",
        question: "How much does a session cost?",
        answer: `An individual session is ${FEES.singleSession}€. I also offer packages designed to ease the financial side of therapy.`,
        answerBullets: [
          `4 sessions at ${FEES.package4}€`,
          `8 sessions at ${FEES.package8}€`,
        ],
      },
      {
        id: "affordability",
        question: "Is online therapy more affordable?",
        answer:
          "I offer transparent pricing that is often more accessible compared to private therapy in countries like the UK, Switzerland, or Dubai. This allows you to access consistent support without long waiting times or high costs. I also offer packages designed to ease the financial side of therapy, so cost is less of a barrier to getting support.",
      },
      {
        id: "online-sessions",
        question: "How do online sessions work?",
        answer:
          "Sessions are 45 to 60 minutes long and take place via secure video call. All you need is a quiet, private space and a stable internet connection. Online therapy offers flexibility and allows you to access support wherever you are in the world. We typically meet weekly or bi-weekly depending on your needs and availability. If you prefer to meet face to face, I also see clients in person at Maison Thérapeia in Eysines (Bordeaux) on Tuesdays.",
      },
      {
        id: "duration",
        question: "How long does therapy take?",
        answer:
          "This depends on your needs and goals. Some come for a few sessions to work through a specific issue, while others choose longer-term support. We regularly review your progress together.",
      },
      {
        id: "location",
        question: "Where are you based and what time zones do you cover?",
        answer:
          "I'm based near Bordeaux, France, and see clients in person at my office in Eysines on Tuesdays. For online sessions, I work flexibly across European time zones and overlapping US hours. We'll find a slot that works for your schedule. I specialise in working with expats and international professionals from personal experience. Living abroad can bring unique challenges — such as isolation, identity shifts, or pressure to \"make it work\" — and therapy can help you navigate these more confidently.",
      },
      {
        id: "issues",
        question: "What kind of issues do you support?",
        answer: "I mainly support people with:",
        answerBullets: [
          "Anxiety and overthinking",
          "Stress and burnout",
          "Work-related pressure",
          "Life transitions (moving abroad, career changes, parenthood)",
          "Emotional overwhelm and difficulty switching off",
        ],
      },
      {
        id: "is-it-right",
        question: "How do I know if this is right for me?",
        answer:
          "If you're feeling overwhelmed, anxious, or stuck in patterns you can't seem to change, therapy can help. You don't need to be in crisis — many people come simply because they want to feel better and regain clarity. What is important is to feel comfortable with your therapist. The discovery call is a chance for you to ask questions, tell me a little about what you're going through, and get a feel for whether working together is the right fit. There's no pressure and no commitment required.",
      },
      {
        id: "getting-started",
        question: "How do I get started?",
        answer:
          "You can book a discovery call where we explore what's going on for you, what you're looking for, and how we could work together. This is also a chance for you to see if you feel comfortable working with me.",
      },
    ],
  },

  blog: {
    pageTitle: "Blog",
    pageSubtitle:
      "Practical insights on expat life, work stress, burnout, and the emotional weight of parenthood.",
    sections: {
      expats: {
        heading: "For Expats & Global Nomads",
        intro:
          "Living abroad is rich and complicated. These posts explore the anxiety, identity shifts, and invisible pressures that come with expat life — and what actually helps.",
      },
      professionals: {
        heading: "For Professionals & Burnout Recovery",
        intro:
          "High performance has a cost. These posts tackle burnout, perfectionism, work anxiety, and the CBT tools that help you find your way back.",
      },
      parents: {
        heading: "For Parents & New Mothers",
        intro:
          "Parenthood changes everything. These posts cover perinatal anxiety, the ambivalence of motherhood and the emotional weight of raising children — with honesty and no judgement.",
      },
    },
    readMore: "Read article",
    readingTime: (minutes) => `${minutes} min read`,
    relatedPosts: "You might also like",
    publishedOn: "Published",
  },

  contact: {
    pageTitle: "Get in Touch",
    pageSubtitle:
      "Send a message, book a free 15-minute discovery call or book a session — whichever feels easier.",
    formHeading: "Send a message",
    booking: {
      heading: "Book an appointment",
      options: {
        discovery: {
          title: "Discovery call",
          detail: "15 min · Free",
        },
        online: {
          title: "Online session",
          detail: `1 hour · ${FEES.singleSession}€`,
        },
        inPerson: {
          title: "In-person session",
          detail: `1 hour · ${FEES.singleSession}€`,
          availability: ["Only Tuesdays", "Maison Thérapeia, Eysines"],
        },
      },
      consentRequired:
        "The booking calendar is provided by Calendly, which sets its own cookies. Accept cookies to load it here — or book directly on Calendly instead.",
      consentCta: "Accept cookies to load the calendar",
      consentDirectLink: "Book on Calendly instead",
    },
    practiceInfo: {
      heading: "Practical information",
      intro:
        "I offer both in-person and online sessions, in French or English, depending on your preference.",
      bullets: [
        "Tuesdays: in-person sessions at Maison Thérapeia, Eysines (Bordeaux Metropolitan Area)",
        "Mondays, Tuesdays, Thursdays and Fridays: online sessions",
      ],
      address: "Maison Thérapeia — 76 avenue de la Libération, 33320 Eysines",
      entranceNote: "Entrance via the impasse du Commerce.",
      mapsCta: "Open in Google Maps",
      areaHeading: "Areas served",
      areaIntro:
        "The practice is in Eysines, a few minutes from the north-western communes of Bordeaux Métropole. Patients travel in from across the area — and online sessions are open to anyone, wherever you are.",
      areaCommunes: [
        "Eysines",
        "Le Haillan",
        "Saint-Médard-en-Jalles",
        "Blanquefort",
        "Bruges",
        "Le Taillan-Médoc",
        "Saint-Aubin-de-Médoc",
        "Caudéran",
        "Mérignac",
        "Bordeaux",
      ],
      photoAltExterior: "Maison Thérapeia — the practice building in Eysines",
      photoAltInterior: "The consultation room at Maison Thérapeia",
    },
    calendlyFallback: "Booking link not configured.",
    fields: {
      name: "Your name",
      email: "Your email",
      message: "Your message",
      preferredLanguage: "Preferred language for sessions",
      languageEn: "English",
      languageFr: "French",
      submit: "Send message",
    },
    validation: {
      nameRequired: "Please enter your name.",
      emailRequired: "Please enter your email address.",
      emailInvalid: "Please enter a valid email address.",
      messageRequired: "Please enter a message.",
    },
    success: "Thank you — I'll be in touch within 48 hours.",
    error: "Something went wrong. Please try again or email me directly.",
  },

  cta: {
    bookCall: "Ready when you are",
    bookCallBody:
      "A free 15-minute discovery call is the easiest way to start. No commitment, just a conversation.",
    bookCallButton: "Book your free discovery call",
  },

  forms: {
    submitting: "Sending…",
    tryAgain: "Try again",
  },

  footer: {
    tagline: "CBT therapy in English and French — online and in Bordeaux.",
    scheduleInPerson: "In person: Maison Thérapeia, Eysines — Tuesdays, 9am–4pm",
    scheduleOnline: "Online: Monday, Tuesday, Thursday and Friday, 9am–4pm",
    legalNotice: "Legal notice",
    privacyPolicy: "Privacy policy",
    manageCookies: "Manage cookies",
  },

  cookieConsent: {
    ariaLabel: "Cookie consent",
    message:
      "This site uses cookies to measure its audience (Google Analytics) and to power the appointment-booking window (Calendly). You can accept or refuse them — the site works fully either way.",
    learnMore: "Learn more",
    accept: "Accept",
    refuse: "Refuse",
  },

  legalNotice: {
    pageTitle: "Legal notice",
    pageSubtitle: "Information required by French law (LCEN)",
    sections: [
      {
        heading: "Site publisher",
        paragraphs: [
          "This website is published by Sarah Cousin Roshay, sole trader (micro-entrepreneur), registered under SIRET number 977 451 871 00023.",
          "Professional address: Maison Thérapeia, 76 avenue de la Libération, 33320 Eysines, France.",
          "Publication director: Sarah Cousin Roshay. You can get in touch through the contact page of this site.",
        ],
      },
      {
        heading: "Hosting",
        paragraphs: [
          "This site is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States — vercel.com.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "All content on this site (texts, images, logo) is the property of Sarah Cousin Roshay unless stated otherwise, and may not be reproduced without prior written permission.",
        ],
      },
    ],
  },

  privacyPolicy: {
    pageTitle: "Privacy policy",
    pageSubtitle: "How your personal data is handled on this site",
    sections: [
      {
        heading: "Data controller",
        paragraphs: [
          "The data controller is Sarah Cousin Roshay, sole trader (micro-entrepreneur), Maison Thérapeia, 76 avenue de la Libération, 33320 Eysines, France, reachable through the contact page of this site.",
        ],
      },
      {
        heading: "What data is collected, and why",
        paragraphs: ["Depending on how you use the site, the following data may be processed:"],
        bullets: [
          "Contact form — name, email address and your message, used solely to reply to you (processed by Formspree Inc., our form provider).",
          "Appointment booking — the details you enter in Calendly (name, email, chosen time slot), used to schedule your session (processed by Calendly LLC).",
          "Audience measurement — with your consent only, Google Analytics collects anonymised browsing statistics (pages viewed, approximate location, device type).",
          "Hosting and cookieless analytics — Vercel Inc. hosts the site and provides aggregate, cookie-free visit statistics.",
        ],
      },
      {
        heading: "Legal bases and international transfers",
        paragraphs: [
          "Replying to your enquiries and scheduling sessions relies on pre-contractual measures taken at your request; audience measurement relies on your consent, which you can withdraw at any time.",
          "Formspree, Calendly, Google and Vercel are based in the United States. Transfers are governed by the EU–US Data Privacy Framework and/or the European Commission's standard contractual clauses.",
        ],
      },
      {
        heading: "How long data is kept",
        paragraphs: [],
        bullets: [
          "Contact-form messages: no longer than 12 months after our last exchange, unless a therapeutic relationship begins.",
          "Google Analytics data: 14 months.",
          "Your cookie choice: 6 months, after which the banner asks again.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: ["This site uses the following cookies:"],
        bullets: [
          "cookie-consent — stores your accept/refuse choice (6 months). Strictly functional.",
          "NEXT_LOCALE — remembers your language preference. Strictly functional.",
          "_ga and _ga_* (Google Analytics) — audience measurement, set only if you accept (13 months).",
          "Calendly cookies — set only by the booking calendar on the contact page and the booking pop-up, both of which require your consent. Without it, no Calendly content loads and booking links simply open calendly.com in a new tab.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "You have the right to access, rectify, erase and port your data, and to object to or restrict its processing. To exercise these rights, use the contact page of this site. You can change your cookie choice at any time via the “Manage cookies” link in the footer.",
          "If you believe your rights have not been respected, you may lodge a complaint with the CNIL (cnil.fr), the French data-protection authority.",
        ],
      },
      {
        heading: "A note on sensitive information",
        paragraphs: [
          "This website does not collect any health data. Please avoid including sensitive personal details in the contact form — such matters are best discussed directly during a session, which is bound by strict confidentiality.",
        ],
      },
    ],
  },
}

export default en
