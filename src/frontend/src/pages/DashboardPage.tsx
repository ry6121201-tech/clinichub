import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import {
  useAppointmentMetrics,
  useListAppointments,
  useListPatients,
  useListStaff,
  useMyAppointments,
  useMyInvoices,
  useRevenueReport,
  useTodaysAppointments,
} from "@/hooks/use-backend";
import type { Appointment, Invoice, PatientProfile } from "@/types";
import { AppointmentStatus } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  Calendar,
  CalendarCheck,
  ClipboardList,
  Clock,
  DollarSign,
  FileText,
  Heart,
  Plus,
  TrendingDown,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function todayStr(): string {
  return new Date().toISOString().split("T")[0];
}

function monthStart(): string {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), 1).toISOString().split("T")[0];
}

function fmtNumber(n: number | bigint): string {
  return Number(n).toLocaleString();
}

function fmtCurrency(n: number | bigint): string {
  return `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function fmtTime(timeStr: string): string {
  // Expects HH:MM or similar
  return timeStr ?? "—";
}

function fmtTimestamp(ts: bigint): string {
  try {
    // IC timestamps are nanoseconds
    return new Date(Number(ts / 1_000_000n)).toLocaleDateString([], {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

// ─── Status Badge ──────────────────────────────────────────────────────────────

const STATUS_COLORS: Record<string, string> = {
  scheduled: "bg-primary/15 text-primary border-primary/30",
  confirmed: "bg-primary/15 text-primary border-primary/30",
  completed: "bg-secondary/20 text-secondary-foreground border-secondary/40",
  cancelled: "bg-destructive/15 text-destructive border-destructive/30",
  noShow: "bg-accent/15 text-accent-foreground border-accent/30",
  pending: "bg-primary/10 text-primary border-primary/20",
  paid: "bg-secondary/20 text-secondary-foreground border-secondary/40",
  overdue: "bg-destructive/15 text-destructive border-destructive/30",
  waived: "bg-muted text-muted-foreground border-border",
};

const STATUS_LABELS: Record<string, string> = {
  scheduled: "Scheduled",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
  noShow: "No Show",
  pending: "Pending",
  paid: "Paid",
  overdue: "Overdue",
  waived: "Waived",
};

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${STATUS_COLORS[status] ?? "bg-muted text-muted-foreground border-border"}`}
    >
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}

// ─── Metric Card ──────────────────────────────────────────────────────────────

interface MetricCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: { up: boolean; label: string };
  loading?: boolean;
  accent?: boolean;
}

