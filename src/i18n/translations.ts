/**
 * Dictionnaire i18n (FR / EN / JA) — pas de lib externe pour rester léger.
 *
 * Couvre TOUT le contenu visible du site :
 *  - nav (onglets + CTA + accessibilité)
 *  - hero, about, why, gallery, menu, testimonials
 *  - reservation (form + messages + CTA latéral)
 *  - contact, footer
 *  - whyUsFeatures (cards "Pourquoi nous choisir")
 *  - meta (title, description, OG, JSON-LD) + 404 + error page
 *  - common (chaînes partagées : loading, retry, etc.)
 *  - dishes + dishCategories (plats du menu)
 *  - testimonialsList (témoignages)
 *  - admin
 *
 * Convention : clé de premier niveau = namespace de feature. Les
 * traductions manquantes tombent sur le français (langue par défaut).
 */

export type Locale = "fr" | "en" | "ja";

export const LOCALES: { code: Locale; label: string; short: string; flag: string }[] = [
  { code: "fr", label: "Français", short: "FR", flag: "🇨🇮" },
  { code: "en", label: "English", short: "EN", flag: "🇬🇧" },
  { code: "ja", label: "日本語", short: "JA", flag: "🇯🇵" },
];

export const DEFAULT_LOCALE: Locale = "fr";
export const LOCALE_STORAGE_KEY = "atmosphere-locale";

export type Dish = {
  name: string;
  desc: string;
  price: string;
};

export type TestimonialT = {
  name: string;
  text: string;
  stars: number;
};

export type Translations = {
  locale: Locale;
  common: {
    loading: string;
    retry: string;
    close: string;
    back: string;
    menuUnavailable: string;
    menuUnavailableDesc: string;
  };
  site: {
    name: string;
    shortName: string;
    tagline: string;
    description: string;
    city: string;
    address: { line1: string; line2: string };
    hours: { label: string; detail: string };
  };
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
    twitterTitle: string;
    twitterDescription: string;
    locale: string;
  };
  notFound: {
    code: string;
    title: string;
    desc: string;
    cta: string;
  };
  error: {
    title: string;
    desc: string;
    retry: string;
    home: string;
  };
  nav: {
    main: string;
    mobile: string;
    skipToContent: string;
    home: string;
    about: string;
    menu: string;
    gallery: string;
    reservation: string;
    contact: string;
    book: string;
    languageLabel: string;
    themeLight: string;
    themeDark: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    tagline: string;
    titleLead: string;
    titleAccent: string;
    titleTail: string;
    subtitle: string;
    bookCta: string;
    menuCta: string;
    scroll: string;
  };
  about: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    highlights: string[];
  };
  why: {
    eyebrow: string;
    title: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    expandLabel: string; // template: prefix
    closeLightbox: string;
    lightboxPosition: (i: number, total: number) => string;
  };
  menu: {
    eyebrow: string;
    title: string;
    tablistAria: string;
    currency: string;
    downloadCta: string;
    downloadPreparing: string;
    downloadError: string;
    downloadTitle: string;
    downloadSubtitle: string;
    downloadDesc: string;
    seeAll: string;
    seeAllAria: string;
    seeAllDownload: string;
  };
  dishCategories: { id: string; label: string }[];
  dishes: Dish[];
  testimonials: {
    eyebrow: string;
    title: string;
    basedOn: string;
    ratingAria: (v: number) => string;
    starsAria: (n: number) => string;
  };
  testimonialsList: TestimonialT[];
  reservation: {
    eyebrow: string;
    title: string;
    subtitle: string;
    name: string;
    phone: string;
    email: string;
    guests: string;
    date: string;
    time: string;
    comment: string;
    commentMax: string;
    submit: string;
    submitting: string;
    success: string;
    successDesc: string;
    errorGeneric: string;
    errorNetwork: string;
    questions: string;
    callUs: string;
    direct: string;
    newReservation: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    address: string;
    telephone: string;
    hours: string;
    openMaps: string;
  };
  footer: {
    about: string;
    nav: string;
    contact: string;
    newsletterTitle: string;
    newsletterDesc: string;
    newsletterPlaceholder: string;
    newsletterCta: string;
    newsletterSuccess: string;
    rights: string;
    newsletterAria: string;
    instagramAria: string;
    whatsappAria: string;
  };
  whyUsFeatures: { title: string; desc: string }[];
  whatsappFloat: {
    aria: string;
  };
  admin: {
    loginTitle: string;
    loginSubtitle: string;
    password: string;
    submit: string;
    error: string;
    dashboard: string;
    newReservations: string;
    confirmed: string;
    cancelled: string;
    total: string;
    today: string;
    liveTag: string;
    offTag: string;
    noReservations: string;
    confirm: string;
    cancel: string;
    delete: string;
    logout: string;
    backToSite: string;
    language: string;
    newToast: (name: string, guests: number) => string;
    newNotifTitle: string;
    newNotifBody: (name: string, guests: number, date: string, time: string) => string;
    networkError: string;
  };
};

