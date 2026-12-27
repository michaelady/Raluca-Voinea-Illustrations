export const LANGUAGES = ["en", "fr", "de", "it", "ro"];
export const LANGUAGE_LABELS = { en: "EN", fr: "FR", de: "DE", it: "IT", ro: "RO" };
export const SITE_ORIGIN = "https://www.ralucavoinea.ch";

export function pagePath(lang, isGallery = false) {
  if (isGallery) return lang === "en" ? "/gallery.html" : `/${lang}/gallery.html`;
  return lang === "en" ? "/" : `/${lang}/`;
}

export function pageUrl(lang, isGallery = false) {
  return `${SITE_ORIGIN}${pagePath(lang, isGallery)}`;
}

export function hreflangSnippet(isGallery = false) {
  const links = LANGUAGES.map(
    (lang) =>
      `<link rel="alternate" hreflang="${lang}" href="${pageUrl(lang, isGallery)}" />`
  );
  links.push(
    `<link rel="alternate" hreflang="x-default" href="${pageUrl("en", isGallery)}" />`
  );
  return links.join("\n    ");
}

export function langFromPath(pathname = "/") {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] && LANGUAGES.includes(parts[0])) return parts[0];
  return "en";
}
export const OG_LOCALES = {
  en: "en_GB",
  fr: "fr_CH",
  de: "de_CH",
  it: "it_CH",
  ro: "ro_RO",
};

const ARTWEB_CONTACT =
  '<a href="https://ralucavoinea.artweb.com/contact" target="_blank" rel="noopener noreferrer">';

