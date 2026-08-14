import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { createServiceSupabaseClient } from "@/lib/supabase/server";
import { adminJsonError, requireAdmin } from "@/utils/adminApi";

const schema = z.object({
  apiKey: z.string().min(10).max(300),
});

function maskResendKey(key: string) {
  const k = key.trim();
  if (k.length <= 6) return "re_********";
  const suffix = k.slice(-4);
  return `re_************${suffix}`;
}

export const Route = createFileRoute("/api/admin/resend-key")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const gate = await requireAdmin(request);
        if (!gate.ok) {
          return adminJsonError(gate);
        }

        let json: unknown;
        try {
          json = await request.json();
        } catch {
          return new Response(JSON.stringify({ ok: false, message: "Invalid JSON body" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const parsed = schema.safeParse(json);
        if (!parsed.success) {
          return new Response(JSON.stringify({ ok: false, message: "Invalid input" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const apiKey = parsed.data.apiKey.trim();
        if (!apiKey.startsWith("re_")) {
          return new Response(JSON.stringify({ ok: false, message: "Invalid Resend API key" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const masked = maskResendKey(apiKey);
        const supabase = createServiceSupabaseClient();

        await supabase
          .from("secret_settings")
          .upsert({ id: 1, resend_api_key: apiKey, updated_at: new Date().toISOString() });
        await supabase.from("settings").update({ resend_api_key_masked: masked }).eq("id", 1);

        return new Response(JSON.stringify({ ok: true, masked }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
    },
  },
});
