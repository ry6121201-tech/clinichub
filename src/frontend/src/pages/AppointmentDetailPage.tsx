import type { AvailableSlot } from "@/backend.d";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import {
  useAvailableSlots,
  useCancelAppointment,
  useGetAppointment,
  useGetPatient,
  useGetService,
  useGetStaff,
  useUpdateAppointment,
} from "@/hooks/use-backend";
import { AppointmentStatus } from "@/types";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock,
  Edit3,
  FileText,
  Phone,
  RefreshCw,
  Save,
  Stethoscope,
  User,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Status badge ────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: AppointmentStatus }) {
  const config: Record<
    AppointmentStatus,
    { className: string; label: string }
  > = {
    [AppointmentStatus.scheduled]: {
      className: "bg-primary/15 text-primary border-primary/30",
      label: "Scheduled",
    },
    [AppointmentStatus.completed]: {
      className:
        "bg-green-100 text-green-800 border-green-200 dark:bg-green-950 dark:text-green-200 dark:border-green-800",
      label: "Completed",
    },
    [AppointmentStatus.cancelled]: {
      className: "bg-muted text-muted-foreground border-border",
      label: "Cancelled",
    },
    [AppointmentStatus.noShow]: {
      className:
        "bg-amber-100 text-amber-800 border-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:border-amber-800",
      label: "No Show",
    },
  };
  const { className, label } = config[status];
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${className}`}
    >
      {label}
    </span>
  );
}

// ─── Info row ────────────────────────────────────────────────────────────────

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value?: string | null;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-md bg-muted flex items-center justify-center text-muted-foreground flex-shrink-0 mt-0.5">
        {icon}
      </div>
      <div>
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          {label}
        </p>
        <p className="text-sm font-medium text-foreground mt-0.5">
          {value ?? "—"}
        </p>
      </div>
    </div>
  );
}

// ─── Reschedule dialog ───────────────────────────────────────────────────────

function RescheduleDialog({
  open,
  onClose,
  appointmentId,
  staffId,
}: {
  open: boolean;
  onClose: () => void;
  appointmentId: bigint;
  staffId: bigint;
}) {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [slot, setSlot] = useState<AvailableSlot | null>(null);
  const updateMutation = useUpdateAppointment();

  const dateStr = date ? date.toISOString().split("T")[0] : "";
  const { data: slots = [], isLoading: slotsLoading } = useAvailableSlots(
    staffId,
    dateStr,
  );

  const handleDateChange = (d: Date | undefined) => {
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
        status: AppointmentStatus.scheduled,
      });
      toast.success("Appointment rescheduled");
      onClose();
    } catch {
      toast.error("Failed to reschedule appointment");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent
        className="max-w-2xl"
        data-ocid="appointment.reschedule.dialog"
      >
        <DialogHeader>
          <DialogTitle>Reschedule Appointment</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col sm:flex-row gap-4 py-2">
          <div className="flex-shrink-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={handleDateChange}
              data-ocid="appointment.reschedule.date_picker"
              disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground mb-3">
              {date
                ? `Available on ${date.toLocaleDateString("en-US", {
                    weekday: "long",
                    month: "short",
                    day: "numeric",
                  })}`
                : "Select a date"}
            </p>
            {!date ? (
              <p className="text-xs text-muted-foreground">
                Pick a date to see available time slots
              </p>
            ) : slotsLoading ? (
              <div className="grid grid-cols-2 gap-2">
                {[1, 2, 3, 4].map((n) => (
                  <Skeleton key={n} className="h-10 rounded-lg" />
                ))}
              </div>
            ) : slots.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No slots available on this date
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {slots.map((s) => (
                  <button
                    key={`${s.date}-${s.startTime}`}
                    type="button"
                    data-ocid={`appointment.reschedule.slot.${s.startTime}`}
                    onClick={() => setSlot(s)}
                    className={`p-2.5 rounded-lg text-xs font-medium border transition-smooth ${
                      slot?.startTime === s.startTime && slot?.date === s.date
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card border-border hover:border-primary/50 text-foreground"
                    }`}
                  >
                    {s.startTime} – {s.endTime}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            type="button"
            variant="outline"
            data-ocid="appointment.reschedule.cancel_button"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            type="button"
            data-ocid="appointment.reschedule.confirm_button"
            onClick={handleConfirm}
            disabled={!slot || updateMutation.isPending}
          >
            {updateMutation.isPending ? "Saving..." : "Confirm Reschedule"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function AppointmentDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams({ from: "/protected/appointments/$id" });
  const appointmentId = BigInt(id);

  const { role } = useAuth();
  const isStaff = role !== "patient" && role !== "guest";
  const isDoctor = role === "doctor" || role === "admin";

  const { data: appointment, isLoading } = useGetAppointment(appointmentId);
  const { data: patient } = useGetPatient(appointment?.patientId ?? null);
  const { data: staff } = useGetStaff(appointment?.staffId ?? null);
  const { data: service } = useGetService(appointment?.serviceId ?? null);

  const updateMutation = useUpdateAppointment();
  const cancelMutation = useCancelAppointment();

  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [editingNotes, setEditingNotes] = useState(false);
  const [notesValue, setNotesValue] = useState("");

  const handleStatusChange = async (newStatus: AppointmentStatus) => {
    if (!appointment) return;
    try {
      await updateMutation.mutateAsync({
        appointmentId: appointment.id,
        status: newStatus,
      });
      toast.success(`Appointment marked as ${newStatus}`);
    } catch {
      toast.error("Failed to update appointment status");
    }
  };

  const handleCancel = async () => {
    if (!appointment) return;
    try {
      await cancelMutation.mutateAsync(appointment.id);
      toast.success("Appointment cancelled");
      navigate({ to: "/appointments" });
    } catch {
      toast.error("Failed to cancel appointment");
    }
  };

  const handleSaveNotes = async () => {
    if (!appointment) return;
    try {
      await updateMutation.mutateAsync({
        appointmentId: appointment.id,
        notes: notesValue,
      });
      toast.success("Notes saved");
      setEditingNotes(false);
    } catch {
      toast.error("Failed to save notes");
    }
  };

  const startEditNotes = () => {
    setNotesValue(appointment?.notes ?? "");
    setEditingNotes(true);
  };

  if (isLoading) {
    return (
      <div
        data-ocid="appointment.loading_state"
        className="space-y-6 max-w-4xl mx-auto"
      >
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-32 rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton className="h-56 rounded-xl" />
          <Skeleton className="h-56 rounded-xl" />
        </div>
      </div>
    );
  }

  if (!appointment) {
    return (
      <div
        data-ocid="appointment.error_state"
        className="flex flex-col items-center justify-center py-20 text-center"
      >
        <AlertTriangle className="w-12 h-12 text-muted-foreground mb-4" />
        <h2 className="text-lg font-semibold text-foreground">
          Appointment not found
        </h2>
        <p className="text-sm text-muted-foreground mt-1 mb-4">
          This appointment may have been deleted or doesn&apos;t exist
        </p>
        <Button
          type="button"
          variant="outline"
          data-ocid="appointment.back_button"
          onClick={() => navigate({ to: "/appointments" })}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Appointments
        </Button>
      </div>
    );
  }

  const isActive = appointment.status === AppointmentStatus.scheduled;
  const isDone = appointment.status === AppointmentStatus.completed;

  return (
    <div data-ocid="appointment.page" className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          data-ocid="appointment.back_link"
          onClick={() => navigate({ to: "/appointments" })}
          className="self-start gap-1 h-8"
        >
          <ArrowLeft className="w-4 h-4" />
          All Appointments
        </Button>
        <div className="flex-1" />
        <div className="flex items-center gap-3 flex-wrap">
          <div>
            <h1 className="text-lg font-display font-bold text-foreground">
              {patient
                ? `${patient.firstName} ${patient.lastName}`
                : `Patient #${appointment.patientId.toString()}`}
            </h1>
            <p className="text-xs text-muted-foreground">
              Appointment #{appointment.id.toString()}
            </p>
          </div>
          <StatusBadge status={appointment.status} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Appointment Info */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-primary" />
              Appointment Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <InfoRow
              icon={<CalendarDays className="w-4 h-4" />}
              label="Date"
              value={appointment.scheduledDate}
            />
            <InfoRow
              icon={<Clock className="w-4 h-4" />}
              label="Time"
              value={`${appointment.scheduledStartTime} – ${appointment.scheduledEndTime}`}
            />
            <InfoRow
              icon={<FileText className="w-4 h-4" />}
              label="Service"
              value={
                service?.name ?? `Service #${appointment.serviceId.toString()}`
              }
            />
            <InfoRow
              icon={<Stethoscope className="w-4 h-4" />}
              label="Doctor"
              value={
                staff
                  ? `Dr. ${staff.firstName} ${staff.lastName}`
                  : `Staff #${appointment.staffId.toString()}`
              }
            />
            {staff?.specialization && (
              <InfoRow
                icon={<User className="w-4 h-4" />}
                label="Specialization"
                value={staff.specialization}
              />
            )}
          </CardContent>
        </Card>

        {/* Patient Quick Info (staff only) */}
        {isStaff && patient && (
          <Card>
            <CardHeader className="pb-4">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <User className="w-4 h-4 text-secondary" />
                Patient Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <InfoRow
                icon={<User className="w-4 h-4" />}
                label="Full Name"
                value={`${patient.firstName} ${patient.lastName}`}
              />
              <InfoRow
                icon={<CalendarDays className="w-4 h-4" />}
                label="Date of Birth"
                value={patient.dateOfBirth}
              />
              <InfoRow
                icon={<Phone className="w-4 h-4" />}
                label="Phone"
                value={patient.phone}
              />
              <InfoRow
                icon={<FileText className="w-4 h-4" />}
                label="Email"
                value={patient.email}
              />
            </CardContent>
          </Card>
        )}

        {/* Notes */}
        <Card className={isStaff && patient ? "md:col-span-2" : ""}>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <FileText className="w-4 h-4 text-muted-foreground" />
                Notes
              </CardTitle>
              {isDoctor && !editingNotes && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="h-7 text-xs gap-1.5"
                  data-ocid="appointment.edit_notes_button"
                  onClick={startEditNotes}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent>
            {editingNotes ? (
              <div className="space-y-3">
                <Textarea
                  data-ocid="appointment.notes_textarea"
                  value={notesValue}
                  onChange={(e) => setNotesValue(e.target.value)}
                  rows={4}
                  className="resize-none"
                  placeholder="Enter appointment notes..."
                />
                <div className="flex gap-2">
                  <Button
                    type="button"
                    size="sm"
                    data-ocid="appointment.save_notes_button"
                    onClick={handleSaveNotes}
                    disabled={updateMutation.isPending}
                    className="h-8 gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    {updateMutation.isPending ? "Saving..." : "Save Notes"}
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    data-ocid="appointment.cancel_edit_notes_button"
                    onClick={() => setEditingNotes(false)}
                    className="h-8"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-foreground leading-relaxed">
                {appointment.notes || (
                  <span className="text-muted-foreground italic">
                    No notes added
                  </span>
                )}
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Staff Status Actions */}
      {isStaff && (
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-sm font-semibold">
              Status Actions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {isActive && (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    className="gap-2 border-green-300 text-green-700 hover:bg-green-50 dark:border-green-700 dark:text-green-400 dark:hover:bg-green-950"
                    data-ocid="appointment.complete_button"
                    onClick={() =>
                      handleStatusChange(AppointmentStatus.completed)
                    }
                    disabled={updateMutation.isPending}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Mark Completed
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    className="gap-2 border-amber-300 text-amber-700 hover:bg-amber-50 dark:border-amber-700 dark:text-amber-400 dark:hover:bg-amber-950"
                    data-ocid="appointment.no_show_button"
                    onClick={() => handleStatusChange(AppointmentStatus.noShow)}
                    disabled={updateMutation.isPending}
                  >
                    <AlertTriangle className="w-4 h-4" />
                    Mark No Show
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    className="gap-2"
                    data-ocid="appointment.reschedule_button"
                    onClick={() => setRescheduleOpen(true)}
                  >
                    <RefreshCw className="w-4 h-4" />
                    Reschedule
                  </Button>
                </>
              )}

              {(isActive || isDone) && (
                <Button
                  type="button"
                  variant="outline"
                  className="gap-2 border-destructive/50 text-destructive hover:bg-destructive/10"
                  data-ocid="appointment.cancel_button"
                  onClick={handleCancel}
                  disabled={cancelMutation.isPending}
                >
                  <XCircle className="w-4 h-4" />
                  {cancelMutation.isPending
                    ? "Cancelling..."
                    : "Cancel Appointment"}
                </Button>
              )}

              {!isActive && !isDone && (
                <p className="text-sm text-muted-foreground flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  No further actions available for this status
                </p>
              )}
            </div>

            {updateMutation.isPending && (
              <p
                data-ocid="appointment.loading_state"
                className="text-xs text-muted-foreground mt-3"
              >
                Updating appointment...
              </p>
            )}
          </CardContent>
        </Card>
      )}

      <Separator />

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          Created:{" "}
          {new Date(
            Number(appointment.createdAt) / 1_000_000,
          ).toLocaleDateString()}
        </span>
        <span>
          Updated:{" "}
          {new Date(
            Number(appointment.updatedAt) / 1_000_000,
          ).toLocaleDateString()}
        </span>
      </div>

      {rescheduleOpen && (
        <RescheduleDialog
          open={rescheduleOpen}
          onClose={() => setRescheduleOpen(false)}
          appointmentId={appointment.id}
          staffId={appointment.staffId}
        />
      )}
    </div>
  );
}
