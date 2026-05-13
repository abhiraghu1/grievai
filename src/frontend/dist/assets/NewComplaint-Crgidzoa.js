import { d as useNavigate, r as reactExports, j as jsxRuntimeExports, B as Button, L as Link, F as FileText } from "./index-gAB6sp_w.js";
import { I as Input } from "./input-D_jq1jL2.js";
import { L as Label } from "./label-D-gjLyCC.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CFLQn-0O.js";
import { T as Textarea } from "./textarea-DtTAO9UN.js";
import { a as useFileComplaint } from "./useBackend-DYJlfzgR.js";
import { C as CircleCheck } from "./circle-check-CrNJKRo4.js";
import { C as CircleAlert } from "./circle-alert-BRW3nJZk.js";
const LANGUAGES = [
  "English",
  "Hindi",
  "Bengali",
  "Telugu",
  "Marathi",
  "Tamil",
  "Gujarati",
  "Kannada",
  "Malayalam",
  "Punjabi"
];
const PRIORITIES = [
  { value: "low", label: "Low — General feedback" },
  { value: "medium", label: "Medium — Needs attention" },
  { value: "high", label: "High — Urgent issue" },
  { value: "critical", label: "Critical — Emergency" }
];
function NewComplaint() {
  const navigate = useNavigate();
  const fileComplaint = useFileComplaint();
  const [citizenName, setCitizenName] = reactExports.useState("");
  const [citizenMobile, setCitizenMobile] = reactExports.useState("");
  const [citizenState, setCitizenState] = reactExports.useState("");
  const [citizenDistrict, setCitizenDistrict] = reactExports.useState("");
  const [title, setTitle] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [language, setLanguage] = reactExports.useState("English");
  const [priority, setPriority] = reactExports.useState("medium");
  const [errorMsg, setErrorMsg] = reactExports.useState(null);
  const [successId, setSuccessId] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (successId) {
      const t = setTimeout(() => navigate({ to: "/track" }), 5e3);
      return () => clearTimeout(t);
    }
  }, [successId, navigate]);
  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg(null);
    if (!citizenName.trim() || !title.trim() || !description.trim()) {
      setErrorMsg("Name, title, and description are required.");
      return;
    }
    if (title.length > 500) {
      setErrorMsg("Title must be under 500 characters.");
      return;
    }
    if (description.length > 5e3) {
      setErrorMsg("Description must be under 5000 characters.");
      return;
    }
    const input = {
      citizenName: citizenName.trim(),
      citizenMobile: citizenMobile.trim() || void 0,
      citizenState: citizenState.trim() || void 0,
      citizenDistrict: citizenDistrict.trim() || void 0,
      title: title.trim(),
      description: description.trim(),
      language
    };
    const result = await fileComplaint.mutateAsync(input);
    if (result.__kind__ === "ok") {
      setSuccessId(result.ok);
    } else {
      setErrorMsg(result.err);
    }
  }
  if (successId) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-8rem)] flex items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-emerald-200 rounded-2xl p-10 text-center max-w-md w-full shadow-card",
        "data-ocid": "new_complaint.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-14 h-14 text-emerald-600 mx-auto mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-foreground mb-2", children: "Complaint Filed!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4", children: "Your grievance has been registered successfully." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-emerald-200 rounded-xl px-6 py-4 mb-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-1", children: "Your Complaint ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-mono text-primary tracking-wider", children: successId })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-5", children: "Save this ID to track your complaint status. Redirecting to track page in 5s..." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 justify-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                asChild: true,
                "data-ocid": "new_complaint.file_another_button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/complaint/new", onClick: () => setSuccessId(null), children: "File Another" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, "data-ocid": "new_complaint.track_button", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/track", children: "Track Complaint" }) })
          ] })
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold font-display text-foreground mb-1", children: "File a Complaint" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Submit your grievance to the appropriate government authority." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handleSubmit,
        className: "bg-card border border-border rounded-2xl p-6 shadow-card space-y-5",
        "data-ocid": "new_complaint.form",
        children: [
          errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3",
              "data-ocid": "new_complaint.error_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-red-700", children: errorMsg })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground uppercase tracking-wide mb-3", children: "Your Information" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "nc-name", children: [
                  "Full Name ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "nc-name",
                    value: citizenName,
                    onChange: (e) => setCitizenName(e.target.value),
                    placeholder: "Your full name",
                    "data-ocid": "new_complaint.name_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "nc-mobile", children: "Mobile Number" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "nc-mobile",
                    type: "tel",
                    value: citizenMobile,
                    onChange: (e) => setCitizenMobile(e.target.value),
                    placeholder: "+91 98765 43210",
                    "data-ocid": "new_complaint.mobile_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "nc-state", children: "State" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "nc-state",
                    value: citizenState,
                    onChange: (e) => setCitizenState(e.target.value),
                    placeholder: "e.g. Maharashtra",
                    "data-ocid": "new_complaint.state_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "nc-district", children: "District" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "nc-district",
                    value: citizenDistrict,
                    onChange: (e) => setCitizenDistrict(e.target.value),
                    placeholder: "e.g. Mumbai",
                    "data-ocid": "new_complaint.district_input"
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground uppercase tracking-wide mb-3", children: "Complaint Details" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "nc-title", children: [
                  "Complaint Title ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-1", children: [
                    "(",
                    title.length,
                    "/500)"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "nc-title",
                    value: title,
                    onChange: (e) => setTitle(e.target.value),
                    maxLength: 500,
                    placeholder: "Brief, clear title of the issue",
                    "data-ocid": "new_complaint.title_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "nc-desc", children: [
                  "Description ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-1", children: [
                    "(",
                    description.length,
                    "/5000)"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "nc-desc",
                    value: description,
                    onChange: (e) => setDescription(e.target.value),
                    maxLength: 5e3,
                    rows: 6,
                    placeholder: "Describe the issue in detail — location, people affected, what you've tried...",
                    "data-ocid": "new_complaint.description_textarea"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid sm:grid-cols-2 gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Language" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: language, onValueChange: setLanguage, children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "new_complaint.language_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: LANGUAGES.map((l) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: l, children: l }, l)) })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Priority" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Select,
                    {
                      value: priority,
                      onValueChange: (v) => setPriority(v),
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "new_complaint.priority_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: PRIORITIES.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: p.value, children: p.label }, p.value)) })
                      ]
                    }
                  )
                ] })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pt-2 border-t border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                size: "lg",
                className: "w-full font-semibold",
                disabled: fileComplaint.isPending,
                "data-ocid": "new_complaint.submit_button",
                children: fileComplaint.isPending ? "Submitting..." : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 mr-2" }),
                  " Submit Complaint"
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mt-2", children: "By submitting, you confirm this complaint is genuine and accurate." })
          ] })
        ]
      }
    )
  ] });
}
export {
  NewComplaint as default
};
