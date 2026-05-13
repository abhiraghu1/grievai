import { Priority } from "../types";

const priorityConfig: Record<
  Priority,
  { label: string; className: string; dot: string }
> = {
  [Priority.low]: {
    label: "Low",
    className: "bg-secondary text-secondary-foreground border border-border",
    dot: "bg-muted-foreground",
  },
  [Priority.medium]: {
    label: "Medium",
    className: "bg-yellow-100 text-yellow-800 border border-yellow-200",
    dot: "bg-yellow-500",
  },
  [Priority.high]: {
    label: "High",
    className: "bg-orange-100 text-orange-800 border border-orange-200",
    dot: "bg-orange-500",
  },
  [Priority.critical]: {
    label: "Critical",
    className: "bg-red-100 text-red-800 border border-red-200",
    dot: "bg-red-500",
  },
};

interface PriorityBadgeProps {
  priority: Priority;
  className?: string;
  showDot?: boolean;
}

export function PriorityBadge({
  priority,
  className = "",
  showDot = false,
}: PriorityBadgeProps) {
  const config = priorityConfig[priority] ?? {
    label: priority,
    className: "bg-muted text-muted-foreground",
    dot: "bg-muted-foreground",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${config.className} ${className}`}
    >
      {showDot && <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />}
      {config.label}
    </span>
  );
}
