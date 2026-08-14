import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { adminJsonError, requireAdmin } from "@/utils/adminApi";
import {
  getRequiredPageDefinition,
  isPlaceholderPageContent,
  REQUIRED_PAGE_SLUGS,
} from "@/content/requiredPages";

const pageSchema = z.object({
  title: z.string().min(1).max(180),
  slug: z.string().min(1).max(180),
  navLabel: z.string().max(180).nullable().optional(),
  showInHeaderNav: z.boolean().optional(),
  showInFooterNav: z.boolean().optional(),
  metaTitle: z.string().max(220).nullable().optional(),
  metaDescription: z.string().max(500).nullable().optional(),
  content: z.record(z.unknown()).optional(),
});

function normalizeSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

async function ensureRequiredPages(supabase: any) {
  const { data: homepage } = await supabase
    .from("homepage_content")
    .select("content")
    .eq("id", 1)
    .maybeSingle();

  for (const slug of REQUIRED_PAGE_SLUGS) {
    const definition = getRequiredPageDefinition(slug, homepage?.content || null);
    const { data: current, error } = await supabase
      .from("site_pages")
      .select("id, title, slug, draft_content, published_content, meta_title, meta_description")
      .eq("slug", slug)
      .maybeSingle();
    if (error) throw error;

    if (!current) {
      const { error: insertErr } = await supabase.from("site_pages").insert({
        title: definition.title,
        slug: definition.slug,
        nav_label: definition.navLabel,
        show_in_header_nav: definition.showInHeaderNav,
        show_in_footer_nav: definition.showInFooterNav,
        status: definition.status,
        meta_title: definition.metaTitle,
        meta_description: definition.metaDescription,
        draft_content: definition.content,
        published_content: definition.content,
        published_at: new Date().toISOString(),
      });
      if (insertErr) throw insertErr;
      continue;
    }

    const publishedIsPlaceholder = isPlaceholderPageContent((current as any).published_content);
    const draftIsPlaceholder = isPlaceholderPageContent((current as any).draft_content);
    const update: Record<string, unknown> = {};

    if (publishedIsPlaceholder) {
      const { error: versionErr } = await supabase.from("site_page_versions").insert({
        page_id: (current as any).id,
        content: (current as any).published_content,
        created_by: null,
      });
      if (versionErr) throw versionErr;
      update.published_content = definition.content;
      update.draft_content = definition.content;
      update.status = "published";
      update.published_at = new Date().toISOString();
    } else if (draftIsPlaceholder) {
      update.draft_content = (current as any).published_content;
    }

    if (!(current as any).meta_title) update.meta_title = definition.metaTitle;
    if (!(current as any).meta_description) update.meta_description = definition.metaDescription;
    if (Object.keys(update).length) {
      update.updated_at = new Date().toISOString();
      const { error: updateErr } = await supabase
        .from("site_pages")
        .update(update)
        .eq("id", (current as any).id);
      if (updateErr) throw updateErr;
    }
  }
}

export const Route = createFileRoute("/api/admin/pages/")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const gate = await requireAdmin(request);
        if (!gate.ok) return adminJsonError(gate);

        try {
          await ensureRequiredPages(gate.supabase);
        } catch (error) {
          return new Response(
            JSON.stringify({
              ok: false,
              message: error instanceof Error ? error.message : "Failed to ensure required pages",
            }),
            { status: 500, headers: { "Content-Type": "application/json" } },
          );
        }

        const { data, error } = await gate.supabase
          .from("site_pages")
          .select(
            "id, slug, title, nav_label, show_in_header_nav, show_in_footer_nav, status, meta_title, meta_description, draft_content, published_content, published_at, created_at, updated_at",
          )
          .order("updated_at", { ascending: false });

        if (error)
          return new Response(JSON.stringify({ ok: false, message: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        return new Response(JSON.stringify({ ok: true, pages: data || [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
      POST: async ({ request }) => {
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

        const parsed = pageSchema.safeParse(json);
        if (!parsed.success)
          return new Response(JSON.stringify({ ok: false, message: "Invalid input" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });

        const slug = normalizeSlug(parsed.data.slug);
        if (!slug)
          return new Response(JSON.stringify({ ok: false, message: "Invalid slug" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });

        const content = parsed.data.content || {
          sections: [
            {
              id: `rich_${Date.now()}`,
              type: "rich_text",
              enabled: true,
              settings: { title: parsed.data.title, content: "" },
            },
          ],
        };

        const { data, error } = await gate.supabase
          .from("site_pages")
          .insert({
            title: parsed.data.title.trim(),
            slug,
            nav_label: parsed.data.navLabel || null,
            show_in_header_nav: Boolean(parsed.data.showInHeaderNav),
            show_in_footer_nav: Boolean(parsed.data.showInFooterNav),
            status: "draft",
            meta_title: parsed.data.metaTitle || null,
            meta_description: parsed.data.metaDescription || null,
            draft_content: content,
            published_content: content,
          })
          .select("id, slug")
          .maybeSingle();

        if (error)
          return new Response(JSON.stringify({ ok: false, message: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        return new Response(JSON.stringify({ ok: true, page: data }), {
          status: 201,
          headers: { "Content-Type": "application/json" },
        });
      },
    },
  },
});
