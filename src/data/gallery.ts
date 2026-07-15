import { IMG } from "@/config/images";

export type GalleryItem = {
  src: string;
  alt: string;
  featured?: boolean;
};

export const GALLERY: GalleryItem[] = [
  { src: IMG.gallery.dining, alt: "Salle élégante du restaurant", featured: true },
  { src: IMG.gallery.terrace, alt: "Terrasse" },
  { src: IMG.gallery.bar, alt: "Bar lounge" },
  { src: IMG.gallery.kitchen, alt: "Cuisine ouverte" },
  { src: IMG.dishes.sushi, alt: "Plateau de sushis", featured: true },
  { src: IMG.dishes.cocktail, alt: "Cocktail signature" },
  { src: IMG.dishes.grill, alt: "Grillade au teppanyaki" },
  { src: IMG.dishes.dessert, alt: "Dessert maison" },
];
