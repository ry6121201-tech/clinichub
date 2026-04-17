import { h as createLucideIcon, u as useAuth, j as jsxRuntimeExports, U as Users, a3 as Link, B as Button, e as Skeleton, C as Calendar, g as Badge } from "./index-LygqwQqj.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-DzzciN9t.js";
import { j as useListAppointments, a as useListPatients, B as useListStaff, C as useRevenueReport, D as useAppointmentMetrics, E as useTodaysAppointments, k as useMyAppointments, f as useMyInvoices } from "./use-backend-7IN2jTKH.js";
import { A as AppointmentStatus } from "./backend.d-CyaIXytp.js";
import { D as DollarSign } from "./dollar-sign-B9Igj3L4.js";
import { U as UserPlus } from "./user-plus-DN5akxba.js";
import { A as Activity, H as Heart } from "./heart-Di5bBvD5.js";
import { C as ClipboardList } from "./clipboard-list-BlqGq1pp.js";
import { C as Clock } from "./clock-n1aNs2RM.js";
import { P as Plus } from "./plus-G0XmLeK_.js";
import { F as FileText } from "./file-text-DMQsdU7o.js";
import { T as TrendingUp } from "./trending-up-H_Xv9XZ0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "m9 16 2 2 4-4", key: "19s6y9" }]
];
const CalendarCheck = createLucideIcon("calendar-check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const UserCheck = createLucideIcon("user-check", __iconNode);
function todayStr() {
  return (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
}
function monthStart() {
  const d = /* @__PURE__ */ new Date();
  return new Date(d.getFullYear(), d.getMonth(), 1).toISOString().split("T")[0];
}
function fmtNumber(n) {
  return Number(n).toLocaleString();
}
function fmtCurrency(n) {
  return `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
function fmtTime(timeStr) {
  return timeStr ?? "—";
}
function fmtTimestamp(ts) {
  try {
    return new Date(Number(ts / 1000000n)).toLocaleDateString([], {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  } catch {
    return "—";
  }
}
const STATUS_COLORS = {
  scheduled: "bg-primary/15 text-primary border-primary/30",
  confirmed: "bg-primary/15 text-primary border-primary/30",
  completed: "bg-secondary/20 text-secondary-foreground border-secondary/40",
  cancelled: "bg-destructive/15 text-destructive border-destructive/30",
  noShow: "bg-accent/15 text-accent-foreground border-accent/30",
  pending: "bg-primary/10 text-primary border-primary/20",
  paid: "bg-secondary/20 text-secondary-foreground border-secondary/40",
  overdue: "bg-destructive/15 text-destructive border-destructive/30",
  waived: "bg-muted text-muted-foreground border-border"
};
const STATUS_LABELS = {
  scheduled: "Scheduled",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
  noShow: "No Show",
  pending: "Pending",
  paid: "Paid",
  overdue: "Overdue",
  waived: "Waived"
};
function StatusBadge({ status }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${STATUS_COLORS[status] ?? "bg-muted text-muted-foreground border-border"}`,
      children: STATUS_LABELS[status] ?? status
    }
  );
}
function MetricCard({
  title,
  value,
  icon,
  trend,
  loading,
  accent
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: `card-clinical hover-elevate transition-all duration-200 ${accent ? "bg-primary/10 border-primary/20" : ""}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground truncate", children: title }),
          loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            Skeleton,
            {
              className: "h-8 w-24 mt-1",
              "data-ocid": "dashboard.metric.loading_state"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-foreground tracking-tight", children: value }),
          trend && !loading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `flex items-center gap-1 text-xs font-medium ${trend.up ? "text-secondary-foreground" : "text-destructive"}`,
              children: [
                trend.up ? /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-3 w-3" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "h-3 w-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: trend.label })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `p-2.5 rounded-xl ${accent ? "bg-primary/20" : "bg-muted"} shrink-0 ml-3`,
            children: icon
          }
        )
      ] }) })
    }
  );
}
function QuickAction({
  to,
  icon,
  label,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Button,
    {
      type: "button",
      variant: "outline",
      className: "flex flex-col gap-2 h-auto py-4 px-5 w-full hover:bg-primary/5 hover:border-primary/30 hover:text-primary transition-colors duration-200",
      "data-ocid": ocid,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "p-2 rounded-lg bg-primary/10 text-primary", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: label })
      ]
    }
  ) });
}
function ApptRow({ appt, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/appointments/$id", params: { id: appt.id.toString() }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer",
      "data-ocid": `dashboard.appointment.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground truncate", children: [
              "Patient #",
              appt.patientId.toString()
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground truncate", children: [
              appt.scheduledDate,
              " · ",
              appt.scheduledStartTime
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0 ml-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground hidden sm:block", children: fmtTime(appt.scheduledStartTime) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: appt.status })
        ] })
      ]
    }
  ) });
}
function AdminDashboard({ displayName }) {
  var _a, _b;
  const tStr = todayStr();
  const mStr = monthStart();
  const { data: appointments, isLoading: apptLoading } = useListAppointments(
    mStr,
    tStr
  );
  const { data: patients, isLoading: patientsLoading } = useListPatients();
  const { data: staff, isLoading: staffLoading } = useListStaff();
  const { data: revenue, isLoading: revenueLoading } = useRevenueReport(
    mStr,
    tStr
  );
  const { data: metrics, isLoading: metricsLoading } = useAppointmentMetrics(
    mStr,
    tStr
  );
  const todayAppts = (appointments ?? []).filter(
    (a) => a.scheduledDate === tStr
  );
  const recentAppts = [...appointments ?? []].reverse().slice(0, 5);
  const byStatus = (metrics == null ? void 0 : metrics.byStatus) ?? [];
  const completedCount = ((_a = byStatus.find(([s]) => s === "completed")) == null ? void 0 : _a[1]) ?? 0n;
  const scheduledCount = ((_b = byStatus.find(([s]) => s === "scheduled")) == null ? void 0 : _b[1]) ?? 0n;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "admin.dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-bold font-display text-foreground", children: [
        "Good morning, ",
        displayName,
        " 👋"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], {
        weekday: "long",
        month: "long",
        day: "numeric"
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
        "data-ocid": "admin.metrics.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              title: "Total Patients",
              value: patientsLoading ? "—" : fmtNumber((patients == null ? void 0 : patients.length) ?? 0),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-5 w-5 text-primary" }),
              trend: { up: true, label: "+8 this month" },
              loading: patientsLoading,
              accent: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              title: "Today's Appointments",
              value: apptLoading ? "—" : fmtNumber(todayAppts.length),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "h-5 w-5 text-primary" }),
              trend: {
                up: scheduledCount > 0n,
                label: `${fmtNumber(scheduledCount)} pending`
              },
              loading: apptLoading,
              accent: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              title: "Active Staff",
              value: staffLoading ? "—" : fmtNumber((staff == null ? void 0 : staff.filter((s) => s.isActive).length) ?? 0),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "h-5 w-5 text-primary" }),
              trend: { up: true, label: "All available" },
              loading: staffLoading,
              accent: true
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            MetricCard,
            {
              title: "Monthly Revenue",
              value: revenueLoading ? "—" : fmtCurrency((revenue == null ? void 0 : revenue.totalRevenue) ?? 0),
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-5 w-5 text-primary" }),
              trend: { up: true, label: `${fmtNumber(completedCount)} paid` },
              loading: metricsLoading,
              accent: true
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "card-clinical xl:col-span-2",
          "data-ocid": "admin.recent_appointments.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3 flex flex-row items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "Recent Appointments" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/appointments", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "sm",
                  className: "text-primary hover:text-primary",
                  "data-ocid": "admin.view_all_appointments.link",
                  children: "View all"
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: apptLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "space-y-2",
                "data-ocid": "admin.appointments.loading_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" })
                ]
              }
            ) : recentAppts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center py-8 text-muted-foreground",
                "data-ocid": "admin.appointments.empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-10 w-10 mb-2 opacity-40" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No appointments this month" })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/50", children: recentAppts.map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ApptRow, { appt: a, index: i }, a.id.toString())) }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-clinical", "data-ocid": "admin.quick_actions.section", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "Quick Actions" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            QuickAction,
            {
              to: "/patients/new",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-4 w-4" }),
              label: "New Patient",
              ocid: "admin.new_patient.primary_button"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            QuickAction,
            {
              to: "/appointments/new",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "h-4 w-4" }),
              label: "New Appointment",
              ocid: "admin.new_appointment.primary_button"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            QuickAction,
            {
              to: "/staff",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4" }),
              label: "Manage Staff",
              ocid: "admin.manage_staff.button"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            QuickAction,
            {
              to: "/reports",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "h-4 w-4" }),
              label: "View Reports",
              ocid: "admin.view_reports.button"
            }
          )
        ] }) })
      ] })
    ] })
  ] });
}
function DoctorDashboard({
  displayName,
  staffId
}) {
  const tStr = todayStr();
  const { data: todaysAppts, isLoading } = useTodaysAppointments(staffId, tStr);
  const queue = [...todaysAppts ?? []].sort((a, b) => a.scheduledStartTime.localeCompare(b.scheduledStartTime)).filter((a) => a.status === AppointmentStatus.scheduled);
  const completed = (todaysAppts ?? []).filter(
    (a) => a.status === AppointmentStatus.completed
  ).length;
  const remaining = queue.length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "doctor.dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-bold font-display text-foreground", children: [
          "Good morning, Dr. ",
          displayName.split(" ").slice(-1)[0],
          " 👋"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], {
          weekday: "long",
          month: "long",
          day: "numeric"
        }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/appointments", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            className: "hover:text-primary hover:border-primary/30",
            "data-ocid": "doctor.view_schedule.button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-4 w-4 mr-1.5" }),
              " View Schedule"
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/patients", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            className: "hover:text-primary hover:border-primary/30",
            "data-ocid": "doctor.patient_records.button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-4 w-4 mr-1.5" }),
              " Patient Records"
            ]
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MetricCard,
        {
          title: "Today's Patients",
          value: isLoading ? "—" : fmtNumber((todaysAppts == null ? void 0 : todaysAppts.length) ?? 0),
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-5 w-5 text-primary" }),
          loading: isLoading,
          accent: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MetricCard,
        {
          title: "In Queue",
          value: isLoading ? "—" : fmtNumber(remaining),
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-5 w-5 text-primary" }),
          trend: remaining > 0 ? { up: false, label: "awaiting" } : { up: true, label: "all clear" },
          loading: isLoading,
          accent: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MetricCard,
        {
          title: "Completed",
          value: isLoading ? "—" : fmtNumber(completed),
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "h-5 w-5 text-primary" }),
          trend: { up: true, label: "today" },
          loading: isLoading,
          accent: true
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-clinical", "data-ocid": "doctor.patient_queue.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3 flex flex-row items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "Today's Patient Queue" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs", children: [
          remaining,
          " remaining"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", "data-ocid": "doctor.queue.loading_state", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" })
      ] }) : queue.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center justify-center py-8 text-muted-foreground",
          "data-ocid": "doctor.queue.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-10 w-10 mb-2 opacity-40" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "No patients in queue" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mt-1", children: "Your schedule is clear for the rest of the day" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/50", children: queue.map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/appointments/$id",
          params: { id: a.id.toString() },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer",
              "data-ocid": `doctor.queue.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm shrink-0", children: i + 1 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground truncate", children: [
                      "Patient #",
                      a.patientId.toString()
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: a.notes || "General consultation" })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0 ml-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground", children: fmtTime(a.scheduledStartTime) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: a.status })
                ] })
              ]
            }
          )
        },
        a.id.toString()
      )) }) })
    ] })
  ] });
}
function PatientRow({
  patient,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/patients/$id", params: { id: patient.id.toString() }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer",
      "data-ocid": `receptionist.patient.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary-foreground font-semibold text-sm shrink-0", children: [
            patient.firstName[0],
            patient.lastName[0]
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground truncate", children: [
              patient.firstName,
              " ",
              patient.lastName
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: patient.email })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0 ml-2", children: patient.dateOfBirth })
      ]
    }
  ) });
}
function ReceptionistDashboard({ displayName }) {
  const tStr = todayStr();
  const { data: allPatients, isLoading: patientsLoading } = useListPatients();
  const { data: allAppts, isLoading: apptLoading } = useListAppointments(
    tStr,
    tStr
  );
  const todayAppts = allAppts ?? [];
  const pendingCheckins = todayAppts.filter(
    (a) => a.status === AppointmentStatus.scheduled
  );
  const recentPatients = [...allPatients ?? []].reverse().slice(0, 5);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "receptionist.dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-bold font-display text-foreground", children: [
        "Good morning, ",
        displayName,
        " 👋"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], {
        weekday: "long",
        month: "long",
        day: "numeric"
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MetricCard,
        {
          title: "Today's Appointments",
          value: apptLoading ? "—" : fmtNumber(todayAppts.length),
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-5 w-5 text-primary" }),
          loading: apptLoading,
          accent: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MetricCard,
        {
          title: "Pending Check-ins",
          value: apptLoading ? "—" : fmtNumber(pendingCheckins.length),
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "h-5 w-5 text-primary" }),
          trend: pendingCheckins.length > 0 ? { up: false, label: "awaiting" } : { up: true, label: "all clear" },
          loading: apptLoading,
          accent: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MetricCard,
        {
          title: "Total Patients",
          value: patientsLoading ? "—" : fmtNumber((allPatients == null ? void 0 : allPatients.length) ?? 0),
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-5 w-5 text-primary" }),
          loading: patientsLoading,
          accent: true
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "card-clinical xl:col-span-2",
          "data-ocid": "receptionist.recent_patients.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3 flex flex-row items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "Recent Patients" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/patients", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "sm",
                  className: "text-primary hover:text-primary",
                  "data-ocid": "receptionist.view_all_patients.link",
                  children: "View all"
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: patientsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "space-y-2",
                "data-ocid": "receptionist.patients.loading_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 rounded-lg" })
                ]
              }
            ) : recentPatients.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center py-8 text-muted-foreground",
                "data-ocid": "receptionist.patients.empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-10 w-10 mb-2 opacity-40" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "No patients registered yet" })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/50", children: recentPatients.map((p, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(PatientRow, { patient: p, index: i }, p.id.toString())) }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "card-clinical",
          "data-ocid": "receptionist.quick_actions.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "Quick Actions" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                QuickAction,
                {
                  to: "/appointments/new",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarCheck, { className: "h-4 w-4" }),
                  label: "Book Appointment",
                  ocid: "receptionist.book_appointment.primary_button"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                QuickAction,
                {
                  to: "/appointments",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "h-4 w-4" }),
                  label: "Check In Patient",
                  ocid: "receptionist.check_in.button"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                QuickAction,
                {
                  to: "/patients/new",
                  icon: /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "h-4 w-4" }),
                  label: "Register Patient",
                  ocid: "receptionist.register_patient.button"
                }
              )
            ] }) })
          ]
        }
      )
    ] })
  ] });
}
function InvoiceRow({ invoice, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/billing/$id", params: { id: invoice.id.toString() }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center justify-between p-2.5 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer",
      "data-ocid": `patient.invoice.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-foreground truncate", children: fmtTimestamp(invoice.createdAt) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: fmtCurrency(invoice.total) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: invoice.paymentStatus })
      ]
    }
  ) });
}
function PatientDashboard({ displayName }) {
  const { data: myAppts, isLoading: apptLoading } = useMyAppointments();
  const { data: myInvoices, isLoading: invoiceLoading } = useMyInvoices();
  const upcomingAppts = (myAppts ?? []).filter((a) => a.status === AppointmentStatus.scheduled).sort(
    (a, b) => a.scheduledDate.localeCompare(b.scheduledDate) || a.scheduledStartTime.localeCompare(b.scheduledStartTime)
  ).slice(0, 5);
  const recentInvoices = [...myInvoices ?? []].reverse().slice(0, 3);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "patient.dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-bold font-display text-foreground", children: [
        "Welcome back, ",
        displayName,
        " 👋"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: (/* @__PURE__ */ new Date()).toLocaleDateString([], {
        weekday: "long",
        month: "long",
        day: "numeric"
      }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-2 sm:grid-cols-3 gap-3",
        "data-ocid": "patient.quick_actions.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            QuickAction,
            {
              to: "/appointments/new",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
              label: "Book Appointment",
              ocid: "patient.book_appointment.primary_button"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            QuickAction,
            {
              to: "/patients",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-4 w-4" }),
              label: "Medical Records",
              ocid: "patient.medical_records.button"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            QuickAction,
            {
              to: "/billing",
              icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4" }),
              label: "My Invoices",
              ocid: "patient.my_invoices.button"
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Card,
        {
          className: "card-clinical xl:col-span-2",
          "data-ocid": "patient.upcoming_appointments.section",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3 flex flex-row items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "Upcoming Appointments" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/appointments", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  type: "button",
                  variant: "ghost",
                  size: "sm",
                  className: "text-primary hover:text-primary",
                  "data-ocid": "patient.view_all_appointments.link",
                  children: "View all"
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: apptLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "space-y-2",
                "data-ocid": "patient.appointments.loading_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" })
                ]
              }
            ) : upcomingAppts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center py-8 text-muted-foreground",
                "data-ocid": "patient.appointments.empty_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-10 w-10 mb-2 opacity-40" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "No upcoming appointments" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/appointments/new", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      type: "button",
                      size: "sm",
                      className: "mt-3",
                      "data-ocid": "patient.book_now.primary_button",
                      children: "Book now"
                    }
                  ) })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border/50", children: upcomingAppts.map((a, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ApptRow, { appt: a, index: i }, a.id.toString())) }) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "card-clinical bg-primary/5 border-primary/15",
            "data-ocid": "patient.health_summary.card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-4 w-4 text-accent-foreground" }),
                "Health Summary"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: "View your complete medical history, vitals, allergies, and medications in one place." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/patients", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "outline",
                    size: "sm",
                    className: "mt-3 w-full text-primary border-primary/30 hover:bg-primary/5",
                    "data-ocid": "patient.view_profile.link",
                    children: "View Full Profile"
                  }
                ) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "card-clinical flex-1",
            "data-ocid": "patient.recent_invoices.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3 flex flex-row items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-semibold", children: "Recent Invoices" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/billing", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "sm",
                    className: "text-primary hover:text-primary h-7 text-xs",
                    "data-ocid": "patient.view_all_invoices.link",
                    children: "View all"
                  }
                ) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "pt-0", children: invoiceLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "space-y-2",
                  "data-ocid": "patient.invoices.loading_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 rounded-lg" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 rounded-lg" })
                  ]
                }
              ) : recentInvoices.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex flex-col items-center py-4 text-muted-foreground",
                  "data-ocid": "patient.invoices.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-8 w-8 mb-1.5 opacity-40" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs", children: "No invoices yet" })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: recentInvoices.map((inv, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                InvoiceRow,
                {
                  invoice: inv,
                  index: i
                },
                inv.id.toString()
              )) }) })
            ]
          }
        )
      ] })
    ] })
  ] });
}
function GuestDashboard() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center min-h-[60vh] text-center",
      "data-ocid": "guest.dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 rounded-2xl bg-primary/10 mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "h-12 w-12 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground mb-2", children: "Welcome to the Clinic" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm mb-6", children: "Your profile isn't set up yet. Contact your administrator to get started." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-muted-foreground", children: "Account pending setup" })
      ]
    }
  );
}
function DashboardPage() {
  const { role, displayName, staffProfile } = useAuth();
  if (role === "admin") return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminDashboard, { displayName });
  if (role === "doctor")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      DoctorDashboard,
      {
        displayName,
        staffId: (staffProfile == null ? void 0 : staffProfile.id) ?? 0n
      }
    );
  if (role === "receptionist")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(ReceptionistDashboard, { displayName });
  if (role === "patient") return /* @__PURE__ */ jsxRuntimeExports.jsx(PatientDashboard, { displayName });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(GuestDashboard, {});
}
export {
  DashboardPage as default
};
