import { createFileRoute } from "@tanstack/react-router";
import { AdminPageClient } from "@/components/admin/AdminPageClient";
import type { Tab } from "@/components/admin/types";
import { z } from "zod";

const searchSchema = z.object({
  tab: z.string().optional(),
});

export const Route = createFileRoute("/admin")({
  validateSearch: searchSchema,
  component: AdminRoute,
});

function AdminRoute() {
  const { tab } = Route.useSearch();
  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <AdminPageClient initialTab={(tab as Tab) || "builder"} />
    </div>
  );
}
