/**
 * CRUD sur les plats :
 *  - POST   /api/menu/dish  → créer un plat
 *  - PATCH  /api/menu/dish/$id  → modifier
 *  - DELETE /api/menu/dish/$id  → supprimer
 */
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { SESSION_COOKIE, isValidSessionCookie } from "@/lib/admin-auth";
import { createDish } from "@/lib/menu-repository";

const createDishSchema = z.object({
  categoryId: z.string().min(1).max(40),
  position: z.number().int().min(0).max(9999).optional(),
  nameFr: z.string().min(1).max(80),
  nameEn: z.string().min(1).max(80),
  nameJa: z.string().min(1).max(80),
  descFr: z.string().min(1).max(500),
  descEn: z.string().min(1).max(500),
  descJa: z.string().min(1).max(500),
  price: z.string().min(1).max(20),
  imagePath: z.string().max(200).nullable().optional(),
});

export const Route = createFileRoute("/api/menu/dish/")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        if (!hasAdminCookie(request)) return jsonError("unauthorized", 401);
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return jsonError("invalid_json", 400);
        }
        const parsed = createDishSchema.safeParse(body);
        if (!parsed.success) return jsonError("invalid_payload", 422);
        try {
          const dish = await createDish({
            categoryId: parsed.data.categoryId,
            position: parsed.data.position ?? 0,
            nameFr: parsed.data.nameFr,
            nameEn: parsed.data.nameEn,
            nameJa: parsed.data.nameJa,
            descFr: parsed.data.descFr,
            descEn: parsed.data.descEn,
            descJa: parsed.data.descJa,
            price: parsed.data.price,
            imagePath: parsed.data.imagePath ?? null,
          });
          return jsonOk(dish, 201);
        } catch (e) {
          console.error("[api/menu/dish POST]", e);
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
