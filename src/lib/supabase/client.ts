import { createClient } from "@supabase/supabase-js";
import { env } from "../env";

export function createBrowserSupabaseClient() {
  const url = env.VITE_SUPABASE_URL;
  const anonKey = env.VITE_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return null;
  }

  return createClient(url, anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
}

const globalForSupabase = globalThis as unknown as {
  supabase: ReturnType<typeof createBrowserSupabaseClient> | undefined;
};

export const supabase = globalForSupabase.supabase ?? createBrowserSupabaseClient();

if (import.meta.env.DEV && supabase) {
  globalForSupabase.supabase = supabase;
}
