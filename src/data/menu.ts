import { IMG } from "@/config/images";

export type DishCategory = {
  id: string;
  label: string;
};

export type Dish = {
  name: string;
  desc: string;
  price: string;
  img: string;
  cat: string;
};

export const MENU_CATEGORIES: DishCategory[] = [
  { id: "entrees", label: "Entrées" },
  { id: "sushis", label: "Sushis" },
  { id: "plats", label: "Plats" },
  { id: "risottos", label: "Risottos" },
  { id: "grillades", label: "Grillades" },
  { id: "desserts", label: "Desserts" },
  { id: "cocktails", label: "Cocktails" },
  { id: "boissons", label: "Boissons" },
];

export const DISHES: Dish[] = [
  {
    cat: "entrees",
    name: "Gyoza Signature",
    desc: "Raviolis japonais croustillants, sauce ponzu maison",
    price: "6 500 F",
    img: IMG.dishes.entree,
  },
  {
    cat: "entrees",
    name: "Tataki de Thon",
    desc: "Thon rouge saisi, sésame, wasabi frais",
    price: "9 500 F",
    img: IMG.dishes.sushi,
  },
  {
    cat: "entrees",
    name: "Rouleaux de Printemps",
    desc: "Crevettes, mangue, herbes fraîches",
    price: "5 000 F",
    img: IMG.dishes.entree,
  },
  {
    cat: "sushis",
    name: "Plateau Atmosphere",
    desc: "16 pièces : nigiri, maki, sashimi",
    price: "22 000 F",
    img: IMG.dishes.sushi,
  },
  {
    cat: "sushis",
    name: "Dragon Roll",
    desc: "Anguille, avocat, tobiko, sauce unagi",
    price: "12 500 F",
    img: IMG.dishes.sushi,
  },
  {
    cat: "sushis",
    name: "California Deluxe",
    desc: "Saumon, avocat, crabe, tobiko d'or",
    price: "9 800 F",
    img: IMG.dishes.sushi,
  },
  {
    cat: "plats",
    name: "Pad Thaï Royal",
    desc: "Nouilles de riz sautées, crevettes, poulet",
    price: "11 500 F",
    img: IMG.dishes.grill,
  },
  {
    cat: "plats",
    name: "Curry Massaman",
    desc: "Bœuf mijoté, lait de coco, cacahuètes",
    price: "13 000 F",
    img: IMG.dishes.grill,
  },
  {
    cat: "risottos",
    name: "Risotto Truffe & Or",
    desc: "Riz arborio, crème de truffe, feuilles d'or",
    price: "16 500 F",
    img: IMG.dishes.risotto,
  },
  {
    cat: "risottos",
    name: "Risotto aux Fruits de Mer",
    desc: "Crevettes, calamars, safran de Kashmir",
    price: "14 500 F",
    img: IMG.dishes.risotto,
  },
  {
    cat: "grillades",
    name: "Wagyu A5 Teppanyaki",
    desc: "Bœuf wagyu grillé, sauce yakiniku",
    price: "38 000 F",
    img: IMG.dishes.grill,
  },
  {
    cat: "grillades",
    name: "Black Cod Miso",
    desc: "Cabillaud noir mariné 48h au miso",
    price: "22 000 F",
    img: IMG.dishes.grill,
  },
  {
    cat: "desserts",
    name: "Moelleux au Chocolat",
    desc: "Cœur coulant, glace vanille de Madagascar",
    price: "5 500 F",
    img: IMG.dishes.dessert,
  },
  {
    cat: "desserts",
    name: "Cookie Fait Maison",
    desc: "Cookie tiède, pépites de chocolat noir 70%",
    price: "3 500 F",
    img: IMG.dishes.cookie,
  },
  {
    cat: "desserts",
    name: "Matcha Cheesecake",
    desc: "Thé matcha bio, biscuit sablé",
    price: "4 500 F",
    img: IMG.dishes.dessert,
  },
  {
    cat: "cocktails",
    name: "Atmosphere Signature",
    desc: "Gin, yuzu, fumée de bois de cerisier",
    price: "6 500 F",
    img: IMG.dishes.cocktail,
  },
  {
    cat: "cocktails",
    name: "Golden Sakura",
    desc: "Champagne, saké, feuille d'or",
    price: "8 500 F",
    img: IMG.dishes.cocktail,
  },
  {
    cat: "cocktails",
    name: "Marseille Sunset",
    desc: "Rhum, passion, gingembre, lime",
    price: "5 500 F",
    img: IMG.dishes.cocktail,
  },
  {
    cat: "boissons",
    name: "Thé Matcha Cérémonie",
    desc: "Matcha bio d'Uji, préparation traditionnelle",
    price: "3 500 F",
    img: IMG.dishes.cookie,
  },
  {
    cat: "boissons",
    name: "Saké Junmai Premium",
    desc: "Saké japonais servi frais, 30cl",
    price: "12 000 F",
    img: IMG.dishes.cocktail,
  },
];
