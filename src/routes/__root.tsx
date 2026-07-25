import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { LanguageProvider, useI18n } from "@/i18n/LanguageContext";
import { useDocumentMeta } from "@/i18n/useDocumentMeta";
import { CONTACT } from "@/config/site";

function NotFoundComponent() {
  return (
    <LanguageProvider>
      <I18nMetaSync />
      <NotFoundInner />
    </LanguageProvider>
  );
}

function NotFoundInner() {
  const { t } = useI18n();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold gold-gradient-text">{t.notFound.code}</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{t.notFound.title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t.notFound.desc}</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.notFound.cta}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <LanguageProvider>
      <ErrorInner error={error} reset={reset} />
    </LanguageProvider>
  );
}

function ErrorInner({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const { t } = useI18n();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">{t.error.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t.error.desc}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.error.retry}
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {t.error.home}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: "Restaurant Atmosphere Abidjan — Cuisine fusion asiatique gastronomique",
      },
      {
        name: "description",
        content:
          "Restaurant Atmosphere à Abidjan, Boulevard de Marseille. Cuisine fusion asiatique raffinée, sushis, grillades, cocktails. Réservez votre table dans un cadre élégant.",
      },
      { name: "author", content: "Restaurant Atmosphere Abidjan" },
      { name: "robots", content: "index, follow" },
      {
        property: "og:title",
        content: "Restaurant Atmosphere Abidjan — Cuisine fusion asiatique",
      },
      {
        property: "og:description",
        content:
          "Une expérience culinaire d'exception à Abidjan. Cuisine fusion asiatique, ambiance lounge haut de gamme.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Restaurant Atmosphere" },
      { property: "og:url", content: "https://restaurant-atmosphere.ci/" },
      { property: "og:image", content: "https://restaurant-atmosphere.ci/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Restaurant Atmosphere Abidjan — Cuisine fusion asiatique gastronomique",
      },
      { property: "og:locale", content: "fr_CI" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Restaurant Atmosphere Abidjan" },
      {
        name: "twitter:description",
        content: "Cuisine fusion asiatique gastronomique au cœur d'Abidjan.",
      },
      { name: "twitter:image", content: "https://restaurant-atmosphere.ci/og-image.png" },
      { name: "theme-color", content: "#0a0a0a" },
      { name: "google-site-verification", content: "REPLACE_WITH_YOUR_VERIFICATION_CODE" },
      { property: "og:locale:alternate", content: "fr_CI" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/favicon.svg" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "canonical", href: "https://restaurant-atmosphere.ci/" },
      {
        rel: "preload",
        href: "/fonts/inter-400.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/cormorant-garamond-600.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
    ],
    scripts: [
      {
        children: `(function(){try{var t=localStorage.getItem("atmosphere-theme");if(t==="light"||t==="dark"){document.documentElement.classList.add(t)}else{document.documentElement.classList.add("dark")}document.documentElement.style.colorScheme=document.documentElement.classList.contains("light")?"light":"dark"}catch(e){document.documentElement.classList.add("dark")}})()`,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          "@id": "https://restaurant-atmosphere.ci/#restaurant",
          name: "Restaurant Atmosphere Abidjan",
          url: "https://restaurant-atmosphere.ci/",
          image: "https://restaurant-atmosphere.ci/og-image.png",
          logo: "https://restaurant-atmosphere.ci/favicon.svg",
          servesCuisine: ["Cuisine fusion asiatique", "Sushis", "Japonaise", "Thaïlandaise"],
          address: {
            "@type": "PostalAddress",
            streetAddress: CONTACT.address.line1,
            addressLocality: "Abidjan",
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
            hasMenuSection: [
              { "@type": "MenuSection", name: "Entrées" },
              { "@type": "MenuSection", name: "Sushis" },
              { "@type": "MenuSection", name: "Plats" },
              { "@type": "MenuSection", name: "Risottos" },
              { "@type": "MenuSection", name: "Grillades" },
              { "@type": "MenuSection", name: "Desserts" },
              { "@type": "MenuSection", name: "Cocktails" },
              { "@type": "MenuSection", name: "Boissons" },
            ],
          },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <I18nMetaSync />
        <Outlet />
        <Toaster />
      </LanguageProvider>
    </QueryClientProvider>
  );
}

/**
 * Synchronise <title>, <html lang>, meta tags et JSON-LD avec la
 * locale active. Doit être rendu À L'INTÉRIEUR de <LanguageProvider>
 * pour pouvoir lire le contexte i18n.
 */
function I18nMetaSync() {
  useDocumentMeta();
  return null;
}
