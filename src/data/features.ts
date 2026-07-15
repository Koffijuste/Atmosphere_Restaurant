import { ChefHat, Leaf, Sparkles, Clock, Truck, Car, CalendarCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

export const FEATURES: Feature[] = [
  {
    icon: ChefHat,
    title: "Cuisine fusion asiatique",
    desc: "Sushis, teppanyaki, wok et créations signature",
  },
  {
    icon: Leaf,
    title: "Produits frais",
    desc: "Sélection quotidienne, poissons et légumes premium",
  },
  { icon: Sparkles, title: "Ambiance élégante", desc: "Cadre lounge sophistiqué et intime" },
  { icon: Clock, title: "Service rapide", desc: "Équipe dévouée pour un service impeccable" },
  { icon: Truck, title: "Livraison", desc: "Vos plats livrés chez vous dans Abidjan" },
  { icon: Car, title: "Drive", desc: "Récupérez votre commande sans descendre" },
  { icon: CalendarCheck, title: "Réservation en ligne", desc: "Table garantie en quelques clics" },
];
