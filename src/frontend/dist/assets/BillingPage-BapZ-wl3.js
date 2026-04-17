import { u as useAuth, r as reactExports, j as jsxRuntimeExports, B as Button, a as useNavigate, e as Skeleton, k as CreditCard, g as Badge, i as cn, c as ChevronRight, d as ue } from "./index-LygqwQqj.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-DzzciN9t.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BFDe36J1.js";
import { I as Input } from "./input-DuEPjYIg.js";
import { L as Label } from "./label-CwY0mHz1.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D33_k2GG.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-3BTdFuxQ.js";
import { e as useListInvoices, f as useMyInvoices, a as useListPatients, b as useListServices, g as useCreateInvoice } from "./use-backend-7IN2jTKH.js";
import { P as PaymentStatus } from "./backend.d-CyaIXytp.js";
import { P as Plus } from "./plus-G0XmLeK_.js";
import { D as DollarSign } from "./dollar-sign-B9Igj3L4.js";
import { C as CircleAlert } from "./circle-alert-Bozp2wkf.js";
import { T as TrendingUp } from "./trending-up-H_Xv9XZ0.js";
import "./index-LOQIx4wp.js";
import "./chevron-down-DWV7J4jl.js";
import "./check-CB88LrGl.js";
function fmt(cents) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
function fmtDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
const STATUS_STYLES = {
  [PaymentStatus.paid]: "bg-green-100 text-green-800 border-green-200",
  [PaymentStatus.unpaid]: "bg-red-100 text-red-800 border-red-200",
  [PaymentStatus.partial]: "bg-amber-100 text-amber-800 border-amber-200"
};
const STATUS_LABELS = {
  [PaymentStatus.paid]: "Paid",
  [PaymentStatus.unpaid]: "Unpaid",
  [PaymentStatus.partial]: "Partial"
};
function BillingSummary({ invoices }) {
  if (!invoices) return null;
  const now = /* @__PURE__ */ new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const totalOutstanding = invoices.filter(
    (inv) => inv.paymentStatus === PaymentStatus.unpaid || inv.paymentStatus === PaymentStatus.partial
  ).reduce((sum, inv) => sum + Number(inv.total) - Number(inv.amountPaid), 0);
  const thisMonthCollected = invoices.filter(
    (inv) => inv.paymentStatus === PaymentStatus.paid && Number(inv.updatedAt) / 1e6 >= monthStart
  ).reduce((sum, inv) => sum + Number(inv.amountPaid), 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-5 h-5 text-accent" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Total Outstanding" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold font-mono text-accent", children: [
          "$",
          (totalOutstanding / 100).toFixed(2)
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "This Month Collected" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold font-mono text-primary", children: [
          "$",
          (thisMonthCollected / 100).toFixed(2)
        ] })
      ] })
    ] }) })
  ] });
}
function InvoiceRow({
  invoice,
  idx,
  showPatient,
  onClick
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        className: "hidden md:table-row hover:bg-muted/30 cursor-pointer transition-colors",
        onClick,
        onKeyDown: (e) => e.key === "Enter" && onClick(),
        tabIndex: 0,
        "data-ocid": `billing.item.${idx + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5 font-medium text-foreground", children: [
            "#",
            invoice.id.toString()
          ] }),
          showPatient && /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3.5 text-muted-foreground", children: [
            "Patient #",
            invoice.patientId.toString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-muted-foreground", children: fmtDate(invoice.createdAt) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-muted-foreground", children: invoice.lineItems.map((li) => li.serviceName).join(", ") || "—" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-right font-mono font-semibold text-foreground", children: fmt(invoice.total) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: cn("text-xs", STATUS_STYLES[invoice.paymentStatus]),
              children: STATUS_LABELS[invoice.paymentStatus] ?? invoice.paymentStatus
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3.5 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground ml-auto" }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        className: "md:hidden w-full flex items-center justify-between py-3.5 hover:bg-muted/40 rounded-lg px-2 -mx-2 transition-colors text-left",
        onClick,
        "data-ocid": `billing.item.${idx + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
                "Invoice #",
                invoice.id.toString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                fmtDate(invoice.createdAt),
                " · ",
                fmt(invoice.total)
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: cn("text-xs", STATUS_STYLES[invoice.paymentStatus]),
                children: STATUS_LABELS[invoice.paymentStatus] ?? invoice.paymentStatus
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground" })
          ] })
        ]
      }
    )
  ] });
}
function InvoiceList({
  invoices,
  isLoading,
  showPatient,
  emptyLabel
}) {
  const navigate = useNavigate();
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2 p-2", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }, n)) });
  }
  if (!invoices || invoices.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-14", "data-ocid": "billing.empty_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-12 h-12 text-muted-foreground/30 mx-auto mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No invoices found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: emptyLabel })
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "billing.list", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm hidden md:table", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide", children: "Invoice #" }),
        showPatient && /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide", children: "Patient" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide", children: "Services" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide", children: "Amount" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide", children: "Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "w-8" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: invoices.map((invoice, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        InvoiceRow,
        {
          invoice,
          idx,
          showPatient,
          onClick: () => navigate({
            to: "/billing/$id",
            params: { id: invoice.id.toString() }
          })
        },
        invoice.id.toString()
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden divide-y divide-border px-2", children: invoices.map((invoice, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      InvoiceRow,
      {
        invoice,
        idx,
        showPatient,
        onClick: () => navigate({
          to: "/billing/$id",
          params: { id: invoice.id.toString() }
        })
      },
      invoice.id.toString()
    )) })
  ] });
}
function CreateInvoiceDialog({
  open,
  onClose
}) {
  const { data: patients } = useListPatients();
  const { data: services } = useListServices(false);
  const createInvoice = useCreateInvoice();
  const [patientId, setPatientId] = reactExports.useState("");
  const [appointmentId, setAppointmentId] = reactExports.useState("");
  const [selectedServiceId, setSelectedServiceId] = reactExports.useState("");
  const [notes, setNotes] = reactExports.useState("");
  async function handleSubmit() {
    if (!patientId || !appointmentId || !selectedServiceId) {
      ue.error("Please fill in all required fields.");
      return;
    }
    try {
      await createInvoice.mutateAsync({
        appointmentId: BigInt(appointmentId),
        tax: BigInt(0),
        notes,
        lineItems: [
          { serviceId: BigInt(selectedServiceId), quantity: BigInt(1) }
        ]
      });
      ue.success("Invoice created successfully.");
      onClose();
    } catch {
      ue.error("Failed to create invoice. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "billing.create_dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Create Invoice" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-patient", children: "Patient *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: patientId, onValueChange: setPatientId, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              id: "inv-patient",
              "data-ocid": "billing.patient_select",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select patient…" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: (patients ?? []).map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: p.id.toString(), children: [
            p.firstName,
            " ",
            p.lastName
          ] }, p.id.toString())) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-appt", children: "Appointment ID *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "inv-appt",
            type: "number",
            min: "1",
            value: appointmentId,
            onChange: (e) => setAppointmentId(e.target.value),
            placeholder: "e.g. 1",
            "data-ocid": "billing.appointment_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-service", children: "Service *" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: selectedServiceId,
            onValueChange: setSelectedServiceId,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                SelectTrigger,
                {
                  id: "inv-service",
                  "data-ocid": "billing.service_select",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select service…" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: (services ?? []).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: s.id.toString(), children: [
                s.name,
                " — ",
                fmt(s.price)
              ] }, s.id.toString())) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "inv-notes", children: "Notes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "inv-notes",
            value: notes,
            onChange: (e) => setNotes(e.target.value),
            placeholder: "Optional notes…",
            "data-ocid": "billing.notes_input"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onClose,
          "data-ocid": "billing.cancel_button",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          onClick: handleSubmit,
          disabled: createInvoice.isPending,
          "data-ocid": "billing.submit_button",
          children: createInvoice.isPending ? "Creating…" : "Create Invoice"
        }
      )
    ] })
  ] }) });
}
function BillingPage() {
  const { role } = useAuth();
  const isPatient = role === "patient";
  const isStaff = role === "admin" || role === "receptionist";
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const [showCreate, setShowCreate] = reactExports.useState(false);
  const { data: unpaidInvoices, isLoading: unpaidLoading } = useListInvoices(
    isPatient ? null : PaymentStatus.unpaid
  );
  const { data: paidInvoices, isLoading: paidLoading } = useListInvoices(
    isPatient ? null : PaymentStatus.paid
  );
  const { data: partialInvoices, isLoading: partialLoading } = useListInvoices(
    isPatient ? null : PaymentStatus.partial
  );
  const { data: myInvoices, isLoading: myLoading } = useMyInvoices();
  const allStaffInvoices = [
    ...unpaidInvoices ?? [],
    ...paidInvoices ?? [],
    ...partialInvoices ?? []
  ];
  const allStaffLoading = unpaidLoading || paidLoading || partialLoading;
  const filteredStaffInvoices = statusFilter === "all" ? allStaffInvoices : allStaffInvoices.filter((inv) => inv.paymentStatus === statusFilter);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 md:p-7 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Billing" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: isPatient ? "Your invoices and payments" : "Manage clinic invoices" })
      ] }),
      isStaff && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          className: "gap-2 self-start sm:self-auto",
          onClick: () => setShowCreate(true),
          "data-ocid": "billing.create_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            "Create Invoice"
          ]
        }
      )
    ] }),
    isStaff && !allStaffLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(BillingSummary, { invoices: allStaffInvoices }),
    isPatient ? (
      /* Patient view */
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border bg-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-4 h-4 text-primary" }),
          "My Invoices"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          InvoiceList,
          {
            invoices: myInvoices,
            isLoading: myLoading,
            showPatient: false,
            emptyLabel: "No invoices for your account yet."
          }
        ) })
      ] })
    ) : (
      /* Admin / Receptionist view */
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "all", onValueChange: setStatusFilter, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsTrigger, { value: "all", "data-ocid": "billing.all_tab", children: "All Invoices" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TabsTrigger,
            {
              value: PaymentStatus.unpaid,
              "data-ocid": "billing.unpaid_tab",
              children: "Unpaid"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TabsTrigger,
            {
              value: PaymentStatus.partial,
              "data-ocid": "billing.partial_tab",
              children: "Partial"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            TabsTrigger,
            {
              value: PaymentStatus.paid,
              "data-ocid": "billing.paid_tab",
              children: "Paid"
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: statusFilter, className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          InvoiceList,
          {
            invoices: filteredStaffInvoices,
            isLoading: allStaffLoading,
            showPatient: true,
            emptyLabel: statusFilter === "all" ? "No invoices yet." : `No ${statusFilter} invoices.`
          }
        ) }) }) })
      ] })
    ),
    showCreate && /* @__PURE__ */ jsxRuntimeExports.jsx(CreateInvoiceDialog, { open: true, onClose: () => setShowCreate(false) })
  ] });
}
export {
  BillingPage as default
};
