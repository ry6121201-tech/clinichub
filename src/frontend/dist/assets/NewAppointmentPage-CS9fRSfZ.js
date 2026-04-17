import { a as useNavigate, u as useAuth, r as reactExports, j as jsxRuntimeExports, B as Button, b as ChevronLeft, U as Users, S as Stethoscope, c as ChevronRight, d as ue, e as Skeleton, f as User, g as Badge } from "./index-LygqwQqj.js";
import { C as Calendar } from "./calendar-B3PiBerM.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-DzzciN9t.js";
import { L as Label } from "./label-CwY0mHz1.js";
import { T as Textarea } from "./textarea-CUjgEFVh.js";
import { u as useCreateAppointment, a as useListPatients, b as useListServices, c as useListProviders, d as useAvailableSlots } from "./use-backend-7IN2jTKH.js";
import { C as ClipboardList } from "./clipboard-list-BlqGq1pp.js";
import { C as CalendarDays } from "./calendar-days-C86bOGjd.js";
import { C as Check } from "./check-CB88LrGl.js";
import { S as Search } from "./search-Dlrv741Y.js";
import { C as CircleAlert } from "./circle-alert-Bozp2wkf.js";
import { C as Clock } from "./clock-n1aNs2RM.js";
import "./chevron-down-DWV7J4jl.js";
const STEPS_PATIENT = [
  { label: "Service", icon: ClipboardList },
  { label: "Provider", icon: Stethoscope },
  { label: "Date & Time", icon: CalendarDays },
  { label: "Confirm", icon: Check }
];
const STEPS_STAFF = [
  { label: "Patient", icon: Users },
  { label: "Service", icon: ClipboardList },
  { label: "Provider", icon: Stethoscope },
  { label: "Date & Time", icon: CalendarDays },
  { label: "Confirm", icon: Check }
];
function StepIndicator({
  current,
  steps
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": "new_appointment.steps",
      className: "flex items-center justify-center gap-0 mb-8",
      children: steps.map((step, i) => {
        const Icon = step.icon;
        const done = i < current;
        const active = i === current;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `w-9 h-9 rounded-full flex items-center justify-center border-2 transition-smooth ${done ? "bg-primary border-primary text-primary-foreground" : active ? "bg-primary/10 border-primary text-primary" : "bg-card border-border text-muted-foreground"}`,
                children: done ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-4 h-4" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-xs font-medium hidden sm:block ${active ? "text-primary" : done ? "text-foreground" : "text-muted-foreground"}`,
                children: step.label
              }
            )
          ] }),
          i < steps.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-0.5 w-12 sm:w-20 mx-1 mb-4 sm:mb-3 transition-smooth ${done ? "bg-primary" : "bg-border"}`
            }
          )
        ] }, step.label);
      })
    }
  );
}
function PatientStep({
  selected,
  onSelect
}) {
  const { data: patients = [], isLoading } = useListPatients();
  const [search, setSearch] = reactExports.useState("");
  const filtered = patients.filter((p) => {
    const q = search.toLowerCase();
    return !q || p.firstName.toLowerCase().includes(q) || p.lastName.toLowerCase().includes(q) || p.email.toLowerCase().includes(q);
  });
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3, 4].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-xl" }, n)) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          placeholder: "Search patients by name or email…",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          className: "w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary",
          "data-ocid": "new_appointment.patient_search_input"
        }
      )
    ] }),
    filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "new_appointment.patients.empty_state",
        className: "text-center py-12",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "No patients found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Try a different search term" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
        "data-ocid": "new_appointment.patients.list",
        children: filtered.map((patient) => {
          const isSelected = (selected == null ? void 0 : selected.id.toString()) === patient.id.toString();
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `new_appointment.patient.${patient.id.toString()}`,
              onClick: () => onSelect(patient),
              className: `text-left p-4 rounded-xl border-2 transition-smooth ${isSelected ? "border-primary bg-primary/5 shadow-md" : "border-border bg-card hover:border-primary/50 hover:shadow-sm"}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-sm text-foreground truncate", children: [
                      patient.firstName,
                      " ",
                      patient.lastName
                    ] }),
                    isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full bg-primary flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-2.5 h-2.5 text-primary-foreground" }) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: patient.email })
                ] })
              ] })
            },
            patient.id.toString()
          );
        })
      }
    )
  ] });
}
function ServiceStep({
  selected,
  onSelect
}) {
  const { data: services = [], isLoading } = useListServices();
  const active = services.filter((s) => s.isActive);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 rounded-xl" }, n)) });
  }
  if (active.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "new_appointment.services.empty_state",
        className: "text-center py-12",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "No services available" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Contact the clinic to set up services" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
      "data-ocid": "new_appointment.services.list",
      children: active.map((service) => {
        const isSelected = (selected == null ? void 0 : selected.id) === service.id;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `new_appointment.service.${service.id.toString()}`,
            onClick: () => onSelect(service),
            className: `text-left p-4 rounded-xl border-2 transition-smooth hover:shadow-md ${isSelected ? "border-primary bg-primary/5 shadow-md" : "border-border bg-card hover:border-primary/50"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm text-foreground line-clamp-1", children: service.name }),
                isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-3 h-3 text-primary-foreground" }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 mb-3", children: service.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                  service.durationMinutes.toString(),
                  " min"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-sm text-primary", children: [
                  "$",
                  (Number(service.price) / 100).toFixed(2)
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "mt-2 text-xs", children: service.category })
            ]
          },
          service.id.toString()
        );
      })
    }
  );
}
function ProviderStep({
  selected,
  onSelect
}) {
  const { data: providers = [], isLoading } = useListProviders();
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [1, 2, 3, 4].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 rounded-xl" }, n)) });
  }
  if (providers.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "new_appointment.providers.empty_state",
        className: "text-center py-12",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "No providers available" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
      "data-ocid": "new_appointment.providers.list",
      children: providers.map((provider) => {
        const isSelected = (selected == null ? void 0 : selected.id) === provider.id;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": `new_appointment.provider.${provider.id.toString()}`,
            onClick: () => onSelect(provider),
            className: `text-left p-4 rounded-xl border-2 transition-smooth ${isSelected ? "border-primary bg-primary/5 shadow-md" : "border-border bg-card hover:border-primary/50 hover:shadow-sm"}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-secondary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-sm text-foreground truncate", children: [
                    "Dr. ",
                    provider.firstName,
                    " ",
                    provider.lastName
                  ] }),
                  isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full bg-primary flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-2.5 h-2.5 text-primary-foreground" }) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 truncate", children: provider.specialization })
              ] })
            ] })
          },
          provider.id.toString()
        );
      })
    }
  );
}
function DateTimeStep({
  provider,
  selectedDate,
  selectedSlot,
  onDateChange,
  onSlotSelect
}) {
  const dateStr = selectedDate ? selectedDate.toISOString().split("T")[0] : "";
  const { data: slots = [], isLoading: slotsLoading } = useAvailableSlots(
    (provider == null ? void 0 : provider.id) ?? null,
    dateStr
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border border-border shadow-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Calendar,
      {
        mode: "single",
        selected: selectedDate,
        onSelect: onDateChange,
        "data-ocid": "new_appointment.date_picker",
        disabled: (date) => date < new Date((/* @__PURE__ */ new Date()).setHours(0, 0, 0, 0))
      }
    ) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mb-4", children: selectedDate ? `Available times for ${selectedDate.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
      })}` : "Select a date first" }),
      !selectedDate ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-8 h-8 text-muted-foreground mx-auto mb-2" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Pick a date to see available slots" })
      ] }) : slotsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2", children: [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-lg" }, n)) }) : slots.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "new_appointment.slots.empty_state",
          className: "text-center py-8",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-8 h-8 text-muted-foreground mx-auto mb-2" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No slots available" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Try a different date" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-2 sm:grid-cols-3 gap-2",
          "data-ocid": "new_appointment.slots.list",
          children: slots.map((slot) => {
            const isSelected = (selectedSlot == null ? void 0 : selectedSlot.startTime) === slot.startTime && (selectedSlot == null ? void 0 : selectedSlot.date) === slot.date;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": `new_appointment.slot.${slot.startTime}`,
                onClick: () => onSlotSelect(slot),
                className: `p-3 rounded-lg border text-sm font-medium transition-smooth ${isSelected ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:border-primary/50 hover:bg-primary/5 text-foreground"}`,
                children: [
                  slot.startTime,
                  " – ",
                  slot.endTime
                ]
              },
              `${slot.date}-${slot.startTime}`
            );
          })
        }
      )
    ] })
  ] });
}
function SummaryRow({
  icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center text-primary flex-shrink-0", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground text-right ml-4 truncate", children: value })
    ] })
  ] });
}
function ConfirmStep({
  service,
  provider,
  slot,
  notes,
  onNotesChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6 max-w-lg mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-2 border-primary/20 bg-primary/5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-base", children: "Appointment Summary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryRow,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-4 h-4" }),
            label: "Service",
            value: service.name
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryRow,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { className: "w-4 h-4" }),
            label: "Doctor",
            value: `Dr. ${provider.firstName} ${provider.lastName}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryRow,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-4 h-4" }),
            label: "Date",
            value: slot.date
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryRow,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4" }),
            label: "Time",
            value: `${slot.startTime} – ${slot.endTime}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryRow,
          {
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-primary", children: "$" }),
            label: "Price",
            value: `$${(Number(service.price) / 100).toFixed(2)}`
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "appt-notes", className: "text-sm font-medium", children: [
        "Reason for visit / Notes",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          id: "appt-notes",
          "data-ocid": "new_appointment.notes_input",
          placeholder: "Describe your symptoms or reason for the appointment...",
          value: notes,
          onChange: (e) => onNotesChange(e.target.value),
          rows: 4,
          className: "resize-none"
        }
      )
    ] })
  ] });
}
function NewAppointmentPage() {
  const navigate = useNavigate();
  const { patientProfile, role } = useAuth();
  const createAppointment = useCreateAppointment();
  const isStaff = role === "admin" || role === "doctor" || role === "receptionist";
  const STEPS = isStaff ? STEPS_STAFF : STEPS_PATIENT;
  const [step, setStep] = reactExports.useState(0);
  const [selectedPatient, setSelectedPatient] = reactExports.useState(
    null
  );
  const [selectedService, setSelectedService] = reactExports.useState(null);
  const [selectedProvider, setSelectedProvider] = reactExports.useState(
    null
  );
  const [selectedDate, setSelectedDate] = reactExports.useState(void 0);
  const [selectedSlot, setSelectedSlot] = reactExports.useState(null);
  const [notes, setNotes] = reactExports.useState("");
  const serviceStep = isStaff ? 1 : 0;
  const providerStep = isStaff ? 2 : 1;
  const dateStep = isStaff ? 3 : 2;
  const confirmStep = isStaff ? 4 : 3;
  const canNext = () => {
    if (isStaff && step === 0) return selectedPatient !== null;
    if (step === serviceStep) return selectedService !== null;
    if (step === providerStep) return selectedProvider !== null;
    if (step === dateStep) return selectedSlot !== null;
    return true;
  };
  const handleNext = () => {
    if (canNext()) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };
  const handleBack = () => {
    if (step === 0) navigate({ to: "/appointments" });
    else setStep((s) => Math.max(s - 1, 0));
  };
  const handleDateChange = (d) => {
    setSelectedDate(d);
    setSelectedSlot(null);
  };
  const handleSubmit = async () => {
    if (!selectedService || !selectedProvider || !selectedSlot) return;
    const resolvedPatientId = isStaff ? (selectedPatient == null ? void 0 : selectedPatient.id) ?? BigInt(0) : (patientProfile == null ? void 0 : patientProfile.id) ?? BigInt(0);
    try {
      await createAppointment.mutateAsync({
        serviceId: selectedService.id,
        staffId: selectedProvider.id,
        patientId: resolvedPatientId,
        scheduledDate: selectedSlot.date,
        scheduledStartTime: selectedSlot.startTime,
        scheduledEndTime: selectedSlot.endTime,
        notes
      });
      ue.success("Appointment booked successfully!");
      navigate({ to: "/appointments" });
    } catch {
      ue.error("Failed to book appointment. Please try again.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "new_appointment.page",
      className: "max-w-4xl mx-auto space-y-6 p-5 md:p-7",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              "data-ocid": "new_appointment.back_button",
              onClick: handleBack,
              className: "h-8 gap-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4" }),
                "Back"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-foreground", children: "Book Appointment" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
              "Step ",
              step + 1,
              " of ",
              STEPS.length
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StepIndicator, { current: step, steps: STEPS }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: STEPS[step].label }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0", children: [
            isStaff && step === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              PatientStep,
              {
                selected: selectedPatient,
                onSelect: setSelectedPatient
              }
            ),
            step === serviceStep && /* @__PURE__ */ jsxRuntimeExports.jsx(
              ServiceStep,
              {
                selected: selectedService,
                onSelect: setSelectedService
              }
            ),
            step === providerStep && /* @__PURE__ */ jsxRuntimeExports.jsx(
              ProviderStep,
              {
                selected: selectedProvider,
                onSelect: setSelectedProvider
              }
            ),
            step === dateStep && /* @__PURE__ */ jsxRuntimeExports.jsx(
              DateTimeStep,
              {
                provider: selectedProvider,
                selectedDate,
                selectedSlot,
                onDateChange: handleDateChange,
                onSlotSelect: setSelectedSlot
              }
            ),
            step === confirmStep && selectedService && selectedProvider && selectedSlot && /* @__PURE__ */ jsxRuntimeExports.jsx(
              ConfirmStep,
              {
                service: selectedService,
                provider: selectedProvider,
                slot: selectedSlot,
                notes,
                onNotesChange: setNotes
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              "data-ocid": "new_appointment.prev_button",
              onClick: handleBack,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-4 h-4 mr-1" }),
                step === 0 ? "Cancel" : "Back"
              ]
            }
          ),
          step < STEPS.length - 1 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              "data-ocid": "new_appointment.next_button",
              onClick: handleNext,
              disabled: !canNext(),
              children: [
                "Next",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 ml-1" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              type: "button",
              "data-ocid": "new_appointment.submit_button",
              onClick: handleSubmit,
              disabled: createAppointment.isPending,
              className: "min-w-32",
              children: createAppointment.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-ocid": "new_appointment.loading_state", children: "Booking..." }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "w-4 h-4 mr-1.5" }),
                "Confirm Booking"
              ] })
            }
          )
        ] })
      ]
    }
  );
}
export {
  NewAppointmentPage as default
};
