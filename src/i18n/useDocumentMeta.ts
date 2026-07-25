import { useEffect } from "react";
import { useI18n } from "./LanguageContext";
import { CONTACT } from "@/config/site";

/**
 * Synchronise <title>, <html lang>, OG / Twitter meta tags et le JSON-LD
 * avec la langue active. Les balises initiales restent posées en SSR
 * (en français) dans `__root.tsx` ; ce hook les override au mount +
 * à chaque changement de langue pour le contenu utilisateur.
 *
 * Volontairement client-only : on n'a pas besoin de SEO multilingue
 * (hreflang par URL), et l'OG image reste la même pour toutes les
 * locales (le partage social est piloté par l'image, pas le texte).
 */
export function useDocumentMeta() {
  const { locale, t } = useI18n();

  useEffect(() => {
    if (typeof document === "undefined") return;

    // <html lang>
    document.documentElement.lang = locale;

    // <title>
    document.title = t.meta.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.head.querySelector(selector);
      if (el) el.setAttribute("content", content);
    };

    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.ogTitle);
    setMeta('meta[property="og:description"]', t.meta.ogDescription);
    setMeta('meta[property="og:locale"]', t.meta.locale);
    setMeta('meta[name="twitter:title"]', t.meta.twitterTitle);
    setMeta('meta[name="twitter:description"]', t.meta.twitterDescription);

    // JSON-LD : on réécrit le <script type="application/ld+json"> avec
    // les chaînes localisées (nom du resto, adresse, hours, menu…).
    const ldScript = document.head.querySelector<HTMLScriptElement>(
      'script[type="application/ld+json"]',
    );
    if (ldScript) {
      ldScript.text = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Restaurant",
        "@id": "https://restaurant-atmosphere.ci/#restaurant",
        name: t.site.name,
        url: "https://restaurant-atmosphere.ci/",
        image: "https://restaurant-atmosphere.ci/og-image.png",
        logo: "https://restaurant-atmosphere.ci/favicon.svg",
        description: t.site.description,
        servesCuisine: ["Asian-fusion", "Sushi", "Japanese", "Thai", "Chinese"],
        address: {
          "@type": "PostalAddress",
          streetAddress: CONTACT.address.line1,
          addressLocality: t.site.city,
          addressRegion: "Lagunes",
          addressCountry: "CI",
        },
        telephone: CONTACT.phone.replace(/\s/g, ""),
        priceRange: "$$$",
        currenciesAccepted: "XOF",
        paymentAccepted: "Cash, Credit Card, Mobile Money",
        acceptsReservations: "True",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "11:00",
            closes: "23:00",
          },
        ],
        hasMenu: {
          "@type": "Menu",
          url: "https://restaurant-atmosphere.ci/#menu",
          hasMenuSection: t.dishCategories.map((c) => ({
            "@type": "MenuSection",
            name: c.label,
          })),
        },
      });
    }
  }, [locale, t]);
}
