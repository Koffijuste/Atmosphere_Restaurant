import { useEffect, useMemo, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { useT } from "@/i18n/LanguageContext";
import { navLinksForT } from "@/lib/nav-links";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

type NavProps = {
  scrolled: boolean;
};

export function Nav({ scrolled }: NavProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, toggle } = useTheme();
  const t = useT();

  const navLinks = useMemo(() => navLinksForT(t), [t]);
  const sectionIds = useMemo(() => navLinks.map((n) => n.href.slice(1)), [navLinks]);
  const activeSection = useScrollSpy(sectionIds);

  useEffect(() => {
    setMounted(true);
  }, []);

  const themeLabel = theme === "dark" ? t.nav.themeLight : t.nav.themeDark;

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
        <a href={`#${"accueil"}`} className="flex items-baseline gap-2" aria-label={t.site.name}>
          <span className="text-xl tracking-widest gold-gradient-text">{t.site.shortName}</span>
          <span className="hidden text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:inline">
            {t.site.city}
          </span>
        </a>
        <nav className="hidden items-center gap-8 lg:flex" aria-label={t.nav.main}>
          {navLinks.map((n) => {
            const sectionId = n.href.slice(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={n.href}
                href={n.href}
                aria-current={isActive ? "location" : undefined}
                className={`text-sm transition ${
                  isActive ? "text-gold" : "text-muted-foreground hover:text-gold"
                }`}
              >
                {n.label}
              </a>
            );
          })}
          <LanguageSwitcher />
          {themeButton}
          <a href="#reservation" className="btn-primary-sm">
            {t.nav.book}
          </a>
        </nav>
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher className="h-9 w-9 px-0 [&_span]:hidden" />
          {themeButton}
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border/60 text-foreground transition-colors hover:border-gold hover:text-gold"
            onClick={() => setOpen(!open)}
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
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
            <nav className="flex flex-col px-6 py-4" aria-label={t.nav.mobile}>
              {navLinks.map((n) => {
                const sectionId = n.href.slice(1);
                const isActive = activeSection === sectionId;
                return (
                  <a
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "location" : undefined}
                    className={`border-b border-border py-3 text-sm transition ${
                      isActive ? "text-gold" : "text-muted-foreground"
                    }`}
                  >
                    {n.label}
                  </a>
                );
              })}
              <a
                href="#reservation"
                onClick={() => setOpen(false)}
                className="btn-primary mt-4 text-center"
              >
                {t.nav.book}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
