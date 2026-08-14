import { createFileRoute } from "@tanstack/react-router";
import { adminJsonError, requireAdmin } from "@/utils/adminApi";

export const Route = createFileRoute("/api/admin/pages/$id/publish")({
  server: {
    handlers: {
      POST: async ({ request, params }) => {
        const gate = await requireAdmin(request);
        if (!gate.ok) return adminJsonError(gate);
        const id = params.id;

        const { data: current, error: readErr } = await gate.supabase
          .from("site_pages")
          .select("slug, draft_content, published_content")
          .eq("id", id)
          .maybeSingle();
        if (readErr)
          return new Response(JSON.stringify({ ok: false, message: readErr.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        if (!current)
          return new Response(JSON.stringify({ ok: false, message: "Page not found" }), {
            status: 404,
            headers: { "Content-Type": "application/json" },
          });

        await gate.supabase
          .from("site_page_versions")
          .insert({
            page_id: id,
            content: (current as any).published_content,
            created_by: gate.user.id,
          })
          .then(() => undefined);

        const now = new Date().toISOString();
        const { data, error } = await gate.supabase
          .from("site_pages")
          .update({
            status: "published",
            published_content: (current as any).draft_content,
            published_at: now,
            updated_at: now,
          })
          .eq("id", id)
          .select("id, slug, status, published_at")
          .maybeSingle();

        if (error)
          return new Response(JSON.stringify({ ok: false, message: error.message }), {
            status: 500,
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
