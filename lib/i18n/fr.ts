import type { Dictionary } from './types'
import { FEES } from '../fees'

const fr: Dictionary = {
  nav: {
    home: "Accueil",
    about: "À propos",
    howIHelp: "Mon approche",
    mySpecialties: "Mes spécialités",
    faq: "Questions & Tarifs",
    blog: "Blog",
    contact: "Contact",
    bookCall: "Réserver",
    specialties: {
      expats: "Expatriés",
      burnout: "Burn-out et stress professionnel",
      parenting: "Soutien à la parentalité",
    },
    mainNavigation: "Navigation principale",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    toggleSpecialties: "Afficher les spécialités",
  },

  home: {
    heroHeading: "Thérapeute TCC à Bordeaux et en téléconsultation",
    heroTagline:
      "Se sentir mieux. Penser plus clairement. Construire une vie plus équilibrée.",
    heroImageAlt: "Sarah Cousin Roshay, thérapeute TCC à Bordeaux",
    heroSubhead:
      "Thérapie TCC en ligne, en français et en anglais, pour adultes et adolescents. Accompagnement spécialisé en anxiété, stress, transitions de vie, exigences de la parentalité, pression professionnelle et burn-out.",
    heroPrimary: "Réserver un appel découverte gratuit",
    heroSecondary: "En savoir plus sur moi",
    introHeading:
      "Vivez-vous de l'anxiété, du stress, une faible estime de vous-même ou des difficultés émotionnelles ?",
    introBody:
      "Vous n'avez pas à traverser cela seul·e. La thérapie peut vous aider à mieux comprendre ce que vous vivez et à développer des outils concrets pour retrouver un équilibre et un mieux-être.",
    aboutStripHeading: "Une thérapie qui vous parle",
    aboutStripBody:
      "Je suis thérapeute en thérapie cognitivo-comportementale (TCC), en français et en anglais. J'ai vécu l'expatriation, connu la pression du monde de l'entreprise et je suis mère. Mon approche est collaborative, pratique et orientée vers les solutions. Je vous accueille avec bienveillance, sans jugement, pour que vous puissiez explorer vos difficultés et avancer à votre rythme. Mon parcours diversifié, mon expérience en entreprise et mes certifications en psychothérapie me permettent de vous proposer un accompagnement adapté à vos besoins et à vos objectifs.",
    credentialBadges: [
      "Certifiée en TCC",
      "Expérience vécue de l'expatriation",
      "15 ans d'expérience en entreprise",
      "Certifiée en accompagnement à la parentalité",
    ],
    audienceHeading: "Avec qui je travaille",
    audience: {
      expats: {
        label: "Expatrié·e·s à la recherche d'un·e thérapeute qui parle leur langue",
        description:
          "Isolement, choc culturel, questionnements identitaires et poids invisible de construire une vie ailleurs.",
      },
      professionals: {
        label: "Personnes confrontées à la pression professionnelle ou au burn-out",
        description:
          "Anxiété, perfectionnisme, syndrome de l'imposteur — et l'épuisement de devoir toujours tenir.",
      },
      parents: {
        label: "Parents qui se sentent dépassé·e·s",
        description:
          "Anxiété périnatale, ambivalence de la maternité et pression de tout gérer sans en parler.",
      },
      stuck: {
        label: "Personnes qui se sentent bloquées",
        description:
          "Celles et ceux qui sentent que quelque chose ne va pas sans pouvoir le nommer — et qui souhaitent mieux se comprendre, sortir de schémas anciens et vivre de manière plus alignée.",
      },
    },
    testimonialsHeading: "Ce que disent les patient·e·s",
    testimonials: [
      {
        quote:
          "J'ai été accompagnée par Sarah à travers des approches à la fois TCC et psychodynamiques, et cette expérience s'est révélée extrêmement précieuse. Sarah possède une remarquable capacité à allier compréhension en profondeur et stratégies pratiques, ce qui a eu un réel impact positif sur mon quotidien. J'ai véritablement le sentiment d'avoir acquis un nouveau regard sur moi-même et sur le monde qui m'entoure. Je la recommande vivement à toute personne à la recherche d'une thérapeute réfléchie, compétente et bienveillante.",
        fullQuote:
          "J'ai travaillé avec Sarah en utilisant à la fois des approches TCC et psychodynamiques, et cette expérience a été extrêmement enrichissante. Bien que toutes nos séances aient eu lieu en visioconférence, j'ai ressenti les mêmes bénéfices et la même qualité de relation que lors d'une thérapie en présentiel. Ensemble, nous avons exploré mon anxiété, mon estime de moi et ma confiance en moi. Sarah m'a aidée à comprendre à la fois les racines profondes de ces difficultés et les moyens concrets de les gérer au quotidien. Elle a une remarquable capacité à associer compréhension en profondeur et outils pratiques, ce qui a eu un réel impact positif sur ma vie de tous les jours. Sarah est une excellente thérapeute : à l'écoute, empathique, bienveillante et très compétente dans son domaine. Elle s'appuie sur différentes approches et théories psychologiques qu'elle explique avec clarté, ce qui permet de mieux comprendre son fonctionnement et de donner du sens à ses expériences personnelles. En dehors des séances, Sarah fait preuve de souplesse et de disponibilité, et cherche toujours à trouver des créneaux qui conviennent à chacun. Depuis le début de mon accompagnement avec Sarah, j'ai beaucoup progressé dans mon développement personnel. J'ai véritablement acquis un nouveau regard sur moi-même et sur le monde qui m'entoure. Je la recommande chaleureusement à toute personne à la recherche d'une thérapeute compétente, réfléchie et profondément humaine.",
        attribution: "Lucy",
        readMoreUrl: "https://share.google/2FQMS2R2yzy6qvsug",
      },
      {
        quote:
          "J'avais déjà essayé une thérapie avec plusieurs professionnels, mais je ne m'étais jamais vraiment sentie suffisamment à l'aise pour m'ouvrir pleinement en raison de différences de culture, de croyances et de valeurs personnelles. Sarah est différente. Le fait qu'elle soit bilingue et qu'elle comprenne profondément les perspectives arabes et occidentales lui permet de créer un espace sûr et équilibré où l'on se sent véritablement compris plutôt que jugé. Son approche est douce, perspicace et ouvre de nouvelles perspectives, en particulier pour les femmes qui portent souvent de lourdes charges émotionnelles tout en ayant le sentiment d'être incomprises ou jugées.",
        fullQuote:
          "J'avais déjà consulté plusieurs thérapeutes auparavant, mais je ne m'étais jamais sentie suffisamment à l'aise pour m'ouvrir pleinement, notamment en raison de différences culturelles, de croyances ou de valeurs personnelles. Avec Sarah, l'expérience a été différente. Son bilinguisme et sa compréhension à la fois des perspectives arabes et occidentales lui permettent de créer un espace sécurisant et équilibré, où l'on se sent réellement compris plutôt que jugé. Elle prend le temps de comprendre qui vous êtes, votre parcours et ce qui compte réellement pour vous. Son approche est douce, pertinente et souvent révélatrice, en particulier pour les femmes qui portent de lourdes charges émotionnelles tout en se sentant parfois incomprises ou jugées. Elle m'a aidée à traverser des difficultés personnelles et familiales importantes d'une manière à la fois soutenante et valorisante. J'apprécie énormément son professionnalisme, sa bienveillance et sa capacité à rendre la thérapie accessible et rassurante. Je retournerais la consulter sans hésiter et je la recommande vivement à toute personne à la recherche d'une thérapeute alliant compassion, sensibilité interculturelle et conseils concrets.",
        attribution: "Patiente anonyme",
      },
      {
        quote:
          "Sarah allie une solide expertise professionnelle et une grande expérience à une compassion authentique et une véritable présence humaine. Elle aide non seulement ses patients à traverser leurs difficultés, mais crée également un espace où ils se sentent réellement vus, entendus et compris. C'est sans doute son plus grand atout, et une qualité qui reste profondément irremplaçable.",
        fullQuote:
          "Dans le monde d'aujourd'hui, le savoir est partout. On peut trouver en ligne des réponses à presque toutes les questions, et même l'intelligence artificielle est capable de fournir informations et conseils en quelques secondes. Mais l'empathie, la patience, le soutien sincère, les encouragements authentiques et la capacité d'accompagner quelqu'un dans ses moments les plus difficiles tout en étant témoin de son évolution sont des qualités profondément humaines qu'aucune technologie ne peut véritablement remplacer. J'ai eu la chance de retrouver toutes ces qualités auprès de Sarah. À mesure que l'intelligence artificielle prend une place croissante dans nos vies, ce dont nous avons besoin n'est pas seulement de réponses à nos questions. Nous avons besoin d'une personne capable de nous comprendre réellement, d'éprouver une véritable empathie pour ce que nous vivons et d'établir une connexion humaine authentique. Sarah allie une solide expertise professionnelle et une grande expérience à une compassion sincère et une présence profondément humaine. Elle aide non seulement ses patients à surmonter leurs difficultés, mais crée également un espace dans lequel ils se sentent véritablement écoutés, compris et accueillis. C'est sans doute son plus grand talent, et une qualité précieuse qui demeure irremplaçable.",
        attribution: "Ocindy",
        readMoreUrl: "https://share.google/fjZeXblM74ygGscs5",
      },
    ],
    testimonialsReadMore: 'Lire l\'avis complet',
    testimonialsViewOnGoogle: "Voir sur Google",
    testimonialsCloseLabel: "Fermer",
    testimonialsDisclaimer:
      "Témoignages initialement rédigés en anglais puis traduits en français pour ce site. Les noms ont été publiés avec l'accord des personnes concernées ou anonymisés afin de préserver leur choix de confidentialité.",
    ctaBannerHeading: "Prêt·e à faire le premier pas ?",
    ctaBannerBody:
      "Un appel découverte gratuit de 15 minutes vous permet de poser vos questions et de voir si travailler ensemble vous convient — sans engagement.",
    ctaBannerButton: "Réserver votre appel découverte gratuit",
  },

  about: {
    pageTitle: "À propos de moi",
    pageSubtitle:
      "Thérapeute TCC à Bordeaux, avec une expérience vécue de l'expatriation, du stress professionnel et de la parentalité.",
    storyHeading: "De l'entreprise à la psychologie",
    storyParagraphs: [
      "Pendant quinze ans, j'ai évolué dans des environnements exigeants, où la performance, la résilience et la capacité à gérer la pression étaient essentielles. Je sais ce que c'est que de réussir en apparence tout en luttant intérieurement. En travaillant dans la communication interne et l'engagement des collaborateurs, j'ai accompagné des personnes confrontées aux changements organisationnels, à la pression professionnelle et aux défis croissants liés au stress, au burn-out et à l'équilibre entre vie professionnelle et vie personnelle.",
      "Cette expérience m'a permis de développer une compréhension approfondie de l'impact psychologique et émotionnel des environnements de travail modernes. Elle m'a naturellement conduite à me former en psychologie et en psychothérapie, en obtenant une certification en thérapie cognitivo-comportementale (TCC) et en développant une pratique fondée à la fois sur la rigueur clinique et l'expérience du terrain.",
      "Je suis également certifiée en accompagnement à la parentalité. Je crois profondément qu'accompagner les parents est essentiel dans le monde d'aujourd'hui. Être parent n'est pas simple — je le suis moi-même, et je comprends les défis que cela représente. Lorsque les parents se sentent soutenus, cela contribue au développement plus serein et plus confiant de leurs enfants. Aujourd'hui, j'associe des outils thérapeutiques fondés sur des approches validées scientifiquement à une compréhension concrète des dynamiques professionnelles et familiales, afin de proposer un accompagnement pratique, humain et personnalisé.",
      "Ayant grandi dans un environnement international et vécu de nombreuses années à l'étranger, j'ai un parcours multiculturel. J'accompagne avec aisance des expatriés et des personnes issues de cultures diverses, en proposant des thérapies en français et en anglais.",
    ],
    credentialsHeading: "Mes certifications et affiliations",
    credentials: [
      "Thérapeute TCC certifiée par l'EFPP — E-Faculté de Psychologie et Psychanalyse, institut de référence basé en France",
      "Certification en accompagnement à la parentalité — EFPP",
      "FAA Level 3 Award en supervision des Premiers Secours en Santé Mentale, délivré par FAA First Aid Awards Ltd",
      "Membre de la FNP — Fédération Nationale de Psychothérapie",
      "Bachelor in Business Administration (BBA) — ESSEC Business School, France",
    ],
  },

  howIHelp: {
    pageTitle: "Mon approche",
    pageSubtitle:
      "J'utilise la thérapie cognitivo-comportementale (TCC) pour vous aider à mieux comprendre l'anxiété ou les difficultés que vous traversez, réduire la surcharge mentale et construire des schémas plus sains.",
    intro:
      "J'utilise la thérapie cognitivo-comportementale (TCC) pour vous aider à mieux comprendre l'anxiété ou les difficultés que vous traversez, réduire la surcharge mentale et construire des schémas plus sains. J'accompagne les professionnels, les expatriés et les parents confrontés à l'anxiété, au stress, aux difficultés émotionnelles ou au burn-out, afin de retrouver un meilleur équilibre.",
    cbt: {
      heading: "Qu'est-ce que la thérapie cognitivo-comportementale (TCC) ?",
      paragraphs: [
        "La thérapie cognitivo-comportementale (TCC) est une approche thérapeutique scientifiquement validée, largement utilisée pour traiter l'anxiété, le stress et de nombreuses difficultés émotionnelles.",
        "La TCC s'intéresse aux liens entre les pensées, les émotions et les comportements. Certains schémas de pensée ou comportements peuvent parfois entretenir ou intensifier la souffrance émotionnelle.",
      ],
      helpsYouLead: "La TCC vous aide à :",
      helpsYou: [
        "identifier les schémas qui entretiennent les difficultés",
        "mieux comprendre votre fonctionnement émotionnel",
        "développer des stratégies d'adaptation plus saines",
        "mettre en place des changements concrets et durables dans votre quotidien",
      ],
      closing: "La TCC est une approche structurée, pratique et orientée vers des objectifs concrets.",
    },
    whoIWorkWith: {
      heading: "Avec qui je travaille",
      lead:
        "J'accompagne des adultes et des adolescents qui souhaitent mieux se comprendre et développer des outils pour améliorer leur bien-être émotionnel.",
      suitableLead: "La thérapie en ligne peut être particulièrement adaptée si vous :",
      suitable: [
        "vous sentez submergé·e par le stress ou l'anxiété",
        "traversez une période de vie difficile",
        "souhaitez renforcer votre confiance en vous et votre résilience émotionnelle",
        "recherchez des stratégies concrètes pour mieux faire face aux difficultés",
      ],
      closing:
        "Les séances ont lieu en ligne — accessibles où que vous soyez — ou en présentiel le mardi à mon cabinet d'Eysines, près de Bordeaux.",
    },
    commonIssues: {
      heading: "Les difficultés que j'accompagne fréquemment",
      lead: "J'accompagne notamment des personnes confrontées à :",
      items: [
        "l'anxiété et les troubles anxieux",
        "le stress et le stress chronique",
        "le burn-out et la pression professionnelle",
        "une faible estime de soi et un manque de confiance en soi",
        "des difficultés de régulation émotionnelle",
        "des difficultés relationnelles",
        "des transitions de vie et des changements personnels",
        "des défis liés à l'expatriation",
        "certaines phobies et comportements addictifs",
      ],
      closing:
        "Chaque accompagnement est adapté à votre histoire, vos besoins et vos objectifs.",
    },
    howItWorks: {
      heading: "Comment se déroule la thérapie",
      lead: "La thérapie est un processus collaboratif.",
      firstSession: {
        heading: "Première séance",
        lead: "La première séance permet de :",
        items: [
          "explorer ce que vous vivez actuellement",
          "comprendre vos besoins et vos objectifs",
          "répondre à vos questions",
          "voir si cette approche vous convient",
        ],
      },
      ongoing: {
        heading: "Séances suivantes",
        lead: "Lors des séances suivantes, nous travaillerons ensemble pour :",
        items: [
          "identifier les schémas de pensée ou de comportement qui entretiennent les difficultés",
          "mieux comprendre vos réactions émotionnelles",
          "développer des stratégies d'adaptation concrètes",
        ],
        closing:
          "La TCC inclut souvent des outils et exercices pratiques à expérimenter entre les séances afin d'ancrer durablement les changements.",
      },
      fees: {
        heading: "Tarifs",
        sessionLength:
          "Les séances durent généralement entre 45 et 60 minutes et se déroulent en visioconférence sécurisée, ou en présentiel le mardi à mon cabinet d'Eysines (Maison Thérapeia).",
        feeLine: `Tarif : ${FEES.singleSession}€ par séance`,
        packagesLead:
          "Je propose également des forfaits afin de rendre l'accompagnement plus accessible financièrement.",
        packages: [
          `4 séances : ${FEES.package4}€`,
          `8 séances : ${FEES.package8}€`,
        ],
      },
    },
  },

  mySpecialties: {
    pageTitle: "Mes spécialités",
    pageSubtitle:
      "Des domaines d'accompagnement nourris à la fois par une formation professionnelle et une expérience vécue.",
    services: {
      expats: {
        title: "Expatriés",
        description:
          "Isolement, choc culturel, questionnements identitaires et tensions liées à la construction d'une vie à l'étranger — des expériences souvent complexes et invisibles pour l'entourage. Je les connais de l'intérieur.",
        learnMore: "Lire la suite",
      },
      burnout: {
        title: "Burn-out et stress professionnel",
        description:
          "Anxiété, perfectionnisme, pression constante et épuisement liés aux environnements exigeants. Après quinze ans en entreprise, je comprends les réalités du monde professionnel de l'intérieur.",
        learnMore: "Lire la suite",
      },
      parenting: {
        title: "Soutien à la parentalité : anxiété parentale, maternité, surcharge mentale…",
        description:
          "Anxiété périnatale, ambivalence de la maternité, charge mentale et poids invisible de la parentalité moderne. Certifiée en accompagnement à la parentalité et mère moi-même, je propose un espace de soutien sans jugement.",
        learnMore: "Lire la suite",
      },
    },
  },

  faq: {
    pageTitle: "Questions & Tarifs",
    pageSubtitle: "Les tarifs d'abord, puis tout ce qu'il est utile de savoir avant de réserver.",
    items: [
      {
        id: "pricing",
        question: "Quels sont vos tarifs ?",
        answer: `Une séance individuelle coûte ${FEES.singleSession}€. Je propose également des forfaits afin de rendre l'accompagnement plus accessible financièrement :`,
        answerBullets: [
          `4 séances : ${FEES.package4}€`,
          `8 séances : ${FEES.package8}€`,
        ],
      },
      {
        id: "affordability",
        question: "La thérapie en ligne est-elle plus abordable ?",
        answer:
          "Je propose une tarification transparente et accessible, souvent plus avantageuse que la thérapie privée dans des pays comme le Royaume-Uni, la Suisse ou Dubaï. La thérapie en ligne permet de bénéficier d'un accompagnement régulier et flexible, sans les contraintes de déplacement ni les longues listes d'attente. Des forfaits sont également proposés afin de rendre le suivi thérapeutique plus accessible dans la durée.",
      },
      {
        id: "online-sessions",
        question: "Comment se déroulent les séances en ligne ?",
        answer:
          "Les séances durent entre 45 et 60 minutes et se déroulent en visioconférence sécurisée. Vous avez simplement besoin d'un endroit calme et privé ainsi que d'une connexion internet stable. La thérapie en ligne offre plus de flexibilité et permet d'accéder à un accompagnement où que vous soyez dans le monde. Nous nous retrouvons généralement chaque semaine ou toutes les deux semaines, selon vos besoins et votre rythme. Si vous préférez un accompagnement en présentiel, je reçois également au cabinet, à la Maison Thérapeia à Eysines (Bordeaux Métropole), le mardi.",
      },
      {
        id: "duration",
        question: "Combien de temps dure un accompagnement ?",
        answer:
          "Cela dépend de vos besoins et de vos objectifs. Certaines personnes viennent pour quelques séances afin de travailler sur une difficulté précise, tandis que d'autres choisissent un accompagnement plus approfondi sur une plus longue durée. Nous faisons régulièrement le point ensemble sur votre évolution et vos besoins.",
      },
      {
        id: "location",
        question: "Où êtes-vous basée et quels fuseaux horaires couvrez-vous ?",
        answer:
          "Je suis basée près de Bordeaux et je reçois en cabinet à Eysines le mardi. Pour les séances en visio, je propose des horaires adaptés aux fuseaux européens ainsi qu'aux horaires américains qui se chevauchent. Ayant moi-même vécu à l'étranger, je me spécialise dans l'accompagnement des expatriés et des professionnels internationaux. L'expatriation peut faire émerger des défis spécifiques : isolement, questionnements identitaires, pression de « réussir son expatriation » ou difficulté à trouver sa place. La thérapie peut vous aider à traverser ces expériences avec plus de soutien et de clarté.",
      },
      {
        id: "issues",
        question: "Quels types de difficultés accompagnez-vous ?",
        answer: "J'accompagne principalement des personnes confrontées à :",
        answerBullets: [
          "l'anxiété",
          "le stress et le burn-out",
          "la pression professionnelle",
          "les transitions de vie (expatriation, changement de carrière, parentalité, etc.)",
          "la surcharge émotionnelle et la difficulté à déconnecter",
        ],
      },
      {
        id: "is-it-right",
        question: "Comment savoir si la thérapie est faite pour moi ?",
        answer:
          "Vous n'avez pas besoin d'être en crise pour commencer une thérapie. Si vous vous sentez submergé·e, anxieux·se, épuisé·e ou bloqué·e dans certains schémas, la thérapie peut vous aider à retrouver plus de compréhension, de clarté et d'équilibre. Beaucoup de personnes commencent simplement parce qu'elles veulent se sentir mieux dans leur quotidien. L'essentiel est de vous sentir à l'aise avec votre thérapeute. L'appel découverte est justement un espace pour poser vos questions, partager brièvement ce que vous traversez et voir si travailler ensemble vous convient — sans pression ni engagement.",
      },
      {
        id: "getting-started",
        question: "Comment commencer ?",
        answer:
          "Vous pouvez réserver un appel découverte gratuit de 15 minutes pour échanger sur ce que vous traversez, ce que vous recherchez et la manière dont nous pourrions travailler ensemble. C'est également l'occasion de voir si vous vous sentez à l'aise avec moi.",
      },
    ],
  },

  blog: {
    pageTitle: "Blog",
    pageSubtitle:
      "Réflexions et ressources pratiques autour de l'expatriation, du stress professionnel, du burn-out et de la charge émotionnelle de la parentalité.",
    sections: {
      expats: {
        heading: "Pour les expatriés et les nomades",
        intro:
          "Vivre à l'étranger est une expérience à la fois enrichissante et complexe. Ces articles explorent l'anxiété, les questionnements identitaires, l'isolement et les pressions invisibles liées à l'expatriation — ainsi que les ressources qui peuvent réellement aider.",
      },
      professionals: {
        heading: "Pour les professionnels confrontés au stress et au burn-out",
        intro:
          "La recherche de performance a un coût. Ces articles abordent le burn-out, le perfectionnisme, l'anxiété professionnelle et les outils issus de la TCC pour retrouver plus d'équilibre et prévenir l'épuisement.",
      },
      parents: {
        heading: "Pour les parents et les jeunes mères",
        intro:
          "La parentalité transforme profondément l'équilibre émotionnel. Ces articles parlent d'anxiété périnatale, d'ambivalence maternelle et de la charge mentale liée au fait d'élever des enfants — avec honnêteté, nuance et sans jugement.",
      },
    },
    readMore: "Lire l'article",
    readingTime: (minutes) => `${minutes} min de lecture`,
    relatedPosts: "Vous pourriez aussi aimer",
    publishedOn: "Publié le",
  },

  contact: {
    pageTitle: "Me contacter",
    pageSubtitle:
      "Envoyez-moi un message, réservez un appel découverte gratuit de 15 minutes, ou réservez directement une séance — à vous de choisir ce qui vous convient.",
    formHeading: "Envoyer un message",
    booking: {
      heading: "Réserver un rendez-vous",
      options: {
        discovery: {
          title: "Appel découverte",
          detail: "15 min · Gratuit",
        },
        online: {
          title: "Séance en visio",
          detail: `1 heure · ${FEES.singleSession}€`,
        },
        inPerson: {
          title: "Séance en présentiel",
          detail: `1 heure · ${FEES.singleSession}€`,
          availability: ["Uniquement le mardi", "Maison Thérapeia, Eysines"],
        },
      },
      consentRequired:
        "Le calendrier de réservation est fourni par Calendly, qui dépose ses propres cookies. Acceptez les cookies pour l'afficher ici — ou réservez directement sur Calendly.",
      consentCta: "Accepter les cookies pour afficher le calendrier",
      consentDirectLink: "Réserver directement sur Calendly",
    },
    practiceInfo: {
      heading: "Infos pratiques",
      intro:
        "Je propose des séances en présentiel et en téléconsultation, en français ou en anglais selon votre préférence.",
      bullets: [
        "Mardi : consultations en cabinet à la Maison Thérapeia, Eysines (Bordeaux Métropole)",
        "Lundi, mardi, jeudi et vendredi : consultations en téléconsultation",
      ],
      address: "Maison Thérapeia — 76 avenue de la Libération, 33320 Eysines",
      entranceNote: "L'entrée se fait par l'impasse du Commerce.",
      mapsCta: "Ouvrir dans Google Maps",
      areaHeading: "Zone d'intervention",
      areaIntro:
        "Le cabinet se situe à Eysines, à quelques minutes des communes du nord-ouest de Bordeaux Métropole. Les patient·e·s viennent de toute la métropole — et les séances en visio restent accessibles où que vous soyez.",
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
      photoAltExterior: "La Maison Thérapeia — le cabinet à Eysines",
      photoAltInterior: "Le bureau de consultation à la Maison Thérapeia",
    },
    calendlyFallback: "Lien de réservation non configuré.",
    fields: {
      name: "Votre prénom et nom",
      email: "Votre e-mail",
      message: "Votre message",
      preferredLanguage: "Langue préférée pour les séances",
      languageEn: "Anglais",
      languageFr: "Français",
      submit: "Envoyer le message",
    },
    validation: {
      nameRequired: "Veuillez entrer votre prénom et nom.",
      emailRequired: "Veuillez entrer votre adresse e-mail.",
      emailInvalid: "Veuillez entrer une adresse e-mail valide.",
      messageRequired: "Veuillez entrer un message.",
    },
    success: "Merci — je vous répondrai sous 48 heures.",
    error:
      "Une erreur s'est produite. Veuillez réessayer ou m'écrire directement.",
  },

  cta: {
    bookCall: "Quand vous serez prêt·e",
    bookCallBody:
      "Un appel découverte gratuit de 15 minutes est la manière la plus simple de commencer. Sans engagement — simplement une première conversation.",
    bookCallButton: "Réserver votre appel découverte gratuit",
  },

  forms: {
    submitting: "Envoi en cours…",
    tryAgain: "Réessayer",
  },

  footer: {
    tagline: "Thérapie TCC à Bordeaux et en téléconsultation, en français et en anglais.",
    scheduleInPerson: "Cabinet : Maison Thérapeia, Eysines — mardi, 9h–16h",
    scheduleOnline: "Téléconsultation : lundi, mardi, jeudi et vendredi, 9h–16h",
    legalNotice: "Mentions légales",
    privacyPolicy: "Politique de confidentialité",
    manageCookies: "Gérer les cookies",
  },

  cookieConsent: {
    ariaLabel: "Consentement aux cookies",
    message:
      "Ce site utilise des cookies pour mesurer son audience (Google Analytics) et pour la fenêtre de prise de rendez-vous (Calendly). Vous pouvez les accepter ou les refuser — le site fonctionne pleinement dans les deux cas.",
    learnMore: "En savoir plus",
    accept: "Accepter",
    refuse: "Refuser",
  },

  legalNotice: {
    pageTitle: "Mentions légales",
    pageSubtitle: "Informations requises par la loi pour la confiance dans l'économie numérique (LCEN)",
    sections: [
      {
        heading: "Éditeur du site",
        paragraphs: [
          "Ce site est édité par Sarah Cousin Roshay, entrepreneur individuel (micro-entrepreneur), immatriculée sous le numéro SIRET 977 451 871 00023.",
          "Adresse professionnelle : Maison Thérapeia, 76 avenue de la Libération, 33320 Eysines, France.",
          "Directrice de la publication : Sarah Cousin Roshay. Vous pouvez la contacter via la page contact de ce site.",
        ],
      },
      {
        heading: "Hébergement",
        paragraphs: [
          "Ce site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com.",
        ],
      },
      {
        heading: "Propriété intellectuelle",
        paragraphs: [
          "L'ensemble des contenus de ce site (textes, images, logo) est la propriété de Sarah Cousin Roshay, sauf mention contraire, et ne peut être reproduit sans autorisation écrite préalable.",
        ],
      },
    ],
  },

  privacyPolicy: {
    pageTitle: "Politique de confidentialité",
    pageSubtitle: "Comment vos données personnelles sont traitées sur ce site",
    sections: [
      {
        heading: "Responsable du traitement",
        paragraphs: [
          "Le responsable du traitement est Sarah Cousin Roshay, entrepreneur individuel (micro-entrepreneur), Maison Thérapeia, 76 avenue de la Libération, 33320 Eysines, France, joignable via la page contact de ce site.",
        ],
      },
      {
        heading: "Données collectées et finalités",
        paragraphs: ["Selon votre utilisation du site, les données suivantes peuvent être traitées :"],
        bullets: [
          "Formulaire de contact — nom, adresse e-mail et votre message, utilisés uniquement pour vous répondre (traités par Formspree Inc., notre prestataire de formulaire).",
          "Prise de rendez-vous — les informations saisies dans Calendly (nom, e-mail, créneau choisi), utilisées pour planifier votre séance (traitées par Calendly LLC).",
          "Mesure d'audience — avec votre consentement uniquement, Google Analytics collecte des statistiques de navigation anonymisées (pages vues, localisation approximative, type d'appareil).",
          "Hébergement et statistiques sans cookies — Vercel Inc. héberge le site et fournit des statistiques de visite agrégées, sans cookies.",
        ],
      },
      {
        heading: "Bases légales et transferts internationaux",
        paragraphs: [
          "La réponse à vos demandes et la planification des séances reposent sur des mesures précontractuelles prises à votre demande ; la mesure d'audience repose sur votre consentement, que vous pouvez retirer à tout moment.",
          "Formspree, Calendly, Google et Vercel sont établis aux États-Unis. Les transferts sont encadrés par le Data Privacy Framework UE–États-Unis et/ou les clauses contractuelles types de la Commission européenne.",
        ],
      },
      {
        heading: "Durées de conservation",
        paragraphs: [],
        bullets: [
          "Messages du formulaire de contact : au maximum 12 mois après notre dernier échange, sauf si un suivi thérapeutique commence.",
          "Données Google Analytics : 14 mois.",
          "Votre choix en matière de cookies : 6 mois, après quoi le bandeau vous interroge à nouveau.",
        ],
      },
      {
        heading: "Cookies",
        paragraphs: ["Ce site utilise les cookies suivants :"],
        bullets: [
          "cookie-consent — enregistre votre choix accepter/refuser (6 mois). Strictement fonctionnel.",
          "NEXT_LOCALE — mémorise votre préférence de langue. Strictement fonctionnel.",
          "_ga et _ga_* (Google Analytics) — mesure d'audience, déposés uniquement si vous acceptez (13 mois).",
          "Cookies Calendly — déposés uniquement par le calendrier de réservation de la page contact et par la fenêtre de réservation, qui nécessitent tous deux votre consentement. Sans celui-ci, aucun contenu Calendly ne se charge et les liens de réservation ouvrent simplement calendly.com dans un nouvel onglet.",
        ],
      },
      {
        heading: "Vos droits",
        paragraphs: [
          "Vous disposez d'un droit d'accès, de rectification, d'effacement et de portabilité de vos données, ainsi que d'un droit d'opposition et de limitation du traitement. Pour les exercer, utilisez la page contact de ce site. Vous pouvez modifier votre choix en matière de cookies à tout moment via le lien « Gérer les cookies » en pied de page.",
          "Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (cnil.fr), l'autorité française de protection des données.",
        ],
      },
      {
        heading: "Note sur les informations sensibles",
        paragraphs: [
          "Ce site ne collecte aucune donnée de santé. Merci d'éviter d'inclure des informations personnelles sensibles dans le formulaire de contact — ces sujets ont leur place en séance, dans un cadre strictement confidentiel.",
        ],
      },
    ],
  },
}

export default fr
