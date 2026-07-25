import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2,
  LogOut,
  RefreshCcw,
  Trash2,
  XCircle,
  BellRing,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import { useT } from "@/i18n/LanguageContext";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import type { Reservation, ReservationStatus } from "@/lib/reservations-repository";

type ReservationsResponse = Reservation[];

async function fetchReservations(): Promise<ReservationsResponse> {
  const res = await fetch("/api/reservations", { credentials: "include" });
  if (res.status === 401) throw new Error("unauthorized");
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export const Route = createFileRoute("/admin/dashboard")({
  component: AdminDashboard,
});

function AdminDashboard() {
  const t = useT();
  const router = useRouter();
  const queryClient = useQueryClient();

  // Auth check rapide au mount — redirige vers /admin/login si pas connecté.
  const [authChecked, setAuthChecked] = useState(false);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/admin/login", { credentials: "include" });
        const data = (await res.json()) as { authenticated?: boolean };
        if (cancelled) return;
        if (!data.authenticated) {
          router.navigate({ to: "/admin/login" });
          return;
        }
        setAuthChecked(true);
      } catch {
        router.navigate({ to: "/admin/login" });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  const { data, error, isLoading, refetch } = useQuery<ReservationsResponse>({
    queryKey: ["reservations"],
    queryFn: fetchReservations,
    enabled: authChecked,
    refetchOnWindowFocus: true,
  });

  // SSE temps réel
  const [liveConnected, setLiveConnected] = useState(false);
  useEffect(() => {
    if (!authChecked) return;
    const es = new EventSource("/api/reservations/stream", { withCredentials: true });
    es.addEventListener("open", () => setLiveConnected(true));
    es.addEventListener("error", () => setLiveConnected(false));
    es.addEventListener("snapshot", (e) => {
      try {
        const payload = JSON.parse((e as MessageEvent).data) as {
          type: "snapshot";
          reservations: Reservation[];
        };
        queryClient.setQueryData<ReservationsResponse>(["reservations"], payload.reservations);
      } catch {
        // noop
      }
    });
    es.addEventListener("reservation", (e) => {
      try {
        const event = JSON.parse((e as MessageEvent).data) as
          | { type: "created"; reservation: Reservation }
          | { type: "updated"; reservation: Reservation }
          | { type: "deleted"; id: string };
        queryClient.setQueryData<ReservationsResponse>(["reservations"], (prev) => {
          const list = prev ?? [];
          if (event.type === "created") return [event.reservation, ...list];
          if (event.type === "updated")
            return list.map((r) => (r.id === event.reservation.id ? event.reservation : r));
          return list.filter((r) => r.id !== event.id);
        });
        if (event.type === "created") {
          toast.success(`🔔 ${event.reservation.name} · ${event.reservation.guests} pers.`, {
            description: `${event.reservation.date} à ${event.reservation.time}`,
            duration: 6000,
          });
          // Petit jingle visuel + son court si supporté
          try {
            if (typeof window !== "undefined" && "Notification" in window) {
              if (Notification.permission === "granted") {
                new Notification("Nouvelle réservation", {
                  body: `${event.reservation.name} · ${event.reservation.guests} pers. · ${event.reservation.date} ${event.reservation.time}`,
                });
              }
            }
          } catch {
            // notifications non disponibles
          }
          try {
            const audio = new Audio(
              "data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=",
            );
            void audio.play().catch(() => undefined);
          } catch {
            // noop
          }
        }
      } catch {
        // noop
      }
    });
    return () => {
      es.close();
      setLiveConnected(false);
    };
  }, [authChecked, queryClient]);

  // Demande la permission notif au premier render authentifié
  useEffect(() => {
    if (!authChecked) return;
    if (typeof window === "undefined") return;
    if (!("Notification" in window)) return;
    if (Notification.permission === "default") {
      Notification.requestPermission().catch(() => undefined);
    }
  }, [authChecked]);

  const updateStatus = useCallback(
    async (id: string, status: ReservationStatus) => {
      try {
        const res = await fetch(`/api/reservations/${id}`, {
          method: "PATCH",
          headers: { "content-type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ status }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } catch (err) {
        toast.error("Erreur réseau");
        await refetch();
        throw err;
      }
    },
    [refetch],
  );

  const deleteReservation = useCallback(
    async (id: string) => {
      try {
        const res = await fetch(`/api/reservations/${id}`, {
          method: "DELETE",
          credentials: "include",
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      } catch {
        toast.error("Erreur réseau");
        await refetch();
      }
    },
    [refetch],
  );

  const onLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST", credentials: "include" });
    } catch {
      // noop
    }
    router.navigate({ to: "/admin/login" });
  };

  const reservations = useMemo(() => data ?? [], [data]);
  const stats = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return {
      new: reservations.filter((r) => r.status === "new").length,
      confirmed: reservations.filter((r) => r.status === "confirmed").length,
      cancelled: reservations.filter((r) => r.status === "cancelled").length,
      total: reservations.length,
      today: reservations.filter((r) => r.date === today).length,
    };
  }, [reservations]);

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        …
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-muted-foreground hover:text-gold"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              {t.admin.backToSite}
            </Link>
            <span className="hidden h-4 w-px bg-border sm:inline" aria-hidden="true" />
            <Link
              to="/admin/menu"
              className="text-xs uppercase tracking-widest text-muted-foreground hover:text-gold"
            >
              Menu
            </Link>
            <h1 className="text-lg tracking-widest gold-gradient-text">{t.admin.dashboard}</h1>
            <Badge
              variant={liveConnected ? "success" : "danger"}
              className="ml-1"
              title={liveConnected ? t.admin.liveTag : t.admin.offTag}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  liveConnected ? "bg-emerald-400 animate-pulse" : "bg-rose-400"
                }`}
                aria-hidden="true"
              />
              {liveConnected ? t.admin.liveTag : t.admin.offTag}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              className="h-9"
              aria-label="Refresh"
            >
              <RefreshCcw size={14} aria-hidden="true" />
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={onLogout} className="h-9">
              <LogOut size={14} className="mr-1" aria-hidden="true" />
              {t.admin.logout}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <Reveal>
          <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-5">
            <StatCard label={t.admin.newReservations} value={stats.new} variant="gold" />
            <StatCard label={t.admin.confirmed} value={stats.confirmed} variant="success" />
            <StatCard label={t.admin.cancelled} value={stats.cancelled} variant="danger" />
            <StatCard label={t.admin.today} value={stats.today} variant="gold" />
            <StatCard label={t.admin.total} value={stats.total} variant="default" />
          </div>
        </Reveal>

        {isLoading && <p className="text-sm text-muted-foreground">…</p>}
        {error && (
          <p className="rounded-sm border border-rose-500/30 bg-rose-500/5 px-3 py-2 text-sm text-rose-300">
            {String((error as Error).message)}
          </p>
        )}

        {!isLoading && reservations.length === 0 ? (
          <div className="rounded-sm border border-dashed border-border bg-card/50 p-16 text-center">
            <BellRing className="mx-auto mb-3 text-gold" size={28} aria-hidden="true" />
            <p className="text-sm text-muted-foreground">{t.admin.noReservations}</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {reservations.map((r) => (
              <li
                key={r.id}
                className="rounded-sm border border-border bg-card p-5 transition hover:border-gold/40"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-medium">{r.name}</h3>
                      <StatusBadge status={r.status} />
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {r.guests} pers. · {r.date} · {r.time}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      <a href={`tel:${r.phone}`} className="hover:text-gold">
                        {r.phone}
                      </a>
                      {r.email ? (
                        <>
                          {" · "}
                          <a href={`mailto:${r.email}`} className="hover:text-gold">
                            {r.email}
                          </a>
                        </>
                      ) : null}
                    </p>
                    {r.comment ? (
                      <p className="mt-2 rounded-sm border border-border bg-background/40 px-3 py-2 text-xs italic text-muted-foreground">
                        “{r.comment}”
                      </p>
                    ) : null}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {r.status !== "confirmed" && (
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => updateStatus(r.id, "confirmed")}
                        className="bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                      >
                        <CheckCircle2 size={14} className="mr-1" aria-hidden="true" />
                        {t.admin.confirm}
                      </Button>
                    )}
                    {r.status !== "cancelled" && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => updateStatus(r.id, "cancelled")}
                      >
                        <XCircle size={14} className="mr-1" aria-hidden="true" />
                        {t.admin.cancel}
                      </Button>
                    )}
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => deleteReservation(r.id)}
                      className="border-rose-500/40 text-rose-300 hover:bg-rose-500/10"
                    >
                      <Trash2 size={14} aria-hidden="true" />
                      <span className="sr-only">{t.admin.delete}</span>
                    </Button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

function StatCard({
  label,
  value,
  variant,
}: {
  label: string;
  value: number;
  variant: "gold" | "success" | "danger" | "default";
}) {
  return (
    <div className="rounded-sm border border-border bg-card p-4">
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-light">
        <Badge variant={variant} className="text-base">
          {value}
        </Badge>
      </p>
    </div>
  );
}

function StatusBadge({ status }: { status: ReservationStatus }) {
  const t = useT();
  if (status === "confirmed") return <Badge variant="success">{t.admin.confirmed}</Badge>;
  if (status === "cancelled") return <Badge variant="danger">{t.admin.cancelled}</Badge>;
  return <Badge variant="gold">{t.admin.newReservations}</Badge>;
}
