import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { Lock } from "lucide-react";
import { toast } from "sonner";
import { useT } from "@/i18n/LanguageContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Reveal } from "@/components/ui/Reveal";

export const Route = createFileRoute("/admin/login")({
  component: AdminLogin,
});

function AdminLogin() {
  const t = useT();
  const navigate = useNavigate();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setError(t.admin.error);
        return;
      }
      toast.success(t.admin.dashboard);
      router.invalidate();
      await navigate({ to: "/admin/dashboard" });
    } catch {
      setError(t.admin.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div className="absolute right-6 top-6">
        <LanguageSwitcher />
      </div>
      <div className="flex min-h-screen items-center justify-center px-6">
        <Reveal>
          <div className="w-full max-w-sm rounded-sm border border-border bg-card p-8 shadow-[var(--shadow-gold)]">
            <div className="mb-6 flex flex-col items-center text-center">
              <span className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                <Lock size={20} aria-hidden="true" />
              </span>
              <h1 className="text-xl">{t.admin.loginTitle}</h1>
              <p className="mt-1 text-xs text-muted-foreground">{t.admin.loginSubtitle}</p>
            </div>
            <form onSubmit={onSubmit} className="space-y-3" noValidate>
              <div>
                <label htmlFor="admin-pwd" className="sr-only">
                  {t.admin.password}
                </label>
                <Input
                  id="admin-pwd"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.admin.password}
                  autoComplete="current-password"
                  required
                  className="h-11"
                />
              </div>
              {error && (
                <p className="text-xs text-rose-300" role="alert">
                  {error}
                </p>
              )}
              <Button
                type="submit"
                disabled={loading || password.length === 0}
                className="w-full justify-center bg-gold text-primary-foreground hover:bg-gold/90"
              >
                {loading ? "…" : t.admin.submit}
              </Button>
            </form>
            <div className="mt-6 text-center text-xs">
              <Link to="/" className="text-muted-foreground hover:text-gold">
                ← {t.admin.backToSite}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
