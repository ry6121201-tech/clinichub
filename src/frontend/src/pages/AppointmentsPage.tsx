import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import {
  useCancelAppointment,
  useListAppointments,
  useMyAppointments,
} from "@/hooks/use-backend";
import type { Appointment } from "@/types";
import { AppointmentStatus } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  CalendarDays,
  ChevronRight,
  Clock,
  List,
  Plus,
  Stethoscope,
  User,
} from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

// ─── Status badge ───────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: AppointmentStatus }) {
  const variants: Record<AppointmentStatus, string> = {
    [AppointmentStatus.scheduled]:
      "bg-primary/15 text-primary border-primary/30",
    [AppointmentStatus.completed]:
      "bg-green-100 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-200 dark:border-green-800",
    [AppointmentStatus.cancelled]:
      "bg-muted text-muted-foreground border-border",
    [AppointmentStatus.noShow]:
      "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800",
  };
  const labels: Record<AppointmentStatus, string> = {
    [AppointmentStatus.scheduled]: "Scheduled",
    [AppointmentStatus.completed]: "Completed",
    [AppointmentStatus.cancelled]: "Cancelled",
    [AppointmentStatus.noShow]: "No Show",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${variants[status]}`}
    >
      {labels[status]}
    </span>
  );
}

// ─── Appointment row / card ──────────────────────────────────────────────────

function AppointmentRow({
  appt,
  index,
  isStaff,
  onView,
  onCancel,
}: {
  appt: Appointment;
  index: number;
  isStaff: boolean;
  onView: (id: bigint) => void;
  onCancel: (id: bigint) => void;
}) {
  const time = `${appt.scheduledStartTime} – ${appt.scheduledEndTime}`;
  return (
    <>
      {/* Desktop row */}
      <tr
        data-ocid={`appointments.list.item.${index}`}
        className="hidden md:table-row border-b border-border last:border-0 hover:bg-muted/40 transition-smooth cursor-pointer"
        onClick={() => onView(appt.id)}
        onKeyDown={(e) => e.key === "Enter" && onView(appt.id)}
        tabIndex={0}
      >
        <td className="px-4 py-3 text-sm">
          <div className="font-medium text-foreground">
            {appt.scheduledDate}
          </div>
          <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
            <Clock className="w-3 h-3" />
            {time}
          </div>
        </td>
        <td className="px-4 py-3 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-3.5 h-3.5 text-primary" />
            </div>
            <span className="font-medium">
              Patient #{appt.patientId.toString()}
            </span>
          </div>
        </td>
        <td className="px-4 py-3 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Stethoscope className="w-3.5 h-3.5" />
            Staff #{appt.staffId.toString()}
          </div>
        </td>
        <td className="px-4 py-3 text-sm text-muted-foreground">
          Service #{appt.serviceId.toString()}
        </td>
        <td className="px-4 py-3">
          <StatusBadge status={appt.status} />
        </td>
        <td
          className="px-4 py-3"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              data-ocid={`appointments.view_button.${index}`}
              onClick={() => onView(appt.id)}
              className="h-7 px-2 text-xs"
            >
              View
            </Button>
            {isStaff && appt.status === AppointmentStatus.scheduled && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                data-ocid={`appointments.cancel_button.${index}`}
                onClick={() => onCancel(appt.id)}
                className="h-7 px-2 text-xs text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                Cancel
              </Button>
            )}
          </div>
        </td>
      </tr>

      {/* Mobile card */}
      <div
        data-ocid={`appointments.mobile.item.${index}`}
        className="md:hidden border border-border rounded-lg p-4 cursor-pointer hover:bg-muted/30 transition-smooth"
        onClick={() => onView(appt.id)}
        onKeyDown={(e) => e.key === "Enter" && onView(appt.id)}
      >
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <div className="font-semibold text-sm text-foreground">
              {appt.scheduledDate}
            </div>
            <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
              <Clock className="w-3 h-3" />
              {time}
            </div>
          </div>
          <StatusBadge status={appt.status} />
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
          <span className="flex items-center gap-1">
            <User className="w-3 h-3" />
            Patient #{appt.patientId.toString()}
          </span>
          <span className="flex items-center gap-1">
            <Stethoscope className="w-3 h-3" />
            Staff #{appt.staffId.toString()}
          </span>
        </div>
        <div
          className="flex gap-2 mt-3"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="flex-1 h-8 text-xs"
            data-ocid={`appointments.mobile.view_button.${index}`}
            onClick={() => onView(appt.id)}
          >
            View Details
          </Button>
          {isStaff && appt.status === AppointmentStatus.scheduled && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="flex-1 h-8 text-xs text-destructive border-destructive/30 hover:bg-destructive/10"
              data-ocid={`appointments.mobile.cancel_button.${index}`}
              onClick={() => onCancel(appt.id)}
            >
              Cancel
            </Button>
          )}
        </div>
      </div>
    </>
  );
}

// ─── Calendar panel ──────────────────────────────────────────────────────────

function CalendarPanel({
  appointments,
  isLoading,
  onView,
}: {
  appointments: Appointment[];
  isLoading: boolean;
  onView: (id: bigint) => void;
}) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );

  const selectedDateStr = selectedDate
    ? selectedDate.toISOString().split("T")[0]
    : null;

  const dayAppointments = useMemo(() => {
    if (!selectedDateStr) return [];
    return appointments.filter((a) => a.scheduledDate === selectedDateStr);
  }, [appointments, selectedDateStr]);

  const appointmentDates = useMemo(
    () => new Set(appointments.map((a) => a.scheduledDate)),
    [appointments],
  );

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="flex-shrink-0">
        <Card className="border border-border shadow-none">
          <CardContent className="p-3">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              data-ocid="appointments.calendar"
              modifiers={{
                hasAppointment: (date) =>
                  appointmentDates.has(date.toISOString().split("T")[0]),
              }}
              modifiersClassNames={{
                hasAppointment:
                  "font-bold underline decoration-primary decoration-2",
              }}
            />
          </CardContent>
        </Card>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-foreground">
            {selectedDate
              ? selectedDate.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                })
              : "Select a date"}
          </h3>
          {dayAppointments.length > 0 && (
            <Badge variant="secondary" className="text-xs">
              {dayAppointments.length} appointment
              {dayAppointments.length !== 1 ? "s" : ""}
            </Badge>
          )}
        </div>

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <Skeleton key={n} className="h-16 rounded-lg" />
            ))}
          </div>
        ) : dayAppointments.length === 0 ? (
          <div
            data-ocid="appointments.calendar.empty_state"
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
              <CalendarDays className="w-6 h-6 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium text-foreground">
              No appointments
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              No appointments scheduled for this day
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {dayAppointments.map((appt, i) => (
              <div
                key={appt.id.toString()}
                data-ocid={`appointments.calendar.slot.${i + 1}`}
                className="appointment-slot group"
                onClick={() => onView(appt.id)}
                onKeyDown={(e) => e.key === "Enter" && onView(appt.id)}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-1 h-10 rounded-full bg-primary flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium truncate">
                        Patient #{appt.patientId.toString()}
                      </span>
                      <StatusBadge status={appt.status} />
                    </div>
                    <div className="flex items-center gap-3 mt-0.5 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {appt.scheduledStartTime} – {appt.scheduledEndTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <Stethoscope className="w-3 h-3" />
                        Staff #{appt.staffId.toString()}
                      </span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── List view ───────────────────────────────────────────────────────────────

function ListView({
  appointments,
  isLoading,
  isStaff,
  onView,
  onCancel,
}: {
  appointments: Appointment[];
  isLoading: boolean;
  isStaff: boolean;
  onView: (id: bigint) => void;
  onCancel: (id: bigint) => void;
}) {
  const [sortKey, setSortKey] = useState<"date" | "status">("date");
  const sorted = useMemo(
    () =>
      [...appointments].sort((a, b) =>
        sortKey === "date"
          ? a.scheduledDate.localeCompare(b.scheduledDate)
          : a.status.localeCompare(b.status),
      ),
    [appointments, sortKey],
  );

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map((n) => (
          <Skeleton key={n} className="h-16 rounded-lg" />
        ))}
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div
        data-ocid="appointments.list.empty_state"
        className="flex flex-col items-center justify-center py-16 text-center"
      >
        <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
          <List className="w-7 h-7 text-muted-foreground" />
        </div>
        <p className="font-semibold text-foreground">No appointments found</p>
        <p className="text-sm text-muted-foreground mt-1">
          Book your first appointment to get started
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-xs text-muted-foreground font-medium">
          Sort by:
        </span>
        <Button
          type="button"
          variant={sortKey === "date" ? "default" : "ghost"}
          size="sm"
          className="h-7 text-xs"
          data-ocid="appointments.sort.date_tab"
          onClick={() => setSortKey("date")}
        >
          Date
        </Button>
        <Button
          type="button"
          variant={sortKey === "status" ? "default" : "ghost"}
          size="sm"
          className="h-7 text-xs"
          data-ocid="appointments.sort.status_tab"
          onClick={() => setSortKey("status")}
        >
          Status
        </Button>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block border border-border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              {[
                "Date / Time",
                "Patient",
                "Doctor",
                "Service",
                "Status",
                "Actions",
              ].map((col) => (
                <th
                  key={col}
                  className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-card divide-y divide-border">
            {sorted.map((appt, i) => (
              <AppointmentRow
                key={appt.id.toString()}
                appt={appt}
                index={i + 1}
                isStaff={isStaff}
                onView={onView}
                onCancel={onCancel}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-3">
        {sorted.map((appt, i) => (
          <AppointmentRow
            key={appt.id.toString()}
            appt={appt}
            index={i + 1}
            isStaff={isStaff}
            onView={onView}
            onCancel={onCancel}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function AppointmentsPage() {
  const navigate = useNavigate();
  const { role } = useAuth();
  const isStaff = role !== "patient" && role !== "guest";

  const today = new Date();
  const fromDate = new Date(today.getFullYear(), today.getMonth(), 1)
    .toISOString()
    .split("T")[0];
  const toDate = new Date(today.getFullYear(), today.getMonth() + 2, 0)
    .toISOString()
    .split("T")[0];

  const staffQuery = useListAppointments(fromDate, toDate);
  const patientQuery = useMyAppointments();
  const cancelMutation = useCancelAppointment();

  const { data: appointments = [], isLoading } = isStaff
    ? staffQuery
    : patientQuery;

  const handleView = (id: bigint) => {
    navigate({ to: "/appointments/$id", params: { id: id.toString() } });
  };

  const handleCancel = async (id: bigint) => {
    try {
      await cancelMutation.mutateAsync(id);
      toast.success("Appointment cancelled successfully");
    } catch {
      toast.error("Failed to cancel appointment");
    }
  };

  return (
    <div data-ocid="appointments.page" className="p-5 md:p-7 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Appointments
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Manage and track all clinic appointments
          </p>
        </div>
        <Button
          type="button"
          data-ocid="appointments.new_appointment_button"
          onClick={() => navigate({ to: "/appointments/new" })}
          className="flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          New Appointment
        </Button>
      </div>

      <Tabs defaultValue="calendar" data-ocid="appointments.tabs">
        <TabsList className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex">
          <TabsTrigger
            value="calendar"
            className="flex items-center gap-2"
            data-ocid="appointments.calendar_tab"
          >
            <CalendarDays className="w-4 h-4" />
            <span>Calendar</span>
          </TabsTrigger>
          <TabsTrigger
            value="list"
            className="flex items-center gap-2"
            data-ocid="appointments.list_tab"
          >
            <List className="w-4 h-4" />
            <span>List</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="calendar" className="mt-6">
          <Card>
            <CardContent className="p-6">
              <CalendarPanel
                appointments={appointments}
                isLoading={isLoading}
                onView={handleView}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="list" className="mt-6">
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-base font-semibold">
                All Appointments
                {appointments.length > 0 && (
                  <Badge
                    variant="secondary"
                    className="ml-2 font-normal text-xs"
                  >
                    {appointments.length}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <ListView
                appointments={appointments}
                isLoading={isLoading}
                isStaff={isStaff}
                onView={handleView}
                onCancel={handleCancel}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
