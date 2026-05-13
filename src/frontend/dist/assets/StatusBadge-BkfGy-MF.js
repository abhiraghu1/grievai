import { c as createLucideIcon, j as jsxRuntimeExports, P as Priority, C as ComplaintStatus } from "./index-gAB6sp_w.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]];
const ChevronRight = createLucideIcon("chevron-right", __iconNode);
const priorityConfig = {
  [Priority.low]: {
    label: "Low",
    className: "bg-secondary text-secondary-foreground border border-border",
    dot: "bg-muted-foreground"
  },
  [Priority.medium]: {
    label: "Medium",
    className: "bg-yellow-100 text-yellow-800 border border-yellow-200",
    dot: "bg-yellow-500"
  },
  [Priority.high]: {
    label: "High",
    className: "bg-orange-100 text-orange-800 border border-orange-200",
    dot: "bg-orange-500"
  },
  [Priority.critical]: {
    label: "Critical",
    className: "bg-red-100 text-red-800 border border-red-200",
    dot: "bg-red-500"
  }
};
function PriorityBadge({
  priority,
  className = "",
  showDot = false
}) {
  const config = priorityConfig[priority] ?? {
    label: priority,
    className: "bg-muted text-muted-foreground",
    dot: "bg-muted-foreground"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: `inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${config.className} ${className}`,
      children: [
        showDot && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `w-1.5 h-1.5 rounded-full ${config.dot}` }),
        config.label
      ]
    }
  );
}
const statusConfig = {
  [ComplaintStatus.pending]: {
    label: "Pending",
    className: "bg-amber-100 text-amber-800 border border-amber-200"
  },
  [ComplaintStatus.under_review]: {
    label: "Under Review",
    className: "bg-blue-100 text-blue-800 border border-blue-200"
  },
  [ComplaintStatus.in_progress]: {
    label: "In Progress",
    className: "bg-indigo-100 text-indigo-800 border border-indigo-200"
  },
  [ComplaintStatus.resolved]: {
    label: "Resolved",
    className: "bg-emerald-100 text-emerald-800 border border-emerald-200"
  },
  [ComplaintStatus.rejected]: {
    label: "Rejected",
    className: "bg-red-100 text-red-800 border border-red-200"
  },
  [ComplaintStatus.escalated]: {
    label: "Escalated",
    className: "bg-orange-100 text-orange-800 border border-orange-200"
  }
};
function StatusBadge({ status, className = "" }) {
  const config = statusConfig[status] ?? {
    label: status,
    className: "bg-muted text-muted-foreground border border-border"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wide ${config.className} ${className}`,
      children: config.label
    }
  );
}
export {
  ChevronRight as C,
  PriorityBadge as P,
  StatusBadge as S
};
