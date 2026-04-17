import { h as createLucideIcon, u as useAuth, a as useNavigate, r as reactExports, j as jsxRuntimeExports, B as Button, U as Users, e as Skeleton, A as Avatar, q as AvatarFallback, g as Badge, c as ChevronRight } from "./index-LygqwQqj.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-DzzciN9t.js";
import { I as Input } from "./input-DuEPjYIg.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-DlUHxBnN.js";
import { a as useListPatients, m as useSearchPatients } from "./use-backend-7IN2jTKH.js";
import { P as Plus } from "./plus-G0XmLeK_.js";
import { S as Search } from "./search-Dlrv741Y.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
  ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
];
const UserRound = createLucideIcon("user-round", __iconNode);
function patientInitials(first, last) {
  return `${first[0] ?? ""}${last[0] ?? ""}`.toUpperCase();
}
function calcAge(dob) {
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return "—";
  const yrs = Math.floor(
    (Date.now() - birth.getTime()) / (365.25 * 24 * 60 * 60 * 1e3)
  );
  return `${yrs} yrs`;
}
function PatientDirectory() {
  const { role } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = reactExports.useState("");
  const [debounced, setDebounced] = reactExports.useState("");
  reactExports.useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(t);
  }, [query]);
  const { data: allPatients, isLoading: allLoading } = useListPatients();
  const { data: searchResults, isLoading: searchLoading } = useSearchPatients(debounced);
  const patients = debounced ? searchResults ?? [] : allPatients ?? [];
  const isLoading = debounced ? searchLoading : allLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 md:p-7 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Patients" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: isLoading ? "Loading…" : `${patients.length} patient${patients.length !== 1 ? "s" : ""} registered` })
      ] }),
      (role === "admin" || role === "receptionist") && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => navigate({ to: "/patients/new" }),
          className: "gap-2 shrink-0",
          "data-ocid": "patients.register_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            "Register New Patient"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          placeholder: "Search by name, phone, or email…",
          value: query,
          onChange: (e) => setQuery(e.target.value),
          className: "pl-9",
          "data-ocid": "patients.search_input"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border bg-card hidden md:block", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4 text-primary" }),
        "Patient Directory"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 space-y-3", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-lg" }, n)) }) : patients.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-16", "data-ocid": "patients.empty_state", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserRound, { className: "w-12 h-12 text-muted-foreground/30 mx-auto mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No patients found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: debounced ? `No results for "${debounced}"` : "Register the first patient to get started" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold", children: "Patient" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold", children: "DOB / Age" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold", children: "Phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold", children: "Gender" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "font-semibold text-right", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: patients.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TableRow,
          {
            className: "hover:bg-muted/30 cursor-pointer transition-colors",
            "data-ocid": `patients.item.${idx + 1}`,
            onClick: () => navigate({
              to: "/patients/$id",
              params: { id: p.id.toString() }
            }),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-8 h-8 border border-border shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary text-xs font-bold", children: patientInitials(p.firstName, p.lastName) }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-foreground text-sm", children: [
                    p.firstName,
                    " ",
                    p.lastName
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate max-w-[200px]", children: p.email })
                ] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: p.dateOfBirth }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground ml-2 text-xs", children: [
                  "(",
                  calcAge(p.dateOfBirth),
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-foreground", children: p.phone }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs capitalize", children: p.gender }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "sm",
                  className: "text-primary hover:text-primary/80 h-7 text-xs gap-1",
                  onClick: (e) => {
                    e.stopPropagation();
                    navigate({
                      to: "/patients/$id",
                      params: { id: p.id.toString() }
                    });
                  },
                  "data-ocid": `patients.view_button.${idx + 1}`,
                  children: [
                    "View",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5" })
                  ]
                }
              ) })
            ]
          },
          p.id.toString()
        )) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden space-y-3", children: isLoading ? [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20 rounded-lg" }, n)) : patients.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-16 bg-card rounded-lg border border-border",
        "data-ocid": "patients.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(UserRound, { className: "w-12 h-12 text-muted-foreground/30 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No patients found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: debounced ? `No results for "${debounced}"` : "Register the first patient" })
        ]
      }
    ) : patients.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "w-full text-left bg-card border border-border rounded-lg p-4 flex items-center gap-3 hover:bg-muted/40 transition-colors",
        onClick: () => navigate({
          to: "/patients/$id",
          params: { id: p.id.toString() }
        }),
        "data-ocid": `patients.item.${idx + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-10 h-10 border border-border shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary text-sm font-bold", children: patientInitials(p.firstName, p.lastName) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-sm text-foreground truncate", children: [
              p.firstName,
              " ",
              p.lastName
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              p.phone,
              " · ",
              p.dateOfBirth
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground shrink-0" })
        ]
      },
      p.id.toString()
    )) })
  ] });
}
function PatientsPage() {
  const { role, patientProfile, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  reactExports.useEffect(() => {
    if (!authLoading && role === "patient" && patientProfile) {
      navigate({
        to: "/patients/$id",
        params: { id: patientProfile.id.toString() }
      });
    }
  }, [authLoading, role, patientProfile, navigate]);
  if (!authLoading && role === "patient") {
    return null;
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PatientDirectory, {});
}
export {
  PatientsPage as default
};
