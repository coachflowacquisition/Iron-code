import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import { adminJsonError, requireAdmin } from "@/utils/adminApi";

const contentSchema = z.record(z.unknown());

const actionSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("save-draft"),
    content: contentSchema,
    publishedUpdatedAt: z.string().nullable().optional(),
  }),
  z.object({
    action: z.literal("publish"),
    content: contentSchema.optional(),
    publishedUpdatedAt: z.string().nullable().optional(),
  }),
  z.object({
    action: z.literal("revert"),
  }),
  z.object({
    action: z.literal("restore-version"),
    versionId: z.number().int().positive(),
    target: z.enum(["draft", "published"]).optional(),
  }),
]);

async function readHomepage(supabase: SupabaseClient) {
  const { data: published, error: pubErr } = await supabase
    .from("homepage_content")
    .select("content, updated_at")
    .eq("id", 1)
    .maybeSingle();
  if (pubErr) throw pubErr;

  const { data: draft, error: draftErr } = await supabase
    .from("homepage_content_drafts")
    .select("content, published_updated_at, updated_at")
    .eq("id", 1)
    .maybeSingle();
  if (draftErr) throw draftErr;

  const { data: versions, error: versionErr } = await supabase
    .from("homepage_content_versions")
    .select("id, created_at, content")
    .eq("homepage_id", 1)
    .order("created_at", { ascending: false })
    .limit(20);
  if (versionErr) throw versionErr;

  return { published, draft, versions: versions || [] };
}

async function snapshotPublished(supabase: SupabaseClient, content?: unknown) {
  let snapshotContent = content;
  if (!snapshotContent) {
    const { data: current, error } = await supabase
      .from("homepage_content")
      .select("content")
      .eq("id", 1)
      .maybeSingle();
    if (error) throw error;
    snapshotContent = current?.content;
  }
  if (snapshotContent) {
    const { error: versionErr } = await supabase
      .from("homepage_content_versions")
      .insert({ homepage_id: 1, content: snapshotContent, created_by: null });
    if (versionErr) throw versionErr;
  }
}

async function clearDraft(supabase: SupabaseClient, publishedUpdatedAt?: string | null) {
  const { error } = await supabase
    .from("homepage_content_drafts")
    .upsert(
      { id: 1, content: {}, published_updated_at: publishedUpdatedAt || null },
      { onConflict: "id" },
    );
  if (error) throw error;
}

function hasContent(value: unknown) {
  return Boolean(
    value && typeof value === "object" && Object.keys(value as Record<string, unknown>).length,
  );
}

function stableJson(value: unknown) {
  try {
    return JSON.stringify(value);
  } catch {
    return "";
  }
}