// ===========================
// FR
// ===========================
const fr: Translations = {
  locale: "fr",
  common: {
    loading: "Chargement…",
    retry: "Réessayer",
    close: "Fermer",
    back: "Retour",
    menuUnavailable: "Menu momentanément indisponible",
    menuUnavailableDesc:
      "La base de données du menu n'est pas encore configurée. L'administrateur doit exécuter le script SQL suivant dans Supabase :",
  },
  site: {
    name: "Restaurant Atmosphere",
    shortName: "ATMOSPHERE",
    tagline: "Restaurant Atmosphere Abidjan",
    description:
      "Restaurant Atmosphere à Abidjan, Boulevard de Marseille. Cuisine fusion asiatique raffinée, sushis, grillades, cocktails.",
    city: "Abidjan",
    address: { line1: "Boulevard de Marseille", line2: "Abidjan, Côte d'Ivoire" },
    hours: { label: "Ouvert tous les jours", detail: "Fermeture à 23h00" },
  },
  meta: {
    title: "Restaurant Atmosphere Abidjan — Cuisine fusion asiatique gastronomique",
    description:
      "Restaurant Atmosphere à Abidjan, Boulevard de Marseille. Cuisine fusion asiatique raffinée, sushis, grillades, cocktails. Réservez votre table dans un cadre élégant.",
    ogTitle: "Restaurant Atmosphere Abidjan — Cuisine fusion asiatique",
    ogDescription:
      "Une expérience culinaire d'exception à Abidjan. Cuisine fusion asiatique, ambiance lounge haut de gamme.",
    twitterTitle: "Restaurant Atmosphere Abidjan",
    twitterDescription: "Cuisine fusion asiatique gastronomique au cœur d'Abidjan.",
    locale: "fr_CI",
  },
  notFound: {
    code: "404",
    title: "Page introuvable",
    desc: "Cette page n'existe pas ou a été déplacée.",
    cta: "Retour à l'accueil",
  },
  error: {
    title: "Une erreur est survenue",
    desc: "Merci de rafraîchir la page ou de revenir à l'accueil.",
    retry: "Réessayer",
    home: "Accueil",
  },
  nav: {
    main: "Navigation principale",
    mobile: "Navigation mobile",
    skipToContent: "Aller au contenu principal",
    home: "Accueil",
    about: "À propos",
    menu: "Menu",
    gallery: "Galerie",
    reservation: "Réservation",
    contact: "Contact",
    book: "Réserver",
    languageLabel: "Changer la langue",
    themeLight: "Passer en thème clair",
    themeDark: "Passer en thème sombre",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
  },
  hero: {
    tagline: "Restaurant Atmosphere Abidjan",
    titleLead: "Une expérience culinaire ",
    titleAccent: "d'exception",
    titleTail: " à Abidjan",
    subtitle:
      "Découvrez une cuisine fusion asiatique raffinée dans une ambiance élégante et conviviale.",
    bookCta: "Réserver une table",
    menuCta: "Découvrir le menu",
    scroll: "Défiler",
  },
  about: {
    eyebrow: "Notre histoire",
    title: "L'art de la fusion asiatique",
    p1: "Niché sur le prestigieux Boulevard de Marseille, Restaurant Atmosphere est une adresse incontournable de la scène gastronomique d'Abidjan.",
    p2: "Notre chef expérimenté marie avec audace les traditions culinaires du Japon, de la Thaïlande et de la Chine pour créer des plats signature aux saveurs surprenantes. Chaque assiette est le fruit d'un savoir-faire minutieux et de produits soigneusement sélectionnés.",
    highlights: [
      "Cuisine fusion",
      "Produits frais",
      "Chef expérimenté",
      "Cadre raffiné",
      "Service premium",
      "Cocktails d'auteur",
    ],
  },
  why: { eyebrow: "Pourquoi nous choisir", title: "L'excellence au quotidien" },
  gallery: {
    eyebrow: "En images",
    title: "Notre univers",
    expandLabel: "Agrandir : ",
    closeLightbox: "Fermer la lightbox",
    lightboxPosition: (i, total) =>
      `Image ${i} sur ${total} — utiliser les flèches gauche/droite pour naviguer.`,
  },
  menu: {
    eyebrow: "La carte",
    title: "Notre menu",
    tablistAria: "Catégories du menu",
    currency: "F",
    downloadCta: "Télécharger le menu (PDF)",
    downloadPreparing: "Préparation du PDF…",
    downloadError: "Erreur de génération",
    downloadTitle: "Version imprimable",
    downloadSubtitle: "Emportez Atmosphere avec vous",
    downloadDesc:
      "Téléchargez notre carte complète en PDF haute qualité, parfaite à transmettre ou à consulter hors-ligne.",
    seeAll: "Voir tout le menu",
    seeAllAria: "Découvrir la page complète du menu",
    seeAllDownload: "ou télécharger la brochure PDF",
  },
  dishCategories: [
    { id: "entrees", label: "Entrées" },
    { id: "sushis", label: "Sushis" },
    { id: "plats", label: "Plats" },
    { id: "risottos", label: "Risottos" },
    { id: "grillades", label: "Grillades" },
    { id: "desserts", label: "Desserts" },
    { id: "cocktails", label: "Cocktails" },
    { id: "boissons", label: "Boissons" },
  ],
  dishes: [
    {
      name: "Gyoza Signature",
      desc: "Raviolis japonais croustillants, sauce ponzu maison",
      price: "6 500 F",
    },
    { name: "Tataki de Thon", desc: "Thon rouge saisi, sésame, wasabi frais", price: "9 500 F" },
    { name: "Rouleaux de Printemps", desc: "Crevettes, mangue, herbes fraîches", price: "5 000 F" },
    { name: "Plateau Atmosphere", desc: "16 pièces : nigiri, maki, sashimi", price: "22 000 F" },
    { name: "Dragon Roll", desc: "Anguille, avocat, tobiko, sauce unagi", price: "12 500 F" },
    { name: "California Deluxe", desc: "Saumon, avocat, crabe, tobiko d'or", price: "9 800 F" },
    {
      name: "Pad Thaï Royal",
      desc: "Nouilles de riz sautées, crevettes, poulet",
      price: "11 500 F",
    },
    { name: "Curry Massaman", desc: "Bœuf mijoté, lait de coco, cacahuètes", price: "13 000 F" },
    {
      name: "Risotto Truffe & Or",
      desc: "Riz arborio, crème de truffe, feuilles d'or",
      price: "16 500 F",
    },
    {
      name: "Risotto aux Fruits de Mer",
      desc: "Crevettes, calamars, safran de Kashmir",
      price: "14 500 F",
    },
    { name: "Wagyu A5 Teppanyaki", desc: "Bœuf wagyu grillé, sauce yakiniku", price: "38 000 F" },
    { name: "Black Cod Miso", desc: "Cabillaud noir mariné 48h au miso", price: "22 000 F" },
    {
      name: "Moelleux au Chocolat",
      desc: "Cœur coulant, glace vanille de Madagascar",
      price: "5 500 F",
    },
    {
      name: "Cookie Fait Maison",
      desc: "Cookie tiède, pépites de chocolat noir 70%",
      price: "3 500 F",
    },
    { name: "Matcha Cheesecake", desc: "Thé matcha bio, biscuit sablé", price: "4 500 F" },
    {
      name: "Atmosphere Signature",
      desc: "Gin, yuzu, fumée de bois de cerisier",
      price: "6 500 F",
    },
    { name: "Golden Sakura", desc: "Champagne, saké, feuille d'or", price: "8 500 F" },
    { name: "Marseille Sunset", desc: "Rhum, passion, gingembre, lime", price: "5 500 F" },
    {
      name: "Thé Matcha Cérémonie",
      desc: "Matcha bio d'Uji, préparation traditionnelle",
      price: "3 500 F",
    },
    { name: "Saké Junmai Premium", desc: "Saké japonais servi frais, 30cl", price: "12 000 F" },
  ],
  testimonials: {
    eyebrow: "Avis clients",
    title: "Ils nous adorent",
    basedOn: "basé sur {count} avis",
    ratingAria: (v) => `Note : ${v} sur 5`,
    starsAria: (n) => `${n} étoiles sur 5`,
  },
  testimonialsList: [
    {
      name: "Aïcha K.",
      text: "Un cadre magnifique et une cuisine exceptionnelle. Le plateau de sushis est à tomber, et le service est aux petits soins. Une expérience à recommander.",
      stars: 5,
    },
    {
      name: "Marc D.",
      text: "Le meilleur restaurant fusion asiatique d'Abidjan. Le wagyu teppanyaki est fondant, les cocktails sont créatifs. On y revient à chaque fois.",
      stars: 5,
    },
    {
      name: "Sarah T.",
      text: "Ambiance lounge parfaite pour une soirée en amoureux. La terrasse est superbe. Mention spéciale pour le moelleux au chocolat.",
      stars: 4,
    },
    {
      name: "Kouadio B.",
      text: "Chef talentueux, produits de qualité et un décor qui fait voyager. Les prix reflètent la qualité, on paie ce qu'on mange.",
      stars: 5,
    },
  ],
  reservation: {
    eyebrow: "Réservation",
    title: "Réservez votre table",
    subtitle: "Quelques clics et votre table vous attend.",
    name: "Nom complet",
    phone: "Téléphone",
    email: "Email (optionnel)",
    guests: "Personnes",
    date: "Date",
    time: "Heure",
    comment: "Commentaire (allergies, occasion...)",
    commentMax: "500 caractères max",
    submit: "Confirmer ma réservation",
    submitting: "Envoi en cours…",
    success: "Réservation envoyée !",
    successDesc: "Nous vous confirmons dans quelques minutes par WhatsApp.",
    errorGeneric: "Une erreur est survenue. Réessayez ou contactez-nous sur WhatsApp.",
    errorNetwork: "Connexion impossible. Vérifiez votre réseau et réessayez.",
    questions: "Une question ?",
    callUs: "Contactez-nous directement",
    direct: "Appeler",
    newReservation: "Nouvelle réservation",
  },
  contact: {
    eyebrow: "Informations",
    title: "Nous trouver",
    address: "Adresse",
    telephone: "Téléphone",
    hours: "Horaires",
    openMaps: "Ouvrir dans Google Maps",
  },
  footer: {
    about: "Restaurant gastronomique fusion asiatique au cœur d'Abidjan.",
    nav: "Navigation",
    contact: "Contact",
    newsletterTitle: "Newsletter",
    newsletterDesc: "Recevez nos actualités et offres exclusives.",
    newsletterPlaceholder: "Votre email",
    newsletterCta: "OK",
    newsletterSuccess: "Merci ! Vous serez informé de nos actualités.",
    rights: "Tous droits réservés.",
    newsletterAria: "Newsletter",
    instagramAria: "Instagram",
    whatsappAria: "WhatsApp",
  },
  whyUsFeatures: [
    { title: "Cuisine fusion asiatique", desc: "Sushis, teppanyaki, wok et créations signature" },
    { title: "Produits frais", desc: "Sélection quotidienne, poissons et légumes premium" },
    { title: "Ambiance élégante", desc: "Cadre lounge sophistiqué et intime" },
    { title: "Service rapide", desc: "Équipe dévouée pour un service impeccable" },
    { title: "Livraison", desc: "Vos plats livrés chez vous dans Abidjan" },
    { title: "Drive", desc: "Récupérez votre commande sans descendre" },
    { title: "Réservation en ligne", desc: "Table garantie en quelques clics" },
  ],
  whatsappFloat: { aria: "Nous contacter sur WhatsApp" },
  admin: {
    loginTitle: "Espace administrateur",
    loginSubtitle: "Veuillez vous identifier pour accéder au tableau de bord.",
    password: "Mot de passe",
    submit: "Se connecter",
    error: "Mot de passe incorrect.",
    dashboard: "Tableau de bord",
    newReservations: "Nouvelles",
    confirmed: "Confirmées",
    cancelled: "Annulées",
    total: "Total",
    today: "Aujourd'hui",
    liveTag: "En direct",
    offTag: "Hors ligne",
    noReservations: "Aucune réservation pour le moment.",
    confirm: "Confirmer",
    cancel: "Annuler",
    delete: "Supprimer",
    logout: "Déconnexion",
    backToSite: "Retour au site",
    language: "Langue",
    newToast: (name, guests) => `🔔 ${name} · ${guests} pers.`,
    newNotifTitle: "Nouvelle réservation",
    newNotifBody: (name, guests, date, time) => `${name} · ${guests} pers. · ${date} ${time}`,
    networkError: "Erreur réseau",
  },
};

