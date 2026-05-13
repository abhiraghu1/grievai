import { ComplaintStatus } from "../types";

const statusConfig: Record<
  ComplaintStatus,
  { label: string; className: string }
> = {
  [ComplaintStatus.pending]: {
    label: "Pending",
    className: "bg-amber-100 text-amber-800 border border-amber-200",
  },
  [ComplaintStatus.under_review]: {
    label: "Under Review",
    className: "bg-blue-100 text-blue-800 border border-blue-200",
  },
  [ComplaintStatus.in_progress]: {
    label: "In Progress",
    className: "bg-indigo-100 text-indigo-800 border border-indigo-200",
  },
  [ComplaintStatus.resolved]: {
    label: "Resolved",
    className: "bg-emerald-100 text-emerald-800 border border-emerald-200",
  },
  [ComplaintStatus.rejected]: {
    label: "Rejected",
    className: "bg-red-100 text-red-800 border border-red-200",
  },
  [ComplaintStatus.escalated]: {
    label: "Escalated",
    className: "bg-orange-100 text-orange-800 border border-orange-200",
  },
};

interface StatusBadgeProps {
  status: ComplaintStatus;
  className?: string;
}

export function StatusBadge({ status, className = "" }: StatusBadgeProps) {
  const config = statusConfig[status] ?? {
    label: status,
    className: "bg-muted text-muted-foreground border border-border",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide ${config.className} ${className}`}
    >
      {config.label}
    </span>
  );
}
