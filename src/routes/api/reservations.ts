/**
 * Routes serveur pour la gestion des réservations :
 *  - GET  /api/reservations        → lister (admin)
 *  - POST /api/reservations        → créer (public, validation zod)
 */
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { createReservation, listReservations } from "@/lib/reservations-repository";

const inputSchema = z.object({
  name: z.string().min(2).max(80),
  phone: z
    .string()
    .min(8)
    .max(40)
    .regex(/^\+?[0-9 .()-]+$/, "invalid phone"),
  email: z
    .string()
    .email()
    .max(120)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  guests: z.coerce.number().int().min(1).max(20),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  time: z.string().regex(/^\d{2}:\d{2}$/),
  comment: z
    .string()
    .max(500)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  locale: z.string().max(8).optional(),
});

export const Route = createFileRoute("/api/reservations")({
  server: {
    handlers: {
      GET: async () => {
        try {
          const rows = await listReservations();
          return jsonOk(rows);
        } catch (e) {
          console.error("[api/reservations GET]", e);
          return jsonError("internal_error", 500);
        }
      },
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return jsonError("invalid_json", 400);
        }
        const parsed = inputSchema.safeParse(body);
        if (!parsed.success) {
          return jsonError(
            parsed.error.issues
              .map((i) => `${i.path.join(".") || "field"}: ${i.message}`)
              .join("; "),
            422,
          );
        }
        try {
          const r = await createReservation({
            name: parsed.data.name,
            phone: parsed.data.phone,
            email: parsed.data.email ?? null,
            guests: parsed.data.guests,
            date: parsed.data.date,
            time: parsed.data.time,
            comment: parsed.data.comment ?? null,
            locale: parsed.data.locale ?? "fr",
          });
          return jsonOk(r, 201);
        } catch (e) {
          console.error("[api/reservations POST]", e);
          return jsonError("internal_error", 500);
        }
      },
    },
  },
});

function jsonOk(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function jsonError(error: string, status: number) {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: { "content-type": "application/json" },
  });
}
