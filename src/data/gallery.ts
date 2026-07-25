import { IMG } from "@/config/images";

export type GalleryItem = {
  src: string;
  alt: string;
  featured?: boolean;
};

export const GALLERY: GalleryItem[] = [
  {
    src: IMG.gallery.dining,
    alt: "Salle élégante du Restaurant Atmosphere à Abidjan",
    featured: true,
  },
  { src: IMG.gallery.terrace, alt: "Terrasse lounge du Restaurant Atmosphere" },
  { src: IMG.gallery.bar, alt: "Bar lounge du Restaurant Atmosphere Abidjan" },
  { src: IMG.gallery.kitchen, alt: "Cuisine ouverte du Restaurant Atmosphere" },
  { src: IMG.dishes.sushi, alt: "Plateau de sushis signature Atmosphere" },
  { src: IMG.dishes.cocktail, alt: "Cocktail signature Atmosphere Abidjan" },
  { src: IMG.dishes.grill, alt: "Grillade teppanyaki au Restaurant Atmosphere" },
  { src: IMG.dishes.dessert, alt: "Dessert maison du Restaurant Atmosphere" },
];
