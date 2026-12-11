import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.2";

// Server-side check that a user has paid access (active sub, valid trial, manual access, or admin).
export async function hasPaidAccess(userId: string): Promise<boolean> {
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false },
  });
  const [{ data: profile }, { data: role }] = await Promise.all([
    admin.from("profiles").select("has_access, subscription_status, trial_ends_at").eq("user_id", userId).maybeSingle(),
    admin.from("user_roles").select("role").eq("user_id", userId).eq("role", "admin").maybeSingle(),
  ]);
  if (role) return true;
  if (!profile) return false;
  if (profile.has_access === true) return true;
  if (["active", "trialing"].includes(profile.subscription_status ?? "")) return true;
  return !!profile.trial_ends_at && new Date(profile.trial_ends_at).getTime() > Date.now();
}
