/**
 * Helpers d'authentification admin — cookie de session HttpOnly signé
 * (HMAC). Pas de DB : le mot de passe est lu depuis `process.env.ADMIN_PASSWORD`
 * (fallback `atmosphere2024` pour le dev), et la session est un simple
 * timestamp + signature.
 *
 * Suffisant pour un projet vitrine. Pour un déploiement prod il faudra :
 *  - rotation du `SESSION_SECRET` par environnement
 *  - limite de tentatives / rate-limit
 *  - logs d'accès
 */
import { createHmac, timingSafeEqual } from "node:crypto";

const SESSION_SECRET = process.env.SESSION_SECRET ?? "atmosphere-dev-secret-change-me";
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "atmosphere2024";
export const SESSION_COOKIE = "atmosphere_admin";
export const SESSION_MAX_AGE_MS = 1000 * 60 * 60 * 8; // 8h

function sign(payload: string): string {
  return createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
}

export function createSessionCookieValue(): string {
  const issued = Date.now().toString(36);
  const sig = sign(issued);
  return `${issued}.${sig}`;
}

/**
 * Vérifie la valeur d'un cookie de session contre le nom attendu.
 * Retourne `true` si la signature est valide ET non expirée.
 */
export function isValidSessionCookie(cookieHeader: string, cookieName: string): boolean {
  const target = cookieHeader
    .split(/;\s*/)
    .map((p) => p.trim())
    .find((p) => p.startsWith(`${cookieName}=`));
  if (!target) return false;
  const value = decodeURIComponent(target.slice(cookieName.length + 1));
  const [issued, sig] = value.split(".");
  if (!issued || !sig) return false;
  const expected = sign(issued);
  try {
    const a = Buffer.from(sig, "hex");
    const b = Buffer.from(expected, "hex");
    if (a.length !== b.length) return false;
    if (!timingSafeEqual(a, b)) return false;
  } catch {
    return false;
  }
  const issuedMs = parseInt(issued, 36);
  if (!Number.isFinite(issuedMs)) return false;
  if (Date.now() - issuedMs > SESSION_MAX_AGE_MS) return false;
  return true;
}

export function buildSessionSetCookie(value: string): string {
  const expires = new Date(Date.now() + SESSION_MAX_AGE_MS).toUTCString();
  return `${SESSION_COOKIE}=${encodeURIComponent(value)}; Path=/; HttpOnly; SameSite=Strict; Expires=${expires}`;
}

export function buildSessionClearCookie(): string {
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`;
}
