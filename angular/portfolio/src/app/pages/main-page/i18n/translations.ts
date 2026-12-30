export type Language = 'en' | 'de' | 'hu';

export interface LanguageOption {
  code: Language;
  flag: string;
  // Native name, used as the link's accessible label.
  label: string;
  // The language's own URL; English lives at the root.
  path: string;
  // Open Graph locale.
  locale: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'en', flag: '🇬🇧', label: 'English', path: '/', locale: 'en_US' },
  { code: 'de', flag: '🇩🇪', label: 'Deutsch', path: '/de', locale: 'de_DE' },
  { code: 'hu', flag: '🇭🇺', label: 'Magyar', path: '/hu', locale: 'hu_HU' },
];

// Used when the device language is not one of the supported ones.
export const FALLBACK_LANGUAGE: Language = 'en';

// Every language must describe every project, so a missing translation is a compile error.
export type ProjectId = 1 | 2 | 3 | 4 | 5;

export interface ProjectCopy {
  title: string;
  category: string;
  subtitle: string;
  // Second paragraph on the card: a sentence or two on how it works.
  description: string;
  outcome: string;
}

interface CardCopy {
  title: string;
  description: string;
}

export interface PageCopy {
  // Search result title and snippet: about 60 and 155 characters fit.
  documentTitle: string;
  metaDescription: string;
  jobTitle: string;
  name: string;
  nav: { websites: string; work: string; about: string; contact: string };
  resume: string;
  menuLabel: string;
  languageLabel: string;
  skipToContent: string;
  // Appended to the accessible name of links with target="_blank".
  opensInNewTab: string;
  hero: {
    role: string;
    portraitAlt: string;
    title: string;
    highlight: string;
    lead: (years: number) => string;
    sayHi: string;
    downloadCv: string;
  };
  stats: {
    label: string;
    years: string;
    angular: string;
    remoteValue: string;
    remote: string;
  };
  websites: {
    eyebrow: string;
    heading: string;
    lead: string;
    services: CardCopy[];
    faqHeading: string;
    // title = question, description = answer.
    faq: CardCopy[];
    cta: string;
  };
  work: { eyebrow: string; heading: string; technologiesLabel: string };
  about: {
    eyebrow: string;
    statement: string;
    statementTail: string;
    services: CardCopy[];
    toolboxLabel: string;
    toolbox: string[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    lead: string;
    name: string;
    email: string;
    phone: string;
    subject: string;
    optional: string;
    message: string;
    messagePlaceholder: string;
    send: string;
    sending: string;
    invalid: string;
    success: string;
    error: string;
  };
  backToTop: string;
  projects: Record<ProjectId, ProjectCopy>;
}

const en: PageCopy = {
  documentTitle: 'Web Design & Development | Viktor Szőke, Software Engineer',
  metaDescription:
    'Need a website? I design and build fast, mobile-friendly sites for businesses. Viktor Szőke, software engineer in Budapest. Get in touch.',
  jobTitle: 'Software engineer and web designer',
  name: 'Viktor Szőke',
  nav: { websites: 'Websites', work: 'Work', about: 'About', contact: 'Contact' },
  resume: 'Résumé',
  menuLabel: 'Toggle menu',
  languageLabel: 'Language',
  skipToContent: 'Skip to content',
  opensInNewTab: 'opens in a new tab',
  hero: {
    role: 'Viktor Szőke, Software Engineer · Websites and web design',
    portraitAlt: 'Viktor Szőke, software engineer and web designer',
    title: 'I make complicated software',
    highlight: 'feel simple.',
    lead: (years) =>
      `Software engineer with ${years} years of experience, mostly in web apps. I also lead and mentor developers.`,
    sayHi: 'Say hello',
    downloadCv: 'Download CV',
  },
  stats: {
    label: 'Quick facts',
    years: 'years of experience',
    angular: 'what I use most',
    remoteValue: 'Remote',
    remote: 'or hybrid, both work',
  },
  websites: {
    eyebrow: 'Websites and web design',
    heading: 'Need a website? Just get in touch.',
    lead: "I design and build websites for businesses, freelancers and anyone who needs a good one. Write to me even if all you have is an idea.",
    services: [
      {
        title: 'New websites',
        description:
          'Portfolio, landing page or company site, built from scratch. Works as well on a phone as on a desktop.',
      },
      {
        title: 'Web design',
        description: 'A clean look made for your business, not a template everyone has seen.',
      },
      {
        title: 'Website redesign',
        description:
          "Old, slow or falling apart on mobile? I'll go through it and rebuild what doesn't work.",
      },
      {
        title: 'Search engine basics (SEO)',
        description:
          'Fast loading, solid structure and clear text, so Google understands what your site is about.',
      },
    ],
    faqHeading: 'Common questions',
    faq: [
      {
        title: 'How much does a website cost?',
        description:
          "It depends on the size and on what it has to do. Tell me briefly what you need and I'll give you a price.",
      },
      {
        title: 'How long does it take?',
        description:
          'A one-page site is quick, a bigger one needs more time. We agree on a deadline before I start.',
      },
      {
        title: 'What should I write in my first message?',
        description:
          "A few sentences are enough: what you do, what the site is for, and a site you like, if you have one. We'll work out the rest together.",
      },
      {
        title: 'Do we have to meet in person?',
        description: "No. I'm based in Budapest, but we can sort out everything online.",
      },
    ],
    cta: 'Tell me about your website',
  },
  work: {
    eyebrow: 'Work',
    heading: "A few things I've built.",
    technologiesLabel: 'Technologies',
  },
  about: {
    eyebrow: 'About',
    statement:
      "I care about the small stuff. Loading states, empty screens, the button that's two pixels off.",
    statementTail: "That's usually where an app starts to feel good.",
    services: [
      { title: 'Frontend', description: 'Angular apps that stay fast and easy to change.' },
      { title: 'Team lead', description: 'Clear priorities, honest code reviews, no drama.' },
      { title: 'Mentoring', description: 'Helping juniors get good faster.' },
      { title: 'AI features', description: 'Only where they actually help the user.' },
    ],
    toolboxLabel: 'Toolbox',
    toolbox: [
      'Angular',
      'TypeScript',
      'Component systems',
      'Responsive UI',
      'Accessibility',
      'Performance',
      'Interaction design',
    ],
  },
  contact: {
    eyebrow: 'Contact',
    heading: 'Got a project or a role?',
    lead: "Tell me a bit about it and I'll get back to you.",
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    subject: 'Subject',
    optional: 'optional',
    message: 'Message',
    messagePlaceholder: 'What are you working on?',
    send: 'Send',
    sending: 'Sending…',
    invalid: 'I need your name, a valid email and a short message.',
    success: "Got it, thanks. I'll get back to you soon.",
    error: "That didn't go through. Mind trying again in a bit?",
  },
  backToTop: 'Back to top',
  projects: {
    1: {
      title: 'Crypto Trading Backtester',
      category: 'Fintech',
      subtitle: 'Set up a trading bot, run it on past data, see if it would have made money.',
      description:
        "You change a parameter, run it again and compare. I worked on keeping that loop quick, because nobody tries ten ideas if each one takes ages.",
      outcome: 'Testing a strategy got a lot faster.',
    },
    2: {
      title: 'Agricultural Monitoring',
      category: 'Agritech',
      subtitle: 'Register devices out in the field and watch their data come in live.',
      description:
        'Every device shows its status and latest readings at a glance, so problems stand out instead of hiding in a table.',
      outcome: 'The daily check-in fits on one screen.',
    },
    3: {
      title: 'CNC Machine Interface',
      category: 'Industrial',
      subtitle: 'A cleaner UI for CNC machines, made for the people standing next to them.',
      description:
        "Big, clear controls and only the information the current step needs. Nobody standing next to a running machine should have to dig through menus.",
      outcome: 'Operators get through jobs faster.',
    },
    4: {
      title: 'HowLongToBuild',
      category: 'Community app',
      subtitle: 'Community build times for LEGO sets, so you know how long one takes before you open the box.',
      description:
        'Time your build live with a stopwatch, bag by bag if you like, then see how it compares on the leaderboards. Available in four languages.',
      outcome: 'No more guessing how long a set will take.',
    },
    5: {
      title: 'WealthCalc',
      category: 'Personal finance',
      subtitle: 'A compound interest calculator that also shows what your future money will actually buy.',
      description:
        "Every result comes both as a raw number and in today's money, with 30 currencies, a chart, PDF export and a short beginner course. Your numbers stay in the browser.",
      outcome: 'Inflation is always part of the answer.',
    },
  },
};

const de: PageCopy = {
  documentTitle: 'Website erstellen lassen | Viktor Szőke, Software Engineer',
  metaDescription:
    'Du brauchst eine Website? Ich gestalte und baue schnelle, mobilfreundliche Seiten für Unternehmen. Viktor Szőke, Software Engineer. Schreib mir.',
  jobTitle: 'Software Engineer und Webdesigner',
  name: 'Viktor Szőke',
  nav: { websites: 'Websites', work: 'Projekte', about: 'Über mich', contact: 'Kontakt' },
  resume: 'Lebenslauf',
  menuLabel: 'Menü ein- oder ausblenden',
  languageLabel: 'Sprache',
  skipToContent: 'Zum Inhalt springen',
  opensInNewTab: 'öffnet in einem neuen Tab',
  hero: {
    role: 'Viktor Szőke, Software Engineer · Websites und Webdesign',
    portraitAlt: 'Viktor Szőke, Software Engineer und Webdesigner',
    title: 'Komplizierte Software,',
    highlight: 'einfach gemacht.',
    lead: (years) =>
      `Software Engineer mit ${years} Jahren Erfahrung, vor allem mit Web-Apps. Außerdem leite ich Entwickler an und begleite sie als Mentor.`,
    sayHi: 'Schreib mir',
    downloadCv: 'Lebenslauf herunterladen',
  },
  stats: {
    label: 'Kurz und knapp',
    years: 'Jahre Erfahrung',
    angular: 'mein Hauptwerkzeug',
    remoteValue: 'Remote',
    remote: 'oder hybrid, beides passt',
  },
  websites: {
    eyebrow: 'Websites und Webdesign',
    heading: 'Du brauchst eine Website? Melde dich gern.',
    lead: 'Ich gestalte und baue Websites für Unternehmen, Selbstständige und alle, die eine gute Seite brauchen. Schreib mir auch dann, wenn es bisher nur eine Idee gibt.',
    services: [
      {
        title: 'Website erstellen',
        description:
          'Portfolio, Landingpage oder Firmenwebsite, von Grund auf gebaut. Funktioniert am Handy genauso gut wie am Rechner.',
      },
      {
        title: 'Webdesign',
        description:
          'Ein klares Design, das zu deinem Unternehmen passt, statt einer Vorlage, die jeder kennt.',
      },
      {
        title: 'Website überarbeiten',
        description:
          'Alt, langsam oder am Handy kaputt? Ich sehe sie mir an und baue neu, was nicht funktioniert.',
      },
      {
        title: 'Suchmaschinenoptimierung (SEO)',
        description:
          'Kurze Ladezeiten, saubere Struktur und klare Texte, damit Google versteht, worum es auf deiner Seite geht.',
      },
    ],
    faqHeading: 'Häufige Fragen',
    faq: [
      {
        title: 'Was kostet eine Website?',
        description:
          'Das hängt von der Größe ab und davon, was sie können muss. Schreib mir kurz, was du brauchst, und ich nenne dir einen Preis.',
      },
      {
        title: 'Wie lange dauert es?',
        description:
          'Eine einzelne Seite geht schnell, eine größere Website braucht mehr Zeit. Den Termin legen wir fest, bevor ich anfange.',
      },
      {
        title: 'Was schreibe ich in die erste Nachricht?',
        description:
          'Ein paar Sätze reichen: was du machst, wofür die Website ist und, falls du eine hast, eine Seite, die dir gefällt. Den Rest klären wir gemeinsam.',
      },
      {
        title: 'Müssen wir uns persönlich treffen?',
        description: 'Nein. Ich lebe in Budapest, aber wir können alles online klären.',
      },
    ],
    cta: 'Erzähl mir von deiner Website',
  },
  work: {
    eyebrow: 'Projekte',
    heading: 'Ein paar Sachen, die ich gebaut habe.',
    technologiesLabel: 'Technologien',
  },
  about: {
    eyebrow: 'Über mich',
    statement:
      'Mir sind die Kleinigkeiten wichtig. Ladezustände, leere Seiten, der Button, der zwei Pixel daneben liegt.',
    statementTail: 'Meistens fängt genau da eine App an, sich gut anzufühlen.',
    services: [
      {
        title: 'Frontend',
        description: 'Angular-Apps, die schnell bleiben und sich leicht ändern lassen.',
      },
      { title: 'Teamleitung', description: 'Klare Prioritäten, ehrliche Code-Reviews, kein Drama.' },
      { title: 'Mentoring', description: 'Ich helfe Juniors, schneller richtig gut zu werden.' },
      { title: 'KI-Features', description: 'Nur da, wo sie dem Nutzer wirklich helfen.' },
    ],
    toolboxLabel: 'Werkzeuge',
    toolbox: [
      'Angular',
      'TypeScript',
      'Komponentensysteme',
      'Responsive UI',
      'Barrierefreiheit',
      'Performance',
      'Interaktionsdesign',
    ],
  },
  contact: {
    eyebrow: 'Kontakt',
    heading: 'Du hast ein Projekt oder eine Stelle?',
    lead: 'Erzähl mir kurz davon, ich melde mich bei dir.',
    name: 'Name',
    email: 'E-Mail',
    phone: 'Telefon',
    subject: 'Betreff',
    optional: 'optional',
    message: 'Nachricht',
    messagePlaceholder: 'Woran arbeitest du gerade?',
    send: 'Senden',
    sending: 'Wird gesendet…',
    invalid: 'Ich brauche deinen Namen, eine gültige E-Mail und eine kurze Nachricht.',
    success: 'Angekommen, danke! Ich melde mich bald.',
    error: 'Das hat leider nicht geklappt. Versuch es bitte gleich noch einmal.',
  },
  backToTop: 'Nach oben',
  projects: {
    1: {
      title: 'Krypto-Trading-Backtester',
      category: 'Fintech',
      subtitle:
        'Trading-Bot einrichten, mit historischen Daten laufen lassen und sehen, ob er Geld verdient hätte.',
      description:
        'Parameter ändern, neu starten, vergleichen. Ich habe darauf geachtet, dass diese Schleife schnell bleibt, denn niemand testet zehn Ideen, wenn jede ewig dauert.',
      outcome: 'Strategien zu testen geht jetzt viel schneller.',
    },
    2: {
      title: 'Landwirtschafts-Monitoring',
      category: 'Agritech',
      subtitle: 'Geräte auf dem Feld registrieren und ihre Daten live verfolgen.',
      description:
        'Jedes Gerät zeigt auf einen Blick seinen Status und die letzten Messwerte. So fallen Probleme sofort auf, statt in einer Tabelle unterzugehen.',
      outcome: 'Der tägliche Check passt auf einen Bildschirm.',
    },
    3: {
      title: 'CNC-Maschinen-Interface',
      category: 'Industrie',
      subtitle:
        'Eine aufgeräumte Oberfläche für CNC-Maschinen, gemacht für die Leute, die daneben stehen.',
      description:
        'Große, klare Bedienelemente und nur die Infos, die der aktuelle Schritt braucht. Wer an einer laufenden Maschine steht, soll nicht durch Menüs suchen müssen.',
      outcome: 'Bediener sind schneller mit ihren Aufträgen fertig.',
    },
    4: {
      title: 'HowLongToBuild',
      category: 'Community-App',
      subtitle:
        'Bauzeiten der Community für LEGO-Sets, damit du schon vor dem Öffnen weißt, wie lange es dauert.',
      description:
        'Du stoppst deinen Aufbau live, auf Wunsch Tüte für Tüte, und siehst in den Bestenlisten, wie du im Vergleich liegst. Verfügbar in vier Sprachen.',
      outcome: 'Kein Raten mehr, wie lange ein Set dauert.',
    },
    5: {
      title: 'WealthCalc',
      category: 'Finanzen',
      subtitle: 'Ein Zinseszinsrechner, der auch zeigt, was dein Geld später wirklich wert ist.',
      description:
        'Jedes Ergebnis steht als Nennwert und in heutiger Kaufkraft da, mit 30 Währungen, Diagramm, PDF-Export und einem kurzen Einsteigerkurs. Deine Zahlen bleiben im Browser.',
      outcome: 'Die Inflation rechnet immer mit.',
    },
  },
};

const hu: PageCopy = {
  documentTitle: 'Weboldal készítés, webdizájn | Szőke Viktor szoftvermérnök',
  metaDescription:
    'Weboldal kell? Gyors, mobilbarát weboldalakat tervezek és készítek vállalkozásoknak. Szőke Viktor, szoftvermérnök, Budapest. Írj nyugodtan!',
  jobTitle: 'Szoftvermérnök és webdizájner',
  name: 'Szőke Viktor',
  nav: { websites: 'Weboldalak', work: 'Munkák', about: 'Rólam', contact: 'Kapcsolat' },
  resume: 'Önéletrajz',
  menuLabel: 'Menü megnyitása vagy bezárása',
  languageLabel: 'Nyelv',
  skipToContent: 'Ugrás a tartalomhoz',
  opensInNewTab: 'új lapon nyílik meg',
  hero: {
    role: 'Szőke Viktor, szoftvermérnök · Weboldalkészítés és webdizájn',
    portraitAlt: 'Szőke Viktor, szoftvermérnök és webdizájner',
    title: 'A bonyolult szoftvert',
    highlight: 'egyszerűvé teszem.',
    lead: (years) =>
      `Szoftvermérnök vagyok ${years} év tapasztalattal, főleg webes appokat építek. Emellett fejlesztőket vezetek és mentorálok.`,
    sayHi: 'Írj nekem',
    downloadCv: 'Önéletrajz letöltése',
  },
  stats: {
    label: 'Röviden',
    years: 'év tapasztalat',
    angular: 'ezzel dolgozom a legtöbbet',
    remoteValue: 'Remote',
    remote: 'vagy hibrid, mindkettő jó',
  },
  websites: {
    eyebrow: 'Weboldalkészítés és webdizájn',
    heading: 'Weboldal kell? Keress meg nyugodtan.',
    lead: 'Weboldalakat tervezek és készítek cégeknek, egyéni vállalkozóknak és bárkinek, akinek jó oldalra van szüksége. Akkor is írj, ha még csak ötleted van.',
    services: [
      {
        title: 'Weboldal készítés',
        description:
          'Bemutatkozó oldal, landing oldal vagy céges weboldal, a nulláról. Telefonon is ugyanolyan jól működik, mint gépen.',
      },
      {
        title: 'Webdizájn',
        description:
          'Letisztult megjelenés a te vállalkozásodhoz, nem egy sablon, amit már mindenki látott.',
      },
      {
        title: 'Weboldal felújítás',
        description:
          'Régi, lassú, vagy szétesik mobilon? Átnézem, és újraépítem, ami nem működik.',
      },
      {
        title: 'Keresőoptimalizálás (SEO)',
        description:
          'Gyors betöltés, rendezett szerkezet és érthető szövegek, hogy a Google is tudja, miről szól az oldalad.',
      },
    ],
    faqHeading: 'Gyakori kérdések',
    faq: [
      {
        title: 'Mennyibe kerül egy weboldal?',
        description:
          'Attól függ, mekkora, és mit kell tudnia. Írd le röviden, mire van szükséged, és mondok rá egy árat.',
      },
      {
        title: 'Mennyi idő alatt készül el?',
        description:
          'Egy egyoldalas weboldal gyorsan megvan, egy nagyobbhoz több idő kell. A határidőt még a munka előtt megbeszéljük.',
      },
      {
        title: 'Mit írjak az első üzenetben?',
        description:
          'Elég pár mondat: mivel foglalkozol, mire kell az oldal, és ha van olyan weboldal, ami tetszik, azt is küldd el. A többit közösen kitaláljuk.',
      },
      {
        title: 'Kell személyesen találkoznunk?',
        description: 'Nem. Budapesten élek, de mindent el tudunk intézni online is.',
      },
    ],
    cta: 'Mesélj a weboldaladról',
  },
  work: {
    eyebrow: 'Munkák',
    heading: 'Pár dolog, amit építettem.',
    technologiesLabel: 'Technológiák',
  },
  about: {
    eyebrow: 'Rólam',
    statement:
      'Fontosak nekem az apróságok. A töltőképernyők, az üres oldalak, a gomb, ami két pixellel arrébb van.',
    statementTail: 'Többnyire ezeken múlik, hogy egy appot jó-e használni.',
    services: [
      {
        title: 'Frontend',
        description: 'Angular appok, amik gyorsak maradnak, és könnyű őket módosítani.',
      },
      { title: 'Csapatvezetés', description: 'Tiszta prioritások, őszinte code review, dráma nélkül.' },
      { title: 'Mentorálás', description: 'Segítek a junioroknak gyorsabban fejlődni.' },
      { title: 'AI funkciók', description: 'Csak ott, ahol tényleg segítenek a felhasználónak.' },
    ],
    toolboxLabel: 'Eszköztár',
    toolbox: [
      'Angular',
      'TypeScript',
      'Komponensrendszerek',
      'Reszponzív UI',
      'Akadálymentesség',
      'Teljesítmény',
      'Interakciótervezés',
    ],
  },
  contact: {
    eyebrow: 'Kapcsolat',
    heading: 'Projekted vagy nyitott pozíciód van?',
    lead: 'Írj róla pár sort, és jelentkezem.',
    name: 'Név',
    email: 'E-mail',
    phone: 'Telefon',
    subject: 'Tárgy',
    optional: 'nem kötelező',
    message: 'Üzenet',
    messagePlaceholder: 'Min dolgozol most?',
    send: 'Küldés',
    sending: 'Küldés…',
    invalid: 'Kell a neved, egy érvényes e-mail cím és egy rövid üzenet.',
    success: 'Megkaptam, köszönöm! Hamarosan jelentkezem.',
    error: 'Ez most nem ment át. Megpróbálnád kicsit később újra?',
  },
  backToTop: 'Vissza a tetejére',
  projects: {
    1: {
      title: 'Kripto kereskedési backtester',
      category: 'Fintech',
      subtitle:
        'Beállítasz egy kereskedő robotot, lefuttatod múltbeli adatokon, és kiderül, hozott volna-e pénzt.',
      description:
        'Átírsz egy paramétert, újrafuttatod, összehasonlítod. Arra figyeltem, hogy ez a kör gyors maradjon, mert senki nem próbál ki tíz ötletet, ha mindegyikre sokáig kell várni.',
      outcome: 'Egy stratégia tesztelése sokkal gyorsabb lett.',
    },
    2: {
      title: 'Mezőgazdasági monitoring',
      category: 'Agrártech',
      subtitle: 'Terepi eszközök regisztrálása és az adataik követése élőben.',
      description:
        'Minden eszköznél egy pillantással látszik az állapota és a legutóbbi mérése. Így a problémák rögtön feltűnnek, nem vesznek el egy táblázatban.',
      outcome: 'A napi ellenőrzés elfér egy képernyőn.',
    },
    3: {
      title: 'CNC gép kezelőfelület',
      category: 'Ipar',
      subtitle: 'Letisztultabb felület CNC gépekhez, azoknak, akik ott állnak mellettük.',
      description:
        'Nagy, egyértelmű kezelőelemek, és csak annyi információ, amennyi az aktuális lépéshez kell. Aki egy működő gép mellett áll, ne menükben keresgéljen.',
      outcome: 'A gépkezelők gyorsabban végeznek a munkákkal.',
    },
    4: {
      title: 'HowLongToBuild',
      category: 'Közösségi app',
      subtitle:
        'Közösségi építési idők LEGO-készletekhez, hogy már kibontás előtt tudd, mennyi időt vesz igénybe.',
      description:
        'Stopperrel méred az építést, ha akarod, zacskónként, aztán a ranglistákon megnézed, hol tartasz a többiekhez képest. Négy nyelven érhető el.',
      outcome: 'Nem kell többé találgatni, meddig tart egy készlet.',
    },
    5: {
      title: 'WealthCalc',
      category: 'Pénzügyek',
      subtitle: 'Kamatoskamat-kalkulátor, ami azt is megmutatja, mit ér majd a pénzed valójában.',
      description:
        'Minden eredmény névértéken és mai pénzben is látszik, 30 devizával, grafikonnal, PDF exporttal és egy rövid kezdő kurzussal. A számaid a böngésződben maradnak.',
      outcome: 'Az infláció mindig benne van a számításban.',
    },
  },
};

export const TRANSLATIONS: Record<Language, PageCopy> = { en, de, hu };

export const isLanguage = (value: unknown): value is Language =>
  LANGUAGES.some((option) => option.code === value);
