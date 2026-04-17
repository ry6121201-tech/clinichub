import { h as createLucideIcon, a as useNavigate, l as useParams, u as useAuth, r as reactExports, j as jsxRuntimeExports, e as Skeleton, B as Button, S as Stethoscope, f as User, m as Separator, d as ue } from "./index-LygqwQqj.js";
import { C as Calendar } from "./calendar-B3PiBerM.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-DzzciN9t.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle, d as DialogFooter } from "./dialog-BFDe36J1.js";
import { T as Textarea } from "./textarea-CUjgEFVh.js";
import { F as useGetAppointment, n as useGetPatient, G as useGetStaff, H as useGetService, I as useUpdateAppointment, l as useCancelAppointment, d as useAvailableSlots } from "./use-backend-7IN2jTKH.js";
import { A as AppointmentStatus } from "./backend.d-CyaIXytp.js";
import { T as TriangleAlert } from "./triangle-alert-CPIhLncE.js";
import { A as ArrowLeft } from "./arrow-left-CFkfcI3Z.js";
import { C as CalendarDays } from "./calendar-days-C86bOGjd.js";
import { C as Clock } from "./clock-n1aNs2RM.js";
import { F as FileText } from "./file-text-DMQsdU7o.js";
import { P as Phone } from "./phone-Cv5Troha.js";
import { S as Save } from "./save-1jgYlWE1.js";
import "./chevron-down-DWV7J4jl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 20h9", key: "t2du7b" }],
  [
    "path",
    {
      d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",
      key: "1ykcvy"
    }
  ]
];
const PenLine = createLucideIcon("pen-line", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
function StatusBadge({ status }) {
  const config = {
    [AppointmentStatus.scheduled]: {
      className: "bg-primary/15 text-primary border-primary/30",
      label: "Scheduled"
    },
    [AppointmentStatus.completed]: {
      className: "bg-green-100 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-200 dark:border-green-800",
      label: "Completed"
    },
    [AppointmentStatus.cancelled]: {
      className: "bg-muted text-muted-foreground border-border",
      label: "Cancelled"
    },
    [AppointmentStatus.noShow]: {
      className: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800",
      label: "No Show"
    }
  };
  const { className, label } = config[status];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${className}`,
      children: label
    }
  );
}
function InfoRow({
  icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-md bg-muted flex items-center justify-center text-muted-foreground flex-shrink-0 mt-0.5", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mt-0.5", children: value ?? "—" })
    ] })
  ] });
}
function RescheduleDialog({
  open,
  onClose,
  appointmentId,
  staffId
}) {
  const [date, setDate] = reactExports.useState(void 0);
  const [slot, setSlot] = reactExports.useState(null);
  const updateMutation = useUpdateAppointment();
  const dateStr = date ? date.toISOString().split("T")[0] : "";
  const { data: slots = [], isLoading: slotsLoading } = useAvailableSlots(
    staffId,
    dateStr
  );
  const handleDateChange = (d) => {
    setDate(d);
    setSlot(null);
  };
  const handleConfirm = async () => {
    if (!slot) return;
    try {
      await updateMutation.mutateAsync({
        appointmentId,
        scheduledDate: slot.date,
        scheduledStartTime: slot.startTime,
        scheduledEndTime: slot.endTime,
        status: AppointmentStatus.scheduled
      });
      ue.success("Appointment rescheduled");
      onClose();
    } catch {
      ue.error("Failed to reschedule appointment");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: onClose, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-2xl",
      "data-ocid": "appointment.reschedule.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Reschedule Appointment" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 py-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Calendar,
            {
              mode: "single",
              selected: date,
              onSelect: handleDateChange,
              "data-ocid": "appointment.reschedule.date_picker",
              disabled: (d) => d < new Date((/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0))
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mb-3", children: date ? `Available on ${date.toLocaleDateString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric"
            })}` : "Select a date" }),
            !date ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Pick a date to see available time slots" }) : slotsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: [1, 2, 3, 4].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 rounded-lg" }, n)) }) : slots.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No slots available on this date" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: slots.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": `appointment.reschedule.slot.${s.startTime}`,
                onClick: () => setSlot(s),
                className: `p-2.5 rounded-lg text-xs font-medium border transition-smooth ${(slot == null ? void 0 : slot.startTime) === s.startTime && (slot == null ? void 0 : slot.date) === s.date ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:border-primary/50 text-foreground"}`,
                children: [
                  s.startTime,
                  " – ",
                  s.endTime
                ]
              },
              `${s.date}-${s.startTime}`
            )) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { className: "gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              variant: "outline",
              "data-ocid": "appointment.reschedule.cancel_button",
              onClick: onClose,
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              "data-ocid": "appointment.reschedule.confirm_button",
              onClick: handleConfirm,
              disabled: !slot || updateMutation.isPending,
              children: updateMutation.isPending ? "Saving..." : "Confirm Reschedule"
            }
          )
        ] })
      ]
    }
  ) });
}
function AppointmentDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/protected/appointments/$id" });
  const appointmentId = BigInt(id);
  const { role } = useAuth();
  const isStaff = role !== "patient" && role !== "guest";
  const isDoctor = role === "doctor" || role === "admin";
  const { data: appointment, isLoading } = useGetAppointment(appointmentId);
  const { data: patient } = useGetPatient((appointment == null ? void 0 : appointment.patientId) ?? null);
  const { data: staff } = useGetStaff((appointment == null ? void 0 : appointment.staffId) ?? null);
  const { data: service } = useGetService((appointment == null ? void 0 : appointment.serviceId) ?? null);
  const updateMutation = useUpdateAppointment();
  const cancelMutation = useCancelAppointment();
  const [rescheduleOpen, setRescheduleOpen] = reactExports.useState(false);
  const [editingNotes, setEditingNotes] = reactExports.useState(false);
  const [notesValue, setNotesValue] = reactExports.useState("");
  const handleStatusChange = async (newStatus) => {
    if (!appointment) return;
    try {
      await updateMutation.mutateAsync({
        appointmentId: appointment.id,
        status: newStatus
      });
      ue.success(`Appointment marked as ${newStatus}`);
    } catch {
      ue.error("Failed to update appointment status");
    }
  };
  const handleCancel = async () => {
    if (!appointment) return;
    try {
      await cancelMutation.mutateAsync(appointment.id);
      ue.success("Appointment cancelled");
      navigate({ to: "/appointments" });
    } catch {
      ue.error("Failed to cancel appointment");
    }
  };
  const handleSaveNotes = async () => {
    if (!appointment) return;
    try {
      await updateMutation.mutateAsync({
        appointmentId: appointment.id,
        notes: notesValue
      });
      ue.success("Notes saved");
      setEditingNotes(false);
    } catch {
      ue.error("Failed to save notes");
    }
  };
  const startEditNotes = () => {
    setNotesValue((appointment == null ? void 0 : appointment.notes) ?? "");
    setEditingNotes(true);
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "appointment.loading_state",
        className: "space-y-6 max-w-4xl mx-auto",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-xl" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-56 rounded-xl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-56 rounded-xl" })
          ] })
        ]
      }
    );
  }
  if (!appointment) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "appointment.error_state",
        className: "flex flex-col items-center justify-center py-20 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-12 h-12 text-muted-foreground mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-semibold text-foreground", children: "Appointment not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 mb-4", children: "This appointment may have been deleted or doesn't exist" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              "data-ocid": "appointment.back_button",
              onClick: () => navigate({ to: "/appointments" }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }),
                "Back to Appointments"
              ]
            }
          )
        ]
      }
    );
  }
  const isActive = appointment.status === AppointmentStatus.scheduled;
  const isDone = appointment.status === AppointmentStatus.completed;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "appointment.page", className: "space-y-6 max-w-4xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          "data-ocid": "appointment.back_link",
          onClick: () => navigate({ to: "/appointments" }),
          className: "self-start gap-1 h-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
            "All Appointments"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-display font-bold text-foreground", children: patient ? `${patient.firstName} ${patient.lastName}` : `Patient #${appointment.patientId.toString()}` }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Appointment #",
            appointment.id.toString()
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: appointment.status })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-4 h-4 text-primary" }),
          "Appointment Information"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-4 h-4" }),
              label: "Date",
              value: appointment.scheduledDate
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" }),
              label: "Time",
              value: `${appointment.scheduledStartTime} – ${appointment.scheduledEndTime}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4" }),
              label: "Service",
              value: (service == null ? void 0 : service.name) ?? `Service #${appointment.serviceId.toString()}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { className: "w-4 h-4" }),
              label: "Doctor",
              value: staff ? `Dr. ${staff.firstName} ${staff.lastName}` : `Staff #${appointment.staffId.toString()}`
            }
          ),
          (staff == null ? void 0 : staff.specialization) && /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4" }),
              label: "Specialization",
              value: staff.specialization
            }
          )
        ] })
      ] }),
      isStaff && patient && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-secondary" }),
          "Patient Information"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4" }),
              label: "Full Name",
              value: `${patient.firstName} ${patient.lastName}`
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-4 h-4" }),
              label: "Date of Birth",
              value: patient.dateOfBirth
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" }),
              label: "Phone",
              value: patient.phone
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            InfoRow,
            {
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4" }),
              label: "Email",
              value: patient.email
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: isStaff && patient ? "md:col-span-2" : "", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-4 h-4 text-muted-foreground" }),
            "Notes"
          ] }),
          isDoctor && !editingNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              className: "h-7 text-xs gap-1.5",
              "data-ocid": "appointment.edit_notes_button",
              onClick: startEditNotes,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(PenLine, { className: "w-3.5 h-3.5" }),
                "Edit"
              ]
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: editingNotes ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              "data-ocid": "appointment.notes_textarea",
              value: notesValue,
              onChange: (e) => setNotesValue(e.target.value),
              rows: 4,
              className: "resize-none",
              placeholder: "Enter appointment notes..."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                size: "sm",
                "data-ocid": "appointment.save_notes_button",
                onClick: handleSaveNotes,
                disabled: updateMutation.isPending,
                className: "h-8 gap-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3.5 h-3.5" }),
                  updateMutation.isPending ? "Saving..." : "Save Notes"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "ghost",
                size: "sm",
                "data-ocid": "appointment.cancel_edit_notes_button",
                onClick: () => setEditingNotes(false),
                className: "h-8",
                children: "Cancel"
              }
            )
          ] })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: appointment.notes || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground italic", children: "No notes added" }) }) })
      ] })
    ] }),
    isStaff && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-semibold", children: "Status Actions" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
          isActive && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "gap-2 border-green-300 text-green-700 hover:bg-green-50 dark:border-green-700 dark:text-green-400 dark:hover:bg-green-950",
                "data-ocid": "appointment.complete_button",
                onClick: () => handleStatusChange(AppointmentStatus.completed),
                disabled: updateMutation.isPending,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }),
                  "Mark Completed"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "gap-2 border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-400 dark:hover:bg-amber-950",
                "data-ocid": "appointment.no_show_button",
                onClick: () => handleStatusChange(AppointmentStatus.noShow),
                disabled: updateMutation.isPending,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4" }),
                  "Mark No Show"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                className: "gap-2",
                "data-ocid": "appointment.reschedule_button",
                onClick: () => setRescheduleOpen(true),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "w-4 h-4" }),
                  "Reschedule"
                ]
              }
            )
          ] }),
          (isActive || isDone) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              className: "gap-2 border-destructive/50 text-destructive hover:bg-destructive/10",
              "data-ocid": "appointment.cancel_button",
              onClick: handleCancel,
              disabled: cancelMutation.isPending,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-4 h-4" }),
                cancelMutation.isPending ? "Cancelling..." : "Cancel Appointment"
              ]
            }
          ),
          !isActive && !isDone && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }),
            "No further actions available for this status"
          ] })
        ] }),
        updateMutation.isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            "data-ocid": "appointment.loading_state",
            className: "text-xs text-muted-foreground mt-3",
            children: "Updating appointment..."
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Created:",
        " ",
        new Date(
          Number(appointment.createdAt) / 1e6
        ).toLocaleDateString()
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Updated:",
        " ",
        new Date(
          Number(appointment.updatedAt) / 1e6
        ).toLocaleDateString()
      ] })
    ] }),
    rescheduleOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
      RescheduleDialog,
      {
        open: rescheduleOpen,
        onClose: () => setRescheduleOpen(false),
        appointmentId: appointment.id,
        staffId: appointment.staffId
      }
    )
  ] });
}
export {
  AppointmentDetailPage as default
};
