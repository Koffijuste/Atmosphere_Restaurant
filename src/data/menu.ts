import { IMG } from "@/config/images";

/**
 * Catégories + plats. Les libellés visibles (FR/EN/JA) sont pilotés
 * par i18n. Ce fichier ne garde que les **ids** (utilisés comme
 * discriminateur), les chemins d'image, l'ordre et l'association
 * plat → catégorie.
 *
 * L'ordre des plats dans `DISHES` doit rester aligné avec
 * `i18n/translations.ts` → `dishes` dans chaque locale.
 */
export type DishCategoryId =
  "entrees" | "sushis" | "plats" | "risottos" | "grillades" | "desserts" | "cocktails" | "boissons";

export type DishCategory = { id: DishCategoryId };

// Ordre canonique des catégories — aligné avec i18n.dishCategories
export const DISH_CATEGORIES: DishCategory[] = [
  { id: "entrees" },
  { id: "sushis" },
  { id: "plats" },
  { id: "risottos" },
  { id: "grillades" },
  { id: "desserts" },
  { id: "cocktails" },
  { id: "boissons" },
];

export type Dish = {
  cat: DishCategoryId;
  /** Index dans le tableau `dishes` de chaque locale. */
  index: number;
  img: string;
};

export const DISHES: Dish[] = [
  { cat: "entrees", index: 0, img: IMG.dishes.entree }, // Gyoza
  { cat: "entrees", index: 1, img: IMG.dishes.sushi }, // Tataki Thon
  { cat: "entrees", index: 2, img: IMG.dishes.entree }, // Rouleaux de Printemps
  { cat: "sushis", index: 3, img: IMG.dishes.sushi }, // Plateau Atmosphere
  { cat: "sushis", index: 4, img: IMG.dishes.sushi }, // Dragon Roll
  { cat: "sushis", index: 5, img: IMG.dishes.sushi }, // California Deluxe
  { cat: "plats", index: 6, img: IMG.dishes.grill }, // Pad Thaï
  { cat: "plats", index: 7, img: IMG.dishes.grill }, // Curry Massaman
  { cat: "risottos", index: 8, img: IMG.dishes.risotto }, // Risotto Truffe
  { cat: "risottos", index: 9, img: IMG.dishes.risotto }, // Risotto Fruits de Mer
  { cat: "grillades", index: 10, img: IMG.dishes.grill }, // Wagyu A5
  { cat: "grillades", index: 11, img: IMG.dishes.grill }, // Black Cod Miso
  { cat: "desserts", index: 12, img: IMG.dishes.dessert }, // Moelleux
  { cat: "desserts", index: 13, img: IMG.dishes.cookie }, // Cookie
  { cat: "desserts", index: 14, img: IMG.dishes.dessert }, // Matcha Cheesecake
  { cat: "cocktails", index: 15, img: IMG.dishes.cocktail }, // Atmosphere Signature
  { cat: "cocktails", index: 16, img: IMG.dishes.cocktail }, // Golden Sakura
  { cat: "cocktails", index: 17, img: IMG.dishes.cocktail }, // Marseille Sunset
  { cat: "boissons", index: 18, img: IMG.dishes.cookie }, // Matcha
  { cat: "boissons", index: 19, img: IMG.dishes.cocktail }, // Saké
];
