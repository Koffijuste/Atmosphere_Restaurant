import { ChefHat, Leaf, Sparkles, Clock, Truck, Car, CalendarCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * On garde uniquement les icônes ici — les titres/descriptions vivent
 * dans `i18n/translations.ts` pour pouvoir être traduits via le contexte i18n.
 * L'ordre doit rester aligné avec `whyUsFeatures` dans chaque locale.
 */
export const FEATURES_ICONS: LucideIcon[] = [
  ChefHat,
  Leaf,
  Sparkles,
  Clock,
  Truck,
  Car,
  CalendarCheck,
];
