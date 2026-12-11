import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

// Verifies the caller's sign-in token; returns the user id or null for anonymous/invalid callers.
export async function requireUser(req: Request): Promise<string | null> {
  const h = req.headers.get("Authorization") || req.headers.get("authorization") || "";
  if (!h.toLowerCase().startsWith("bearer ")) return null;
  const token = h.slice(7).trim();
  const client = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, {
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
  const { data, error } = await client.auth.getClaims(token);
  const sub = data?.claims?.sub;
  if (error || !sub || data?.claims?.role !== "authenticated") return null;
  return sub as string;
}
