import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DISHES, MENU_CATEGORIES } from "@/data/menu";
import { Section } from "@/components/ui/Section";

export function MenuSection() {
  const [activeCat, setActiveCat] = useState(MENU_CATEGORIES[0]!.id);
  const dishes = DISHES.filter((d) => d.cat === activeCat);

  return (
    <Section id="menu" eyebrow="La carte" title="Notre menu">
      <div
        className="mb-10 flex flex-wrap justify-center gap-2"
        role="tablist"
        aria-label="Catégories du menu"
      >
        {MENU_CATEGORIES.map((c) => {
          const selected = activeCat === c.id;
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
              {c.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCat}
          id={`panel-${activeCat}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeCat}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {dishes.map((d) => (
            <article
              key={d.name}
              className="group overflow-hidden rounded-sm border border-border bg-card transition hover:border-gold"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={d.img}
                  alt={d.name}
                  loading="lazy"
                  decoding="async"
                  width={1024}
                  height={768}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl">{d.name}</h3>
                  <span className="whitespace-nowrap text-gold">{d.price}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{d.desc}</p>
              </div>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}
