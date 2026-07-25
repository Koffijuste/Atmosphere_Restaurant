import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, FileText, Loader2 } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Picture } from "@/components/ui/Picture";
import { Button } from "@/components/ui/button";
import { useT } from "@/i18n/LanguageContext";
import { IMG } from "@/config/images";
import { DISHES as STATIC_DISHES } from "@/data/menu";
import { DownloadMenuInline } from "@/components/menu/DownloadMenuButton";
import {
  categoryLabel,
  dishLocalized,
  type DishRow,
  type MenuCategory,
} from "@/lib/menu-repository";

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

export function MenuSection() {
  const t = useT();
  const { data, isLoading } = useQuery<MenuResponse>({
    queryKey: ["menu", "home"],
    queryFn: fetchMenu,
    staleTime: 60_1000,
  });

  // Source de données : Supabase si OK, sinon fallback sur i18n statique
  // (les 20 plats + catégories déjà traduits FR/EN/JA). Comme ça la home
  // reste fonctionnelle même si la DB Supabase n'est pas encore configurée.
  const sourceCategories: MenuCategory[] = useMemo(() => {
    if (data && data.categories.length > 0 && !data.error) return data.categories;
    return t.dishCategories.map((c, i) => ({
      id: c.id,
      label: c.label,
      labelEn: t.locale === "en" ? c.label : null,
      labelJa: t.locale === "ja" ? c.label : null,
      position: i,
    }));
  }, [data, t.dishCategories, t.locale]);

  const sourceDishes: DishRow[] = useMemo(() => {
    if (data && data.dishes.length > 0 && !data.error) return data.dishes;
    // Fallback : on reconstruit des DishRow depuis i18n.dishes + data/menu.ts
    return t.dishes.map((d, index) => ({
      id: `static-${index}`,
      categoryId: "static", // filtré plus bas via la position
      position: index,
      nameFr: d.name,
      nameEn: t.locale === "en" ? d.name : "",
      nameJa: t.locale === "ja" ? d.name : "",
      descFr: d.desc,
      descEn: t.locale === "en" ? d.desc : "",
      descJa: t.locale === "ja" ? d.desc : "",
      price: d.price,
      imagePath: null,
    }));
  }, [data, t.dishes, t.locale]);

  // Si fallback : on distribue les plats via DISHES (data/menu.ts) par index
  const dishToCategory: Array<{ cat: string; img: string }> = useMemo(() => {
    if (data && data.dishes.length > 0 && !data.error) return [];
    return STATIC_DISHES.map((d) => ({ cat: d.cat, img: d.img }));
  }, [data]);

  const fullDishes: DishRow[] = useMemo(() => {
    if (data && data.dishes.length > 0 && !data.error) return sourceDishes;
    return sourceDishes.map((d, i) => ({
      ...d,
      categoryId: dishToCategory[i]?.cat ?? "entrees",
      imagePath: dishToCategory[i]?.img ?? null,
    }));
  }, [sourceDishes, dishToCategory, data]);

  // Catégorie active : par défaut la première qui a au moins un plat
  const firstWithDishes = useMemo(() => {
    return sourceCategories.find((c) => fullDishes.some((d) => d.categoryId === c.id));
  }, [sourceCategories, fullDishes]);

  const [activeCat, setActiveCat] = useState<string | undefined>(undefined);
  const currentCatId = activeCat ?? firstWithDishes?.id;
  const visibleDishes = useMemo(
    () => fullDishes.filter((d) => d.categoryId === currentCatId),
    [fullDishes, currentCatId],
  );

  return (
    <Section id="menu" eyebrow={t.menu.eyebrow} title={t.menu.title}>
      {isLoading && (
        <div className="flex items-center justify-center gap-2 py-12 text-muted-foreground">
          <Loader2 size={18} className="animate-spin" aria-hidden="true" />
          {t.common.loading}
        </div>
      )}

      <div
        className="mb-10 flex flex-wrap justify-center gap-2"
        role="tablist"
        aria-label={t.menu.tablistAria}
      >
        {sourceCategories.map((c) => {
          const count = fullDishes.filter((d) => d.categoryId === c.id).length;
          if (count === 0) return null;
          const selected = currentCatId === c.id;
          return (
            <button
              key={c.id}
              role="tab"
              aria-selected={selected}
              aria-controls={`panel-${c.id}`}
              id={`tab-${c.id}`}
              onClick={() => setActiveCat(c.id)}
              className={`rounded-full border px-5 py-2 text-sm uppercase tracking-wider transition ${
                selected
                  ? "border-gold bg-gold text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-gold hover:text-foreground"
              }`}
            >
              {categoryLabel(c, t.locale)}
              <span className="ml-2 text-[10px] opacity-70">· {count}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentCatId}
          id={`panel-${currentCatId}`}
          role="tabpanel"
          aria-labelledby={currentCatId ? `tab-${currentCatId}` : undefined}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleDishes.map((d, i) => {
            const { name, desc } = dishLocalized(d, t.locale);
            return (
              <article
                key={d.id ?? `${d.categoryId}-${i}`}
                className="group overflow-hidden rounded-sm border border-border bg-card transition hover:border-gold"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Picture
                    fallbackSrc={d.imagePath ?? IMG.dishes.sushi}
                    alt={`${name} — ${t.site.name} ${t.site.city}`}
                    width={1024}
                    height={768}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-xl">{name}</h3>
                    <span className="whitespace-nowrap text-gold">{d.price}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
                </div>
              </article>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Footer CTA : voir tout + lien download */}
      <div className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button
          asChild
          variant="outline"
          className="border-gold/40 text-foreground hover:border-gold hover:bg-gold/5"
        >
          <a href="/menu#carte" className="inline-flex items-center" aria-label={t.menu.seeAllAria}>
            <FileText size={16} className="mr-2" aria-hidden="true" />
            {t.menu.seeAll}
            <ArrowRight size={14} className="ml-2" aria-hidden="true" />
          </a>
        </Button>
        <DownloadMenuInline />
      </div>
    </Section>
  );
}
