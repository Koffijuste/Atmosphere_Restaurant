import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { NAV_LINKS, SITE } from "@/config/site";
import { useTheme } from "@/hooks/useTheme";

type NavProps = {
  scrolled: boolean;
};

export function Nav({ scrolled }: NavProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, toggle } = useTheme();

  // Évite tout flash d'icône / aria-label incorrect avant que `useTheme`
  // n'ait relu localStorage (le SSR retourne toujours "dark" par défaut).
  useEffect(() => {
    setMounted(true);
  }, []);

  const themeLabel = theme === "dark" ? "Passer en thème clair" : "Passer en thème sombre";

  const themeButton = mounted ? (
    <button
      type="button"
      onClick={toggle}
      aria-label={themeLabel}
      title={themeLabel}
      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border/60 text-muted-foreground transition-colors hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
    >
      {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    </button>
  ) : (
    <span
      aria-hidden="true"
      className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border/60"
    />
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-border" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#accueil" className="flex items-baseline gap-2" aria-label={SITE.name}>
          <span className="text-xl tracking-widest gold-gradient-text">{SITE.shortName}</span>
          <span className="hidden text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:inline">
            Abidjan
          </span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-sm text-muted-foreground transition hover:text-gold"
            >
              {n.label}
            </a>
          ))}
          {themeButton}
          <a href="#reservation" className="btn-primary-sm">
            Réserver
          </a>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          {themeButton}
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border/60 text-foreground transition-colors hover:border-gold hover:text-gold"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-border bg-background/95 lg:hidden"
          >
            <nav className="flex flex-col px-6 py-4" aria-label="Navigation mobile">
              {NAV_LINKS.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="border-b border-border py-3 text-sm text-muted-foreground"
                >
                  {n.label}
                </a>
              ))}
              <a
                href="#reservation"
                onClick={() => setOpen(false)}
                className="btn-primary mt-4 text-center"
              >
                Réserver
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