export const translations = {
  en: {
    metaTitle: "Raluca Voinea — Illustrator & Painter in Neuchâtel, Switzerland",
    metaDescription:
      "Illustrator, painter and graphic designer in Neuchâtel, Switzerland. Custom illustrations, portraits, murals, book covers, logos, and digital art commissions.",
    galleryMetaTitle: "Illustration Gallery — Raluca Voinea, Neuchâtel",
    galleryMetaDescription:
      "Illustrations by painter and graphic designer Raluca Voinea in Neuchâtel, Switzerland — portraits, nature, atmosphere, tributes, and book covers.",
    ogDescription:
      "Illustrator, painter and graphic designer in Neuchâtel, Switzerland. Portraits, children’s books, murals, and custom illustrations.",
    languageName: "English",
    navPrimary: "Primary",
    navMobile: "Mobile",
    navLanguage: "Language",
    navWork: "Work",
    navGallery: "Gallery",
    navCollaborate: "Collaborate",
    navAbout: "About",
    navStart: "Start a project",
    navHome: "Home",
    navCollab: "Collab",
    navContact: "Contact",
    navSubjects: "Subjects",
    heroRegion: "Introduction",
    heroTitle: "Illustrator, painter and graphic designer in Neuchâtel",
    heroLead:
      "Custom illustrations, portraits, murals, children’s books, and graphic design from a studio in Neuchâtel, Switzerland — open to collaborations with brands, publishers, and local spaces.",
    heroCta: "Let’s collaborate",
    heroExplore: "Explore the portfolio",
    heroAlt:
      "Where are you going, sweet girl? — book-cover illustration by Raluca Voinea of a child in a red cloak looking up at a wolf",
    heroCaption: "Where are you going, sweet girl?",
    worksTitle: "Selected works",
    worksIntro: "Paintings and digital illustrations from the Neuchâtel studio.",
    browseGallery: "Browse full gallery by subject",
    collabTitle: "Open to collaborations",
    collabLead:
      "From event portraits to murals, illustrations, and graphic design — Raluca works across paint, digital illustration, and animated 2D.",
    serviceCommissions: "Commissions",
    serviceCommissionsBody:
      "Custom drawings, paintings, and event portraits made for people and celebrations.",
    serviceCommissionsAlt: "My Muse — portrait painting by Raluca Voinea",
    serviceSpaces: "Spaces & shops",
    serviceSpacesBody: "Mural painting, shop windows, and screen illustrations for retail atmospheres.",
    serviceSpacesAlt: "Coming Back — atmospheric night landscape by Raluca Voinea",
    serviceEditorial: "Editorial & graphic design",
    serviceEditorialBody: "Book and magazine illustration, plus graphic design for logos, posters, brochures, and web imagery.",
    serviceEditorialAlt: "The Echos Within — book mockup with cover illustration by Raluca Voinea",
    serviceMotion: "Motion",
    serviceMotionBody: "2D animated images for campaigns, events, and digital storytelling.",
    serviceMotionAlt: "Gaga Portrait — magazine cover illustration by Raluca Voinea",
    collabKicker: "Available for new projects",
    collabCopy: "Based in Neuchâtel, Switzerland — working with clients locally and online.",
    collabCta: "Propose a collaboration",
    aboutTitle: "About Raluca",
    aboutP1:
      "I’m Raluca, a Romanian illustrator and painter working from my studio in Neuchâtel. I make warm, storybook pictures — folk-tinged portraits, children’s book covers, quiet landscapes, and tributes to artists who taught me how to look.",
    aboutP2:
      "The work starts with drawing and colour, then moves between paper, paint, and digital illustration. I like pictures that feel handmade: a little imperfect, full of pattern, and close to the people and places around me.",
    aboutP3:
      "If you need a portrait, a book cover, a mural, or a piece for a shop or event, write to me. I work with clients in Switzerland and online, in Romanian, English, and French.",
    aboutAlt: "Raluca Voinea painting a wisteria study in the studio",
    aboutCta: "Start a commission",
    aboutInstagram: "Instagram @ralu.voinea.illustration",
    aboutArtweb: "Artweb portfolio",
    aboutStore: "Society6 store",
    commissionTitle: "How commissions work",
    commission1Title: "Inquiry",
    commission1Body: "Tell me about the project, the timeline, and where the artwork will live.",
    commission2Title: "Sketch & quote",
    commission2Body: "I share a sketch direction and a clear quote before any final work begins.",
    commission3Title: "Final artwork & delivery",
    commission3Body: "I complete the piece and deliver print-ready files or the finished physical artwork.",
    contactTitle: "Let’s make something together",
    contactLead:
      "The form is the best way to start. Share a short brief and I will reply by email.",
    contactSecondary: "Other ways to reach me",
    channelInstagram: "Instagram",
    channelEmail: "Email",
    channelStudio: "Studio",
    channelStudioLink: "Contact form on Artweb",
    channelLocation: "Location",
    channelLocationValue: "Neuchâtel, Switzerland · by appointment",
    formWebsite: "Website",
    formSubject: "Collaboration inquiry from ralucavoinea.ch",
    formMailtoSubject: "Collaboration inquiry — {project}",
    formMailtoBody:
      "Hi Raluca,\n\nMy name is {name}.\nProject type: {project}\nEmail: {email}\n\n{message}\n",
    formName: "Name",
    formEmail: "Email",
    formProject: "Project type",
    formMessage: "Message",
    formNamePlaceholder: "Your name",
    formMessagePlaceholder: "Tell Raluca about the project, timeline, and where you saw her work.",
    formSelect: "Select one",
    projectCommission: "Commission / portrait",
    projectMural: "Mural or shop window",
    projectEditorial: "Editorial / book / magazine",
    projectBrand: "Brand / logo / web",
    projectAnimation: "Animation",
    projectOther: "Other collaboration",
    formSubmit: "Send collaboration note",
    formSending: "Sending…",
    formIncomplete: "Please complete every field so Raluca can reply with context.",
    formInvalidEmail: "Please enter a valid email address so Raluca can reply.",
    formHoneypot: "Thanks, {name}. Your note was sent.",
    formSendingNote: "Sending your note…",
    formThanks: "Thanks, {name}. Your note was sent to Raluca. She’ll reply to {email}.",
    formActivation:
      "The inbox still needs a one-time confirmation from FormSubmit. Please check raluca_voinea@outlook.com, ralucapopescudumitrescu@gmail.com, and info@ralucavoinea.ch for an activation email, click the link, then send this form again. ",
    formFailed: "The note could not be delivered automatically. ",
    formMailto:
      `If it still does not arrive, email <a href="{mailto}">{inbox}</a> or use the ${ARTWEB_CONTACT}Artweb contact form</a>.`,
    footerRole: "Painter, illustrator & graphic designer · Neuchâtel",
    footerCredit: "Artwork © Raluca Voinea ·",
    footerGallery: "Full gallery",
    lightboxClose: "Close",
    lightboxPrev: "Previous",
    lightboxNext: "Next",
    lightboxCount: "{current} / {total}",
    tagAtmosphere: "Atmosphere",
    tagFantasy: "Fantasy inspired",
    tagTribute: "Tribute",
    tagBookCover: "Book cover study",
    tagFloral: "Floral",
    tagPortrait: "Portrait",
    tagNature: "Nature",
    tagFigure: "Figure",
    tagAnimals: "Animals",
    tagMoths: "Moths",
    tagSwan: "Swan",
    tagNightValley: "Night valley",
    tagWeather: "Weather",
    tagTravel: "Travel memory",
    tagNight: "Night",
    tagPublishing: "Publishing",
    tagMagazine: "Magazine cover",
    tagFantasyPortrait: "Fantasy portrait",
    galleryEyebrow: "Full archive",
    galleryTitle: "Gallery by subject",
    galleryIntro:
      'Paintings and digital illustrations from the Neuchâtel studio, grouped by theme. Jump back anytime to the <a href="./">main page</a>.',
    subjectPortraits: "Portraits",
    subjectNature: "Nature",
    subjectAtmosphere: "Atmosphere",
    subjectTributes: "Tributes",
    subjectBooks: "Books & covers",
    portraitsTitle: "Portraits & figures",
    portraitsLead: "People, relationships, and character studies.",
    natureTitle: "Nature & animals",
    natureLead: "Floral studies, wildlife, and quiet living forms.",
    atmosphereTitle: "Night & atmosphere",
    atmosphereLead: "Dreamlike landscapes, weather, and quiet scenes.",
    tributesTitle: "Artist tributes",
    tributesLead: "Homages to creators who shaped Raluca’s visual world.",
    booksTitle: "Books & covers",
    booksLead: "Storybook and magazine-facing illustration.",
    backSelected: "Back to selected works",
    startCollab: "Start a collaboration",
    galleryFooter: "Gallery by subject",
    mainPage: "Main page",
    subjectsNav: "Subjects",
  },
  fr: {
    metaTitle: "Raluca Voinea — Illustratrice et peintre à Neuchâtel, Suisse",
    metaDescription:
      "Illustratrice, peintre et graphiste à Neuchâtel, Suisse. Illustrations sur mesure, portraits, fresques, couvertures, logos et art numérique.",
    galleryMetaTitle: "Galerie d’illustrations — Raluca Voinea, Neuchâtel",
    galleryMetaDescription:
      "Illustrations de la peintre et graphiste Raluca Voinea à Neuchâtel, Suisse — portraits, nature, atmosphères, hommages et couvertures.",
    ogDescription:
      "Illustratrice, peintre et graphiste à Neuchâtel, Suisse. Portraits, livres pour enfants, fresques et illustrations sur mesure.",
    languageName: "Français",
    navPrimary: "Principal",
    navMobile: "Mobile",
    navLanguage: "Langue",
    navWork: "Œuvres",
    navGallery: "Galerie",
    navCollaborate: "Collaborer",
    navAbout: "À propos",
    navStart: "Démarrer un projet",
    navHome: "Accueil",
    navCollab: "Collab.",
    navContact: "Contact",
    navSubjects: "Thèmes",
    heroRegion: "Introduction",
    heroTitle: "Illustratrice, peintre et graphiste à Neuchâtel",
    heroLead:
      "Illustrations, portraits, fresques, livres pour enfants et graphisme depuis un atelier à Neuchâtel, Suisse — ouverte aux collaborations avec marques, maisons d’édition et lieux locaux.",
    heroCta: "Collaborons",
    heroExplore: "Voir le portfolio",
    heroAlt:
      "Where are you going, sweet girl? — illustration de couverture de Raluca Voinea, un enfant au chaperon rouge face à un loup",
    heroCaption: "Where are you going, sweet girl?",
    worksTitle: "Œuvres choisies",
    worksIntro: "Peintures et illustrations numériques de l’atelier de Neuchâtel.",
    browseGallery: "Parcourir toute la galerie par thème",
    collabTitle: "Ouverte aux collaborations",
    collabLead:
      "Des portraits d’événement aux fresques, illustrations et graphisme — Raluca travaille la peinture, l’illustration numérique et l’animation 2D.",
    serviceCommissions: "Commandes",
    serviceCommissionsBody:
      "Dessins, peintures et portraits d’événement réalisés pour les personnes et les célébrations.",
    serviceCommissionsAlt: "My Muse — portrait peint par Raluca Voinea",
    serviceSpaces: "Espaces et boutiques",
    serviceSpacesBody: "Fresques, vitrines et illustrations d’écran pour des ambiances commerciales.",
    serviceSpacesAlt: "Coming Back — paysage nocturne de Raluca Voinea",
    serviceEditorial: "Éditorial et graphisme",
    serviceEditorialBody: "Illustration de livres et magazines, et graphisme pour logos, affiches, brochures et images web.",
    serviceEditorialAlt: "The Echos Within — maquette de livre illustrée par Raluca Voinea",
    serviceMotion: "Mouvement",
    serviceMotionBody: "Images animées 2D pour campagnes, événements et récits numériques.",
    serviceMotionAlt: "Gaga Portrait — illustration de couverture de magazine par Raluca Voinea",
    collabKicker: "Disponible pour de nouveaux projets",
    collabCopy: "Basée à Neuchâtel, Suisse — en collaboration avec des client·es sur place et en ligne.",
    collabCta: "Proposer une collaboration",
    aboutTitle: "À propos de Raluca",
    aboutP1:
      "Je suis Raluca, illustratrice et peintre roumaine, et je travaille depuis mon atelier à Neuchâtel. Je crée des images chaudes, proches du livre d’histoires — portraits aux accents folk, couvertures pour enfants, paysages calmes et hommages aux artistes qui m’ont appris à regarder.",
    aboutP2:
      "Tout commence par le dessin et la couleur, puis passe du papier à la peinture et à l’illustration numérique. J’aime les images qui restent faites main : un peu imparfaites, riches en motifs, et proches des personnes et des lieux autour de moi.",
    aboutP3:
      "Pour un portrait, une couverture, une fresque ou une pièce destinée à une boutique ou un événement, écrivez-moi. Je travaille avec des client·es en Suisse et en ligne, en roumain, anglais et français.",
    aboutAlt: "Raluca Voinea peignant une étude de glycine dans l’atelier",
    aboutCta: "Démarrer une commande",
    aboutInstagram: "Instagram @ralu.voinea.illustration",
    aboutArtweb: "Portfolio Artweb",
    aboutStore: "Boutique Society6",
    commissionTitle: "Comment se passe une commande",
    commission1Title: "Demande",
    commission1Body: "Parlez-moi du projet, du calendrier et de l’endroit où l’œuvre sera vue.",
    commission2Title: "Croquis et devis",
    commission2Body: "Je propose une direction de croquis et un devis clair avant le travail final.",
    commission3Title: "Œuvre finale et livraison",
    commission3Body: "Je termine la pièce et livre les fichiers prêts à imprimer ou l’œuvre physique.",
    contactTitle: "Créons quelque chose ensemble",
    contactLead:
      "Le formulaire est le meilleur moyen de commencer. Envoyez un court brief et je répondrai par e-mail.",
    contactSecondary: "Autres moyens de me joindre",
    channelInstagram: "Instagram",
    channelEmail: "E-mail",
    channelStudio: "Atelier",
    channelStudioLink: "Formulaire de contact Artweb",
    channelLocation: "Lieu",
    channelLocationValue: "Neuchâtel, Suisse · sur rendez-vous",
    formWebsite: "Site web",
    formSubject: "Demande de collaboration depuis ralucavoinea.ch",
    formMailtoSubject: "Demande de collaboration — {project}",
    formMailtoBody:
      "Bonjour Raluca,\n\nJe m’appelle {name}.\nType de projet : {project}\nE-mail : {email}\n\n{message}\n",
    formName: "Nom",
    formEmail: "E-mail",
    formProject: "Type de projet",
    formMessage: "Message",
    formNamePlaceholder: "Votre nom",
    formMessagePlaceholder: "Parlez à Raluca du projet, du calendrier et de l’endroit où vous avez vu son travail.",
    formSelect: "Choisir",
    projectCommission: "Commande / portrait",
    projectMural: "Fresque ou vitrine",
    projectEditorial: "Éditorial / livre / magazine",
    projectBrand: "Marque / logo / web",
    projectAnimation: "Animation",
    projectOther: "Autre collaboration",
    formSubmit: "Envoyer la note de collaboration",
    formSending: "Envoi…",
    formIncomplete: "Merci de remplir tous les champs pour que Raluca puisse répondre avec du contexte.",
    formInvalidEmail: "Veuillez indiquer une adresse e-mail valide pour que Raluca puisse répondre.",
    formHoneypot: "Merci, {name}. Votre message a été envoyé.",
    formSendingNote: "Envoi de votre message…",
    formThanks: "Merci, {name}. Votre message a été envoyé à Raluca. Elle répondra à {email}.",
    formActivation:
      "La boîte de réception doit encore confirmer FormSubmit une première fois. Vérifiez raluca_voinea@outlook.com, ralucapopescudumitrescu@gmail.com et info@ralucavoinea.ch, cliquez sur le lien d’activation, puis renvoyez le formulaire. ",
    formFailed: "Le message n’a pas pu être envoyé automatiquement. ",
    formMailto: `S’il n’arrive toujours pas, écrivez à <a href="{mailto}">{inbox}</a> ou utilisez le ${ARTWEB_CONTACT}formulaire Artweb</a>.`,
    footerRole: "Peintre, illustratrice et graphiste · Neuchâtel",
    footerCredit: "Œuvres © Raluca Voinea ·",
    footerGallery: "Galerie complète",
    lightboxClose: "Fermer",
    lightboxPrev: "Précédent",
    lightboxNext: "Suivant",
    lightboxCount: "{current} / {total}",
    tagAtmosphere: "Atmosphère",
    tagFantasy: "Inspiration fantastique",
    tagTribute: "Hommage",
    tagBookCover: "Étude de couverture",
    tagFloral: "Floral",
    tagPortrait: "Portrait",
    tagNature: "Nature",
    tagFigure: "Figure",
    tagAnimals: "Animaux",
    tagMoths: "Papillons de nuit",
    tagSwan: "Cygne",
    tagNightValley: "Vallée nocturne",
    tagWeather: "Météo",
    tagTravel: "Souvenir de voyage",
    tagNight: "Nuit",
    tagPublishing: "Édition",
    tagMagazine: "Couverture de magazine",
    tagFantasyPortrait: "Portrait fantastique",
    galleryEyebrow: "Archives",
    galleryTitle: "Galerie par thème",
    galleryIntro: 'Peintures et illustrations numériques de l’atelier de Neuchâtel, classées par thème. Revenez à tout moment à la <a href="./">page d’accueil</a>.',
    subjectPortraits: "Portraits",
    subjectNature: "Nature",
    subjectAtmosphere: "Atmosphère",
    subjectTributes: "Hommages",
    subjectBooks: "Livres et couvertures",
    portraitsTitle: "Portraits et figures",
    portraitsLead: "Personnes, relations et études de caractères.",
    natureTitle: "Nature et animaux",
    natureLead: "Études florales, faune et formes vivantes paisibles.",
    atmosphereTitle: "Nuit et atmosphère",
    atmosphereLead: "Paysages oniriques, météo et scènes calmes.",
    tributesTitle: "Hommages d’artistes",
    tributesLead: "Saluts aux créateurs qui ont façonné l’univers visuel de Raluca.",
    booksTitle: "Livres et couvertures",
    booksLead: "Illustration pour albums et magazines.",
    backSelected: "Retour aux œuvres choisies",
    startCollab: "Démarrer une collaboration",
    galleryFooter: "Galerie par thème",
    mainPage: "Page d’accueil",
    subjectsNav: "Thèmes",
  },
  de: {
    metaTitle: "Raluca Voinea — Illustratorin und Malerin in Neuchâtel, Schweiz",
    metaDescription:
      "Illustratorin, Malerin und Grafikerin in Neuchâtel, Schweiz. Illustrationen, Porträts, Wandbilder, Buchcover, Logos und digitale Kunst auf Auftrag.",
    galleryMetaTitle: "Illustrationsgalerie — Raluca Voinea, Neuchâtel",
    galleryMetaDescription:
      "Illustrationen der Malerin und Grafikerin Raluca Voinea in Neuchâtel, Schweiz — Porträts, Natur, Stimmung, Hommagen und Buchcover.",
    ogDescription:
      "Illustratorin, Malerin und Grafikerin in Neuchâtel, Schweiz. Porträts, Kinderbücher, Wandbilder und individuelle Illustrationen.",
    languageName: "Deutsch",
    navPrimary: "Hauptnavigation",
    navMobile: "Mobil",
    navLanguage: "Sprache",
    navWork: "Werke",
    navGallery: "Galerie",
    navCollaborate: "Kooperieren",
    navAbout: "Über mich",
    navStart: "Projekt starten",
    navHome: "Start",
    navCollab: "Koop.",
    navContact: "Kontakt",
    navSubjects: "Themen",
    heroRegion: "Einführung",
    heroTitle: "Illustratorin, Malerin und Grafikerin in Neuchâtel",
    heroLead:
      "Illustrationen, Porträts, Wandbilder, Kinderbücher und Grafikdesign aus dem Atelier in Neuchâtel, Schweiz — offen für Kooperationen mit Marken, Verlagen und lokalen Orten.",
    heroCta: "Zusammenarbeiten",
    heroExplore: "Portfolio entdecken",
    heroAlt:
      "Where are you going, sweet girl? — Coverillustration von Raluca Voinea, ein Kind im roten Umhang vor einem Wolf",
    heroCaption: "Where are you going, sweet girl?",
    worksTitle: "Ausgewählte Werke",
    worksIntro: "Gemälde und digitale Illustrationen aus dem Atelier in Neuchâtel.",
    browseGallery: "Ganze Galerie nach Thema durchstöbern",
    collabTitle: "Offen für Kooperationen",
    collabLead:
      "Von Eventporträts bis zu Wandbildern, Illustrationen und Grafikdesign — Raluca arbeitet mit Malerei, digitaler Illustration und 2D-Animation.",
    serviceCommissions: "Aufträge",
    serviceCommissionsBody:
      "Zeichnungen, Gemälde und Eventporträts für Menschen und Feiern.",
    serviceCommissionsAlt: "My Muse — Porträtgemälde von Raluca Voinea",
    serviceSpaces: "Räume und Läden",
    serviceSpacesBody: "Wandmalerei, Schaufenster und Screen-Illustrationen für Ladenatmosphären.",
    serviceSpacesAlt: "Coming Back — nächtliche Landschaft von Raluca Voinea",
    serviceEditorial: "Editorial und Grafikdesign",
    serviceEditorialBody: "Buch- und Magazinillustration sowie Grafikdesign für Logos, Plakate, Broschüren und Webbilder.",
    serviceEditorialAlt: "The Echos Within — Buchmockup mit Coverillustration von Raluca Voinea",
    serviceMotion: "Bewegtbild",
    serviceMotionBody: "Animierte 2D-Bilder für Kampagnen, Events und digitale Geschichten.",
    serviceMotionAlt: "Gaga Portrait — Magazincover-Illustration von Raluca Voinea",
    collabKicker: "Verfügbar für neue Projekte",
    collabCopy: "Mit Atelier in Neuenburg, Schweiz — Zusammenarbeit vor Ort und online.",
    collabCta: "Kooperation vorschlagen",
    aboutTitle: "Über Raluca",
    aboutP1:
      "Ich bin Raluca, rumänische Illustratorin und Malerin, und arbeite in meinem Atelier in Neuchâtel. Ich male warme, bilderbuchhafte Bilder — Porträts mit folkloristischem Klang, Kinderbuchcover, stille Landschaften und Hommagen an Künstlerinnen, die mich das Sehen gelehrt haben.",
    aboutP2:
      "Alles beginnt mit Zeichnung und Farbe und wandert dann zwischen Papier, Malerei und digitaler Illustration. Ich mag Bilder, die handgemacht wirken: ein wenig unperfekt, voller Muster und nah an den Menschen und Orten um mich herum.",
    aboutP3:
      "Für ein Porträt, ein Buchcover, ein Wandbild oder ein Stück für einen Laden oder ein Fest schreiben Sie mir. Ich arbeite mit Kundinnen und Kunden in der Schweiz und online, auf Rumänisch, Englisch und Französisch.",
    aboutAlt: "Raluca Voinea malt eine Glyzinienstudie im Atelier",
    aboutCta: "Auftrag starten",
    aboutInstagram: "Instagram @ralu.voinea.illustration",
    aboutArtweb: "Artweb-Portfolio",
    aboutStore: "Society6-Shop",
    commissionTitle: "So laufen Aufträge",
    commission1Title: "Anfrage",
    commission1Body: "Erzählen Sie mir vom Projekt, vom Zeitplan und davon, wo das Werk leben wird.",
    commission2Title: "Skizze und Angebot",
    commission2Body: "Ich zeige eine Skizzenrichtung und ein klares Angebot, bevor die finale Arbeit beginnt.",
    commission3Title: "Fertiges Werk und Lieferung",
    commission3Body: "Ich vollende das Stück und liefere druckfertige Dateien oder das fertige Original.",
    contactTitle: "Lassen Sie uns etwas gemeinsam machen",
    contactLead:
      "Das Formular ist der beste Einstieg. Schicken Sie ein kurzes Briefing, ich antworte per E-Mail.",
    contactSecondary: "Weitere Wege, mich zu erreichen",
    channelInstagram: "Instagram",
    channelEmail: "E-Mail",
    channelStudio: "Atelier",
    channelStudioLink: "Artweb-Kontaktformular",
    channelLocation: "Ort",
    channelLocationValue: "Neuchâtel, Schweiz · nach Vereinbarung",
    formWebsite: "Website",
    formSubject: "Kooperationsanfrage über ralucavoinea.ch",
    formMailtoSubject: "Kooperationsanfrage — {project}",
    formMailtoBody:
      "Hallo Raluca,\n\nIch heisse {name}.\nProjektart: {project}\nE-Mail: {email}\n\n{message}\n",
    formName: "Name",
    formEmail: "E-Mail",
    formProject: "Projektart",
    formMessage: "Nachricht",
    formNamePlaceholder: "Ihr Name",
    formMessagePlaceholder: "Erzählen Sie Raluca vom Projekt, vom Zeitplan und wo Sie ihre Arbeit gesehen haben.",
    formSelect: "Bitte wählen",
    projectCommission: "Auftrag / Porträt",
    projectMural: "Wandbild oder Schaufenster",
    projectEditorial: "Editorial / Buch / Magazin",
    projectBrand: "Marke / Logo / Web",
    projectAnimation: "Animation",
    projectOther: "Andere Kooperation",
    formSubmit: "Kooperationsnotiz senden",
    formSending: "Senden…",
    formIncomplete: "Bitte alle Felder ausfüllen, damit Raluca mit Kontext antworten kann.",
    formInvalidEmail: "Bitte eine gültige E-Mail-Adresse angeben, damit Raluca antworten kann.",
    formHoneypot: "Danke, {name}. Ihre Nachricht wurde gesendet.",
    formSendingNote: "Ihre Nachricht wird gesendet…",
    formThanks: "Danke, {name}. Ihre Nachricht wurde an Raluca gesendet. Sie antwortet an {email}.",
    formActivation:
      "Das Postfach braucht noch eine einmalige FormSubmit-Bestätigung. Bitte raluca_voinea@outlook.com, ralucapopescudumitrescu@gmail.com und info@ralucavoinea.ch prüfen, den Aktivierungslink anklicken und das Formular erneut senden. ",
    formFailed: "Die Nachricht konnte nicht automatisch zugestellt werden. ",
    formMailto: `Falls sie nicht ankommt, schreiben Sie an <a href="{mailto}">{inbox}</a> oder nutzen Sie das ${ARTWEB_CONTACT}Artweb-Formular</a>.`,
    footerRole: "Malerin, Illustratorin und Grafikerin · Neuchâtel",
    footerCredit: "Werke © Raluca Voinea ·",
    footerGallery: "Ganze Galerie",
    lightboxClose: "Schliessen",
    lightboxPrev: "Zurück",
    lightboxNext: "Weiter",
    lightboxCount: "{current} / {total}",
    tagAtmosphere: "Atmosphäre",
    tagFantasy: "Fantastisch inspiriert",
    tagTribute: "Hommage",
    tagBookCover: "Coverstudie",
    tagFloral: "Floral",
    tagPortrait: "Porträt",
    tagNature: "Natur",
    tagFigure: "Figur",
    tagAnimals: "Tiere",
    tagMoths: "Nachtfalter",
    tagSwan: "Schwan",
    tagNightValley: "Nachttal",
    tagWeather: "Wetter",
    tagTravel: "Reiseerinnerung",
    tagNight: "Nacht",
    tagPublishing: "Verlag",
    tagMagazine: "Magazincover",
    tagFantasyPortrait: "Fantasieporträt",
    galleryEyebrow: "Archiv",
    galleryTitle: "Galerie nach Thema",
    galleryIntro: 'Gemälde und digitale Illustrationen aus dem Atelier in Neuchâtel, nach Thema geordnet. Jederzeit zurück zur <a href="./">Hauptseite</a>.',
    subjectPortraits: "Porträts",
    subjectNature: "Natur",
    subjectAtmosphere: "Atmosphäre",
    subjectTributes: "Hommagen",
    subjectBooks: "Bücher und Cover",
    portraitsTitle: "Porträts und Figuren",
    portraitsLead: "Menschen, Beziehungen und Charakterstudien.",
    natureTitle: "Natur und Tiere",
    natureLead: "Florale Studien, Wildtiere und stille lebendige Formen.",
    atmosphereTitle: "Nacht und Stimmung",
    atmosphereLead: "Traumhafte Landschaften, Wetter und stille Szenen.",
    tributesTitle: "Künstlerhommagen",
    tributesLead: "Grüsse an Schaffende, die Ralucas Bildwelt geprägt haben.",
    booksTitle: "Bücher und Cover",
    booksLead: "Illustration für Bilderbücher und Magazine.",
    backSelected: "Zurück zu den ausgewählten Werken",
    startCollab: "Kooperation starten",
    galleryFooter: "Galerie nach Thema",
    mainPage: "Hauptseite",
    subjectsNav: "Themen",
  },
  ro: {
    metaTitle: "Raluca Voinea — Ilustratoare și pictoriță în Neuchâtel, Elveția",
    metaDescription:
      "Ilustratoare, pictoriță și graphic designer în Neuchâtel, Elveția. Ilustrații la comandă, portrete, muraluri, coperți, logo-uri și artă digitală.",
    galleryMetaTitle: "Galerie de ilustrații — Raluca Voinea, Neuchâtel",
    galleryMetaDescription:
      "Ilustrații de Raluca Voinea, pictoriță și graphic designer în Neuchâtel, Elveția — portrete, natură, atmosferă, omagii și coperți.",
    ogDescription:
      "Ilustratoare, pictoriță și graphic designer în Neuchâtel, Elveția. Portrete, cărți pentru copii, muraluri și ilustrații la comandă.",
    languageName: "Română",
    navPrimary: "Principal",
    navMobile: "Mobil",
    navLanguage: "Limbă",
    navWork: "Lucrări",
    navGallery: "Galerie",
    navCollaborate: "Colaborări",
    navAbout: "Despre",
    navStart: "Începe un proiect",
    navHome: "Acasă",
    navCollab: "Colab.",
    navContact: "Contact",
    navSubjects: "Teme",
    heroRegion: "Introducere",
    heroTitle: "Ilustratoare, pictoriță și graphic designer în Neuchâtel",
    heroLead:
      "Ilustrații, portrete, muraluri, cărți pentru copii și graphic design din atelierul din Neuchâtel, Elveția — deschisă către colaborări cu branduri, edituri și spații locale.",
    heroCta: "Să colaborăm",
    heroExplore: "Explorează portofoliul",
    heroAlt:
      "Where are you going, sweet girl? — ilustrație de copertă de Raluca Voinea, un copil cu pelerină roșie privind spre un lup",
    heroCaption: "Where are you going, sweet girl?",
    worksTitle: "Lucrări alese",
    worksIntro: "Picturi și ilustrații digitale din atelierul din Neuchâtel.",
    browseGallery: "Vezi galeria completă pe teme",
    collabTitle: "Deschisă către colaborări",
    collabLead:
      "De la portrete de eveniment la muraluri, ilustrații și graphic design — Raluca lucrează în pictură, ilustrație digitală și animație 2D.",
    serviceCommissions: "Comenzi",
    serviceCommissionsBody: "Desene, picturi și portrete de eveniment create pentru oameni și celebrări.",
    serviceCommissionsAlt: "My Muse — portret pictat de Raluca Voinea",
    serviceSpaces: "Spații și magazine",
    serviceSpacesBody: "Pictură murală, vitrine și ilustrații pentru ecrane în magazine.",
    serviceSpacesAlt: "Coming Back — peisaj nocturn de Raluca Voinea",
    serviceEditorial: "Editorial și graphic design",
    serviceEditorialBody: "Ilustrație de carte și revistă, plus graphic design pentru logo-uri, afișe, broșuri și imagini web.",
    serviceEditorialAlt: "The Echos Within — machetă de carte ilustrată de Raluca Voinea",
    serviceMotion: "Mișcare",
    serviceMotionBody: "Imagini animate 2D pentru campanii, evenimente și povești digitale.",
    serviceMotionAlt: "Gaga Portrait — ilustrație de copertă de revistă de Raluca Voinea",
    collabKicker: "Disponibilă pentru proiecte noi",
    collabCopy: "Cu atelierul în Neuchâtel, Elveția — lucrează cu clienți local și online.",
    collabCta: "Propune o colaborare",
    aboutTitle: "Despre Raluca",
    aboutP1:
      "Sunt Raluca, ilustratoare și pictoriță română, și lucrez din atelierul meu din Neuchâtel. Fac imagini calde, de carte de povești — portrete cu aer folk, coperți pentru copii, peisaje liniștite și omagii aduse artiștilor care m-au învățat să privesc.",
    aboutP2:
      "Totul începe cu desenul și culoarea, apoi trece între hârtie, pictură și ilustrație digitală. Îmi plac imaginile care rămân făcute de mână: puțin imperfecte, pline de motive și aproape de oamenii și locurile din jur.",
    aboutP3:
      "Dacă ai nevoie de un portret, o copertă, un mural sau o lucrare pentru un magazin ori un eveniment, scrie-mi. Lucrez cu clienți din Elveția și online, în română, engleză și franceză.",
    aboutAlt: "Raluca Voinea pictând un studiu de glicină în atelier",
    aboutCta: "Începe o comandă",
    aboutInstagram: "Instagram @ralu.voinea.illustration",
    aboutArtweb: "Portofoliu Artweb",
    aboutStore: "Magazin Society6",
    commissionTitle: "Cum funcționează comenzile",
    commission1Title: "Cerere",
    commission1Body: "Spune-mi despre proiect, termen și locul unde va sta lucrarea.",
    commission2Title: "Schiță și ofertă",
    commission2Body: "Îți trimit o direcție de schiță și o ofertă clară înainte de lucrarea finală.",
    commission3Title: "Lucrarea finală și livrarea",
    commission3Body: "Finalizez piesa și livrez fișiere gata de tipar sau lucrarea fizică.",
    contactTitle: "Să creăm ceva împreună",
    contactLead:
      "Formularul este cel mai bun început. Trimite un brief scurt și îți răspund pe e-mail.",
    contactSecondary: "Alte feluri de a mă contacta",
    channelInstagram: "Instagram",
    channelEmail: "E-mail",
    channelStudio: "Atelier",
    channelStudioLink: "Formularul de contact Artweb",
    channelLocation: "Locație",
    channelLocationValue: "Neuchâtel, Elveția · cu programare",
    formWebsite: "Site web",
    formSubject: "Cerere de colaborare de pe ralucavoinea.ch",
    formMailtoSubject: "Cerere de colaborare — {project}",
    formMailtoBody:
      "Bună Raluca,\n\nMă numesc {name}.\nTip de proiect: {project}\nE-mail: {email}\n\n{message}\n",
    formName: "Nume",
    formEmail: "E-mail",
    formProject: "Tip de proiect",
    formMessage: "Mesaj",
    formNamePlaceholder: "Numele tău",
    formMessagePlaceholder: "Spune-i Ralucăi despre proiect, termen și unde i-ai văzut lucrările.",
    formSelect: "Alege",
    projectCommission: "Comandă / portret",
    projectMural: "Mural sau vitrină",
    projectEditorial: "Editorial / carte / revistă",
    projectBrand: "Brand / logo / web",
    projectAnimation: "Animație",
    projectOther: "Altă colaborare",
    formSubmit: "Trimite nota de colaborare",
    formSending: "Se trimite…",
    formIncomplete: "Te rugăm să completezi toate câmpurile, ca Raluca să poată răspunde cu context.",
    formInvalidEmail: "Te rugăm să introduci o adresă de e-mail validă, ca Raluca să poată răspunde.",
    formHoneypot: "Mulțumesc, {name}. Mesajul a fost trimis.",
    formSendingNote: "Se trimite mesajul…",
    formThanks: "Mulțumesc, {name}. Mesajul a fost trimis Ralucăi. Va răspunde la {email}.",
    formActivation:
      "Căsuța poștală trebuie încă să confirme FormSubmit o dată. Verifică raluca_voinea@outlook.com, ralucapopescudumitrescu@gmail.com și info@ralucavoinea.ch, apasă linkul de activare, apoi trimite din nou formularul. ",
    formFailed: "Mesajul nu a putut fi trimis automat. ",
    formMailto: `Dacă tot nu ajunge, scrie la <a href="{mailto}">{inbox}</a> sau folosește ${ARTWEB_CONTACT}formularul Artweb</a>.`,
    footerRole: "Pictoriță, ilustratoare și graphic designer · Neuchâtel",
    footerCredit: "Lucrări © Raluca Voinea ·",
    footerGallery: "Galerie completă",
    lightboxClose: "Închide",
    lightboxPrev: "Anterior",
    lightboxNext: "Următor",
    lightboxCount: "{current} / {total}",
    tagAtmosphere: "Atmosferă",
    tagFantasy: "Inspirat din fantastic",
    tagTribute: "Omagiu",
    tagBookCover: "Studiu de copertă",
    tagFloral: "Floral",
    tagPortrait: "Portret",
    tagNature: "Natură",
    tagFigure: "Figură",
    tagAnimals: "Animale",
    tagMoths: "Molii",
    tagSwan: "Lebădă",
    tagNightValley: "Vale nocturnă",
    tagWeather: "Vreme",
    tagTravel: "Amintire de călătorie",
    tagNight: "Noapte",
    tagPublishing: "Editură",
    tagMagazine: "Copertă de revistă",
    tagFantasyPortrait: "Portret fantastic",
    galleryEyebrow: "Arhivă",
    galleryTitle: "Galerie pe teme",
    galleryIntro:
      'Picturi și ilustrații digitale din atelierul din Neuchâtel, grupate pe teme. Revino oricând la <a href="./">pagina principală</a>.',
    subjectPortraits: "Portrete",
    subjectNature: "Natură",
    subjectAtmosphere: "Atmosferă",
    subjectTributes: "Omagii",
    subjectBooks: "Cărți și coperți",
    portraitsTitle: "Portrete și figuri",
    portraitsLead: "Oameni, relații și studii de caracter.",
    natureTitle: "Natură și animale",
    natureLead: "Studii florale, animale sălbatice și forme vii liniștite.",
    atmosphereTitle: "Noapte și atmosferă",
    atmosphereLead: "Peisaje onirice, vreme și scene liniștite.",
    tributesTitle: "Omagii artistice",
    tributesLead: "Saluturi creatorilor care au modelat universul vizual al Ralucăi.",
    booksTitle: "Cărți și coperți",
    booksLead: "Ilustrație pentru albume și reviste.",
    backSelected: "Înapoi la lucrările alese",
    startCollab: "Începe o colaborare",
    galleryFooter: "Galerie pe teme",
    mainPage: "Pagina principală",
    subjectsNav: "Teme",
  },
  it: {
    metaTitle: "Raluca Voinea — Illustratrice e pittrice a Neuchâtel, Svizzera",
    metaDescription:
      "Illustratrice, pittrice e graphic designer a Neuchâtel, Svizzera. Illustrazioni su commissione, ritratti, murales, copertine, loghi e arte digitale.",
    galleryMetaTitle: "Galleria di illustrazioni — Raluca Voinea, Neuchâtel",
    galleryMetaDescription:
      "Illustrazioni di Raluca Voinea, pittrice e graphic designer a Neuchâtel, Svizzera — ritratti, natura, atmosfere, omaggi e copertine.",
    ogDescription:
      "Illustratrice, pittrice e graphic designer a Neuchâtel, Svizzera. Ritratti, libri per bambini, murales e illustrazioni su misura.",
    languageName: "Italiano",
    navPrimary: "Principale",
    navMobile: "Mobile",
    navLanguage: "Lingua",
    navWork: "Opere",
    navGallery: "Galleria",
    navCollaborate: "Collaborare",
    navAbout: "Chi sono",
    navStart: "Inizia un progetto",
    navHome: "Home",
    navCollab: "Collab.",
    navContact: "Contatto",
    navSubjects: "Temi",
    heroRegion: "Introduzione",
    heroTitle: "Illustratrice, pittrice e graphic designer a Neuchâtel",
    heroLead:
      "Illustrazioni, ritratti, murales, libri per bambini e graphic design dall’atelier di Neuchâtel, Svizzera — aperta a collaborazioni con marchi, case editrici e spazi locali.",
    heroCta: "Collaboriamo",
    heroExplore: "Esplora il portfolio",
    heroAlt:
      "Where are you going, sweet girl? — illustrazione di copertina di Raluca Voinea, un bambino con mantello rosso davanti a un lupo",
    heroCaption: "Where are you going, sweet girl?",
    worksTitle: "Opere selezionate",
    worksIntro: "Dipinti e illustrazioni digitali dall’atelier di Neuchâtel.",
    browseGallery: "Sfoglia tutta la galleria per tema",
    collabTitle: "Aperta alle collaborazioni",
    collabLead:
      "Dai ritratti per eventi ai murales, alle illustrazioni e al graphic design — Raluca lavora con pittura, illustrazione digitale e animazione 2D.",
    serviceCommissions: "Commissioni",
    serviceCommissionsBody: "Disegni, dipinti e ritratti per eventi realizzati per persone e celebrazioni.",
    serviceCommissionsAlt: "My Muse — ritratto dipinto da Raluca Voinea",
    serviceSpaces: "Spazi e negozi",
    serviceSpacesBody: "Pittura murale, vetrine e illustrazioni per schermi in ambienti commerciali.",
    serviceSpacesAlt: "Coming Back — paesaggio notturno di Raluca Voinea",
    serviceEditorial: "Editoria e graphic design",
    serviceEditorialBody: "Illustrazione per libri e riviste, e graphic design per loghi, poster, brochure e immagini web.",
    serviceEditorialAlt: "The Echos Within — mockup di libro illustrato da Raluca Voinea",
    serviceMotion: "Motion",
    serviceMotionBody: "Immagini animate 2D per campagne, eventi e narrazioni digitali.",
    serviceMotionAlt: "Gaga Portrait — illustrazione di copertina per rivista di Raluca Voinea",
    collabKicker: "Disponibile per nuovi progetti",
    collabCopy: "Con atelier a Neuchâtel, Svizzera — collaborazione in loco e online.",
    collabCta: "Proponi una collaborazione",
    aboutTitle: "Su Raluca",
    aboutP1:
      "Sono Raluca, illustratrice e pittrice rumena, e lavoro dal mio atelier a Neuchâtel. Creo immagini calde, da libro di fiabe — ritratti dal sapore folk, copertine per bambini, paesaggi quieti e omaggi alle artiste che mi hanno insegnato a guardare.",
    aboutP2:
      "Tutto parte dal disegno e dal colore, poi passa tra carta, pittura e illustrazione digitale. Amo le immagini che restano fatte a mano: un po’ imperfette, piene di motivi e vicine alle persone e ai luoghi intorno a me.",
    aboutP3:
      "Se ti serve un ritratto, una copertina, un murale o un pezzo per un negozio o un evento, scrivimi. Lavoro con clienti in Svizzera e online, in rumeno, inglese e francese.",
    aboutAlt: "Raluca Voinea mentre dipinge uno studio di glicine in atelier",
    aboutCta: "Inizia una commissione",
    aboutInstagram: "Instagram @ralu.voinea.illustration",
    aboutArtweb: "Portfolio Artweb",
    aboutStore: "Negozio Society6",
    commissionTitle: "Come funzionano le commissioni",
    commission1Title: "Richiesta",
    commission1Body: "Raccontami il progetto, i tempi e dove vivrà l’opera.",
    commission2Title: "Bozzetto e preventivo",
    commission2Body: "Condivido una direzione di bozzetto e un preventivo chiaro prima del lavoro finale.",
    commission3Title: "Opera finale e consegna",
    commission3Body: "Completo il pezzo e consegno file pronti per la stampa o l’opera fisica.",
    contactTitle: "Creiamo qualcosa insieme",
    contactLead:
      "Il modulo è il modo migliore per iniziare. Invia un breve brief e risponderò via e-mail.",
    contactSecondary: "Altri modi per raggiungermi",
    channelInstagram: "Instagram",
    channelEmail: "E-mail",
    channelStudio: "Atelier",
    channelStudioLink: "Modulo di contatto Artweb",
    channelLocation: "Luogo",
    channelLocationValue: "Neuchâtel, Svizzera · su appuntamento",
    formWebsite: "Sito web",
    formSubject: "Richiesta di collaborazione da ralucavoinea.ch",
    formMailtoSubject: "Richiesta di collaborazione — {project}",
    formMailtoBody:
      "Ciao Raluca,\n\nMi chiamo {name}.\nTipo di progetto: {project}\nE-mail: {email}\n\n{message}\n",
    formName: "Nome",
    formEmail: "E-mail",
    formProject: "Tipo di progetto",
    formMessage: "Messaggio",
    formNamePlaceholder: "Il tuo nome",
    formMessagePlaceholder: "Racconta a Raluca del progetto, della tempistica e dove hai visto il suo lavoro.",
    formSelect: "Seleziona",
    projectCommission: "Commissione / ritratto",
    projectMural: "Murale o vetrina",
    projectEditorial: "Editoriale / libro / rivista",
    projectBrand: "Brand / logo / web",
    projectAnimation: "Animazione",
    projectOther: "Altra collaborazione",
    formSubmit: "Invia la nota di collaborazione",
    formSending: "Invio…",
    formIncomplete: "Compila tutti i campi così Raluca può rispondere con il contesto.",
    formInvalidEmail: "Inserisci un indirizzo e-mail valido così Raluca può rispondere.",
    formHoneypot: "Grazie, {name}. Il messaggio è stato inviato.",
    formSendingNote: "Invio del messaggio…",
    formThanks: "Grazie, {name}. Il messaggio è stato inviato a Raluca. Risponderà a {email}.",
    formActivation:
      "La casella deve ancora confermare FormSubmit una prima volta. Controlla raluca_voinea@outlook.com, ralucapopescudumitrescu@gmail.com e info@ralucavoinea.ch, clicca il link di attivazione, poi reinvia il modulo. ",
    formFailed: "Il messaggio non è stato consegnato automaticamente. ",
    formMailto: `Se non arriva, scrivi a <a href="{mailto}">{inbox}</a> o usa il ${ARTWEB_CONTACT}modulo Artweb</a>.`,
    footerRole: "Pittrice, illustratrice e graphic designer · Neuchâtel",
    footerCredit: "Opere © Raluca Voinea ·",
    footerGallery: "Galleria completa",
    lightboxClose: "Chiudi",
    lightboxPrev: "Precedente",
    lightboxNext: "Successiva",
    lightboxCount: "{current} / {total}",
    tagAtmosphere: "Atmosfera",
    tagFantasy: "Ispirazione fantastica",
    tagTribute: "Omaggio",
    tagBookCover: "Studio di copertina",
    tagFloral: "Floreale",
    tagPortrait: "Ritratto",
    tagNature: "Natura",
    tagFigure: "Figura",
    tagAnimals: "Animali",
    tagMoths: "Falene",
    tagSwan: "Cigno",
    tagNightValley: "Valle notturna",
    tagWeather: "Meteo",
    tagTravel: "Ricordo di viaggio",
    tagNight: "Notte",
    tagPublishing: "Editoria",
    tagMagazine: "Copertina di rivista",
    tagFantasyPortrait: "Ritratto fantastico",
    galleryEyebrow: "Archivio",
    galleryTitle: "Galleria per tema",
    galleryIntro:
      'Dipinti e illustrazioni digitali dall’atelier di Neuchâtel, raggruppati per tema. Torna quando vuoi alla <a href="./">pagina principale</a>.',
    subjectPortraits: "Ritratti",
    subjectNature: "Natura",
    subjectAtmosphere: "Atmosfera",
    subjectTributes: "Omaggi",
    subjectBooks: "Libri e copertine",
    portraitsTitle: "Ritratti e figure",
    portraitsLead: "Persone, relazioni e studi di carattere.",
    natureTitle: "Natura e animali",
    natureLead: "Studi floreali, fauna e forme viventi quiete.",
    atmosphereTitle: "Notte e atmosfera",
    atmosphereLead: "Paesaggi onirici, meteo e scene silenziose.",
    tributesTitle: "Omaggi ad artisti",
    tributesLead: "Saluti ai creatori che hanno plasmato l’universo visivo di Raluca.",
    booksTitle: "Libri e copertine",
    booksLead: "Illustrazione per albi e riviste.",
    backSelected: "Torna alle opere selezionate",
    startCollab: "Inizia una collaborazione",
    galleryFooter: "Galleria per tema",
    mainPage: "Pagina principale",
    subjectsNav: "Temi",
  },
};

