import { r as reactExports, j as jsxRuntimeExports, S as Shield, B as Button, L as Link, F as FileText, a as Search, b as Skeleton } from "./index-gAB6sp_w.js";
import { I as Input } from "./input-D_jq1jL2.js";
import { L as Label } from "./label-D-gjLyCC.js";
import { T as Textarea } from "./textarea-DtTAO9UN.js";
import { P as PriorityBadge, S as StatusBadge, C as ChevronRight } from "./StatusBadge-BkfGy-MF.js";
import { u as usePublicFeed, a as useFileComplaint } from "./useBackend-DYJlfzgR.js";
import { C as CircleCheck } from "./circle-check-CrNJKRo4.js";
import { C as CircleAlert } from "./circle-alert-BRW3nJZk.js";
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function Home() {
  const [name, setName] = reactExports.useState("");
  const [title, setTitle] = reactExports.useState("");
  const [desc, setDesc] = reactExports.useState("");
  const [state, setState] = reactExports.useState("");
  const [district, setDistrict] = reactExports.useState("");
  const [successId, setSuccessId] = reactExports.useState(null);
  const [errorMsg, setErrorMsg] = reactExports.useState(null);
  const { data: feed, isLoading: feedLoading } = usePublicFeed(10);
  const fileComplaint = useFileComplaint();
  async function handleQuickSubmit(e) {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || !title.trim() || !desc.trim()) {
      setErrorMsg("Name, title, and description are required.");
      return;
    }
    const input = {
      citizenName: name.trim(),
      title: title.trim(),
      description: desc.trim(),
      language: "English",
      citizenState: state.trim() || void 0,
      citizenDistrict: district.trim() || void 0
    };
    const result = await fileComplaint.mutateAsync(input);
    if (result.__kind__ === "ok") {
      setSuccessId(result.ok);
      setName("");
      setTitle("");
      setDesc("");
      setState("");
      setDistrict("");
    } else {
      setErrorMsg(result.err);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-primary text-primary-foreground py-16 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary-foreground/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-8 h-8 text-primary-foreground" }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl sm:text-5xl font-bold font-display tracking-tight mb-3", children: "GrievAI" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg text-primary-foreground/80 mb-2 max-w-xl mx-auto", children: "India's AI-powered Civic Grievance Redressal Platform" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-primary-foreground/60 mb-8", children: "File complaints, track status, and get timely resolutions from government authorities." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            asChild: true,
            size: "lg",
            className: "bg-primary-foreground text-primary font-semibold hover:bg-primary-foreground/90",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/complaint/new", "data-ocid": "home.full_complaint_button", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 mr-2" }),
              " File Full Complaint"
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            asChild: true,
            size: "lg",
            variant: "outline",
            className: "border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/track", "data-ocid": "home.track_button", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "w-4 h-4 mr-2" }),
              " Track Complaint"
            ] })
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 border-b border-border py-12 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-display text-foreground mb-1", children: "Quick Complaint" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "File a complaint quickly without registration" }),
      successId ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-emerald-50 border border-emerald-200 rounded-xl p-6 flex flex-col items-center text-center",
          "data-ocid": "home.success_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-emerald-600 mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-emerald-900 mb-1", children: "Complaint Filed Successfully!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-emerald-700 mb-3", children: "Your complaint has been registered." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-emerald-200 rounded-lg px-5 py-3 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5", children: "Your Complaint ID" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-mono text-primary tracking-wider", children: successId })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  onClick: () => setSuccessId(null),
                  "data-ocid": "home.file_another_button",
                  children: "File Another"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, size: "sm", "data-ocid": "home.track_new_button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/track", children: "Track Status" }) })
            ] })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "form",
        {
          onSubmit: handleQuickSubmit,
          className: "bg-card border border-border rounded-xl p-6 space-y-4 shadow-card",
          "data-ocid": "home.quick_form",
          children: [
            errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3",
                "data-ocid": "home.form_error_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-red-700", children: errorMsg })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "quick-name", children: [
                  "Your Name ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "quick-name",
                    value: name,
                    onChange: (e) => setName(e.target.value),
                    placeholder: "Full name",
                    "data-ocid": "home.name_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "quick-title", children: [
                  "Complaint Title ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "quick-title",
                    value: title,
                    onChange: (e) => setTitle(e.target.value),
                    placeholder: "Brief title",
                    "data-ocid": "home.title_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "quick-state", children: "State" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "quick-state",
                    value: state,
                    onChange: (e) => setState(e.target.value),
                    placeholder: "e.g. Maharashtra",
                    "data-ocid": "home.state_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "quick-district", children: "District" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "quick-district",
                    value: district,
                    onChange: (e) => setDistrict(e.target.value),
                    placeholder: "e.g. Mumbai",
                    "data-ocid": "home.district_input"
                  }
                )
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "quick-desc", children: [
                "Description ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Textarea,
                {
                  id: "quick-desc",
                  value: desc,
                  onChange: (e) => setDesc(e.target.value),
                  placeholder: "Describe your grievance in detail...",
                  rows: 4,
                  "data-ocid": "home.description_textarea"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                className: "w-full",
                disabled: fileComplaint.isPending,
                "data-ocid": "home.submit_button",
                children: fileComplaint.isPending ? "Submitting..." : "Submit Complaint"
              }
            )
          ]
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-12 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-display text-foreground mb-1", children: "Recent Complaints" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Latest grievances filed by citizens across India" }),
      feedLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "home.feed_loading_state", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-lg p-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-64 mb-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-40" })
          ]
        },
        i
      )) }) : !(feed == null ? void 0 : feed.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-xl p-10 text-center",
          "data-ocid": "home.feed_empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "No complaints filed yet. Be the first to file one." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: feed.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-lg p-4 flex items-center justify-between gap-4 hover:border-primary/30 transition-colors",
          "data-ocid": `home.feed_item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "text-xs text-primary font-mono bg-primary/8 px-1.5 py-0.5 rounded", children: item.complaintId }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: item.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: formatDate(item.createdAt) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(PriorityBadge, { priority: item.priority }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: item.status })
            ] })
          ]
        },
        item.complaintId
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, variant: "outline", "data-ocid": "home.view_all_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/track", children: [
        "Track a Complaint ",
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
      ] }) }) })
    ] }) })
  ] });
}
export {
  Home as default
};
