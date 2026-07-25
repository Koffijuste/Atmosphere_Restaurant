/**
 * Helper : construit la liste des liens de navigation à partir des
 * traductions. Les `href` (ancres de section) restent fixes, on ne
 * traduit que le `label`. Utilisé par Nav et Footer pour rester synchro.
 */
import { SITE } from "@/config/site";
import type { Translations } from "@/i18n/translations";

export type NavLink = { href: string; label: string };

const ANCHOR_KEYS: Array<keyof typeof SITE.anchorIds> = [
  "home",
  "about",
  "menu",
  "gallery",
  "reservation",
  "contact",
];
const LABEL_KEYS: Array<keyof Translations["nav"]> = [
  "home",
  "about",
  "menu",
  "gallery",
  "reservation",
  "contact",
];

/**
 * Liens de la nav desktop (ancres sur la home).
 */
export function navLinksForT(t: Translations): NavLink[] {
  return ANCHOR_KEYS.map((key, i) => ({
    href: `#${SITE.anchorIds[key]}`,
    label: t.nav[LABEL_KEYS[i]] as string,
  }));
}

/**
 * Lien "Menu" full-page (route /menu, pas une ancre) — utilisé par
 * la nav et le dashboard admin pour pointer vers la page complète.
 */
export function menuPageLink(t: Translations): NavLink {
  return { href: "/menu", label: t.nav.menu };
}
