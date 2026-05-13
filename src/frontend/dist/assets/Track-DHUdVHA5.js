import { r as reactExports, j as jsxRuntimeExports, B as Button, a as Search } from "./index-gAB6sp_w.js";
import { I as Input } from "./input-D_jq1jL2.js";
import { S as StatusBadge, P as PriorityBadge, C as ChevronRight } from "./StatusBadge-BkfGy-MF.js";
import { c as useTrackComplaint } from "./useBackend-DYJlfzgR.js";
import { L as LoaderCircle } from "./loader-circle-CR94tstt.js";
import { C as CircleAlert } from "./circle-alert-BRW3nJZk.js";
import { C as Clock } from "./clock-BtLYTday.js";
import { C as CircleCheck } from "./circle-check-CrNJKRo4.js";
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function normalizeId(raw) {
  const trimmed = raw.trim();
  if (trimmed.match(/^[0-9]+$/)) {
    return `GRIEVA/2025/${trimmed.padStart(6, "0")}`;
  }
  return trimmed.toUpperCase();
}
function StatusTimeline({ history }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-0", children: history.map((entry, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex gap-3",
      "data-ocid": `track.timeline_item.${idx + 1}`,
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
function ComplaintDetail({ complaint }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-xs text-primary font-mono bg-primary/8 px-2 py-1 rounded mb-2 inline-block", children: complaint.complaintId }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground", children: complaint.title })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-1.5 flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: complaint.status }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(PriorityBadge, { priority: complaint.priority, showDot: true })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: complaint.description }),
      complaint.citizenState && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2", children: [
        "📍",
        " ",
        complaint.citizenDistrict ? `${complaint.citizenDistrict}, ` : "",
        complaint.citizenState
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-sm font-semibold text-foreground mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-primary" }),
        "Status History"
      ] }),
      complaint.statusHistory.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(StatusTimeline, { history: complaint.statusHistory }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No status updates yet." })
    ] })
  ] });
}
function Track() {
  const [input, setInput] = reactExports.useState("");
  const [searchId, setSearchId] = reactExports.useState("");
  const {
    data: complaint,
    isLoading,
    isFetching
  } = useTrackComplaint(searchId);
  function handleSearch(e) {
    e.preventDefault();
    setSearchId(normalizeId(input));
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold font-display text-foreground mb-1", children: "Track Complaint" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Enter your complaint ID to view its current status and history." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handleSearch,
        className: "flex gap-2 mb-8",
        "data-ocid": "track.search_form",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: input,
              onChange: (e) => setInput(e.target.value),
              placeholder: "GRIEVA/2025/000001 or just 1",
              className: "flex-1",
              "data-ocid": "track.search_input"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "submit",
              disabled: !input.trim() || isFetching,
              "data-ocid": "track.search_button",
              children: [
                isFetching ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 hidden sm:inline", children: "Search" })
              ]
            }
          )
        ]
      }
    ),
    isLoading && searchId && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 py-12 justify-center",
        "data-ocid": "track.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-6 h-6 animate-spin text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Looking up complaint..." })
        ]
      }
    ),
    !isLoading && searchId && complaint === null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl p-10 text-center",
        "data-ocid": "track.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-foreground mb-1", children: "Complaint Not Found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "No complaint found with ID ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: searchId }),
            ". Please verify the ID and try again."
          ] })
        ]
      }
    ),
    !isLoading && complaint && /* @__PURE__ */ jsxRuntimeExports.jsx(ComplaintDetail, { complaint }),
    !searchId && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-muted/30 border border-dashed border-border rounded-xl p-10 text-center",
        "data-ocid": "track.idle_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Enter a complaint ID above to see its status and history." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1", children: [
            "Format:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "bg-muted px-1 rounded", children: "GRIEVA/2025/000001" }),
            " or just the number"
          ] })
        ]
      }
    )
  ] });
}
export {
  Track as default
};
