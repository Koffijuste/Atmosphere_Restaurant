/**
 * PATCH /api/menu/$id  → modifier une catégorie
 * DELETE /api/menu/$id → supprimer une catégorie (cascade sur les plats)
 */
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { SESSION_COOKIE, isValidSessionCookie } from "@/lib/admin-auth";
import { deleteCategory, updateCategory } from "@/lib/menu-repository";

const patchSchema = z.object({
  label: z.string().min(1).max(60).optional(),
  labelEn: z.string().max(60).nullable().optional(),
  labelJa: z.string().max(60).nullable().optional(),
  position: z.number().int().min(0).max(999).optional(),
});

export const Route = createFileRoute("/api/menu/$id")({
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
          const updated = await updateCategory(params.id, parsed.data);
          if (!updated) return jsonError("not_found", 404);
          return jsonOk(updated);
        } catch (e) {
          console.error("[api/menu PATCH]", e);
          return jsonError("internal_error", 500);
        }
      },
      DELETE: async ({ request, params }) => {
        if (!hasAdminCookie(request)) return jsonError("unauthorized", 401);
        try {
          const ok = await deleteCategory(params.id);
          if (!ok) return jsonError("not_found", 404);
          return new Response(null, { status: 204 });
        } catch (e) {
          console.error("[api/menu DELETE]", e);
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