async function handlePost(request: Request) {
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

  const parsed = actionSchema.safeParse(json);
  if (!parsed.success)
    return new Response(JSON.stringify({ ok: false, message: "Invalid action" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });

  try {
    const supabase = gate.supabase;
    if (parsed.data.action === "save-draft") {
      const { error } = await supabase.from("homepage_content_drafts").upsert(
        {
          id: 1,
          content: parsed.data.content,
          published_updated_at: parsed.data.publishedUpdatedAt || null,
        },
        { onConflict: "id" },
      );
      if (error) throw error;
      return new Response(JSON.stringify({ ok: true, action: "save-draft" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (parsed.data.action === "revert") {
      await clearDraft(supabase);
      return new Response(JSON.stringify({ ok: true, action: "revert" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (parsed.data.action === "restore-version") {
      const { data: version, error } = await supabase
        .from("homepage_content_versions")
        .select("content")
        .eq("id", parsed.data.versionId)
        .maybeSingle();
      if (error) throw error;
      if (!version?.content)
        return new Response(JSON.stringify({ ok: false, message: "Version not found" }), {
          status: 404,
          headers: { "Content-Type": "application/json" },
        });

      if (parsed.data.target === "published") {
        await snapshotPublished(supabase);
        const { data: updated, error: updateErr } = await supabase
          .from("homepage_content")
          .upsert({ id: 1, content: version.content }, { onConflict: "id" })
          .select("updated_at")
          .maybeSingle();
        if (updateErr) throw updateErr;
        await clearDraft(supabase, updated?.updated_at || null);
      } else {
        const { data: published } = await supabase
          .from("homepage_content")
          .select("updated_at")
          .eq("id", 1)
          .maybeSingle();
        const { error: draftErr } = await supabase.from("homepage_content_drafts").upsert(
          {
            id: 1,
            content: version.content,
            published_updated_at: published?.updated_at || null,
          },
          { onConflict: "id" },
        );
        if (draftErr) throw draftErr;
      }
      return new Response(JSON.stringify({ ok: true, action: "restore-version" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const content = parsed.data.content;
    const { data: publishedRow, error: publishedErr } = await supabase
      .from("homepage_content")
      .select("content, updated_at")
      .eq("id", 1)
      .maybeSingle();
    if (publishedErr) throw publishedErr;

    let draftRow: { content?: unknown; published_updated_at?: string | null } | null = null;
    if (content === undefined) {
      const { data, error } = await supabase
        .from("homepage_content_drafts")
        .select("content, published_updated_at")
        .eq("id", 1)
        .maybeSingle();
      if (error) throw error;
      draftRow = data;
    }

    const expectedUpdatedAt =
      parsed.data.publishedUpdatedAt || draftRow?.published_updated_at || null;
    if (content !== undefined && !expectedUpdatedAt && publishedRow?.updated_at) {
      return new Response(
        JSON.stringify({
          ok: false,
          code: "PUBLISH_BASE_REQUIRED",
          message:
            "Publishing explicit homepage content requires the latest publishedUpdatedAt value.",
          latestUpdatedAt: publishedRow.updated_at,
        }),
        { status: 409, headers: { "Content-Type": "application/json" } },
      );
    }
    if (expectedUpdatedAt && publishedRow?.updated_at) {
      const expectedMs = Date.parse(expectedUpdatedAt);
      const latestMs = Date.parse(publishedRow.updated_at);
      if (
        Number.isFinite(expectedMs) &&
        Number.isFinite(latestMs) &&
        Math.abs(expectedMs - latestMs) > 1000
      ) {
        return new Response(
          JSON.stringify({
            ok: false,
            code: "PUBLISH_CONFLICT",
            message:
              "Published homepage changed after this draft was opened. Reload before publishing.",
            latestUpdatedAt: publishedRow.updated_at,
          }),
          { status: 409, headers: { "Content-Type": "application/json" } },
        );
      }
    }

    const publishContent = content || draftRow?.content;

    if (!publishContent || !Object.keys(publishContent as Record<string, unknown>).length) {
      return new Response(JSON.stringify({ ok: false, message: "No draft content to publish" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    await snapshotPublished(supabase, publishedRow?.content);
    const { data: updated, error: updateErr } = await supabase
      .from("homepage_content")
      .upsert({ id: 1, content: publishContent }, { onConflict: "id" })
      .select("updated_at")
      .maybeSingle();
    if (updateErr) throw updateErr;
    await clearDraft(supabase, updated?.updated_at || null);

    return new Response(
      JSON.stringify({ ok: true, action: "publish", updatedAt: updated?.updated_at || null }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    return new Response(
      JSON.stringify({
        ok: false,
        message: error instanceof Error ? error.message : "Homepage action failed",
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
}

export const Route = createFileRoute("/api/admin/homepage")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const gate = await requireAdmin(request);
        if (!gate.ok) return adminJsonError(gate);

        try {
          const data = await readHomepage(gate.supabase);
          const draftContent = data.draft?.content;
          const publishedContent = data.published?.content;
          const draftExists = hasContent(draftContent);
          return new Response(
            JSON.stringify({
              ok: true,
              ...data,
              draftExists,
              draftDiffersFromPublished:
                draftExists && stableJson(draftContent) !== stableJson(publishedContent),
              publishedUpdatedAt: data.published?.updated_at || null,
              draftUpdatedAt: data.draft?.updated_at || null,
              draftBasePublishedUpdatedAt: data.draft?.published_updated_at || null,
            }),
            { status: 200, headers: { "Content-Type": "application/json" } },
          );
        } catch (error) {
          return new Response(
            JSON.stringify({
              ok: false,
              message: error instanceof Error ? error.message : "Failed to read homepage",
            }),
            { status: 500, headers: { "Content-Type": "application/json" } },
          );
        }
      },
      POST: async ({ request }) => {
        return handlePost(request);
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

        const parsed = z
          .object({
            content: contentSchema,
            publish: z.boolean().optional(),
            publishedUpdatedAt: z.string().nullable().optional(),
          })
          .safeParse(json);
        if (!parsed.success)
          return new Response(JSON.stringify({ ok: false, message: "Invalid input" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });

        if (parsed.data.publish) {
          return handlePost(
            new Request(request.url, {
              method: "POST",
              headers: request.headers,
              body: JSON.stringify({
                action: "publish",
                content: parsed.data.content,
                publishedUpdatedAt: parsed.data.publishedUpdatedAt,
              }),
            }),
          );
        }

        return handlePost(
          new Request(request.url, {
            method: "POST",
            headers: request.headers,
            body: JSON.stringify({
              action: "save-draft",
              content: parsed.data.content,
              publishedUpdatedAt: parsed.data.publishedUpdatedAt,
            }),
          }),
        );
      },
    },
  },
});
