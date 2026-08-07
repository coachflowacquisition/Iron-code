import type { Lead } from "@/components/admin/types";
import { Mail, Trash2 } from "lucide-react";

type Props = {
  lead: Lead | null;
  onDelete?: () => void;
};

function selectedTier(lead: Lead) {
  return (lead.selected_tier || lead.business_type || "").trim();
}

export function LeadDetails({ lead, onDelete }: Props) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="text-sm font-bold">Lead details</div>
        {lead && onDelete ? (
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-rose-400/20 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/20"
            onClick={onDelete}
          >
            <Trash2 className="h-4 w-4" />
            Delete
          </button>
        ) : null}
      </div>
      {lead ? (
        <div className="flex flex-col gap-4 text-sm">
          <div>
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              Status
            </div>
            <div className="mt-1 font-semibold">{lead.status}</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              Name
            </div>
            <div className="mt-1 font-semibold">{lead.name}</div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              Email
            </div>
            <div className="mt-1 flex items-center justify-between gap-3">
              <div className="truncate font-semibold">{lead.email}</div>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-3 py-2 text-xs font-semibold text-foreground hover:bg-muted"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(lead.email);
                  } catch {}
                }}
              >
                <Mail className="h-4 w-4" />
                Copy
              </button>
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              Phone
            </div>
            <div className="mt-1 font-semibold">{lead.phone || "—"}</div>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="text-xs uppercase tracking-wide text-muted-foreground">
                Selected Tier
              </div>
              <div className="mt-1 font-semibold">{selectedTier(lead) || "—"}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wide text-muted-foreground">
                Business Type
              </div>
              <div className="mt-1 font-semibold">{lead.business_type || "—"}</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wide text-muted-foreground">
                Revenue
              </div>
              <div className="mt-1 font-semibold">{lead.revenue || "—"}</div>
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-wide text-muted-foreground">
              Message
            </div>
            <div className="mt-1 whitespace-pre-wrap rounded-lg bg-card p-3 text-foreground">
              {lead.message || "—"}
            </div>
          </div>
        </div>
      ) : (
        <div className="text-sm text-muted-foreground">
          Select a lead to see details.
        </div>
      )}
    </div>
  );
}
