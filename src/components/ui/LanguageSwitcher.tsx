import { useEffect, useState } from "react";
import { Languages } from "lucide-react";
import { Dropdown } from "@/components/ui/dropdown-menu";
import { useI18n } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

/**
 * Bouton dropdown pour changer la langue (FR / EN / JA).
 * Petit miroir du pattern `useTheme` : on évite le flash SSR en lisant
 * d'abord `DEFAULT_LOCALE`, puis on synchronise avec le context monté.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale, locales, t } = useI18n();
  // Le context retourne toujours DEFAULT_LOCALE au premier render SSR
  // pour éviter un mismatch d'hydratation ; on attend donc le mount avant
  // d'afficher le bon libellé sur le bouton.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  const current = mounted ? (locales.find((l) => l.code === locale) ?? locales[0]) : locales[0];

  return (
    <Dropdown
      ariaLabel={t.nav.languageLabel}
      align="end"
      trigger={
        <span
          className={cn(
            "inline-flex h-9 items-center gap-2 rounded-sm border border-border/60 px-3 text-xs font-medium uppercase tracking-widest text-muted-foreground transition-colors hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold",
            className,
          )}
        >
          <Languages size={14} aria-hidden="true" />
          <span className="hidden sm:inline">{current?.short ?? "FR"}</span>
          <span aria-hidden="true" className="sm:hidden">
            {current?.flag}
          </span>
        </span>
      }
      value={current?.code}
      onChange={(code) => setLocale(code as typeof locale)}
      items={locales.map((l) => ({
        value: l.code,
        label: l.label,
        description: l.short,
        icon: <span aria-hidden="true">{l.flag}</span>,
      }))}
    />
  );
}
