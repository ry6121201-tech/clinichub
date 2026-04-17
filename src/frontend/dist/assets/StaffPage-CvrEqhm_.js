import { u as useAuth, a as useNavigate, r as reactExports, j as jsxRuntimeExports, g as Badge, B as Button, e as Skeleton, U as Users, A as Avatar, q as AvatarFallback, c as ChevronRight, S as Stethoscope, d as ue, ae as __vitePreload, ag as Principal, af as JSON_KEY_PRINCIPAL, ah as base32Decode, ai as base32Encode, aj as getCrc32 } from "./index-LygqwQqj.js";
import { C as Card, c as CardContent } from "./card-DzzciN9t.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BFDe36J1.js";
import { I as Input } from "./input-DuEPjYIg.js";
import { L as Label } from "./label-CwY0mHz1.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D33_k2GG.js";
import { T as Tabs, a as TabsList, b as TabsTrigger } from "./tabs-3BTdFuxQ.js";
import { B as useListStaff, N as useCreateStaffMember } from "./use-backend-7IN2jTKH.js";
import { S as StaffRole } from "./backend.d-CyaIXytp.js";
import { P as Plus } from "./plus-G0XmLeK_.js";
import { M as Mail } from "./mail-CJVQy-RD.js";
import { P as Phone } from "./phone-Cv5Troha.js";
import "./index-LOQIx4wp.js";
import "./chevron-down-DWV7J4jl.js";
import "./check-CB88LrGl.js";
const ROLE_CFG = {
  [StaffRole.doctor]: {
    label: "Doctor",
    cls: "bg-primary/10 text-primary border-primary/20",
    avatarCls: "bg-primary/10 text-primary"
  },
  [StaffRole.receptionist]: {
    label: "Receptionist",
    cls: "bg-secondary/10 text-secondary border-secondary/20",
    avatarCls: "bg-secondary/10 text-secondary"
  },
  [StaffRole.admin]: {
    label: "Admin",
    cls: "bg-accent/10 text-accent border-accent/20",
    avatarCls: "bg-accent/10 text-accent"
  }
};
function RoleBadge({ role }) {
  const cfg = ROLE_CFG[role] ?? {
    label: role,
    cls: "bg-muted text-muted-foreground"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: `text-xs font-medium ${cfg.cls}`, children: cfg.label });
}
function StatusBadge({ isActive }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Badge,
    {
      variant: "outline",
      className: isActive ? "bg-primary/10 text-primary border-primary/20 text-xs" : "bg-muted text-muted-foreground border-border text-xs",
      children: isActive ? "Active" : "Inactive"
    }
  );
}
function StaffCard({
  member,
  index: index2,
  onClick
}) {
  const initials = `${member.firstName[0] ?? ""}${member.lastName[0] ?? ""}`.toUpperCase();
  const cfg = ROLE_CFG[member.role];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "button",
    {
      type: "button",
      className: "card-clinical p-4 text-left w-full group",
      onClick,
      "data-ocid": `staff.item.${index2}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-12 h-12 border-2 border-border shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          AvatarFallback,
          {
            className: `text-sm font-bold ${(cfg == null ? void 0 : cfg.avatarCls) ?? "bg-muted text-muted-foreground"}`,
            children: initials
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display font-semibold text-foreground text-sm truncate", children: [
              member.firstName,
              " ",
              member.lastName
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground shrink-0 mt-0.5 group-hover:text-primary transition-colors" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1.5 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RoleBadge, { role: member.role }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { isActive: member.isActive })
          ] }),
          member.specialization && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-1.5 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { className: "w-3 h-3 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: member.specialization })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-1.5 space-y-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-3 h-3 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: member.email })
            ] }),
            member.phone && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3 h-3 shrink-0" }),
              member.phone
            ] })
          ] })
        ] })
      ] })
    }
  );
}
const EMPTY_FORM = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  role: StaffRole.doctor,
  specialization: ""
};
function AddStaffDialog({
  open,
  onClose
}) {
  const createStaff = useCreateStaffMember();
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const set = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email) {
      ue.error("First name, last name, and email are required");
      return;
    }
    if (form.role === StaffRole.doctor && !form.specialization) {
      ue.error("Specialization is required for doctors");
      return;
    }
    try {
      const { Principal: Principal2 } = await __vitePreload(async () => {
        const { Principal: Principal3 } = await Promise.resolve().then(() => index);
        return { Principal: Principal3 };
      }, true ? void 0 : void 0);
      await createStaff.mutateAsync({
        input: {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          role: form.role,
          specialization: form.specialization
        },
        principal: Principal2.anonymous()
      });
      ue.success("Staff member added successfully");
      setForm(EMPTY_FORM);
      onClose();
    } catch {
      ue.error("Failed to add staff member");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "staff.add_dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Add Staff Member" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sf-first", children: "First Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "sf-first",
              placeholder: "Jane",
              value: form.firstName,
              onChange: (e) => set("firstName", e.target.value),
              "data-ocid": "staff.first_name_input",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sf-last", children: "Last Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "sf-last",
              placeholder: "Smith",
              value: form.lastName,
              onChange: (e) => set("lastName", e.target.value),
              "data-ocid": "staff.last_name_input",
              required: true
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sf-email", children: "Email" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "sf-email",
            type: "email",
            placeholder: "jane.smith@clinic.com",
            value: form.email,
            onChange: (e) => set("email", e.target.value),
            "data-ocid": "staff.email_input",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sf-phone", children: "Phone" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "sf-phone",
            placeholder: "+1 (555) 000-0000",
            value: form.phone,
            onChange: (e) => set("phone", e.target.value),
            "data-ocid": "staff.phone_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "sf-role", children: "Role" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: form.role,
            onValueChange: (v) => set("role", v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { id: "sf-role", "data-ocid": "staff.role_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: StaffRole.doctor, children: "Doctor" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: StaffRole.receptionist, children: "Receptionist" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: StaffRole.admin, children: "Admin" })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "sf-spec", children: [
          "Specialization",
          form.role === StaffRole.doctor && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive ml-1", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "sf-spec",
            placeholder: "e.g. Cardiology, General Practice",
            value: form.specialization,
            onChange: (e) => set("specialization", e.target.value),
            "data-ocid": "staff.specialization_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            className: "flex-1",
            onClick: onClose,
            "data-ocid": "staff.add_cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            className: "flex-1",
            disabled: createStaff.isPending,
            "data-ocid": "staff.add_submit_button",
            children: createStaff.isPending ? "Adding..." : "Add Member"
          }
        )
      ] })
    ] })
  ] }) });
}
function StaffPage() {
  const { role } = useAuth();
  const navigate = useNavigate();
  const { data: staff, isLoading } = useListStaff();
  const [filter, setFilter] = reactExports.useState("all");
  const [addOpen, setAddOpen] = reactExports.useState(false);
  const isAdmin = role === "admin";
  const filtered = (staff ?? []).filter((m) => {
    if (filter === "doctors") return m.role === StaffRole.doctor;
    if (filter === "receptionists") return m.role === StaffRole.receptionist;
    if (filter === "admins") return m.role === StaffRole.admin;
    return true;
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 md:p-7 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-3 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Staff Directory" }),
        staff && staff.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "secondary",
            className: "text-xs",
            "data-ocid": "staff.count_badge",
            children: staff.length
          }
        )
      ] }),
      isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: () => setAddOpen(true),
          className: "gap-2",
          "data-ocid": "staff.add_staff_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            "Add Staff Member"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Tabs, { value: filter, onValueChange: (v) => setFilter(v), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "all", "data-ocid": "staff.filter.all_tab", children: "All" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "doctors", "data-ocid": "staff.filter.doctors_tab", children: "Doctors" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        TabsTrigger,
        {
          value: "receptionists",
          "data-ocid": "staff.filter.receptionists_tab",
          children: "Receptionists"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "admins", "data-ocid": "staff.filter.admins_tab", children: "Admins" })
    ] }) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 rounded-lg" }, n)) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      CardContent,
      {
        className: "p-10 flex flex-col items-center text-center",
        "data-ocid": "staff.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-12 h-12 text-muted-foreground/30 mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No staff members found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: filter === "all" ? "Add a staff member to get started" : `No ${filter} in the system yet` }),
          isAdmin && filter === "all" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "mt-4 gap-2",
              onClick: () => setAddOpen(true),
              "data-ocid": "staff.empty_add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
                "Add Staff Member"
              ]
            }
          )
        ]
      }
    ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
        "data-ocid": "staff.list",
        children: filtered.map((member, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          StaffCard,
          {
            member,
            index: idx + 1,
            onClick: () => navigate({
              to: "/staff/$id",
              params: { id: member.id.toString() }
            })
          },
          member.id.toString()
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AddStaffDialog, { open: addOpen, onClose: () => setAddOpen(false) })
  ] });
}
const index = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  JSON_KEY_PRINCIPAL,
  Principal,
  base32Decode,
  base32Encode,
  getCrc32
}, Symbol.toStringTag, { value: "Module" }));
export {
  StaffPage as default
};
