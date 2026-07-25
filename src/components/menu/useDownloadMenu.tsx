/**
 * Hook pour télécharger le PDF du menu en lazy.
 * Utilisable depuis n'importe quel composant sans UI imposée.
 */
import { useCallback, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useI18n } from "@/i18n/LanguageContext";
import type { DishRow, MenuCategory } from "@/lib/menu-repository";

type MenuResponse = {
  categories: MenuCategory[];
  dishes: DishRow[];
  error: string | null;
};

const FILE_NAMES: Record<string, string> = {
  fr: "atmosphere-menu-fr.pdf",
  en: "atmosphere-menu-en.pdf",
  ja: "atmosphere-menu-ja.pdf",
};

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.style.display = "none";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function useDownloadMenu() {
  const { locale, t } = useI18n();
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { data, isLoading: dataLoading } = useQuery<MenuResponse>({
    queryKey: ["menu", "pdf"],
    queryFn: async () => {
      const res = await fetch("/api/menu");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    },
    staleTime: 5 * 60 * 1000,
  });

  const download = useCallback(async () => {
    if (!data || dataLoading) return;
    setGenerating(true);
    setError(null);
    try {
      const [{ pdf }, { MenuPDF }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("./MenuPDF"),
      ]);

      const doc = (
        <MenuPDF
          categories={data.categories}
          dishes={data.dishes}
          locale={locale}
          siteName={t.site.name}
          tagline={t.site.tagline}
          addressLine1={t.site.address.line1}
          addressLine2={t.site.address.line2}
          phone="+225 07 57 10 10 06"
          hours={t.site.hours.label}
          year={new Date().getFullYear()}
        />
      );
      const blob = await pdf(doc).toBlob();
      downloadBlob(blob, FILE_NAMES[locale] ?? "atmosphere-menu.pdf");
    } catch (e) {
      console.error("[download menu]", e);
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setGenerating(false);
    }
  }, [data, dataLoading, locale, t]);

  return { download, generating, error, ready: !!data && !dataLoading };
}
