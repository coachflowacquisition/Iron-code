import { SupabaseClient } from "@supabase/supabase-js";

export const BOOTSTRAP_ADMIN_EMAILS = [
  "mudasarimamofficial@gmail.com",
  "ironcodeofficial@gmail.com",
];

export function normEmail(v: string | null | undefined) {
  return (v || "").trim().toLowerCase();
}

export function isBootstrapAdmin(v: string | null | undefined) {
  return BOOTSTRAP_ADMIN_EMAILS.includes(normEmail(v));
}

export async function resolveAdminStatus(
  client: SupabaseClient,
  userId: string | null | undefined,
  userEmail: string | null,
) {
  if (!userId) return false;
  if (isBootstrapAdmin(userEmail)) return true;

  const { data } = await client.from("profiles").select("is_admin").eq("id", userId).maybeSingle();

  return Boolean((data as any)?.is_admin);
}
