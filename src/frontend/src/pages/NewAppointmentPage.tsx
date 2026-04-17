import type { AvailableSlot } from "@/backend.d";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import {
  useAvailableSlots,
  useCreateAppointment,
  useListPatients,
  useListProviders,
  useListServices,
} from "@/hooks/use-backend";
import type { PatientProfile, ServiceCatalogItem, StaffProfile } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Search,
  Stethoscope,
  User,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Step indicator ──────────────────────────────────────────────────────────

const STEPS_PATIENT = [
  { label: "Service", icon: ClipboardList },
  { label: "Provider", icon: Stethoscope },
  { label: "Date & Time", icon: CalendarDays },
  { label: "Confirm", icon: Check },
];

const STEPS_STAFF = [
  { label: "Patient", icon: Users },
  { label: "Service", icon: ClipboardList },
  { label: "Provider", icon: Stethoscope },
  { label: "Date & Time", icon: CalendarDays },
  { label: "Confirm", icon: Check },
];

function StepIndicator({
  current,
  steps,
}: {
  current: number;
  steps: { label: string; icon: React.ElementType }[];
}) {
  return (
    <div
      data-ocid="new_appointment.steps"
      className="flex items-center justify-center gap-0 mb-8"
    >
      {steps.map((step, i) => {
        const Icon = step.icon;
        const done = i < current;
        const active = i === current;
        return (
          <div key={step.label} className="flex items-center">
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-smooth ${
                  done
                    ? "bg-primary border-primary text-primary-foreground"
                    : active
                      ? "bg-primary/10 border-primary text-primary"
                      : "bg-card border-border text-muted-foreground"
                }`}
              >
                {done ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Icon className="w-4 h-4" />
                )}
              </div>
              <span
                className={`text-xs font-medium hidden sm:block ${
                  active
                    ? "text-primary"
                    : done
                      ? "text-foreground"
                      : "text-muted-foreground"
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`h-0.5 w-12 sm:w-20 mx-1 mb-4 sm:mb-3 transition-smooth ${
                  done ? "bg-primary" : "bg-border"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Step 0: Patient (staff only) ────────────────────────────────────────────

function PatientStep({
  selected,
  onSelect,
}: {
  selected: PatientProfile | null;
  onSelect: (p: PatientProfile) => void;
}) {
  const { data: patients = [], isLoading } = useListPatients();
  const [search, setSearch] = useState("");

  const filtered = patients.filter((p) => {
    const q = search.toLowerCase();
    return (
      !q ||
      p.firstName.toLowerCase().includes(q) ||
      p.lastName.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q)
    );
  });

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4].map((n) => (
          <Skeleton key={n} className="h-16 rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search patients by name or email…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-3 py-2 rounded-lg border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          data-ocid="new_appointment.patient_search_input"
        />
      </div>

      {filtered.length === 0 ? (
        <div
          data-ocid="new_appointment.patients.empty_state"
          className="text-center py-12"
        >
          <AlertCircle className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <p className="font-semibold text-foreground">No patients found</p>
          <p className="text-sm text-muted-foreground mt-1">
            Try a different search term
          </p>
        </div>
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
          data-ocid="new_appointment.patients.list"
        >
          {filtered.map((patient) => {
            const isSelected =
              selected?.id.toString() === patient.id.toString();
            return (
              <button
                key={patient.id.toString()}
                type="button"
                data-ocid={`new_appointment.patient.${patient.id.toString()}`}
                onClick={() => onSelect(patient)}
                className={`text-left p-4 rounded-xl border-2 transition-smooth ${
                  isSelected
                    ? "border-primary bg-primary/5 shadow-md"
                    : "border-border bg-card hover:border-primary/50 hover:shadow-sm"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-foreground truncate">
                        {patient.firstName} {patient.lastName}
                      </span>
                      {isSelected && (
                        <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                          <Check className="w-2.5 h-2.5 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">
                      {patient.email}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Step 1: Service ─────────────────────────────────────────────────────────

function ServiceStep({
  selected,
  onSelect,
}: {
  selected: ServiceCatalogItem | null;
  onSelect: (s: ServiceCatalogItem) => void;
}) {
  const { data: services = [], isLoading } = useListServices();
  const active = services.filter((s) => s.isActive);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <Skeleton key={n} className="h-36 rounded-xl" />
        ))}
      </div>
    );
  }

  if (active.length === 0) {
    return (
      <div
        data-ocid="new_appointment.services.empty_state"
        className="text-center py-12"
      >
        <AlertCircle className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
        <p className="font-semibold text-foreground">No services available</p>
        <p className="text-sm text-muted-foreground mt-1">
          Contact the clinic to set up services
        </p>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      data-ocid="new_appointment.services.list"
    >
      {active.map((service) => {
        const isSelected = selected?.id === service.id;
        return (
          <button
            key={service.id.toString()}
            type="button"
            data-ocid={`new_appointment.service.${service.id.toString()}`}
            onClick={() => onSelect(service)}
            className={`text-left p-4 rounded-xl border-2 transition-smooth hover:shadow-md ${
              isSelected
                ? "border-primary bg-primary/5 shadow-md"
                : "border-border bg-card hover:border-primary/50"
            }`}
          >
            <div className="flex items-start justify-between gap-2 mb-2">
              <span className="font-semibold text-sm text-foreground line-clamp-1">
                {service.name}
              </span>
              {isSelected && (
                <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-primary-foreground" />
                </div>
              )}
            </div>
            <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
              {service.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Clock className="w-3 h-3" />
                {service.durationMinutes.toString()} min
              </span>
              <span className="font-bold text-sm text-primary">
                ${(Number(service.price) / 100).toFixed(2)}
              </span>
            </div>
            <Badge variant="outline" className="mt-2 text-xs">
              {service.category}
            </Badge>
          </button>
        );
      })}
    </div>
  );
}

// ─── Step 2: Provider ────────────────────────────────────────────────────────

function ProviderStep({
  selected,
  onSelect,
}: {
  selected: StaffProfile | null;
  onSelect: (p: StaffProfile) => void;
}) {
  const { data: providers = [], isLoading } = useListProviders();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((n) => (
          <Skeleton key={n} className="h-24 rounded-xl" />
        ))}
      </div>
    );
  }

  if (providers.length === 0) {
    return (
      <div
        data-ocid="new_appointment.providers.empty_state"
        className="text-center py-12"
      >
        <Stethoscope className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
        <p className="font-semibold text-foreground">No providers available</p>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
      data-ocid="new_appointment.providers.list"
    >
      {providers.map((provider) => {
        const isSelected = selected?.id === provider.id;
        return (
          <button
            key={provider.id.toString()}
            type="button"
            data-ocid={`new_appointment.provider.${provider.id.toString()}`}
            onClick={() => onSelect(provider)}
            className={`text-left p-4 rounded-xl border-2 transition-smooth ${
              isSelected
                ? "border-primary bg-primary/5 shadow-md"
                : "border-border bg-card hover:border-primary/50 hover:shadow-sm"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-secondary" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-foreground truncate">
                    Dr. {provider.firstName} {provider.lastName}
                  </span>
                  {isSelected && (
                    <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                      <Check className="w-2.5 h-2.5 text-primary-foreground" />
                    </div>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-0.5 truncate">
                  {provider.specialization}
                </p>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ─── Step 3: Date & Time ─────────────────────────────────────────────────────

function DateTimeStep({
  provider,
  selectedDate,
  selectedSlot,
  onDateChange,
  onSlotSelect,
}: {
  provider: StaffProfile | null;
  selectedDate: Date | undefined;
  selectedSlot: AvailableSlot | null;
  onDateChange: (d: Date | undefined) => void;
  onSlotSelect: (s: AvailableSlot) => void;
}) {
  const dateStr = selectedDate ? selectedDate.toISOString().split("T")[0] : "";
  const { data: slots = [], isLoading: slotsLoading } = useAvailableSlots(
    provider?.id ?? null,
    dateStr,
  );

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="flex-shrink-0">
        <Card className="border border-border shadow-none">
          <CardContent className="p-3">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={onDateChange}
              data-ocid="new_appointment.date_picker"
              disabled={(date) =>
                date < new Date(new Date().setHours(0, 0, 0, 0))
              }
            />
          </CardContent>
        </Card>
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground mb-4">
          {selectedDate
            ? `Available times for ${selectedDate.toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}`
            : "Select a date first"}
        </h3>

        {!selectedDate ? (
          <div className="text-center py-8">
            <CalendarDays className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">
              Pick a date to see available slots
            </p>
          </div>
        ) : slotsLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <Skeleton key={n} className="h-12 rounded-lg" />
            ))}
          </div>
        ) : slots.length === 0 ? (
          <div
            data-ocid="new_appointment.slots.empty_state"
            className="text-center py-8"
          >
            <Clock className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
            <p className="text-sm font-medium text-foreground">
              No slots available
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Try a different date
            </p>
          </div>
        ) : (
          <div
            className="grid grid-cols-2 sm:grid-cols-3 gap-2"
            data-ocid="new_appointment.slots.list"
          >
            {slots.map((slot) => {
              const isSelected =
                selectedSlot?.startTime === slot.startTime &&
                selectedSlot?.date === slot.date;
              return (
                <button
                  key={`${slot.date}-${slot.startTime}`}
                  type="button"
                  data-ocid={`new_appointment.slot.${slot.startTime}`}
                  onClick={() => onSlotSelect(slot)}
                  className={`p-3 rounded-lg border text-sm font-medium transition-smooth ${
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-card border-border hover:border-primary/50 hover:bg-primary/5 text-foreground"
                  }`}
                >
                  {slot.startTime} – {slot.endTime}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Step 4: Confirm ─────────────────────────────────────────────────────────

function SummaryRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
        {icon}
      </div>
      <div className="min-w-0 flex-1 flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-sm font-semibold text-foreground text-right ml-4 truncate">
          {value}
        </span>
      </div>
    </div>
  );
}

function ConfirmStep({
  service,
  provider,
  slot,
  notes,
  onNotesChange,
}: {
  service: ServiceCatalogItem;
  provider: StaffProfile;
  slot: AvailableSlot;
  notes: string;
  onNotesChange: (n: string) => void;
}) {
  return (
    <div className="space-y-6 max-w-lg mx-auto">
      <Card className="border-2 border-primary/20 bg-primary/5">
        <CardContent className="p-6 space-y-4">
          <h3 className="font-semibold text-foreground text-base">
            Appointment Summary
          </h3>
          <div className="space-y-3">
            <SummaryRow
              icon={<ClipboardList className="w-4 h-4" />}
              label="Service"
              value={service.name}
            />
            <SummaryRow
              icon={<Stethoscope className="w-4 h-4" />}
              label="Doctor"
              value={`Dr. ${provider.firstName} ${provider.lastName}`}
            />
            <SummaryRow
              icon={<CalendarDays className="w-4 h-4" />}
              label="Date"
              value={slot.date}
            />
            <SummaryRow
              icon={<Clock className="w-4 h-4" />}
              label="Time"
              value={`${slot.startTime} – ${slot.endTime}`}
            />
            <SummaryRow
              icon={<span className="text-sm font-bold text-primary">$</span>}
              label="Price"
              value={`$${(Number(service.price) / 100).toFixed(2)}`}
            />
          </div>
        </CardContent>
      </Card>

      <div className="space-y-2">
        <Label htmlFor="appt-notes" className="text-sm font-medium">
          Reason for visit / Notes{" "}
          <span className="text-muted-foreground font-normal">(optional)</span>
        </Label>
        <Textarea
          id="appt-notes"
          data-ocid="new_appointment.notes_input"
          placeholder="Describe your symptoms or reason for the appointment..."
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          rows={4}
          className="resize-none"
        />
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function NewAppointmentPage() {
  const navigate = useNavigate();
  const { patientProfile, role } = useAuth();
  const createAppointment = useCreateAppointment();

  const isStaff =
    role === "admin" || role === "doctor" || role === "receptionist";
  const STEPS = isStaff ? STEPS_STAFF : STEPS_PATIENT;

  const [step, setStep] = useState(0);
  const [selectedPatient, setSelectedPatient] = useState<PatientProfile | null>(
    null,
  );
  const [selectedService, setSelectedService] =
    useState<ServiceCatalogItem | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<StaffProfile | null>(
    null,
  );
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedSlot, setSelectedSlot] = useState<AvailableSlot | null>(null);
  const [notes, setNotes] = useState("");

  // Resolve step indices based on role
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

  const handleDateChange = (d: Date | undefined) => {
    setSelectedDate(d);
    setSelectedSlot(null);
  };

  const handleSubmit = async () => {
    if (!selectedService || !selectedProvider || !selectedSlot) return;
    // Staff must have selected a patient; patients use their own profile
    const resolvedPatientId = isStaff
      ? (selectedPatient?.id ?? BigInt(0))
      : (patientProfile?.id ?? BigInt(0));
    try {
      await createAppointment.mutateAsync({
        serviceId: selectedService.id,
        staffId: selectedProvider.id,
        patientId: resolvedPatientId,
        scheduledDate: selectedSlot.date,
        scheduledStartTime: selectedSlot.startTime,
        scheduledEndTime: selectedSlot.endTime,
        notes,
      });
      toast.success("Appointment booked successfully!");
      navigate({ to: "/appointments" });
    } catch {
      toast.error("Failed to book appointment. Please try again.");
    }
  };

  return (
    <div
      data-ocid="new_appointment.page"
      className="max-w-4xl mx-auto space-y-6 p-5 md:p-7"
    >
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          data-ocid="new_appointment.back_button"
          onClick={handleBack}
          className="h-8 gap-1"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </Button>
        <div>
          <h1 className="text-xl font-display font-bold text-foreground">
            Book Appointment
          </h1>
          <p className="text-xs text-muted-foreground">
            Step {step + 1} of {STEPS.length}
          </p>
        </div>
      </div>

      <StepIndicator current={step} steps={STEPS} />

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            {STEPS[step].label}
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {isStaff && step === 0 && (
            <PatientStep
              selected={selectedPatient}
              onSelect={setSelectedPatient}
            />
          )}
          {step === serviceStep && (
            <ServiceStep
              selected={selectedService}
              onSelect={setSelectedService}
            />
          )}
          {step === providerStep && (
            <ProviderStep
              selected={selectedProvider}
              onSelect={setSelectedProvider}
            />
          )}
          {step === dateStep && (
            <DateTimeStep
              provider={selectedProvider}
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              onDateChange={handleDateChange}
              onSlotSelect={setSelectedSlot}
            />
          )}
          {step === confirmStep &&
            selectedService &&
            selectedProvider &&
            selectedSlot && (
              <ConfirmStep
                service={selectedService}
                provider={selectedProvider}
                slot={selectedSlot}
                notes={notes}
                onNotesChange={setNotes}
              />
            )}
        </CardContent>
      </Card>

      <div className="flex items-center justify-between">
        <Button
          type="button"
          variant="outline"
          data-ocid="new_appointment.prev_button"
          onClick={handleBack}
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          {step === 0 ? "Cancel" : "Back"}
        </Button>

        {step < STEPS.length - 1 ? (
          <Button
            type="button"
            data-ocid="new_appointment.next_button"
            onClick={handleNext}
            disabled={!canNext()}
          >
            Next
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        ) : (
          <Button
            type="button"
            data-ocid="new_appointment.submit_button"
            onClick={handleSubmit}
            disabled={createAppointment.isPending}
            className="min-w-32"
          >
            {createAppointment.isPending ? (
              <span data-ocid="new_appointment.loading_state">Booking...</span>
            ) : (
              <>
                <Check className="w-4 h-4 mr-1.5" />
                Confirm Booking
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
