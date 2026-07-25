/**
 * Login admin — POST { password }. Si OK, set cookie HttpOnly signé.
 * GET → renvoie l'état d'auth actuel (utile pour le front).
 */
import { createFileRoute } from "@tanstack/react-router";
import {
  ADMIN_PASSWORD,
  buildSessionSetCookie,
  createSessionCookieValue,
  isValidSessionCookie,
  SESSION_COOKIE,
} from "@/lib/admin-auth";

export const Route = createFileRoute("/api/admin/login")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const cookie = request.headers.get("cookie") ?? "";
        const authed = isValidSessionCookie(cookie, SESSION_COOKIE);
        return new Response(JSON.stringify({ authenticated: authed }), {
          headers: { "content-type": "application/json" },
        });
      },

      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return json({ error: "invalid_json" }, 400);
        }
        const password =
          typeof (body as { password?: unknown })?.password === "string"
            ? (body as { password: string }).password
            : "";

        // Comparaison à temps constant pour limiter les attaques timing
        const expected = Buffer.from(ADMIN_PASSWORD, "utf8");
        const provided = Buffer.from(password.padEnd(ADMIN_PASSWORD.length, "\0"), "utf8");
        let ok = false;
        try {
          if (provided.length === expected.length) {
            const { timingSafeEqual } = await import("node:crypto");
            ok = timingSafeEqual(provided, expected);
          }
        } catch {
          ok = false;
        }

        if (!ok) {
          // Petite pause pour ne pas accélérer les attaques par force brute
          await new Promise((r) => setTimeout(r, 250));
          return json({ error: "invalid_credentials" }, 401);
        }

        const value = createSessionCookieValue();
        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: {
            "content-type": "application/json",
            "set-cookie": buildSessionSetCookie(value),
          },
        });
      },
    },
  },
});

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
}
