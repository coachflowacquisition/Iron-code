import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { adminJsonError, requireAdmin } from "@/utils/adminApi";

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

const bulkDeleteSchema = z.object({
  ids: z.array(z.string().uuid()).min(1).max(100),
});

export const Route = createFileRoute("/api/admin/leads/")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const gate = await requireAdmin(request);
        if (!gate.ok) return adminJsonError(gate);

        const { searchParams } = new URL(request.url);
        const status = searchParams.get("status");
        let query = gate.supabase
          .from("leads")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(500);
        if (status) query = query.eq("status", status);

        const { data, error } = await query;
        if (error)
          return new Response(JSON.stringify({ ok: false, message: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        return new Response(JSON.stringify({ ok: true, leads: (data || []).map(normalizeLead) }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
      DELETE: async ({ request }) => {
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

        const parsed = bulkDeleteSchema.safeParse(json);
        if (!parsed.success)
          return new Response(JSON.stringify({ ok: false, message: "Invalid input" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });

        const { data, error } = await gate.supabase
          .from("leads")
          .delete()
          .in("id", parsed.data.ids)
          .select("id");
        if (error)
          return new Response(JSON.stringify({ ok: false, message: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });

        return new Response(
          JSON.stringify({ ok: true, deletedIds: (data || []).map((row: any) => row.id) }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      },
    },
  },
});
