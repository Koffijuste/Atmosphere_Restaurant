/**
 * Repository des réservations — backend Supabase Postgres.
 *
 * Garde la **même interface publique** que l'ancien store en mémoire
 * (`list / get / create / update / delete / subscribe`) pour qu'on
 * puisse swap sans toucher aux routes API ni au dashboard admin.
 *
 * Le subscribe() ouvre un canal Realtime Supabase (`postgres_changes`)
 * et le convertit en notre `ReservationEvent` interne.
 *
 * NOTE : on préfixe la table par `atmosphere_` pour cohabiter avec
 * les tables du projet Villa Di Sorrento sur la même instance
 * Supabase (`rhacrknagjigthdjpkud`).
 */
import { getSupabase } from "./supabase-server";

const TABLE = "atmosphere_reservations";

export type ReservationStatus = "new" | "confirmed" | "cancelled";

export type Reservation = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  guests: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM:SS (Supabase time → on garde HH:MM côté UI)
  comment: string | null;
  locale: string;
  status: ReservationStatus;
  createdAt: string; // ISO
};

export type ReservationEvent =
  | { type: "created"; reservation: Reservation }
  | { type: "updated"; reservation: Reservation }
  | { type: "deleted"; id: string };

type Row = {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  email: string | null;
  guests: number;
  date: string;
  time: string;
  comment: string | null;
  locale: string;
  status: ReservationStatus;
};

function rowToReservation(r: Row): Reservation {
  return {
    id: r.id,
    createdAt: r.created_at,
    name: r.name,
    phone: r.phone,
    email: r.email,
    guests: r.guests,
    date: r.date,
    time: r.time.slice(0, 5), // HH:MM
    comment: r.comment,
    locale: r.locale,
    status: r.status,
  };
}

export async function listReservations(): Promise<Reservation[]> {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map(rowToReservation);
}

export async function createReservation(
  input: Omit<Reservation, "id" | "status" | "createdAt">,
): Promise<Reservation> {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .insert({
      name: input.name,
      phone: input.phone,
      email: input.email,
      guests: input.guests,
      date: input.date,
      time: input.time.length === 5 ? `${input.time}:00` : input.time,
      comment: input.comment,
      locale: input.locale,
      status: "new",
    })
    .select("*")
    .single();
  if (error) throw error;
  return rowToReservation(data as Row);
}

export async function updateReservation(
  id: string,
  patch: Partial<Pick<Reservation, "status">>,
): Promise<Reservation | null> {
  const { data, error } = await getSupabase()
    .from(TABLE)
    .update(patch)
    .eq("id", id)
    .select("*")
    .maybeSingle();
  if (error) throw error;
  return data ? rowToReservation(data as Row) : null;
}

export async function deleteReservation(id: string): Promise<boolean> {
  const { error, count } = await getSupabase().from(TABLE).delete({ count: "exact" }).eq("id", id);
  if (error) throw error;
  return (count ?? 0) > 0;
}

/**
 * Ouvre un canal Realtime et broadcast chaque changement sous forme
 * de `ReservationEvent`. Retourne une fonction d'unsub propre.
 *
 * Côté worker Cloudflare, Realtime utilise WebSocket — le SDK gère
 * automatiquement le transport. Si jamais tu veux le désactiver en
 * environnement non-WebSocket, on pourra plus tard fallback sur
 * du polling (`select *` toutes les N secondes).
 */
export function subscribeReservations(handler: (event: ReservationEvent) => void): () => void {
  const channel = getSupabase()
    .channel("atmosphere-reservations-feed")
    .on("postgres_changes", { event: "*", schema: "public", table: TABLE }, (payload) => {
      try {
        if (payload.eventType === "INSERT") {
          handler({ type: "created", reservation: rowToReservation(payload.new as Row) });
        } else if (payload.eventType === "UPDATE") {
          handler({ type: "updated", reservation: rowToReservation(payload.new as Row) });
        } else if (payload.eventType === "DELETE") {
          const old = payload.old as { id?: string };
          if (old.id) handler({ type: "deleted", id: old.id });
        }
      } catch (err) {
        console.error("[reservations] realtime handler error", err);
      }
    })
    .subscribe();

  return () => {
    void getSupabase().removeChannel(channel);
  };
}
