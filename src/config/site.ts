/**
 * Config du site — uniquement les **données non traductibles** (téléphone,
 * URL, identifiants d'API). Tout ce qui dépend de la langue vit dans
 * `i18n/translations.ts` (`t.site`, `t.nav`, etc.).
 */
export const SITE = {
  // Identifiants techniques — ne PAS traduire (utilisés pour les href,
  // les comparaisons, l'og:url, le schema.org @id).
  url: "https://restaurant-atmosphere.ci",
  locale: "fr_CI",
  // id utilisé pour le href des ancres (reste stable, jamais traduit)
  anchorIds: {
    home: "accueil",
    about: "apropos",
    menu: "menu",
    gallery: "galerie",
    reservation: "reservation",
    contact: "contact",
  },
} as const;

export const CONTACT = {
  // Le numéro et l'adresse postale restent en dur (ce sont des données
  // factuelles, pas du contenu éditorial).
  whatsappRaw: "22507571010060",
  whatsappDisplay: "+225 07 57 10 10 06",
  phone: "+225 07 57 10 10 06",
  email: "contact@restaurant-atmosphere.ci",
  address: {
    line1: "Boulevard de Marseille",
    line2: "Abidjan, Côte d'Ivoire",
  },
  social: {
    instagram: "https://instagram.com/restaurantatmosphere",
    whatsappLink: "https://wa.me/22507571010060",
  },
} as const;
