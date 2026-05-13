import { c as createLucideIcon, f as useParams, u as useAuth, d as useNavigate, r as reactExports, R as Role, j as jsxRuntimeExports, b as Skeleton, B as Button, L as Link, C as ComplaintStatus } from "./index-gAB6sp_w.js";
import { L as Label } from "./label-D-gjLyCC.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CFLQn-0O.js";
import { T as Textarea } from "./textarea-DtTAO9UN.js";
import { S as StatusBadge, P as PriorityBadge, C as ChevronRight } from "./StatusBadge-BkfGy-MF.js";
import { g as useComplaintDetail, h as useUpdateComplaintStatus } from "./useBackend-DYJlfzgR.js";
import { C as CircleAlert } from "./circle-alert-BRW3nJZk.js";
import { C as CircleCheck } from "./circle-check-CrNJKRo4.js";
import { L as LoaderCircle } from "./loader-circle-CR94tstt.js";
import { C as Clock } from "./clock-BtLYTday.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const UserCheck = createLucideIcon("user-check", __iconNode);
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function StatusTimeline({ history }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: history.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex gap-3",
      "data-ocid": `admin_complaint.timeline_item.${idx + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0", children: idx === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary" }) }),
          idx < history.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-0.5 bg-border flex-1 mt-1 mb-1" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-5 min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: entry.status }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatDate(entry.timestamp) })
          ] }),
          entry.note && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80", children: entry.note })
        ] })
      ]
    },
    `${String(entry.timestamp)}-${idx}`
  )) });
}
function AdminComplaint() {
  const { id } = useParams({ from: "/admin/complaint/$id" });
  const { isLoggedIn, profile, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const complaintId = id ? BigInt(id) : null;
  const {
    data: complaint,
    isLoading,
    refetch
  } = useComplaintDetail(complaintId);
  const updateStatus = useUpdateComplaintStatus();
  const [newStatus, setNewStatus] = reactExports.useState("");
  const [note, setNote] = reactExports.useState("");
  const [updateSuccess, setUpdateSuccess] = reactExports.useState(false);
  const [updateError, setUpdateError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      navigate({ to: "/login" });
    }
    if (!authLoading && isLoggedIn && profile && profile.role !== Role.admin && profile.role !== Role.officer) {
      navigate({ to: "/dashboard" });
    }
  }, [isLoggedIn, profile, authLoading, navigate]);
  reactExports.useEffect(() => {
    if (complaint) {
      setNewStatus(complaint.status);
    }
  }, [complaint]);
  async function handleUpdateStatus(e) {
    e.preventDefault();
    if (!complaintId || !newStatus) return;
    setUpdateError(null);
    setUpdateSuccess(false);
    const result = await updateStatus.mutateAsync({
      id: complaintId,
      status: newStatus,
      note: note.trim() || null
    });
    if (result.__kind__ === "ok") {
      setUpdateSuccess(true);
      setNote("");
      refetch();
    } else {
      setUpdateError(result.err);
    }
  }
  if (isLoading || authLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "max-w-4xl mx-auto px-4 py-10",
        "data-ocid": "admin_complaint.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-32 mb-6" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full mb-6" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-60 w-full" })
        ]
      }
    );
  }
  if (!complaint) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-4xl mx-auto px-4 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl p-12 text-center",
        "data-ocid": "admin_complaint.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-foreground mb-1", children: "Complaint Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "The requested complaint could not be found." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              asChild: true,
              variant: "outline",
              "data-ocid": "admin_complaint.back_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
                " Back to Admin Panel"
              ] })
            }
          )
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        asChild: true,
        variant: "ghost",
        size: "sm",
        className: "text-muted-foreground",
        "data-ocid": "admin_complaint.back_link",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-1.5" }),
          " Back to Admin Panel"
        ] })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-2xl p-6 mb-6",
        "data-ocid": "admin_complaint.header_card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-sm text-primary font-mono bg-primary/8 px-2 py-1 rounded mb-2 inline-block", children: complaint.complaintId }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: complaint.title })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: complaint.status }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(PriorityBadge, { priority: complaint.priority, showDot: true })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80 mb-4 leading-relaxed", children: complaint.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-3 gap-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide block mb-0.5", children: "Citizen" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: complaint.citizenName })
            ] }),
            complaint.citizenMobile && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide block mb-0.5", children: "Mobile" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: complaint.citizenMobile })
            ] }),
            (complaint.citizenState || complaint.citizenDistrict) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide block mb-0.5", children: "Location" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: [complaint.citizenDistrict, complaint.citizenState].filter(Boolean).join(", ") })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide block mb-0.5", children: "Filed On" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: formatDate(complaint.createdAt) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide block mb-0.5", children: "Language" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: complaint.language })
            ] }),
            complaint.department && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground uppercase tracking-wide block mb-0.5", children: "Department" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: complaint.department })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-6",
          "data-ocid": "admin_complaint.update_panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-foreground mb-4 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "w-5 h-5 text-primary" }),
              " Update Status"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "form",
              {
                onSubmit: handleUpdateStatus,
                className: "space-y-4",
                "data-ocid": "admin_complaint.update_form",
                children: [
                  updateSuccess && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-3",
                      "data-ocid": "admin_complaint.success_state",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-emerald-600" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-emerald-700", children: "Status updated successfully." })
                      ]
                    }
                  ),
                  updateError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3",
                      "data-ocid": "admin_complaint.update_error_state",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-red-500 mt-0.5" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-red-700", children: updateError })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "New Status" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: newStatus, onValueChange: setNewStatus, children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "admin_complaint.status_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select status" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.values(ComplaintStatus).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: s, children: s.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase()) }, s)) })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "update-note", children: [
                      "Note",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "(optional)" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Textarea,
                      {
                        id: "update-note",
                        value: note,
                        onChange: (e) => setNote(e.target.value),
                        rows: 3,
                        placeholder: "Add context or instructions for the citizen...",
                        "data-ocid": "admin_complaint.note_textarea"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "submit",
                      className: "w-full",
                      disabled: updateStatus.isPending || !newStatus,
                      "data-ocid": "admin_complaint.update_submit_button",
                      children: updateStatus.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 mr-2 animate-spin" }),
                        "Updating..."
                      ] }) : "Update Status"
                    }
                  )
                ]
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-6",
          "data-ocid": "admin_complaint.timeline_panel",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-lg font-semibold text-foreground mb-4 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5 text-primary" }),
              " Status History"
            ] }),
            complaint.statusHistory.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(StatusTimeline, { history: complaint.statusHistory }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No status updates recorded yet." })
          ]
        }
      )
    ] })
  ] });
}
export {
  AdminComplaint as default
};
