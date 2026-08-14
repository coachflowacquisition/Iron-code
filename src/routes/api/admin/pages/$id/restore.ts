import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { adminJsonError, requireAdmin } from "@/utils/adminApi";

const schema = z.object({
  versionId: z.number().int().positive(),
  target: z.enum(["draft", "published"]).optional(),
});

export const Route = createFileRoute("/api/admin/pages/$id/restore")({
  server: {
    handlers: {
      POST: async ({ request, params }) => {
        const gate = await requireAdmin(request);
        if (!gate.ok) return adminJsonError(gate);
        const id = params.id;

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

        const { data: version, error: versionErr } = await gate.supabase
          .from("site_page_versions")
          .select("content")
          .eq("id", parsed.data.versionId)
          .eq("page_id", id)
          .maybeSingle();
        if (versionErr)
          return new Response(JSON.stringify({ ok: false, message: versionErr.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        if (!version?.content)
          return new Response(JSON.stringify({ ok: false, message: "Version not found" }), {
            status: 404,
            headers: { "Content-Type": "application/json" },
          });

        const update: Record<string, unknown> = {
          draft_content: (version as any).content,
          updated_at: new Date().toISOString(),
        };
        if (parsed.data.target === "published") {
          update.published_content = (version as any).content;
          update.status = "published";
          update.published_at = new Date().toISOString();
        }

        const { data, error } = await gate.supabase
          .from("site_pages")
          .update(update)
          .eq("id", id)
          .select("id, slug, status")
          .maybeSingle();
        if (error)
          return new Response(JSON.stringify({ ok: false, message: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        if (!data)
          return new Response(JSON.stringify({ ok: false, message: "Page not found" }), {
            status: 404,
            headers: { "Content-Type": "application/json" },
          });

        return new Response(JSON.stringify({ ok: true, page: data }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
    },
  },
});
