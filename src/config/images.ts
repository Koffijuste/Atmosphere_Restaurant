// Image paths served as static files from /public.
// On garde des string constants (pas d'imports Vite) pour éviter que le
// cache-buster `?t=...` du dev-server fuit en SSR et casse l'hydratation.
//
// Les variantes WebP/AVIF responsives sont générées au préalable via
// `npm run optimize:images` (script `scripts/optimize-images.py`).
// Convention de nommage : `{baseName}-{width}.{format}` (ex. hero-1024.webp).
//
// L'objet `IMG` ci-dessous reste rétro-compatible : les chemins JPG d'origine
// sont préservés. Le composant `<Picture>` accepte directement le `src` JPG
// en `fallbackSrc` et déduit le `baseName` via le mapping `BASE_NAMES`.
//
// Helpers disponibles :
// - IMG.url(baseName, width, format)   → URL d'une variante générée
// - IMG.hasSize(baseName, width, format) → true si la variante a été générée

type ImageFormat = "avif" | "webp" | "jpg";

/**
 * Mapping des chemins JPG vers leur baseName (sans extension).
 * Utilisé par le composant `<Picture>` pour construire les srcset.
 */
export const BASE_NAMES: Record<string, string> = {
  "/images/hero-restaurant.jpg": "hero-restaurant",
  "/images/dish-sushi.jpg": "dish-sushi",
  "/images/dish-grill.jpg": "dish-grill",
  "/images/dish-risotto.jpg": "dish-risotto",
  "/images/dish-dessert.jpg": "dish-dessert",
  "/images/dish-cocktail.jpg": "dish-cocktail",
  "/images/dish-entree.jpg": "dish-entree",
  "/images/dish-cookie.jpg": "dish-cookie",
  "/images/gallery-dining.jpg": "gallery-dining",
  "/images/gallery-terrace.jpg": "gallery-terrace",
  "/images/gallery-bar.jpg": "gallery-bar",
  "/images/gallery-kitchen.jpg": "gallery-kitchen",
};

export const IMG = {
  hero: "/images/hero-restaurant.jpg",

  dishes: {
    sushi: "/images/dish-sushi.jpg",
    grill: "/images/dish-grill.jpg",
    risotto: "/images/dish-risotto.jpg",
    dessert: "/images/dish-dessert.jpg",
    cocktail: "/images/dish-cocktail.jpg",
    entree: "/images/dish-entree.jpg",
    cookie: "/images/dish-cookie.jpg",
  },

  gallery: {
    dining: "/images/gallery-dining.jpg",
    terrace: "/images/gallery-terrace.jpg",
    bar: "/images/gallery-bar.jpg",
    kitchen: "/images/gallery-kitchen.jpg",
  },

  /**
   * Construit l'URL d'une variante responsive d'une image.
   * `baseName` = nom sans extension (ex. "hero-restaurant")
   * `width` = largeur cible (ex. 1024)
   * `format` = "avif" | "webp" | "jpg"
   */
  url(baseName: string, width: number, format: ImageFormat): string {
    if (format === "jpg") return `/images/${baseName}.jpg`;
    return `/images/${baseName}-${width}.${format}`;
  },

  /**
   * Test d'existence d'une variante générée. On se base sur la convention
   * connue du script d'optimisation (voir scripts/optimize-images.py) — les
   * tailles réellement disponibles sur disque sont déduites ici sans aller
   * toucher le filesystem (important pour SSR).
   */
  hasSize(baseName: string, width: number, format: ImageFormat): boolean {
    if (format === "jpg") return true;
    const heroSizes = new Set([640, 960, 1280, 1920]);
    const standardSizes = new Set([640, 1024]);
    const set = baseName.startsWith("hero-") ? heroSizes : standardSizes;
    return set.has(width);
  },

  /**
   * Déduit le baseName d'un chemin JPG. Retourne `null` si le chemin n'est
   * pas dans le mapping (utile pour les images externes / placeholders).
   */
  baseNameOf(src: string): string | null {
    return BASE_NAMES[src] ?? null;
  },
} as const;
