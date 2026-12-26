// Upcoming qualified picks. Public on purpose: signed-out and unpaid callers
// receive only the free preview; the table itself is not publicly readable.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { requireUser } from "../_shared/requireUser.ts";
import { hasPaidAccess } from "../_shared/entitlement.ts";
import { visiblePicks } from "./visiblePicks.ts";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const userId = await requireUser(req);
    const paid = userId ? await hasPaidAccess(userId) : false;

    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
      auth: { persistSession: false },
    });
    const { data, error } = await admin
      .from("active_bets")
      .select("id, game_time, sport, home_team, away_team, pick, odds, confidence, edge")
      .eq("status", "pending")
      .gte("confidence", 83)
      .order("game_time", { ascending: true })
      .order("id", { ascending: true })
      .limit(12);
    if (error) throw error;

    return json(visiblePicks(data ?? [], paid));
  } catch (error) {
    console.error("get-active-picks failed:", error);
    return json({ error: "Upcoming picks could not be loaded" }, 500);
  }
});
