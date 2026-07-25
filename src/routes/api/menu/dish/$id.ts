/**
 * PATCH/DELETE sur /api/menu/dish/$id
 */
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { SESSION_COOKIE, isValidSessionCookie } from "@/lib/admin-auth";
import { deleteDish, updateDish } from "@/lib/menu-repository";

const patchSchema = z.object({
  categoryId: z.string().min(1).max(40).optional(),
  position: z.number().int().min(0).max(9999).optional(),
  nameFr: z.string().min(1).max(80).optional(),
  nameEn: z.string().min(1).max(80).optional(),
  nameJa: z.string().min(1).max(80).optional(),
  descFr: z.string().min(1).max(500).optional(),
  descEn: z.string().min(1).max(500).optional(),
  descJa: z.string().min(1).max(500).optional(),
  price: z.string().min(1).max(20).optional(),
  imagePath: z.string().max(200).nullable().optional(),
});

export const Route = createFileRoute("/api/menu/dish/$id")({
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
          const updated = await updateDish(params.id, parsed.data);
          if (!updated) return jsonError("not_found", 404);
          return jsonOk(updated);
        } catch (e) {
          console.error("[api/menu/dish PATCH]", e);
          return jsonError("internal_error", 500);
        }
      },
      DELETE: async ({ request, params }) => {
        if (!hasAdminCookie(request)) return jsonError("unauthorized", 401);
        try {
          const ok = await deleteDish(params.id);
          if (!ok) return jsonError("not_found", 404);
          return new Response(null, { status: 204 });
        } catch (e) {
          console.error("[api/menu/dish DELETE]", e);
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