let currentLang = "en";

export function t(key, vars = {}) {
  const dict = translations[currentLang] || translations.en;
  let value = dict[key] ?? translations.en[key] ?? key;
  for (const [name, replacement] of Object.entries(vars)) {
    value = value.replaceAll(`{${name}}`, replacement);
  }
  return value;
}

export function getLanguage() {
  return currentLang;
}

export function detectLanguage() {
  return langFromPath(window.location.pathname);
}

function setMeta(selector, attribute, value) {
  const el = document.querySelector(selector);
  if (el && value) el.setAttribute(attribute, value);
}

function redirectIndexHtml() {
  const path = window.location.pathname;
  if (!/\/index\.html$/i.test(path)) return;
  const clean = `${path.replace(/\/index\.html$/i, "/")}${window.location.search}${window.location.hash}`;
  window.location.replace(clean);
}

function redirectLegacyLangParam() {
  const fromUrl = new URLSearchParams(window.location.search).get("lang")?.toLowerCase();
  if (!LANGUAGES.includes(fromUrl)) return;
  const isGallery = window.location.pathname.includes("gallery.html");
  const dest = pagePath(fromUrl, isGallery) + window.location.hash;
  const current = window.location.pathname.replace(/\/index\.html$/i, "/") || "/";
  if (current === pagePath(fromUrl, isGallery) && !window.location.search) return;
  window.location.replace(dest);
}