function MetricCard({
  title,
  value,
  icon,
  trend,
  loading,
  accent,
}: MetricCardProps) {
  return (
    <Card
      className={`card-clinical hover-elevate transition-all duration-200 ${accent ? "bg-primary/10 border-primary/20" : ""}`}
    >
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1 min-w-0">
            <p className="text-sm font-medium text-muted-foreground truncate">
              {title}
            </p>
            {loading ? (
              <Skeleton
                className="h-8 w-24 mt-1"
                data-ocid="dashboard.metric.loading_state"
              />
            ) : (
              <p className="text-2xl font-bold font-display text-foreground tracking-tight">
                {value}
              </p>
            )}
            {trend && !loading && (
              <div
                className={`flex items-center gap-1 text-xs font-medium ${trend.up ? "text-secondary-foreground" : "text-destructive"}`}
              >
                {trend.up ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                <span>{trend.label}</span>
              </div>
            )}
          </div>
          <div
            className={`p-2.5 rounded-xl ${accent ? "bg-primary/20" : "bg-muted"} shrink-0 ml-3`}
          >
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Quick Action Button ───────────────────────────────────────────────────────

function QuickAction({
  to,
  icon,
  label,
  ocid,
}: { to: string; icon: React.ReactNode; label: string; ocid: string }) {
  return (
    <Link to={to}>
      <Button
        type="button"
        variant="outline"
        className="flex flex-col gap-2 h-auto py-4 px-5 w-full hover:bg-primary/5 hover:border-primary/30 hover:text-primary transition-colors duration-200"
        data-ocid={ocid}
      >
        <span className="p-2 rounded-lg bg-primary/10 text-primary">
          {icon}
        </span>
        <span className="text-xs font-medium">{label}</span>
      </Button>
    </Link>
  );
}

// ─── Appointment Row ───────────────────────────────────────────────────────────

function ApptRow({ appt, index }: { appt: Appointment; index: number }) {
  return (
    <Link to="/appointments/$id" params={{ id: appt.id.toString() }}>
      <div
        className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
        data-ocid={`dashboard.appointment.item.${index + 1}`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Clock className="h-4 w-4 text-primary" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              Patient #{appt.patientId.toString()}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {appt.scheduledDate} · {appt.scheduledStartTime}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-2">
          <span className="text-xs text-muted-foreground hidden sm:block">
            {fmtTime(appt.scheduledStartTime)}
          </span>
          <StatusBadge status={appt.status as string} />
        </div>
      </div>
    </Link>
  );
}

// ─── Admin Dashboard ──────────────────────────────────────────────────────────

function AdminDashboard({ displayName }: { displayName: string }) {
  const tStr = todayStr();
  const mStr = monthStart();
  const { data: appointments, isLoading: apptLoading } = useListAppointments(
    mStr,
    tStr,
  );
  const { data: patients, isLoading: patientsLoading } = useListPatients();
  const { data: staff, isLoading: staffLoading } = useListStaff();
  const { data: revenue, isLoading: revenueLoading } = useRevenueReport(
    mStr,
    tStr,
  );
  const { data: metrics, isLoading: metricsLoading } = useAppointmentMetrics(
    mStr,
    tStr,
  );

  const todayAppts = (appointments ?? []).filter(
    (a) => a.scheduledDate === tStr,
  );
  const recentAppts = [...(appointments ?? [])].reverse().slice(0, 5);

  const byStatus = metrics?.byStatus ?? [];
  const completedCount = byStatus.find(([s]) => s === "completed")?.[1] ?? 0n;
  const scheduledCount = byStatus.find(([s]) => s === "scheduled")?.[1] ?? 0n;

  return (
    <div className="space-y-6" data-ocid="admin.dashboard.page">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          Good morning, {displayName} 👋
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {new Date().toLocaleDateString([], {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="admin.metrics.section"
      >
        <MetricCard
          title="Total Patients"
          value={patientsLoading ? "—" : fmtNumber(patients?.length ?? 0)}
          icon={<Users className="h-5 w-5 text-primary" />}
          trend={{ up: true, label: "+8 this month" }}
          loading={patientsLoading}
          accent
        />
        <MetricCard
          title="Today's Appointments"
          value={apptLoading ? "—" : fmtNumber(todayAppts.length)}
          icon={<CalendarCheck className="h-5 w-5 text-primary" />}
          trend={{
            up: scheduledCount > 0n,
            label: `${fmtNumber(scheduledCount)} pending`,
          }}
          loading={apptLoading}
          accent
        />
        <MetricCard
          title="Active Staff"
          value={
            staffLoading
              ? "—"
              : fmtNumber(staff?.filter((s) => s.isActive).length ?? 0)
          }
          icon={<UserCheck className="h-5 w-5 text-primary" />}
          trend={{ up: true, label: "All available" }}
          loading={staffLoading}
          accent
        />
        <MetricCard
          title="Monthly Revenue"
          value={revenueLoading ? "—" : fmtCurrency(revenue?.totalRevenue ?? 0)}
          icon={<DollarSign className="h-5 w-5 text-primary" />}
          trend={{ up: true, label: `${fmtNumber(completedCount)} paid` }}
          loading={metricsLoading}
          accent
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card
          className="card-clinical xl:col-span-2"
          data-ocid="admin.recent_appointments.section"
        >
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">
              Recent Appointments
            </CardTitle>
            <Link to="/appointments">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary"
                data-ocid="admin.view_all_appointments.link"
              >
                View all
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="pt-0">
            {apptLoading ? (
              <div
                className="space-y-2"
                data-ocid="admin.appointments.loading_state"
              >
                <Skeleton className="h-14 rounded-lg" />
                <Skeleton className="h-14 rounded-lg" />
                <Skeleton className="h-14 rounded-lg" />
              </div>
            ) : recentAppts.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-8 text-muted-foreground"
                data-ocid="admin.appointments.empty_state"
              >
                <Calendar className="h-10 w-10 mb-2 opacity-40" />
                <p className="text-sm">No appointments this month</p>
              </div>
            ) : (
              <div className="divide-y divide-border/50">
                {recentAppts.map((a, i) => (
                  <ApptRow key={a.id.toString()} appt={a} index={i} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="card-clinical" data-ocid="admin.quick_actions.section">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 gap-3">
              <QuickAction
                to="/patients/new"
                icon={<UserPlus className="h-4 w-4" />}
                label="New Patient"
                ocid="admin.new_patient.primary_button"
              />
              <QuickAction
                to="/appointments/new"
                icon={<CalendarCheck className="h-4 w-4" />}
                label="New Appointment"
                ocid="admin.new_appointment.primary_button"
              />
              <QuickAction
                to="/staff"
                icon={<Users className="h-4 w-4" />}
                label="Manage Staff"
                ocid="admin.manage_staff.button"
              />
              <QuickAction
                to="/reports"
                icon={<Activity className="h-4 w-4" />}
                label="View Reports"
                ocid="admin.view_reports.button"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ─── Doctor Dashboard ──────────────────────────────────────────────────────────

function DoctorDashboard({
  displayName,
  staffId,
}: { displayName: string; staffId: bigint }) {
  const tStr = todayStr();
  const { data: todaysAppts, isLoading } = useTodaysAppointments(staffId, tStr);

  const queue = [...(todaysAppts ?? [])]
    .sort((a, b) => a.scheduledStartTime.localeCompare(b.scheduledStartTime))
    .filter((a) => a.status === AppointmentStatus.scheduled);

  const completed = (todaysAppts ?? []).filter(
    (a) => a.status === AppointmentStatus.completed,
  ).length;
  const remaining = queue.length;

  return (
    <div className="space-y-6" data-ocid="doctor.dashboard.page">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">
            Good morning, Dr. {displayName.split(" ").slice(-1)[0]} 👋
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            {new Date().toLocaleDateString([], {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/appointments">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="hover:text-primary hover:border-primary/30"
              data-ocid="doctor.view_schedule.button"
            >
              <Calendar className="h-4 w-4 mr-1.5" /> View Schedule
            </Button>
          </Link>
          <Link to="/patients">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="hover:text-primary hover:border-primary/30"
              data-ocid="doctor.patient_records.button"
            >
              <ClipboardList className="h-4 w-4 mr-1.5" /> Patient Records
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <MetricCard
          title="Today's Patients"
          value={isLoading ? "—" : fmtNumber(todaysAppts?.length ?? 0)}
          icon={<Users className="h-5 w-5 text-primary" />}
          loading={isLoading}
          accent
        />
        <MetricCard
          title="In Queue"
          value={isLoading ? "—" : fmtNumber(remaining)}
          icon={<Clock className="h-5 w-5 text-primary" />}
          trend={
            remaining > 0
              ? { up: false, label: "awaiting" }
              : { up: true, label: "all clear" }
          }
          loading={isLoading}
          accent
        />
        <MetricCard
          title="Completed"
          value={isLoading ? "—" : fmtNumber(completed)}
          icon={<CalendarCheck className="h-5 w-5 text-primary" />}
          trend={{ up: true, label: "today" }}
          loading={isLoading}
          accent
        />
      </div>

      <Card className="card-clinical" data-ocid="doctor.patient_queue.section">
        <CardHeader className="pb-3 flex flex-row items-center justify-between">
          <CardTitle className="text-base font-semibold">
            Today's Patient Queue
          </CardTitle>
          <Badge variant="secondary" className="text-xs">
            {remaining} remaining
          </Badge>
        </CardHeader>
        <CardContent className="pt-0">
          {isLoading ? (
            <div className="space-y-2" data-ocid="doctor.queue.loading_state">
              <Skeleton className="h-16 rounded-lg" />
              <Skeleton className="h-16 rounded-lg" />
              <Skeleton className="h-16 rounded-lg" />
            </div>
          ) : queue.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-8 text-muted-foreground"
              data-ocid="doctor.queue.empty_state"
            >
              <Heart className="h-10 w-10 mb-2 opacity-40" />
              <p className="text-sm font-medium">No patients in queue</p>
              <p className="text-xs mt-1">
                Your schedule is clear for the rest of the day
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border/50">
              {queue.map((a, i) => (
                <Link
                  key={a.id.toString()}
                  to="/appointments/$id"
                  params={{ id: a.id.toString() }}
                >
                  <div
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                    data-ocid={`doctor.queue.item.${i + 1}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm shrink-0">
                        {i + 1}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          Patient #{a.patientId.toString()}
                        </p>
                        <p className="text-xs text-muted-foreground truncate">
                          {a.notes || "General consultation"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0 ml-2">
                      <span className="text-xs font-medium text-muted-foreground">
                        {fmtTime(a.scheduledStartTime)}
                      </span>
                      <StatusBadge status={a.status as string} />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Receptionist Dashboard ────────────────────────────────────────────────────

function PatientRow({
  patient,
  index,
}: { patient: PatientProfile; index: number }) {
  return (
    <Link to="/patients/$id" params={{ id: patient.id.toString() }}>
      <div
        className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
        data-ocid={`receptionist.patient.item.${index + 1}`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary-foreground font-semibold text-sm shrink-0">
            {patient.firstName[0]}
            {patient.lastName[0]}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {patient.firstName} {patient.lastName}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {patient.email}
            </p>
          </div>
        </div>
        <span className="text-xs text-muted-foreground shrink-0 ml-2">
          {patient.dateOfBirth}
        </span>
      </div>
    </Link>
  );
}

function ReceptionistDashboard({ displayName }: { displayName: string }) {
  const tStr = todayStr();
  const { data: allPatients, isLoading: patientsLoading } = useListPatients();
  const { data: allAppts, isLoading: apptLoading } = useListAppointments(
    tStr,
    tStr,
  );

  const todayAppts = allAppts ?? [];
  const pendingCheckins = todayAppts.filter(
    (a) => a.status === AppointmentStatus.scheduled,
  );
  const recentPatients = [...(allPatients ?? [])].reverse().slice(0, 5);

  return (
    <div className="space-y-6" data-ocid="receptionist.dashboard.page">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          Good morning, {displayName} 👋
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {new Date().toLocaleDateString([], {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <MetricCard
          title="Today's Appointments"
          value={apptLoading ? "—" : fmtNumber(todayAppts.length)}
          icon={<Calendar className="h-5 w-5 text-primary" />}
          loading={apptLoading}
          accent
        />
        <MetricCard
          title="Pending Check-ins"
          value={apptLoading ? "—" : fmtNumber(pendingCheckins.length)}
          icon={<UserCheck className="h-5 w-5 text-primary" />}
          trend={
            pendingCheckins.length > 0
              ? { up: false, label: "awaiting" }
              : { up: true, label: "all clear" }
          }
          loading={apptLoading}
          accent
        />
        <MetricCard
          title="Total Patients"
          value={patientsLoading ? "—" : fmtNumber(allPatients?.length ?? 0)}
          icon={<Users className="h-5 w-5 text-primary" />}
          loading={patientsLoading}
          accent
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card
          className="card-clinical xl:col-span-2"
          data-ocid="receptionist.recent_patients.section"
        >
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">
              Recent Patients
            </CardTitle>
            <Link to="/patients">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary"
                data-ocid="receptionist.view_all_patients.link"
              >
                View all
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="pt-0">
            {patientsLoading ? (
              <div
                className="space-y-2"
                data-ocid="receptionist.patients.loading_state"
              >
                <Skeleton className="h-14 rounded-lg" />
                <Skeleton className="h-14 rounded-lg" />
                <Skeleton className="h-14 rounded-lg" />
              </div>
            ) : recentPatients.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-8 text-muted-foreground"
                data-ocid="receptionist.patients.empty_state"
              >
                <Users className="h-10 w-10 mb-2 opacity-40" />
                <p className="text-sm">No patients registered yet</p>
              </div>
            ) : (
              <div className="divide-y divide-border/50">
                {recentPatients.map((p, i) => (
                  <PatientRow key={p.id.toString()} patient={p} index={i} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card
          className="card-clinical"
          data-ocid="receptionist.quick_actions.section"
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="grid grid-cols-1 gap-3">
              <QuickAction
                to="/appointments/new"
                icon={<CalendarCheck className="h-4 w-4" />}
                label="Book Appointment"
                ocid="receptionist.book_appointment.primary_button"
              />
              <QuickAction
                to="/appointments"
                icon={<UserCheck className="h-4 w-4" />}
                label="Check In Patient"
                ocid="receptionist.check_in.button"
              />
              <QuickAction
                to="/patients/new"
                icon={<UserPlus className="h-4 w-4" />}
                label="Register Patient"
                ocid="receptionist.register_patient.button"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// ─── Invoice Row ───────────────────────────────────────────────────────────────

function InvoiceRow({ invoice, index }: { invoice: Invoice; index: number }) {
  return (
    <Link to="/billing/$id" params={{ id: invoice.id.toString() }}>
      <div
        className="flex items-center justify-between p-2.5 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
        data-ocid={`patient.invoice.item.${index + 1}`}
      >
        <div className="min-w-0">
          <p className="text-xs font-medium text-foreground truncate">
            {fmtTimestamp(invoice.createdAt)}
          </p>
          <p className="text-xs text-muted-foreground">
            {fmtCurrency(invoice.total)}
          </p>
        </div>
        <StatusBadge status={invoice.paymentStatus as string} />
      </div>
    </Link>
  );
}

// ─── Patient Dashboard ─────────────────────────────────────────────────────────

function PatientDashboard({ displayName }: { displayName: string }) {
  const { data: myAppts, isLoading: apptLoading } = useMyAppointments();
  const { data: myInvoices, isLoading: invoiceLoading } = useMyInvoices();

  const upcomingAppts = (myAppts ?? [])
    .filter((a) => a.status === AppointmentStatus.scheduled)
    .sort(
      (a, b) =>
        a.scheduledDate.localeCompare(b.scheduledDate) ||
        a.scheduledStartTime.localeCompare(b.scheduledStartTime),
    )
    .slice(0, 5);

  const recentInvoices = [...(myInvoices ?? [])].reverse().slice(0, 3);

  return (
    <div className="space-y-6" data-ocid="patient.dashboard.page">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          Welcome back, {displayName} 👋
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {new Date().toLocaleDateString([], {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      <div
        className="grid grid-cols-2 sm:grid-cols-3 gap-3"
        data-ocid="patient.quick_actions.section"
      >
        <QuickAction
          to="/appointments/new"
          icon={<Plus className="h-4 w-4" />}
          label="Book Appointment"
          ocid="patient.book_appointment.primary_button"
        />
        <QuickAction
          to="/patients"
          icon={<ClipboardList className="h-4 w-4" />}
          label="Medical Records"
          ocid="patient.medical_records.button"
        />
        <QuickAction
          to="/billing"
          icon={<FileText className="h-4 w-4" />}
          label="My Invoices"
          ocid="patient.my_invoices.button"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card
          className="card-clinical xl:col-span-2"
          data-ocid="patient.upcoming_appointments.section"
        >
          <CardHeader className="pb-3 flex flex-row items-center justify-between">
            <CardTitle className="text-base font-semibold">
              Upcoming Appointments
            </CardTitle>
            <Link to="/appointments">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary"
                data-ocid="patient.view_all_appointments.link"
              >
                View all
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="pt-0">
            {apptLoading ? (
              <div
                className="space-y-2"
                data-ocid="patient.appointments.loading_state"
              >
                <Skeleton className="h-16 rounded-lg" />
                <Skeleton className="h-16 rounded-lg" />
                <Skeleton className="h-16 rounded-lg" />
              </div>
            ) : upcomingAppts.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-8 text-muted-foreground"
                data-ocid="patient.appointments.empty_state"
              >
                <Calendar className="h-10 w-10 mb-2 opacity-40" />
                <p className="text-sm font-medium">No upcoming appointments</p>
                <Link to="/appointments/new">
                  <Button
                    type="button"
                    size="sm"
                    className="mt-3"
                    data-ocid="patient.book_now.primary_button"
                  >
                    Book now
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="divide-y divide-border/50">
                {upcomingAppts.map((a, i) => (
                  <ApptRow key={a.id.toString()} appt={a} index={i} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex flex-col gap-6">
          <Card
            className="card-clinical bg-primary/5 border-primary/15"
            data-ocid="patient.health_summary.card"
          >
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Heart className="h-4 w-4 text-accent-foreground" />
                Health Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-xs text-muted-foreground leading-relaxed">
                View your complete medical history, vitals, allergies, and
                medications in one place.
              </p>
              <Link to="/patients">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-3 w-full text-primary border-primary/30 hover:bg-primary/5"
                  data-ocid="patient.view_profile.link"
                >
                  View Full Profile
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card
            className="card-clinical flex-1"
            data-ocid="patient.recent_invoices.section"
          >
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-semibold">
                Recent Invoices
              </CardTitle>
              <Link to="/billing">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-primary hover:text-primary h-7 text-xs"
                  data-ocid="patient.view_all_invoices.link"
                >
                  View all
                </Button>
              </Link>
            </CardHeader>
            <CardContent className="pt-0">
              {invoiceLoading ? (
                <div
                  className="space-y-2"
                  data-ocid="patient.invoices.loading_state"
                >
                  <Skeleton className="h-10 rounded-lg" />
                  <Skeleton className="h-10 rounded-lg" />
                </div>
              ) : recentInvoices.length === 0 ? (
                <div
                  className="flex flex-col items-center py-4 text-muted-foreground"
                  data-ocid="patient.invoices.empty_state"
                >
                  <FileText className="h-8 w-8 mb-1.5 opacity-40" />
                  <p className="text-xs">No invoices yet</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {recentInvoices.map((inv, i) => (
                    <InvoiceRow
                      key={inv.id.toString()}
                      invoice={inv}
                      index={i}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

// ─── Guest Fallback ────────────────────────────────────────────────────────────

function GuestDashboard() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-[60vh] text-center"
      data-ocid="guest.dashboard.page"
    >
      <div className="p-4 rounded-2xl bg-primary/10 mb-4">
        <Heart className="h-12 w-12 text-primary" />
      </div>
      <h1 className="text-2xl font-bold font-display text-foreground mb-2">
        Welcome to the Clinic
      </h1>
      <p className="text-muted-foreground text-sm max-w-sm mb-6">
        Your profile isn't set up yet. Contact your administrator to get
        started.
      </p>
      <Badge variant="outline" className="text-muted-foreground">
        Account pending setup
      </Badge>
    </div>
  );
}

// ─── Main Export ───────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const { role, displayName, staffProfile } = useAuth();

  if (role === "admin") return <AdminDashboard displayName={displayName} />;
  if (role === "doctor")
    return (
      <DoctorDashboard
        displayName={displayName}
        staffId={staffProfile?.id ?? 0n}
      />
    );
  if (role === "receptionist")
    return <ReceptionistDashboard displayName={displayName} />;
  if (role === "patient") return <PatientDashboard displayName={displayName} />;
  return <GuestDashboard />;
}
