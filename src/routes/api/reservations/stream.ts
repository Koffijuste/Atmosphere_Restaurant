/**
 * Flux temps réel des réservations.
 *
 * Stratégie : on garde l'API SSE (compatible EventSource côté client)
 * mais on l'alimente via le canal Realtime Supabase plutôt que par
 * un EventEmitter en mémoire. Avantages :
 *  - Survit aux redémarrages du worker.
 *  - Une seule source de vérité (Postgres).
 *  - Le client SSE continue d'avoir une API simple, pas de WebSocket
 *    à gérer côté React.
 */
import { createFileRoute } from "@tanstack/react-router";
import { SESSION_COOKIE, isValidSessionCookie } from "@/lib/admin-auth";
import { listReservations, subscribeReservations } from "@/lib/reservations-repository";

export const Route = createFileRoute("/api/reservations/stream")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const cookie = request.headers.get("cookie") ?? "";
        if (!isValidSessionCookie(cookie, SESSION_COOKIE)) {
          return new Response(JSON.stringify({ error: "unauthorized" }), {
            status: 401,
            headers: { "content-type": "application/json" },
          });
        }

        const enc = new TextEncoder();
        const stream = new ReadableStream<Uint8Array>({
          async start(controller) {
            const send = (data: unknown, event = "message") => {
              try {
                controller.enqueue(enc.encode(`event: ${event}\n`));
                controller.enqueue(enc.encode(`data: ${JSON.stringify(data)}\n\n`));
              } catch {
                // stream closed by client
              }
            };

            // Snapshot initial
            try {
              const rows = await listReservations();
              send({ type: "snapshot", reservations: rows }, "snapshot");
            } catch (e) {
              console.error("[stream] snapshot failed", e);
              send({ type: "snapshot", reservations: [] }, "snapshot");
            }

            // Souscrire aux changements Postgres
            const off = subscribeReservations((event) => send(event, "reservation"));

            // Keep-alive toutes les 25s
            const keepAlive = setInterval(() => {
              try {
                controller.enqueue(enc.encode(`: keep-alive ${Date.now()}\n\n`));
              } catch {
                // noop
              }
            }, 25_000);

            const cleanup = () => {
              off();
              clearInterval(keepAlive);
              try {
                controller.close();
              } catch {
                // already closed
              }
            };
            request.signal.addEventListener("abort", cleanup);
          },
        });

        return new Response(stream, {
          headers: {
            "content-type": "text/event-stream; charset=utf-8",
            "cache-control": "no-cache, no-transform",
            connection: "keep-alive",
            "x-accel-buffering": "no",
          },
        });
      },
    },
  },
});