export function applyLanguage(lang) {
  currentLang = LANGUAGES.includes(lang) ? lang : "en";
  const dict = translations[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dataset.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] != null) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] != null) el.innerHTML = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] != null) el.setAttribute("placeholder", dict[key]);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key] != null) el.setAttribute("aria-label", dict[key]);
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key] != null) el.setAttribute("alt", dict[key]);
  });

  const isGallery = document.body.classList.contains("page-gallery");
  const title = isGallery ? dict.galleryMetaTitle : dict.metaTitle;
  const description = isGallery ? dict.galleryMetaDescription : dict.metaDescription;
  const socialDescription = isGallery ? dict.galleryMetaDescription : dict.ogDescription || dict.metaDescription;
  document.title = title;
  setMeta('meta[name="description"]', "content", description);
  setMeta('meta[property="og:title"]', "content", title);
  setMeta('meta[property="og:description"]', "content", socialDescription);
  setMeta('meta[property="og:locale"]', "content", OG_LOCALES[currentLang] || OG_LOCALES.en);
  setMeta('meta[name="twitter:title"]', "content", title);
  setMeta('meta[name="twitter:description"]', "content", description);

  const subject = document.querySelector('[name="_subject"]');
  if (subject) subject.value = dict.formSubject;
  const next = document.querySelector('[name="_next"]');
  if (next) next.value = `${pageUrl(currentLang)}#contact`;
  const languageField = document.querySelector("[data-lang-field]");
  if (languageField) languageField.value = dict.languageName;

  document.querySelectorAll("[data-lang]").forEach((el) => {
    const active = el.getAttribute("data-lang") === currentLang;
    el.setAttribute("aria-pressed", String(active));
    if (active) el.setAttribute("aria-current", "true");
    else el.removeAttribute("aria-current");
  });

  try {
    localStorage.setItem("site-lang", currentLang);
  } catch {
    /* ignore */
  }
}

export function initLanguageSwitcher() {
  redirectLegacyLangParam();
  redirectIndexHtml();
  applyLanguage(detectLanguage());
}
