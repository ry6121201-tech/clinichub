import { h as createLucideIcon, a as useNavigate, u as useAuth, j as jsxRuntimeExports, B as Button, g as Badge, d as ue, r as reactExports, e as Skeleton, S as Stethoscope, c as ChevronRight, f as User } from "./index-LygqwQqj.js";
import { C as Calendar } from "./calendar-B3PiBerM.js";
import { C as Card, c as CardContent, a as CardHeader, b as CardTitle } from "./card-DzzciN9t.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-3BTdFuxQ.js";
import { j as useListAppointments, k as useMyAppointments, l as useCancelAppointment } from "./use-backend-7IN2jTKH.js";
import { A as AppointmentStatus } from "./backend.d-CyaIXytp.js";
import { P as Plus } from "./plus-G0XmLeK_.js";
import { C as CalendarDays } from "./calendar-days-C86bOGjd.js";
import { C as Clock } from "./clock-n1aNs2RM.js";
import "./chevron-down-DWV7J4jl.js";
import "./index-LOQIx4wp.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12h.01", key: "nlz23k" }],
  ["path", { d: "M3 18h.01", key: "1tta3j" }],
  ["path", { d: "M3 6h.01", key: "1rqtza" }],
  ["path", { d: "M8 12h13", key: "1za7za" }],
  ["path", { d: "M8 18h13", key: "1lx6n3" }],
  ["path", { d: "M8 6h13", key: "ik3vkj" }]
];
const List = createLucideIcon("list", __iconNode);
function StatusBadge({ status }) {
  const variants = {
    [AppointmentStatus.scheduled]: "bg-primary/15 text-primary border-primary/30",
    [AppointmentStatus.completed]: "bg-green-100 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-200 dark:border-green-800",
    [AppointmentStatus.cancelled]: "bg-muted text-muted-foreground border-border",
    [AppointmentStatus.noShow]: "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800"
  };
  const labels = {
    [AppointmentStatus.scheduled]: "Scheduled",
    [AppointmentStatus.completed]: "Completed",
    [AppointmentStatus.cancelled]: "Cancelled",
    [AppointmentStatus.noShow]: "No Show"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[status]}`,
      children: labels[status]
    }
  );
}
function AppointmentRow({
  appt,
  index,
  isStaff,
  onView,
  onCancel
}) {
  const time = `${appt.scheduledStartTime} – ${appt.scheduledEndTime}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "tr",
      {
        "data-ocid": `appointments.list.item.${index}`,
        className: "hidden md:table-row border-b border-border last:border-0 hover:bg-muted/40 transition-smooth cursor-pointer",
        onClick: () => onView(appt.id),
        onKeyDown: (e) => e.key === "Enter" && onView(appt.id),
        tabIndex: 0,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium text-foreground", children: appt.scheduledDate }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground flex items-center gap-1 mt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
              time
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
              "Patient #",
              appt.patientId.toString()
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { className: "w-3.5 h-3.5" }),
            "Staff #",
            appt.staffId.toString()
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-sm text-muted-foreground", children: [
            "Service #",
            appt.serviceId.toString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: appt.status }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              className: "px-4 py-3",
              onClick: (e) => e.stopPropagation(),
              onKeyDown: (e) => e.stopPropagation(),
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    "data-ocid": `appointments.view_button.${index}`,
                    onClick: () => onView(appt.id),
                    className: "h-7 px-2 text-xs",
                    children: "View"
                  }
                ),
                isStaff && appt.status === AppointmentStatus.scheduled && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    "data-ocid": `appointments.cancel_button.${index}`,
                    onClick: () => onCancel(appt.id),
                    className: "h-7 px-2 text-xs text-destructive hover:text-destructive hover:bg-destructive/10",
                    children: "Cancel"
                  }
                )
              ] })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": `appointments.mobile.item.${index}`,
        className: "md:hidden border border-border rounded-lg p-4 cursor-pointer hover:bg-muted/30 transition-smooth",
        onClick: () => onView(appt.id),
        onKeyDown: (e) => e.key === "Enter" && onView(appt.id),
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-semibold text-sm text-foreground", children: appt.scheduledDate }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-muted-foreground flex items-center gap-1 mt-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                time
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: appt.status })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-xs text-muted-foreground mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3 h-3" }),
              "Patient #",
              appt.patientId.toString()
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { className: "w-3 h-3" }),
              "Staff #",
              appt.staffId.toString()
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex gap-2 mt-3",
              onClick: (e) => e.stopPropagation(),
              onKeyDown: (e) => e.stopPropagation(),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    size: "sm",
                    className: "flex-1 h-8 text-xs",
                    "data-ocid": `appointments.mobile.view_button.${index}`,
                    onClick: () => onView(appt.id),
                    children: "View Details"
                  }
                ),
                isStaff && appt.status === AppointmentStatus.scheduled && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    size: "sm",
                    className: "flex-1 h-8 text-xs text-destructive border-destructive/30 hover:bg-destructive/10",
                    "data-ocid": `appointments.mobile.cancel_button.${index}`,
                    onClick: () => onCancel(appt.id),
                    children: "Cancel"
                  }
                )
              ]
            }
          )
        ]
      }
    )
  ] });
}
function CalendarPanel({
  appointments,
  isLoading,
  onView
}) {
  const [selectedDate, setSelectedDate] = reactExports.useState(
    /* @__PURE__ */ new Date()
  );
  const selectedDateStr = selectedDate ? selectedDate.toISOString().split("T")[0] : null;
  const dayAppointments = reactExports.useMemo(() => {
    if (!selectedDateStr) return [];
    return appointments.filter((a) => a.scheduledDate === selectedDateStr);
  }, [appointments, selectedDateStr]);
  const appointmentDates = reactExports.useMemo(
    () => new Set(appointments.map((a) => a.scheduledDate)),
    [appointments]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col lg:flex-row gap-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border border-border shadow-none", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Calendar,
      {
        mode: "single",
        selected: selectedDate,
        onSelect: setSelectedDate,
        "data-ocid": "appointments.calendar",
        modifiers: {
          hasAppointment: (date) => appointmentDates.has(date.toISOString().split("T")[0])
        },
        modifiersClassNames: {
          hasAppointment: "font-bold underline decoration-primary decoration-2"
        }
      }
    ) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground", children: selectedDate ? selectedDate.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric"
        }) : "Select a date" }),
        dayAppointments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs", children: [
          dayAppointments.length,
          " appointment",
          dayAppointments.length !== 1 ? "s" : ""
        ] })
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }, n)) }) : dayAppointments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "appointments.calendar.empty_state",
          className: "flex flex-col items-center justify-center py-12 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-6 h-6 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No appointments" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "No appointments scheduled for this day" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: dayAppointments.map((appt, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": `appointments.calendar.slot.${i + 1}`,
          className: "appointment-slot group",
          onClick: () => onView(appt.id),
          onKeyDown: (e) => e.key === "Enter" && onView(appt.id),
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1 h-10 rounded-full bg-primary flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-medium truncate", children: [
                    "Patient #",
                    appt.patientId.toString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: appt.status })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-0.5 text-xs text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                    appt.scheduledStartTime,
                    " – ",
                    appt.scheduledEndTime
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { className: "w-3 h-3" }),
                    "Staff #",
                    appt.staffId.toString()
                  ] })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" })
          ]
        },
        appt.id.toString()
      )) })
    ] })
  ] });
}
function ListView({
  appointments,
  isLoading,
  isStaff,
  onView,
  onCancel
}) {
  const [sortKey, setSortKey] = reactExports.useState("date");
  const sorted = reactExports.useMemo(
    () => [...appointments].sort(
      (a, b) => sortKey === "date" ? a.scheduledDate.localeCompare(b.scheduledDate) : a.status.localeCompare(b.status)
    ),
    [appointments, sortKey]
  );
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }, n)) });
  }
  if (appointments.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "appointments.list.empty_state",
        className: "flex flex-col items-center justify-center py-16 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(List, { className: "w-7 h-7 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "No appointments found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Book your first appointment to get started" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium", children: "Sort by:" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: sortKey === "date" ? "default" : "ghost",
          size: "sm",
          className: "h-7 text-xs",
          "data-ocid": "appointments.sort.date_tab",
          onClick: () => setSortKey("date"),
          children: "Date"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: sortKey === "status" ? "default" : "ghost",
          size: "sm",
          className: "h-7 text-xs",
          "data-ocid": "appointments.sort.status_tab",
          onClick: () => setSortKey("status"),
          children: "Status"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block border border-border rounded-lg overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: [
        "Date / Time",
        "Patient",
        "Doctor",
        "Service",
        "Status",
        "Actions"
      ].map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider",
          children: col
        },
        col
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "bg-card divide-y divide-border", children: sorted.map((appt, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        AppointmentRow,
        {
          appt,
          index: i + 1,
          isStaff,
          onView,
          onCancel
        },
        appt.id.toString()
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden space-y-3", children: sorted.map((appt, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      AppointmentRow,
      {
        appt,
        index: i + 1,
        isStaff,
        onView,
        onCancel
      },
      appt.id.toString()
    )) })
  ] });
}
function AppointmentsPage() {
  const navigate = useNavigate();
  const { role } = useAuth();
  const isStaff = role !== "patient" && role !== "guest";
  const today = /* @__PURE__ */ new Date();
  const fromDate = new Date(today.getFullYear(), today.getMonth(), 1).toISOString().split("T")[0];
  const toDate = new Date(today.getFullYear(), today.getMonth() + 2, 0).toISOString().split("T")[0];
  const staffQuery = useListAppointments(fromDate, toDate);
  const patientQuery = useMyAppointments();
  const cancelMutation = useCancelAppointment();
  const { data: appointments = [], isLoading } = isStaff ? staffQuery : patientQuery;
  const handleView = (id) => {
    navigate({ to: "/appointments/$id", params: { id: id.toString() } });
  };
  const handleCancel = async (id) => {
    try {
      await cancelMutation.mutateAsync(id);
      ue.success("Appointment cancelled successfully");
    } catch {
      ue.error("Failed to cancel appointment");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "appointments.page", className: "p-5 md:p-7 space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Appointments" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Manage and track all clinic appointments" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          "data-ocid": "appointments.new_appointment_button",
          onClick: () => navigate({ to: "/appointments/new" }),
          className: "flex items-center gap-2 self-start sm:self-auto",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
            "New Appointment"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "calendar", "data-ocid": "appointments.tabs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "w-full sm:w-auto grid grid-cols-2 sm:inline-flex", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TabsTrigger,
          {
            value: "calendar",
            className: "flex items-center gap-2",
            "data-ocid": "appointments.calendar_tab",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Calendar" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TabsTrigger,
          {
            value: "list",
            className: "flex items-center gap-2",
            "data-ocid": "appointments.list_tab",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(List, { className: "w-4 h-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "List" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "calendar", className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        CalendarPanel,
        {
          appointments,
          isLoading,
          onView: handleView
        }
      ) }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "list", className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold", children: [
          "All Appointments",
          appointments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "secondary",
              className: "ml-2 font-normal text-xs",
              children: appointments.length
            }
          )
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          ListView,
          {
            appointments,
            isLoading,
            isStaff,
            onView: handleView,
            onCancel: handleCancel
          }
        ) })
      ] }) })
    ] })
  ] });
}
export {
  AppointmentsPage as default
};
