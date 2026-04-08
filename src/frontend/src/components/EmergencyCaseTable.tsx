import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAcceptCase, useRejectCase } from "@/hooks/useCaseActions";
import type { CaseId, EmergencyCase } from "@/types/emergency";
import { BLOOD_GROUP_LABELS, CONDITION_LABELS } from "@/types/emergency";
import { CheckCircle, Clock, Inbox, Loader2, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface ConditionBadgeProps {
  condition: EmergencyCase["condition"];
}

function ConditionBadge({ condition }: ConditionBadgeProps) {
  const map = {
    critical: "condition-critical",
    serious: "condition-serious",
    stabilized: "condition-stabilized",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-display font-600 ${map[condition] ?? ""}`}
    >
      {CONDITION_LABELS[condition]}
    </span>
  );
}

function timeAgo(nanos: bigint): string {
  const ms = Number(nanos / 1_000_000n);
  const diff = Date.now() - ms;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

interface CaseRowProps {
  ec: EmergencyCase;
}

function CaseRow({ ec }: CaseRowProps) {
  const accept = useAcceptCase();
  const reject = useRejectCase();
  const [pendingId, setPendingId] = useState<CaseId | null>(null);

  const handleAccept = async (id: CaseId) => {
    setPendingId(id);
    try {
      await accept.mutateAsync(id);
      toast.success("Case accepted — bed allocated successfully.");
    } catch {
      toast.error("Failed to accept case. Please try again.");
    } finally {
      setPendingId(null);
    }
  };

  const handleReject = async (id: CaseId) => {
    setPendingId(id);
    try {
      await reject.mutateAsync(id);
      toast.info("Case rejected and removed from queue.");
    } catch {
      toast.error("Failed to reject case. Please try again.");
    } finally {
      setPendingId(null);
    }
  };

  const isBusy = pendingId === ec.id;

  return (
    <tr
      className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors duration-150 group"
      data-ocid="case-row"
    >
      <td className="px-4 py-3.5">
        <div className="flex flex-col">
          <span className="font-display font-600 text-foreground text-sm truncate max-w-[140px]">
            {ec.patientName}
          </span>
          <span
            className="text-xs text-muted-foreground font-body truncate max-w-[140px]"
            title={ec.reason}
          >
            {ec.reason.length > 30 ? `${ec.reason.slice(0, 30)}…` : ec.reason}
          </span>
        </div>
      </td>
      <td className="px-4 py-3.5">
        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-muted text-foreground text-xs font-display font-700 border border-border tabular-nums">
          {BLOOD_GROUP_LABELS[ec.bloodGroup]}
        </span>
      </td>
      <td className="px-4 py-3.5">
        <ConditionBadge condition={ec.condition} />
      </td>
      <td className="px-4 py-3.5">
        <span className="text-sm font-body text-foreground tabular-nums">
          {ec.distanceKm.toFixed(1)} km
        </span>
      </td>
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-body">
          <Clock className="w-3.5 h-3.5 flex-shrink-0" />
          <span>{timeAgo(ec.createdAt)}</span>
        </div>
      </td>
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="h-8 px-3 text-xs font-display font-600 bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
            onClick={() => handleAccept(ec.id)}
            disabled={isBusy}
            aria-label={`Accept case for ${ec.patientName}`}
            data-ocid="accept-case-btn"
          >
            {isBusy && accept.isPending ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <CheckCircle className="w-3.5 h-3.5 mr-1" />
            )}
            Accept
          </Button>
          <Button
            size="sm"
            variant="outline"
            className="h-8 px-3 text-xs font-display font-600 border-destructive/40 text-destructive hover:bg-destructive/10 hover:border-destructive transition-smooth"
            onClick={() => handleReject(ec.id)}
            disabled={isBusy}
            aria-label={`Reject case for ${ec.patientName}`}
            data-ocid="reject-case-btn"
          >
            {isBusy && reject.isPending ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <XCircle className="w-3.5 h-3.5 mr-1" />
            )}
            Reject
          </Button>
        </div>
      </td>
    </tr>
  );
}

interface EmergencyCaseTableProps {
  cases: EmergencyCase[] | undefined;
  loading: boolean;
}

export function EmergencyCaseTable({
  cases,
  loading,
}: EmergencyCaseTableProps) {
  const columns = [
    "Patient",
    "Blood Group",
    "Condition",
    "Distance",
    "Arrived",
    "Actions",
  ];

  if (loading) {
    return (
      <div className="space-y-2 px-4 py-3" data-ocid="cases-loading">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-14 rounded-lg" />
        ))}
      </div>
    );
  }

  if (!cases || cases.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-16 px-4"
        data-ocid="cases-empty-state"
      >
        <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
          <Inbox className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-display font-700 text-foreground text-base mb-1">
          No active emergencies
        </h3>
        <p className="text-sm text-muted-foreground font-body text-center max-w-xs">
          All clear — no pending emergency cases at this time. New cases will
          appear here automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/40">
            {columns.map((col) => (
              <th
                key={col}
                className="px-4 py-3 text-left text-xs font-display font-600 text-muted-foreground uppercase tracking-wider whitespace-nowrap"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cases.map((ec) => (
            <CaseRow key={String(ec.id)} ec={ec} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
