// Nyelvváltás: a HTML-ben a magyar szöveg az alap (ezt látja a Google is),
// az angol és a német változatot innen írjuk be a data-i18n kulcsok alapján.

const TEXTS = {
  en: {
    title: "József Varga – web developer | fast, secure websites",
    description:
      "József Varga, web developer: websites and web applications built with PHP, MySQL and JavaScript. Fast loading, security, mobile-friendly design and SEO.",
    skip: "Skip to content",
    navServices: "Services",
    navWork: "Work",
    navAbout: "About",
    navContact: "Contact",
    kicker: "> web development · Hungary · EU",
    heroAccent: "fast, secure websites",
    heroLead:
      "I build websites and web applications for businesses, clubs and associations. They load fast, feel comfortable on mobile and rank well on Google.",
    ctaWork: "My work",
    ctaContact: "Get in touch",
    servicesTitle: "Services",
    s1Title: "Websites",
    s1Text:
      "Personal, business or community sites with a custom design, built mobile-first, from content management to the domain.",
    s2Title: "Web applications",
    s2Text:
      "Custom PHP and MySQL development: membership systems, admin panels, databases, interactive maps, external API integrations.",
    s3Title: "Speed, security, SEO",
    s3Text:
      "Audit and repair of existing sites: load time, HTTPS, Cloudflare, search engine optimisation, Search Console.",
    s4Title: "Hosting & maintenance",
    s4Text:
      "Updates, backups, content uploads and troubleshooting, so the site keeps working just as well years from now.",
    workTitle: "Work",
    w1Alt: "Home page of sikloernyosklub.hu",
    w1Text:
      "Hungary's paragliding portal: launch site database with live wind data, interactive map, a “where to fly” recommender, clubs and ratings, membership system, knowledge base and quizzes, in Hungarian and German.",
    w2Text: "Website for a beauty salon.",
    inProgress: "in progress",
    w3Alt: "Home page of mvse.hu",
    w3Text: "Website for an association.",
    aboutTitle: "About me",
    aboutText:
      "I'm József, a web developer. I started on the frontend; today I take a project all the way from design to hosting. I care about clean, detailed work, and about you always understanding what happens on your site. In my free time I fly paragliders, and I'm a father of three. The wind flowing in the background comes from there.",
    toolsTitle: "Tools",
    contactTitle: "Contact",
    contactText:
      "Have an idea, or a site you'd like to make faster and more secure? Send me an e-mail and I'll get back to you soon.",
    showEmail: "Show e-mail address",
    footer: "the background is a live wind field drawn with p5.js",
  },
  de: {
    title: "József Varga – Webentwickler | schnelle, sichere Websites",
    description:
      "József Varga, Webentwickler: Websites und Webanwendungen mit PHP, MySQL und JavaScript. Schnelle Ladezeiten, Sicherheit, mobilfreundliches Design und SEO.",
    skip: "Zum Inhalt springen",
    navServices: "Leistungen",
    navWork: "Projekte",
    navAbout: "Über mich",
    navContact: "Kontakt",
    kicker: "> Webentwicklung · Ungarn · EU",
    heroAccent: "schnelle, sichere Websites",
    heroLead:
      "Ich entwickle Websites und Webanwendungen für Unternehmen, Vereine und Clubs. Sie laden schnell, sind auf dem Handy angenehm zu bedienen und werden bei Google gut gefunden.",
    ctaWork: "Meine Projekte",
    ctaContact: "Schreiben Sie mir",
    servicesTitle: "Leistungen",
    s1Title: "Websites",
    s1Text:
      "Vorstellungs-, Firmen- oder Community-Seiten mit individuellem Design, mobil gedacht, vom Content-Management bis zur Domain.",
    s2Title: "Webanwendungen",
    s2Text:
      "Individuelle PHP- und MySQL-Entwicklung: Mitgliedersysteme, Admin-Oberflächen, Datenbanken, interaktive Karten, Anbindung externer APIs.",
    s3Title: "Tempo, Sicherheit, SEO",
    s3Text:
      "Prüfung und Verbesserung bestehender Seiten: Ladezeit, HTTPS, Cloudflare, Suchmaschinenoptimierung, Search Console.",
    s4Title: "Betrieb & Wartung",
    s4Text:
      "Updates, Backups, Inhaltspflege und Fehlerbehebung, damit die Seite auch in Jahren noch genauso gut funktioniert.",
    workTitle: "Projekte",
    w1Alt: "Startseite von sikloernyosklub.hu",
    w1Text:
      "Ungarns Gleitschirmportal: Startplatz-Datenbank mit Live-Winddaten, interaktive Karte, „Wohin fliegen“-Empfehlung, Vereine und Bewertungen, Mitgliedersystem, Wissensdatenbank und Quiz, auf Ungarisch und Deutsch.",
    w2Text: "Website für ein Kosmetikstudio.",
    inProgress: "in Arbeit",
    w3Alt: "Startseite von mvse.hu",
    w3Text: "Website für einen Verein.",
    aboutTitle: "Über mich",
    aboutText:
      "Ich bin József, Webentwickler. Angefangen habe ich im Frontend, heute begleite ich ein Projekt vom Entwurf bis zum Betrieb. Mir sind saubere, sorgfältige Arbeit wichtig und dass Sie jederzeit verstehen, was auf Ihrer Seite passiert. In meiner Freizeit fliege ich Gleitschirm, und ich bin Vater von drei Kindern. Daher kommt auch der Wind im Hintergrund.",
    toolsTitle: "Werkzeuge",
    contactTitle: "Kontakt",
    contactText:
      "Sie haben eine Idee oder eine Seite, die schneller und sicherer werden soll? Schreiben Sie mir eine E-Mail, ich melde mich bald.",
    showEmail: "E-Mail-Adresse anzeigen",
    footer: "der Hintergrund ist ein lebendiges Windfeld, gezeichnet mit p5.js",
  },
};

// a magyar alapszövegeket betöltéskor elmentjük, hogy vissza lehessen váltani
const HU = {};

function collectHungarian() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    HU[el.dataset.i18n] = el.textContent.trim().replace(/\s+/g, " ");
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    HU[el.dataset.i18nAlt] = el.getAttribute("alt");
  });
  HU.title = document.title;
  HU.description = document
    .querySelector('meta[name="description"]')
    .getAttribute("content");
}

function applyLanguage(lang) {
  const dict = lang === "hu" ? HU : TEXTS[lang];
  if (!dict) return;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const t = dict[el.dataset.i18n];
    if (t) el.textContent = t;
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const t = dict[el.dataset.i18nAlt];
    if (t) el.setAttribute("alt", t);
  });
  document.title = dict.title;
  document
    .querySelector('meta[name="description"]')
    .setAttribute("content", dict.description);
  document.documentElement.setAttribute("lang", lang);
  document.querySelectorAll(".lang button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  });
}

export { collectHungarian, applyLanguage };
