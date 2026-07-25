/**
 * Client Supabase server-only (utilisé par les routes API).
 * Le service_role key ne doit JAMAIS être importé dans un module
 * qui finit dans le bundle client. On garde ce fichier sous
 * `lib/` et on l'importe UNIQUEMENT depuis les fichiers dans
 * `routes/api/**` (qui sont marqués server-only par TanStack Start).
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let cached: SupabaseClient | null = null;

function getEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `[supabase-server] ${name} is missing. Add it to .env.local and Cloudflare secrets.`,
    );
  }
  return value;
}

export function getSupabase(): SupabaseClient {
  if (cached) return cached;
  cached = createClient(getEnv("SUPABASE_URL"), getEnv("SUPABASE_SERVICE_ROLE_KEY"), {
    auth: { persistSession: false, autoRefreshToken: false },
    realtime: {
      // Le worker Cloudflare n'a pas accès au globalThis WebSocket par défaut ;
      // on délègue la gestion WS à Supabase (qui gère ses propres transports).
      transport: undefined,
    },
  });
  return cached;
}
