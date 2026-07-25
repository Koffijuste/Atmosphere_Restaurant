import { Download, Loader2, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/LanguageContext";
import { useDownloadMenu } from "./useDownloadMenu";

export function DownloadMenuButton({ className }: { className?: string }) {
  const { t } = useI18n();
  const { download, generating, error, ready } = useDownloadMenu();

  return (
    <Button
      type="button"
      onClick={download}
      disabled={generating || !ready}
      className={className ?? "bg-gold text-primary-foreground hover:bg-gold/90"}
    >
      {generating ? (
        <Loader2 size={16} className="mr-2 animate-spin" aria-hidden="true" />
      ) : (
        <Download size={16} className="mr-2" aria-hidden="true" />
      )}
      {generating ? t.menu.downloadPreparing : t.menu.downloadCta}
      {error ? ` — ${error.slice(0, 60)}` : null}
    </Button>
  );
}

// Bouton inline (petit, sans bordure) — utilisé dans la home sous le menu
export function DownloadMenuInline({ className }: { className?: string }) {
  const { t } = useI18n();
  const { download, generating, error, ready } = useDownloadMenu();
  return (
    <button
      type="button"
      onClick={download}
      disabled={generating || !ready}
      className={
        "inline-flex items-center text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-gold disabled:cursor-not-allowed disabled:opacity-50 " +
        (className ?? "")
      }
    >
      {generating ? (
        <Loader2 size={14} className="mr-1.5 animate-spin" aria-hidden="true" />
      ) : (
        <Download size={14} className="mr-1.5" aria-hidden="true" />
      )}
      {generating ? t.menu.downloadPreparing : t.menu.seeAllDownload}
      {error ? ` — ${error.slice(0, 40)}` : null}
    </button>
  );
}

// Re-export menu page header pill
export function MenuPageHero({ className }: { className?: string }) {
  const { t } = useI18n();
  return (
    <div
      className={
        "inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] uppercase tracking-widest text-gold " +
        (className ?? "")
      }
    >
      <FileText size={12} aria-hidden="true" />
      {t.menu.eyebrow}
    </div>
  );
}