// ===========================
// EN
// ===========================
const en: Translations = {
  locale: "en",
  common: {
    loading: "Loading…",
    retry: "Try again",
    close: "Close",
    back: "Back",
    menuUnavailable: "Menu temporarily unavailable",
    menuUnavailableDesc:
      "The menu database is not yet configured. An administrator must run the following SQL script in Supabase:",
  },
  site: {
    name: "Atmosphere Restaurant",
    shortName: "ATMOSPHERE",
    tagline: "Atmosphere Restaurant Abidjan",
    description:
      "Atmosphere Restaurant in Abidjan, Boulevard de Marseille. Refined Asian-fusion cuisine, sushi, grills, cocktails.",
    city: "Abidjan",
    address: { line1: "Boulevard de Marseille", line2: "Abidjan, Côte d'Ivoire" },
    hours: { label: "Open every day", detail: "Closing at 11:00 PM" },
  },
  meta: {
    title: "Atmosphere Restaurant Abidjan — Fine Asian-fusion cuisine",
    description:
      "Atmosphere Restaurant in Abidjan, Boulevard de Marseille. Refined Asian-fusion cuisine, sushi, grills, cocktails. Book your table in an elegant setting.",
    ogTitle: "Atmosphere Restaurant Abidjan — Asian-fusion cuisine",
    ogDescription:
      "A standout culinary experience in Abidjan. Asian-fusion cuisine, upscale lounge vibe.",
    twitterTitle: "Atmosphere Restaurant Abidjan",
    twitterDescription: "Fine Asian-fusion cuisine in the heart of Abidjan.",
    locale: "en_US",
  },
  notFound: {
    code: "404",
    title: "Page not found",
    desc: "This page doesn't exist or has been moved.",
    cta: "Back to home",
  },
  error: {
    title: "Something went wrong",
    desc: "Please refresh the page or head back to the home page.",
    retry: "Try again",
    home: "Home",
  },
  nav: {
    main: "Main navigation",
    mobile: "Mobile navigation",
    skipToContent: "Skip to main content",
    home: "Home",
    about: "About",
    menu: "Menu",
    gallery: "Gallery",
    reservation: "Reservation",
    contact: "Contact",
    book: "Book",
    languageLabel: "Change language",
    themeLight: "Switch to light theme",
    themeDark: "Switch to dark theme",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  hero: {
    tagline: "Atmosphere Restaurant Abidjan",
    titleLead: "A culinary experience of ",
    titleAccent: "distinction",
    titleTail: " in Abidjan",
    subtitle: "Discover refined Asian-fusion cuisine in an elegant, welcoming atmosphere.",
    bookCta: "Book a table",
    menuCta: "Explore the menu",
    scroll: "Scroll",
  },
  about: {
    eyebrow: "Our story",
    title: "The art of Asian fusion",
    p1: "Nestled on the prestigious Boulevard de Marseille, Atmosphere Restaurant is a must-visit address on Abidjan's gastronomic scene.",
    p2: "Our experienced chef boldly blends culinary traditions from Japan, Thailand and China to create signature dishes with surprising flavors. Every plate is the fruit of meticulous know-how and carefully selected produce.",
    highlights: [
      "Fusion cuisine",
      "Fresh produce",
      "Experienced chef",
      "Refined setting",
      "Premium service",
      "Signature cocktails",
    ],
  },
  why: { eyebrow: "Why choose us", title: "Excellence every day" },
  gallery: {
    eyebrow: "In pictures",
    title: "Our world",
    expandLabel: "Enlarge: ",
    closeLightbox: "Close lightbox",
    lightboxPosition: (i, total) =>
      `Image ${i} of ${total} — use left/right arrow keys to navigate.`,
  },
  menu: {
    eyebrow: "The menu",
    title: "Our menu",
    tablistAria: "Menu categories",
    currency: "XOF",
    downloadCta: "Download menu (PDF)",
    downloadPreparing: "Preparing PDF…",
    downloadError: "Generation error",
    downloadTitle: "Printable version",
    downloadSubtitle: "Take Atmosphere with you",
    downloadDesc:
      "Download our full menu as a high-quality PDF, perfect to share or consult offline.",
    seeAll: "See full menu",
    seeAllAria: "Discover the complete menu page",
    seeAllDownload: "or download the PDF brochure",
  },
  dishCategories: [
    { id: "entrees", label: "Starters" },
    { id: "sushis", label: "Sushi" },
    { id: "plats", label: "Mains" },
    { id: "risottos", label: "Risottos" },
    { id: "grillades", label: "Grills" },
    { id: "desserts", label: "Desserts" },
    { id: "cocktails", label: "Cocktails" },
    { id: "boissons", label: "Drinks" },
  ],
  dishes: [
    {
      name: "Signature Gyoza",
      desc: "Crispy Japanese dumplings, homemade ponzu sauce",
      price: "6,500 XOF",
    },
    { name: "Tuna Tataki", desc: "Seared bluefin tuna, sesame, fresh wasabi", price: "9,500 XOF" },
    { name: "Spring Rolls", desc: "Shrimp, mango, fresh herbs", price: "5,000 XOF" },
    { name: "Atmosphere Platter", desc: "16 pieces: nigiri, maki, sashimi", price: "22,000 XOF" },
    { name: "Dragon Roll", desc: "Eel, avocado, tobiko, unagi sauce", price: "12,500 XOF" },
    { name: "California Deluxe", desc: "Salmon, avocado, crab, golden tobiko", price: "9,800 XOF" },
    {
      name: "Royal Pad Thai",
      desc: "Stir-fried rice noodles, shrimp, chicken",
      price: "11,500 XOF",
    },
    {
      name: "Massaman Curry",
      desc: "Slow-cooked beef, coconut milk, peanuts",
      price: "13,000 XOF",
    },
    {
      name: "Truffle & Gold Risotto",
      desc: "Arborio rice, truffle cream, gold leaf",
      price: "16,500 XOF",
    },
    { name: "Seafood Risotto", desc: "Shrimp, calamari, Kashmir saffron", price: "14,500 XOF" },
    {
      name: "A5 Wagyu Teppanyaki",
      desc: "Grilled wagyu beef, yakiniku sauce",
      price: "38,000 XOF",
    },
    { name: "Miso Black Cod", desc: "Black cod marinated 48h in miso", price: "22,000 XOF" },
    {
      name: "Chocolate Lava Cake",
      desc: "Molten centre, Madagascar vanilla ice cream",
      price: "5,500 XOF",
    },
    { name: "Homemade Cookie", desc: "Warm cookie, 70% dark chocolate chips", price: "3,500 XOF" },
    { name: "Matcha Cheesecake", desc: "Organic matcha tea, shortbread crust", price: "4,500 XOF" },
    { name: "Atmosphere Signature", desc: "Gin, yuzu, cherry wood smoke", price: "6,500 XOF" },
    { name: "Golden Sakura", desc: "Champagne, sake, gold leaf", price: "8,500 XOF" },
    { name: "Marseille Sunset", desc: "Rum, passion fruit, ginger, lime", price: "5,500 XOF" },
    {
      name: "Ceremonial Matcha",
      desc: "Organic Uji matcha, traditional preparation",
      price: "3,500 XOF",
    },
    {
      name: "Junmai Premium Sake",
      desc: "Japanese sake, served chilled, 30cl",
      price: "12,000 XOF",
    },
  ],
  testimonials: {
    eyebrow: "Guest reviews",
    title: "They love us",
    basedOn: "based on {count} reviews",
    ratingAria: (v) => `Rating: ${v} out of 5`,
    starsAria: (n) => `${n} stars out of 5`,
  },
  testimonialsList: [
    {
      name: "Aïcha K.",
      text: "A stunning setting and outstanding cuisine. The sushi platter is to die for, and the service is attentive. Highly recommended.",
      stars: 5,
    },
    {
      name: "Marc D.",
      text: "The best Asian-fusion restaurant in Abidjan. The wagyu teppanyaki melts in your mouth, the cocktails are inventive. We come back every time.",
      stars: 5,
    },
    {
      name: "Sarah T.",
      text: "The lounge vibe is perfect for a date night. The terrace is gorgeous. Special mention for the chocolate lava cake.",
      stars: 4,
    },
    {
      name: "Kouadio B.",
      text: "A talented chef, top-quality produce and decor that takes you on a journey. Prices reflect the quality — you pay for what you eat.",
      stars: 5,
    },
  ],
  reservation: {
    eyebrow: "Reservation",
    title: "Book your table",
    subtitle: "A few clicks and your table is waiting.",
    name: "Full name",
    phone: "Phone",
    email: "Email (optional)",
    guests: "Guests",
    date: "Date",
    time: "Time",
    comment: "Comment (allergies, occasion…)",
    commentMax: "500 characters max",
    submit: "Confirm my reservation",
    submitting: "Sending…",
    success: "Reservation sent!",
    successDesc: "We'll confirm your table on WhatsApp within minutes.",
    errorGeneric: "Something went wrong. Please try again or reach us on WhatsApp.",
    errorNetwork: "Connection failed. Please check your network and try again.",
    questions: "A question?",
    callUs: "Reach us directly",
    direct: "Call",
    newReservation: "New reservation",
  },
  contact: {
    eyebrow: "Information",
    title: "Find us",
    address: "Address",
    telephone: "Phone",
    hours: "Hours",
    openMaps: "Open in Google Maps",
  },
  footer: {
    about: "Asian-fusion fine dining in the heart of Abidjan.",
    nav: "Navigation",
    contact: "Contact",
    newsletterTitle: "Newsletter",
    newsletterDesc: "Receive our news and exclusive offers.",
    newsletterPlaceholder: "Your email",
    newsletterCta: "OK",
    newsletterSuccess: "Thanks! You'll be the first to hear from us.",
    rights: "All rights reserved.",
    newsletterAria: "Newsletter",
    instagramAria: "Instagram",
    whatsappAria: "WhatsApp",
  },
  whyUsFeatures: [
    { title: "Asian-fusion cuisine", desc: "Sushi, teppanyaki, wok and signature creations" },
    { title: "Fresh produce", desc: "Daily selection, premium fish and vegetables" },
    { title: "Elegant atmosphere", desc: "Sophisticated and intimate lounge setting" },
    { title: "Fast service", desc: "Dedicated team for an impeccable experience" },
    { title: "Delivery", desc: "Your dishes delivered across Abidjan" },
    { title: "Drive-thru", desc: "Pick up your order without leaving your car" },
    { title: "Online booking", desc: "Guaranteed table in a few clicks" },
  ],
  whatsappFloat: { aria: "Chat with us on WhatsApp" },
  admin: {
    loginTitle: "Admin area",
    loginSubtitle: "Please sign in to access the dashboard.",
    password: "Password",
    submit: "Sign in",
    error: "Wrong password.",
    dashboard: "Dashboard",
    newReservations: "New",
    confirmed: "Confirmed",
    cancelled: "Cancelled",
    total: "Total",
    today: "Today",
    liveTag: "Live",
    offTag: "Offline",
    noReservations: "No reservations yet.",
    confirm: "Confirm",
    cancel: "Cancel",
    delete: "Delete",
    logout: "Sign out",
    backToSite: "Back to site",
    language: "Language",
    newToast: (name, guests) => `🔔 ${name} · ${guests} guests`,
    newNotifTitle: "New reservation",
    newNotifBody: (name, guests, date, time) => `${name} · ${guests} guests · ${date} ${time}`,
    networkError: "Network error",
  },
};

// ===========================
// JA
// ===========================
const ja: Translations = {
  locale: "ja",
  common: {
    loading: "読み込み中…",
    retry: "再試行",
    close: "閉じる",
    back: "戻る",
    menuUnavailable: "メニューを一時的にご利用いただけません",
    menuUnavailableDesc:
      "メニューデータベースがまだ設定されていません。管理者が Supabase で次の SQL スクリプトを実行する必要があります:",
  },
  site: {
    name: "アトモスフィア・レストラン",
    shortName: "ATMOSPHERE",
    tagline: "アトモスフィア・レストラン アビジャン",
    description:
      "アビジャン Boulevard de Marseille にあるアトモスフィア。洗練されたアジアンフュージョン、寿司、グリル、カクテル。",
    city: "アビジャン",
    address: { line1: "Boulevard de Marseille", line2: "アビジャン, コートジボワール" },
    hours: { label: "年中無休", detail: "23:00 閉店" },
  },
  meta: {
    title: "アトモスフィア・レストラン アビジャン — アジアンフュージョン",
    description:
      "アビジャン Boulevard de Marseille。洗練されたアジアンフュージョン、寿司、グリル、カクテル。エレガントな空間でテーブルをご予約ください。",
    ogTitle: "アトモスフィア・レストラン アビジャン — アジアンフュージョン",
    ogDescription: "アビジャンで格別の美食体験。アジアンフュージョンと上質なラウンジ空間。",
    twitterTitle: "アトモスフィア・レストラン アビジャン",
    twitterDescription: "アビジャンの中心で楽しむ本格アジアンフュージョン。",
    locale: "ja_JP",
  },
  notFound: {
    code: "404",
    title: "ページが見つかりません",
    desc: "このページは存在しないか、移動されました。",
    cta: "ホームへ戻る",
  },
  error: {
    title: "エラーが発生しました",
    desc: "ページを再読み込みするか、ホームへお戻りください。",
    retry: "再試行",
    home: "ホーム",
  },
  nav: {
    main: "メインナビゲーション",
    mobile: "モバイルナビゲーション",
    skipToContent: "メインコンテンツへスキップ",
    home: "ホーム",
    about: "当店について",
    menu: "メニュー",
    gallery: "ギャラリー",
    reservation: "ご予約",
    contact: "お問い合わせ",
    book: "予約する",
    languageLabel: "言語を変更",
    themeLight: "ライトテーマに切替",
    themeDark: "ダークテーマに切替",
    openMenu: "メニューを開く",
    closeMenu: "メニューを閉じる",
  },
  hero: {
    tagline: "アトモスフィア・レストラン アビジャン",
    titleLead: "アビジャンで ",
    titleAccent: "格別",
    titleTail: " の美食体験",
    subtitle: "エレガントで居心地の良い空間で、洗練されたアジアンフュージョンをお楽しみください。",
    bookCta: "テーブルを予約",
    menuCta: "メニューを見る",
    scroll: "スクロール",
  },
  about: {
    eyebrow: "私たちについて",
    title: "アジアンフュージョンの芸術",
    p1: "アビジャンの Boulevard de Marseille に佇む Atmosphere は、街を代表する美食の名所です。",
    p2: "経験豊富なシェフが、日本・タイ・中国の伝統を大胆に融合させ、驚くほど豊かなシグネチャー料理を生み出します。一皿一皿に、確かな技術と厳選された食材が宿ります。",
    highlights: [
      "フュージョン料理",
      "新鮮な食材",
      "経験豊富なシェフ",
      "洗練された空間",
      "プレミアムサービス",
      "シグネチャーカクテル",
    ],
  },
  why: { eyebrow: "選ばれる理由", title: "日常にこそ、卓越を" },
  gallery: {
    eyebrow: "ギャラリー",
    title: "私たちの空間",
    expandLabel: "拡大: ",
    closeLightbox: "ライトボックスを閉じる",
    lightboxPosition: (i, total) => `${total} 枚中 ${i} 枚目 — 矢印キーで切替。`,
  },
  menu: {
    eyebrow: "お料理",
    title: "メニュー",
    tablistAria: "カテゴリー",
    currency: "CFA",
    downloadCta: "メニューをダウンロード (PDF)",
    downloadPreparing: "PDF を準備中…",
    downloadError: "生成エラー",
    downloadTitle: "印刷用バージョン",
    downloadSubtitle: "アトモスフィアを持ち歩く",
    downloadDesc:
      "当店メニューをハイクオリティ PDF でダウンロード。シェアにもオフライン閲覧にも最適です。",
    seeAll: "全メニューを見る",
    seeAllAria: "メニューページ全体へ",
    seeAllDownload: "または PDF パンフレットをダウンロード",
  },
  dishCategories: [
    { id: "entrees", label: "前菜" },
    { id: "sushis", label: "寿司" },
    { id: "plats", label: "メイン" },
    { id: "risottos", label: "リゾット" },
    { id: "grillades", label: "グリル" },
    { id: "desserts", label: "デザート" },
    { id: "cocktails", label: "カクテル" },
    { id: "boissons", label: "ドリンク" },
  ],
  dishes: [
    { name: "シグネチャー ギョーザ", desc: "香ばしい日本の餃子、自家製ポン酢", price: "6,500 CFA" },
    { name: "鰹のタタキ", desc: "炙りマグロ、芝麻、生わさび", price: "9,500 CFA" },
    { name: "生春巻き", desc: "海老、マンゴー、フレッシュハーブ", price: "5,000 CFA" },
    { name: "アトモスフィア盛合せ", desc: "16 貫: 握り、巻物、刺身", price: "22,000 CFA" },
    { name: "ドラゴンロール", desc: "鰻、アボカド、とびこ、うなぎ sauce", price: "12,500 CFA" },
    {
      name: "カリフォルニア・デラックス",
      desc: "サーモン、アボカド、蟹、金のとびこ",
      price: "9,800 CFA",
    },
    { name: "ロイヤル パッタイ", desc: "焼きビーフン、海老、鶏肉", price: "11,500 CFA" },
    {
      name: "マッサマンカレー",
      desc: "じっくり煮込んだ牛肉、ココナッツミルク、ピーナッツ",
      price: "13,000 CFA",
    },
    {
      name: "トリュフ&金箔リゾット",
      desc: "アルボリオ米、トリュフクリーム、金箔",
      price: "16,500 CFA",
    },
    { name: "シーフードリゾット", desc: "海老、イカ、カシミールサフラン", price: "14,500 CFA" },
    { name: "A5 黒毛和牛 鉄板焼", desc: "和牛グリル、焼き肉 sauce", price: "38,000 CFA" },
    { name: "味噌 黒鱈", desc: "48 時間味噌漬けの黒鱈", price: "22,000 CFA" },
    {
      name: "フォンダン ショコラ",
      desc: "とろける中心、マダガスカル バニラ冰淇淋",
      price: "5,500 CFA",
    },
    { name: "自家製クッキー", desc: "温かいクッキー、カカオ 70% チョコチップ", price: "3,500 CFA" },
    { name: "抹茶チーズケーキ", desc: "オーガニック抹茶、サブレ", price: "4,500 CFA" },
    { name: "アトモスフィア シグネチャー", desc: "ジン、柚子、桜の燻製", price: "6,500 CFA" },
    { name: "ゴールデン 桜", desc: "シャンパン、日本酒、金箔", price: "8,500 CFA" },
    {
      name: "マルセイユ サンセット",
      desc: "ラム、パッションフルーツ、生姜、ライム",
      price: "5,500 CFA",
    },
    { name: " ceremonial 抹茶", desc: "宇治オーガニック抹茶", price: "3,500 CFA" },
    { name: "純米大吟醸プレミアム", desc: "冷酒 30cl", price: "12,000 CFA" },
  ],
  testimonials: {
    eyebrow: "お客様の声",
    title: "皆さまに愛されています",
    basedOn: "{count} 件のレビューに基づく",
    ratingAria: (v) => `評価: 5 点満点中 ${v}`,
    starsAria: (n) => `5 つ星中 ${n}`,
  },
  testimonialsList: [
    {
      name: "Aïcha K.",
      text: "美しい空間と卓越した料理。寿司の盛り合わせは絶品、サービスは行き届いていて、おすすめできる体験です。",
      stars: 5,
    },
    {
      name: "Marc D.",
      text: "アビジャンで最高のアジアンフュージョン。和牛の鉄板焼はとろけるほど柔らかく、カクテルは独創的。何度でも通いたくなります。",
      stars: 5,
    },
    {
      name: "Sarah T.",
      text: "カップルでの夜にぴったりのラウンジ空間。テラスが美しく、フォンダン ショコラは特に印象的でした。",
      stars: 4,
    },
    {
      name: "Kouadio B.",
      text: "才能あるシェフ、厳選された食材、旅情をかき立てる装飾。価格も品質に見合ったものです。",
      stars: 5,
    },
  ],
  reservation: {
    eyebrow: "ご予約",
    title: "テーブルを予約する",
    subtitle: "数クリックでご予約完了。",
    name: "お名前",
    phone: "電話番号",
    email: "メール (任意)",
    guests: "人数",
    date: "日付",
    time: "時刻",
    comment: "ご要望 (アレルギー、記念日…)",
    commentMax: "500 文字まで",
    submit: "予約を確定する",
    submitting: "送信中…",
    success: "予約リクエストを送信しました！",
    successDesc: "まもなく WhatsApp で確認のご連絡をいたします。",
    errorGeneric: "エラーが発生しました。再度お試しいただくか WhatsApp でご連絡ください。",
    errorNetwork: "接続できませんでした。通信状態をご確認ください。",
    questions: "ご質問がありますか?",
    callUs: "直接お問い合わせ",
    direct: "電話する",
    newReservation: "新規予約",
  },
  contact: {
    eyebrow: "アクセス",
    title: "店舗情報",
    address: "住所",
    telephone: "電話",
    hours: "営業時間",
    openMaps: "Google マップで開く",
  },
  footer: {
    about: "アビジャンの中心で楽しむアジアンフュージョン。",
    nav: "ナビゲーション",
    contact: "お問い合わせ",
    newsletterTitle: "ニュースレター",
    newsletterDesc: "最新情報と限定オファーをお届けします。",
    newsletterPlaceholder: "メールアドレス",
    newsletterCta: "OK",
    newsletterSuccess: "ありがとうございます！最新情報をお届けします。",
    rights: "All rights reserved.",
    newsletterAria: "ニュースレター",
    instagramAria: "Instagram",
    whatsappAria: "WhatsApp",
  },
  whyUsFeatures: [
    { title: "アジアンフュージョン", desc: "寿司・鉄板焼・炒め物・シグネチャー" },
    { title: "新鮮な食材", desc: "毎日厳選、プレミアムな魚と野菜" },
    { title: "上質な空間", desc: "洗練されたラウンジ空間" },
    { title: "迅速なサービス", desc: "行き届いたホスピタリティ" },
    { title: "デリバリー", desc: "アビジャン市内へお届け" },
    { title: "ドライブ", desc: "車から降りずにお受け取り" },
    { title: "オンライン予約", desc: "数クリックでテーブル確保" },
  ],
  whatsappFloat: { aria: "WhatsApp でお問い合わせ" },
  admin: {
    loginTitle: "管理者ページ",
    loginSubtitle: "ダッシュボードにアクセスするにはログインしてください。",
    password: "パスワード",
    submit: "ログイン",
    error: "パスワードが違います。",
    dashboard: "ダッシュボード",
    newReservations: "新規",
    confirmed: "確定済み",
    cancelled: "キャンセル",
    total: "合計",
    today: "本日",
    liveTag: "ライブ",
    offTag: "オフライン",
    noReservations: "まだ予約はありません。",
    confirm: "確定",
    cancel: "キャンセル",
    delete: "削除",
    logout: "ログアウト",
    backToSite: "サイトに戻る",
    language: "言語",
    newToast: (name, guests) => `🔔 ${name} · ${guests} 名`,
    newNotifTitle: "新規予約",
    newNotifBody: (name, guests, date, time) => `${name} · ${guests} 名 · ${date} ${time}`,
    networkError: "ネットワークエラー",
  },
};

export const TRANSLATIONS: Record<Locale, Translations> = { fr, en, ja };
