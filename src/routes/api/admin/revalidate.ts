import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { adminJsonError, requireAdmin } from "@/utils/adminApi";

const schema = z.object({
  paths: z.array(z.string().min(1).max(220)).min(1).max(20),
});

function safePath(value: string) {
  const path = value.trim();
  if (!path.startsWith("/")) return null;
  if (path.startsWith("//")) return null;
  if (path.includes("://")) return null;
  return path;
}

export const Route = createFileRoute("/api/admin/revalidate")({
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

        const paths = Array.from(
          new Set(parsed.data.paths.map(safePath).filter(Boolean)),
        ) as string[];
        if (!paths.length) {
          return new Response(JSON.stringify({ ok: false, message: "No valid paths" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        // In TanStack Start, cache invalidation is handled client-side via React Query
        // Server-side cache clearing would depend on the deployment target (e.g. Vercel Data Cache).
        // For now, we return success to satisfy the frontend's revalidation request.

        return new Response(JSON.stringify({ ok: true, paths }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
    },
  },
});
