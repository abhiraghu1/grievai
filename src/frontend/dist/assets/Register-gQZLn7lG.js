import { c as createLucideIcon, u as useAuth, d as useNavigate, r as reactExports, j as jsxRuntimeExports, B as Button } from "./index-gAB6sp_w.js";
import { I as Input } from "./input-D_jq1jL2.js";
import { L as Label } from "./label-D-gjLyCC.js";
import { b as useRegisterUser } from "./useBackend-DYJlfzgR.js";
import { C as CircleCheck } from "./circle-check-CrNJKRo4.js";
import { C as CircleAlert } from "./circle-alert-BRW3nJZk.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserPlus = createLucideIcon("user-plus", __iconNode);
function Register() {
  const { isLoggedIn, isLoading } = useAuth();
  const navigate = useNavigate();
  const registerUser = useRegisterUser();
  const [name, setName] = reactExports.useState("");
  const [email, setEmail] = reactExports.useState("");
  const [mobile, setMobile] = reactExports.useState("");
  const [errorMsg, setErrorMsg] = reactExports.useState(null);
  const [success, setSuccess] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      navigate({ to: "/login" });
    }
  }, [isLoggedIn, isLoading, navigate]);
  reactExports.useEffect(() => {
    if (success) {
      const t = setTimeout(() => navigate({ to: "/dashboard" }), 2e3);
      return () => clearTimeout(t);
    }
  }, [success, navigate]);
  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || !email.trim()) {
      setErrorMsg("Name and email are required.");
      return;
    }
    const result = await registerUser.mutateAsync({
      name: name.trim(),
      email: email.trim(),
      mobile: mobile.trim() || null
    });
    if (result.__kind__ === "ok") {
      setSuccess(true);
    } else {
      setErrorMsg(result.err);
    }
  }
  if (success) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-8rem)] flex items-center justify-center px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-emerald-200 rounded-2xl p-10 text-center max-w-sm w-full shadow-card",
        "data-ocid": "register.success_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-12 h-12 text-emerald-600 mx-auto mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold text-foreground mb-2", children: "Registration Successful!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Redirecting to your dashboard..." })
        ]
      }
    ) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "bg-card border border-border rounded-2xl p-8 shadow-card",
      "data-ocid": "register.card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-7 h-7 text-primary" }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground text-center mb-1", children: "Create Profile" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center mb-6", children: "Complete your GrievAI citizen profile" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleSubmit,
            className: "space-y-4",
            "data-ocid": "register.form",
            children: [
              errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-4 py-3",
                  "data-ocid": "register.error_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-red-700", children: errorMsg })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "reg-name", children: [
                  "Full Name ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "reg-name",
                    value: name,
                    onChange: (e) => setName(e.target.value),
                    placeholder: "Rajesh Kumar",
                    "data-ocid": "register.name_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "reg-email", children: [
                  "Email Address ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "reg-email",
                    type: "email",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    placeholder: "you@example.com",
                    "data-ocid": "register.email_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "reg-mobile", children: [
                  "Mobile Number",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "(optional)" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "reg-mobile",
                    type: "tel",
                    value: mobile,
                    onChange: (e) => setMobile(e.target.value),
                    placeholder: "+91 98765 43210",
                    "data-ocid": "register.mobile_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "submit",
                  className: "w-full",
                  disabled: registerUser.isPending,
                  "data-ocid": "register.submit_button",
                  children: registerUser.isPending ? "Creating Profile..." : "Create Profile"
                }
              )
            ]
          }
        )
      ]
    }
  ) }) });
}
export {
  Register as default
};
