import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { adminJsonError, requireAdmin } from "@/utils/adminApi";

const schema = z.object({
  status: z.enum(["new", "contacted", "closed"]),
});

const idSchema = z.string().uuid();

function normalizeLead(row: any) {
  if (!row || typeof row !== "object") return row;
  return {
    ...row,
    selected_tier:
      row.selected_tier ??
      row.selected_package ??
      row.package ??
      row.tier ??
      row.business_type ??
      null,
  };
}

export const Route = createFileRoute("/api/admin/leads/$id")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const gate = await requireAdmin(request);
        if (!gate.ok) return adminJsonError(gate);
        const id = params.id;
        if (!idSchema.safeParse(id).success)
          return new Response(JSON.stringify({ ok: false, message: "Invalid lead id" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });

        const { data, error } = await gate.supabase
          .from("leads")
          .select("*")
          .eq("id", id)
          .maybeSingle();
        if (error)
          return new Response(JSON.stringify({ ok: false, message: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        if (!data)
          return new Response(JSON.stringify({ ok: false, message: "Lead not found" }), {
            status: 404,
            headers: { "Content-Type": "application/json" },
          });
        return new Response(JSON.stringify({ ok: true, lead: normalizeLead(data) }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
      PATCH: async ({ request, params }) => {
        const gate = await requireAdmin(request);
        if (!gate.ok) return adminJsonError(gate);
        const id = params.id;
        if (!idSchema.safeParse(id).success)
          return new Response(JSON.stringify({ ok: false, message: "Invalid lead id" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });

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

        const { data, error } = await gate.supabase
          .from("leads")
          .update({ status: parsed.data.status })
          .eq("id", id)
          .select("id, status")
          .maybeSingle();
        if (error)
          return new Response(JSON.stringify({ ok: false, message: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        if (!data)
          return new Response(JSON.stringify({ ok: false, message: "Lead not found" }), {
            status: 404,
            headers: { "Content-Type": "application/json" },
          });
        return new Response(JSON.stringify({ ok: true, lead: data }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
      DELETE: async ({ request, params }) => {
        const gate = await requireAdmin(request);
        if (!gate.ok) return adminJsonError(gate);
        const id = params.id;
        if (!idSchema.safeParse(id).success)
          return new Response(JSON.stringify({ ok: false, message: "Invalid lead id" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });

        const { data, error } = await gate.supabase
          .from("leads")
          .delete()
          .eq("id", id)
          .select("id")
          .maybeSingle();
        if (error)
          return new Response(JSON.stringify({ ok: false, message: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        if (!data)
          return new Response(JSON.stringify({ ok: false, message: "Lead not found" }), {
            status: 404,
            headers: { "Content-Type": "application/json" },
          });
        return new Response(JSON.stringify({ ok: true, deletedId: data.id }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
    },
  },
});
