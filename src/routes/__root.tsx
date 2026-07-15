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

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold gold-gradient-text">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page introuvable</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Cette page n'existe pas ou a été déplacée.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Retour à l'accueil
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Une erreur est survenue
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Merci de rafraîchir la page ou de revenir à l'accueil.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Réessayer
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Accueil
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
      { title: "Restaurant Atmosphere Abidjan — Cuisine fusion asiatique gastronomique" },
      {
        name: "description",
        content:
          "Restaurant Atmosphere à Abidjan, Boulevard de Marseille. Cuisine fusion asiatique raffinée, sushis, grillades, cocktails. Réservez votre table dans un cadre élégant.",
      },
      { name: "author", content: "Restaurant Atmosphere Abidjan" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Restaurant Atmosphere Abidjan — Cuisine fusion asiatique" },
      {
        property: "og:description",
        content:
          "Une expérience culinaire d'exception à Abidjan. Cuisine fusion asiatique, ambiance lounge haut de gamme.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Restaurant Atmosphere" },
      { property: "og:url", content: "https://restaurant-atmosphere.ci/" },
      { property: "og:image", content: "https://restaurant-atmosphere.ci/og-image.svg" },
      { property: "og:locale", content: "fr_CI" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Restaurant Atmosphere Abidjan" },
      {
        name: "twitter:description",
        content: "Cuisine fusion asiatique gastronomique au cœur d'Abidjan.",
      },
      { name: "twitter:image", content: "https://restaurant-atmosphere.ci/og-image.svg" },
      { name: "theme-color", content: "#0a0a0a" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/favicon.svg" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "canonical", href: "https://restaurant-atmosphere.ci/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap",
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
          image: "https://restaurant-atmosphere.ci/og-image.svg",
          logo: "https://restaurant-atmosphere.ci/favicon.svg",
          servesCuisine: ["Cuisine fusion asiatique", "Sushis", "Japonaise", "Thaïlandaise"],
          address: {
            "@type": "PostalAddress",
            streetAddress: "Boulevard de Marseille",
            addressLocality: "Abidjan",
            addressRegion: "Lagunes",
            addressCountry: "CI",
          },
          telephone: "+22507571010060",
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
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.5",
            reviewCount: "273",
            bestRating: "5",
            worstRating: "1",
          },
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
      <Outlet />
    </QueryClientProvider>
  );
}
