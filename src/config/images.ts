// Image paths served as static files from /public.
// Keeping them as string constants (not Vite imports) prevents the dev-server
// `?t=...` cache-buster from leaking into SSR and causing a hydration mismatch
// when the client computes its own timestamp.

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
} as const;
