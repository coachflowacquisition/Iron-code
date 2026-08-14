import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { adminJsonError, requireAdmin } from "@/utils/adminApi";

const schema = z
  .object({
    adminEmail: z.string().email().optional(),
    resendFromEmail: z.string().email().nullable().optional(),
  })
  .strict();

export const Route = createFileRoute("/api/admin/settings")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const gate = await requireAdmin(request);
        if (!gate.ok) return adminJsonError(gate);

        const { data: settings, error } = await gate.supabase
          .from("settings")
          .select(
            "id, admin_email, resend_api_key_masked, resend_from_email, resend_sender_status, resend_sender_message, resend_sender_checked_at",
          )
          .eq("id", 1)
          .maybeSingle();
        if (error)
          return new Response(JSON.stringify({ ok: false, message: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });

        const { data: homepage } = await gate.supabase
          .from("homepage_content")
          .select("content")
          .eq("id", 1)
          .maybeSingle();

        return new Response(
          JSON.stringify({ ok: true, settings, homepageContent: homepage?.content || null }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      },
      PATCH: async ({ request }) => {
        const gate = await requireAdmin(request);
        if (!gate.ok) return adminJsonError(gate);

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
        if (!parsed.success)
          return new Response(JSON.stringify({ ok: false, message: "Invalid input" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });

        if (parsed.data.adminEmail !== undefined || parsed.data.resendFromEmail !== undefined) {
          const update: Record<string, unknown> = {};
          if (parsed.data.adminEmail !== undefined) update.admin_email = parsed.data.adminEmail;
          if (parsed.data.resendFromEmail !== undefined)
            update.resend_from_email = parsed.data.resendFromEmail;
          const { error } = await gate.supabase.from("settings").update(update).eq("id", 1);
          if (error)
            return new Response(JSON.stringify({ ok: false, message: error.message }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
        }

        return new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
    },
  },
});
