import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { createServiceSupabaseClient } from "@/lib/supabase/server";
import { adminJsonError, requireAdmin } from "@/utils/adminApi";
import {
  checkResendDomainVerification,
  validateSenderEmailBasic,
  type ResendSenderStatus,
} from "@/utils/resendSender";

const schema = z.object({
  senderEmail: z.string().min(3).max(320),
});

function nonEmpty(v: string | null | undefined) {
  return v && v.trim().length ? v.trim() : null;
}

async function computeStatus({
  senderEmail,
  resendKey,
}: {
  senderEmail: string | null;
  resendKey: string | null;
}) {
  const v = validateSenderEmailBasic(senderEmail || "");
  if (!v.ok) {
    return { status: "failed" as ResendSenderStatus, message: v.message };
  }
  if (!resendKey) {
    return {
      status: "unknown" as ResendSenderStatus,
      message: "Resend API key is not configured. Add it in Settings to validate sender domain.",
    };
  }
  return checkResendDomainVerification(resendKey, v.domain || "");
}

export const Route = createFileRoute("/api/admin/resend-sender")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const gate = await requireAdmin(request);
        if (!gate.ok) {
          return adminJsonError(gate);
        }

        const supabase = createServiceSupabaseClient();
        const { data: settings } = await supabase
          .from("settings")
          .select(
            "admin_email, resend_from_email, resend_sender_status, resend_sender_message, resend_sender_checked_at",
          )
          .eq("id", 1)
          .maybeSingle();

        const { data: secretSettings } = await supabase
          .from("secret_settings")
          .select("resend_api_key")
          .eq("id", 1)
          .maybeSingle();

        const getEnv = (name: string) => process.env[name];
        const resendKey =
          nonEmpty((secretSettings as any)?.resend_api_key) || nonEmpty(getEnv("RESEND_API_KEY"));
        const envFrom = nonEmpty(getEnv("RESEND_FROM_EMAIL"));
        const configuredFrom = nonEmpty((settings as any)?.resend_from_email);
        const effectiveFrom = configuredFrom || envFrom;
        const computed = await computeStatus({ senderEmail: effectiveFrom, resendKey });

        return new Response(
          JSON.stringify({
            ok: true,
            effectiveFrom,
            configuredFrom,
            envFrom,
            status: computed.status,
            message: computed.message,
            savedStatus: (settings as any)?.resend_sender_status || null,
            savedMessage: (settings as any)?.resend_sender_message || null,
            savedCheckedAt: (settings as any)?.resend_sender_checked_at || null,
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      },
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

        const senderEmail = parsed.data.senderEmail.trim();
        const basic = validateSenderEmailBasic(senderEmail);
        if (!basic.ok) {
          return new Response(JSON.stringify({ ok: false, message: basic.message }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const supabase = createServiceSupabaseClient();
        const { data: secretSettings } = await supabase
          .from("secret_settings")
          .select("resend_api_key")
          .eq("id", 1)
          .maybeSingle();

        const getEnv = (name: string) => process.env[name];
        const resendKey =
          nonEmpty((secretSettings as any)?.resend_api_key) || nonEmpty(getEnv("RESEND_API_KEY"));

        const computed = await computeStatus({ senderEmail, resendKey });
        const checkedAt = new Date().toISOString();
        await supabase
          .from("settings")
          .update({
            resend_from_email: senderEmail,
            resend_sender_status: computed.status,
            resend_sender_message: computed.message,
            resend_sender_checked_at: checkedAt,
          })
          .eq("id", 1);

        return new Response(
          JSON.stringify({
            ok: true,
            senderEmail,
            status: computed.status,
            message: computed.message,
            checkedAt,
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      },
    },
  },
});
