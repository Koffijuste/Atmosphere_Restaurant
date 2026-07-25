/**
 * Routes API pour le menu éditable :
 *  - GET  /api/menu       → public : catégories + plats (i18n-ready)
 *  - POST /api/menu       → admin  : créer une catégorie (id + labels)
 *
 * Pour les détails sur les plats, voir /api/menu/$id (PATCH/DELETE).
 */
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { SESSION_COOKIE, isValidSessionCookie } from "@/lib/admin-auth";
import { createCategory, listMenuSafe } from "@/lib/menu-repository";

const createCategorySchema = z.object({
  id: z
    .string()
    .min(2)
    .max(40)
    .regex(/^[a-z0-9-]+$/, "id must be kebab-case lowercase"),
  label: z.string().min(1).max(60),
  labelEn: z.string().max(60).optional().nullable(),
  labelJa: z.string().max(60).optional().nullable(),
  position: z.number().int().min(0).max(999).optional(),
});

export const Route = createFileRoute("/api/menu")({
  server: {
    handlers: {
      GET: async () => {
        // listMenuSafe ne throw jamais : on renvoie { categories, dishes, error }
        // pour que la page /menu et /admin/menu affichent un message clair
        // au lieu de crasher si la table Supabase n'est pas encore créée.
        const data = await listMenuSafe();
        return jsonOk(data, 200);
      },
      POST: async ({ request }) => {
        if (!hasAdminCookie(request)) return jsonError("unauthorized", 401);
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return jsonError("invalid_json", 400);
        }
        const parsed = createCategorySchema.safeParse(body);
        if (!parsed.success) return jsonError("invalid_payload", 422);
        try {
          const cat = await createCategory(parsed.data);
          return jsonOk(cat, 201);
        } catch (e) {
          console.error("[api/menu POST]", e);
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
