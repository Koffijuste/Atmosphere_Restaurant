/**
 * PATCH/DELETE sur /api/reservations/$id — protégé par cookie admin.
 */
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { SESSION_COOKIE, isValidSessionCookie } from "@/lib/admin-auth";
import { deleteReservation, updateReservation } from "@/lib/reservations-repository";

const patchSchema = z.object({
  status: z.enum(["new", "confirmed", "cancelled"]).optional(),
});

export const Route = createFileRoute("/api/reservations/$id")({
  server: {
    handlers: {
      PATCH: async ({ request, params }) => {
        if (!hasAdminCookie(request)) return jsonError("unauthorized", 401);
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return jsonError("invalid_json", 400);
        }
        const parsed = patchSchema.safeParse(body);
        if (!parsed.success) return jsonError("invalid_payload", 422);
        try {
          const updated = await updateReservation(params.id, parsed.data);
          if (!updated) return jsonError("not_found", 404);
          return jsonOk(updated);
        } catch (e) {
          console.error("[api/reservations PATCH]", e);
          return jsonError("internal_error", 500);
        }
      },
      DELETE: async ({ request, params }) => {
        if (!hasAdminCookie(request)) return jsonError("unauthorized", 401);
        try {
          const ok = await deleteReservation(params.id);
          if (!ok) return jsonError("not_found", 404);
          return new Response(null, { status: 204 });
        } catch (e) {
          console.error("[api/reservations DELETE]", e);
          return jsonError("internal_error", 500);
        }
      },
    },
  },
});

function hasAdminCookie(request: Request): boolean {
  const cookie = request.headers.get("cookie") ?? "";
  return isValidSessionCookie(cookie, SESSION_COOKIE);
}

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
