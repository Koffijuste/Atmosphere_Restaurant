export const SITE = {
  name: "Restaurant Atmosphere",
  shortName: "ATMOSPHERE",
  tagline: "Restaurant Atmosphere Abidjan",
  description:
    "Restaurant Atmosphere à Abidjan, Boulevard de Marseille. Cuisine fusion asiatique raffinée, sushis, grillades, cocktails.",
  url: "https://restaurant-atmosphere.ci",
  locale: "fr_CI",
} as const;

export const CONTACT = {
  whatsappRaw: "22507571010060",
  whatsappDisplay: "+225 07 57 10 10 06",
  phone: "+225 07 57 10 10 06",
  email: "contact@restaurant-atmosphere.ci",
  address: {
    line1: "Boulevard de Marseille",
    line2: "Abidjan, Côte d'Ivoire",
  },
  hours: {
    label: "Ouvert tous les jours",
    detail: "Fermeture à 23h00",
  },
  social: {
    instagram: "https://instagram.com/restaurantatmosphere",
    whatsappLink: "https://wa.me/22507571010060",
  },
} as const;

export const NAV_LINKS = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "À propos" },
  { href: "#menu", label: "Menu" },
  { href: "#galerie", label: "Galerie" },
  { href: "#reservation", label: "Réservation" },
  { href: "#contact", label: "Contact" },
] as const;

export const MAPS_EMBED_URL =
  "https://www.google.com/maps?q=Boulevard+de+Marseille+Abidjan&output=embed";
