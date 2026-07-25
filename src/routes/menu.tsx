import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2, Utensils } from "lucide-react";
import { useT } from "@/i18n/LanguageContext";
import { Section } from "@/components/ui/Section";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { DownloadMenuButton, MenuPageHero } from "@/components/menu/DownloadMenuButton";
import {
  categoryLabel,
  dishLocalized,
  type DishRow,
  type MenuCategory,
} from "@/lib/menu-repository";
import { CONTACT } from "@/config/site";
import { IMG } from "@/config/images";
import { DISHES as STATIC_DISHES } from "@/data/menu";

type MenuResponse = {
  categories: MenuCategory[];
  dishes: DishRow[];
  error: string | null;
};

async function fetchMenu(): Promise<MenuResponse> {
  const res = await fetch("/api/menu");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export const Route = createFileRoute("/menu")({
  component: MenuPage,
});

function MenuPage() {
  const t = useT();
  const { data, isLoading } = useQuery<MenuResponse>({
    queryKey: ["menu", "page"],
    queryFn: fetchMenu,
    staleTime: 60_1000,
  });

  // Fallback : si Supabase n'est pas encore setup, on reconstitue le menu
  // depuis les données statiques i18n + data/menu.ts. Comme ça la page
  // reste utilisable même si le SQL n'a pas été exécuté.
  const fallbackCategories: MenuCategory[] = useMemo(
    () =>
      t.dishCategories.map((c, i) => ({
        id: c.id,
        label: c.label,
        labelEn: t.locale === "en" ? c.label : null,
        labelJa: t.locale === "ja" ? c.label : null,
        position: i,
      })),
    [t.dishCategories, t.locale],
  );

  const fallbackDishes: DishRow[] = useMemo(
    () =>
      t.dishes.map((d, i) => ({
        id: `static-${i}`,
        categoryId: STATIC_DISHES[i]?.cat ?? "entrees",
        position: i,
        nameFr: d.name,
        nameEn: t.locale === "en" ? d.name : "",
        nameJa: t.locale === "ja" ? d.name : "",
        descFr: d.desc,
        descEn: t.locale === "en" ? d.desc : "",
        descJa: t.locale === "ja" ? d.desc : "",
        price: d.price,
        imagePath: STATIC_DISHES[i]?.img ?? null,
      })),
    [t.dishes, t.locale],
  );

  const usingFallback = !!data?.error || (data && data.categories.length === 0);
  const categories = usingFallback ? fallbackCategories : (data?.categories ?? []);
  const dishes = usingFallback ? fallbackDishes : (data?.dishes ?? []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground hover:text-gold"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            {t.nav.home}
          </Link>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      {/* ============ HERO ============ */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <Picture
            fallbackSrc={IMG.gallery.dining}
            alt={`Salle du ${t.site.name}`}
            width={1920}
            height={1080}
            sizes="100vw"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
        </div>
        <div className="relative mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center md:py-32">
          <MenuPageHero className="mb-6" />
          <h1 className="font-light text-5xl md:text-7xl">{t.menu.title}</h1>
          <p className="mt-4 max-w-xl text-sm uppercase tracking-widest text-gold">
            {t.site.tagline}
          </p>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground">
            {localeDescription(t.locale)}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <DownloadMenuButton />
            <a href="#reservation" className="btn-ghost">
              <Utensils size={16} className="mr-2" aria-hidden="true" />
              {t.nav.reservation}
            </a>
          </div>
        </div>
      </section>

      {/* ============ CONTENU ============ */}
      <Section id="carte" eyebrow="— ATMOSPHERE —" title={t.menu.title}>
        {isLoading && (
          <div className="flex items-center justify-center gap-2 py-12 text-muted-foreground">
            <Loader2 size={18} className="animate-spin" aria-hidden="true" />
            {t.common.loading}
          </div>
        )}

        {data?.error && (
          <div className="rounded-sm border border-amber-500/30 bg-amber-500/5 p-5 text-sm text-amber-200/80">
            <p className="mb-1 font-semibold text-amber-300">{t.common.menuUnavailable}</p>
            <p>
              {t.common.menuUnavailableDesc}{" "}
              <code className="rounded bg-amber-500/10 px-1 py-0.5 text-xs">
                docs/menu-schema.sql
              </code>
              .
            </p>
          </div>
        )}

        {data && (
          <div className="space-y-20">
            {categories.map((cat) => {
              const catDishes = dishes.filter((d) => d.categoryId === cat.id);
              if (catDishes.length === 0) return null;
              return (
                <Reveal key={cat.id}>
                  <div>
                    <div className="mb-10 text-center">
                      <p className="mb-2 text-[10px] uppercase tracking-[0.4em] text-gold">
                        — {t.menu.eyebrow} —
                      </p>
                      <h3 className="font-light text-3xl md:text-4xl">
                        {categoryLabel(cat, t.locale)}
                      </h3>
                      <span className="mt-3 inline-block gold-divider" />
                    </div>
                    <ul className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
                      {catDishes.map((d) => {
                        const { name, desc } = dishLocalized(d, t.locale);
                        return (
                          <motion.li
                            key={d.id}
                            whileHover={{ y: -2 }}
                            className="group overflow-hidden rounded-sm border border-border bg-card transition hover:border-gold/50"
                          >
                            <div className="relative aspect-[4/3] overflow-hidden">
                              <Picture
                                fallbackSrc={d.imagePath ?? IMG.dishes.sushi}
                                alt={`${name} — ${t.site.name}`}
                                width={1024}
                                height={768}
                                sizes="(min-width: 640px) 50vw, 100vw"
                                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                              />
                            </div>
                            <div className="p-5">
                              <div className="flex items-baseline justify-between gap-3">
                                <h4 className="font-serif text-lg font-semibold">{name}</h4>
                                <span className="whitespace-nowrap text-sm tracking-wider text-gold">
                                  {d.price}
                                </span>
                              </div>
                              <p className="mt-2 text-sm italic text-muted-foreground">{desc}</p>
                            </div>
                          </motion.li>
                        );
                      })}
                    </ul>
                  </div>
                </Reveal>
              );
            })}

            {/* CTA bas de page */}
            <Reveal>
              <div
                id="download"
                className="mx-auto max-w-2xl scroll-mt-24 rounded-sm border border-gold/20 bg-gradient-to-b from-gold/5 to-transparent p-8 text-center"
              >
                <p className="text-xs uppercase tracking-widest text-gold">
                  {t.menu.downloadTitle}
                </p>
                <h3 className="mt-3 text-2xl font-light">{t.menu.downloadSubtitle}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{t.menu.downloadDesc}</p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <DownloadMenuButton />
                  <a href={`tel:${CONTACT.phone.replace(/\s/g, "")}`} className="btn-ghost">
                    {t.reservation.direct} {CONTACT.phone}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        )}
      </Section>
    </div>
  );
}

function localeDescription(locale: string): string {
  if (locale === "en")
    return "Discover our full selection of Asian-fusion creations. Download the menu to keep our signatures at hand, or reserve your table.";
  if (locale === "ja")
    return "アジアンフュージョンの全メニューをご紹介します。ダウンロードして、お気に入りの一皿をいつでもチェック。";
  return "Découvrez l'intégralité de notre carte fusion asiatique. Téléchargez le menu pour garder nos signatures à portée de main, ou réservez votre table.";
}
