import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import {
  useAddAllergy,
  useAddMedicalRecord,
  useAddMedication,
  useAddVitalSigns,
  useGetPatient,
  useListAppointments,
  usePatientAllergies,
  usePatientMedicalRecords,
  usePatientMedications,
  usePatientVitals,
} from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import type { Allergy, MedicalRecord, Medication, VitalSigns } from "@/types";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  Calendar,
  ClipboardList,
  FileText,
  Heart,
  Pill,
  Plus,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function initials(first: string, last: string) {
  return `${first[0] ?? ""}${last[0] ?? ""}`.toUpperCase();
}

function calcAge(dob: string): number {
  return Math.floor(
    (Date.now() - new Date(dob).getTime()) / (365.25 * 24 * 60 * 60 * 1000),
  );
}

function formatTs(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

const severityStyles: Record<string, string> = {
  mild: "bg-amber-100 text-amber-800 border-amber-200",
  moderate: "bg-orange-100 text-orange-800 border-orange-200",
  severe: "bg-destructive/10 text-destructive border-destructive/20",
};

// ─── Add Vitals Dialog ────────────────────────────────────────────────────────

function AddVitalsDialog({
  patientId,
  open,
  onClose,
}: {
  patientId: bigint;
  open: boolean;
  onClose: () => void;
}) {
  const addVitals = useAddVitalSigns();
  const [form, setForm] = useState({
    heartRate: "",
    weightKg: "",
    heightCm: "",
    temperature: "",
    bpSystolic: "",
    bpDiastolic: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addVitals.mutateAsync({
        patientId,
        heartRate: form.heartRate ? BigInt(form.heartRate) : undefined,
        weightKg: form.weightKg ? Number(form.weightKg) : undefined,
        heightCm: form.heightCm ? Number(form.heightCm) : undefined,
        temperature: form.temperature ? Number(form.temperature) : undefined,
        bloodPressureSystolic: form.bpSystolic
          ? BigInt(form.bpSystolic)
          : undefined,
        bloodPressureDiastolic: form.bpDiastolic
          ? BigInt(form.bpDiastolic)
          : undefined,
      });
      toast.success("Vital signs recorded");
      onClose();
      setForm({
        heartRate: "",
        weightKg: "",
        heightCm: "",
        temperature: "",
        bpSystolic: "",
        bpDiastolic: "",
      });
    } catch {
      toast.error("Failed to record vitals");
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent data-ocid="patient_detail.vitals_dialog">
        <DialogHeader>
          <DialogTitle>Add Vital Signs</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Heart Rate (bpm)</Label>
              <Input
                type="number"
                min="20"
                max="300"
                value={form.heartRate}
                onChange={(e) =>
                  setForm((f) => ({ ...f, heartRate: e.target.value }))
                }
                placeholder="72"
                data-ocid="patient_detail.vitals_heart_rate_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Temperature (°C)</Label>
              <Input
                type="number"
                step="0.1"
                value={form.temperature}
                onChange={(e) =>
                  setForm((f) => ({ ...f, temperature: e.target.value }))
                }
                placeholder="37.0"
                data-ocid="patient_detail.vitals_temperature_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Weight (kg)</Label>
              <Input
                type="number"
                step="0.1"
                value={form.weightKg}
                onChange={(e) =>
                  setForm((f) => ({ ...f, weightKg: e.target.value }))
                }
                placeholder="70"
                data-ocid="patient_detail.vitals_weight_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>Height (cm)</Label>
              <Input
                type="number"
                value={form.heightCm}
                onChange={(e) =>
                  setForm((f) => ({ ...f, heightCm: e.target.value }))
                }
                placeholder="170"
                data-ocid="patient_detail.vitals_height_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>BP Systolic</Label>
              <Input
                type="number"
                value={form.bpSystolic}
                onChange={(e) =>
                  setForm((f) => ({ ...f, bpSystolic: e.target.value }))
                }
                placeholder="120"
                data-ocid="patient_detail.vitals_bp_systolic_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>BP Diastolic</Label>
              <Input
                type="number"
                value={form.bpDiastolic}
                onChange={(e) =>
                  setForm((f) => ({ ...f, bpDiastolic: e.target.value }))
                }
                placeholder="80"
                data-ocid="patient_detail.vitals_bp_diastolic_input"
              />
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              disabled={addVitals.isPending}
              data-ocid="patient_detail.vitals_submit_button"
            >
              {addVitals.isPending ? "Saving…" : "Save Vitals"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="patient_detail.vitals_cancel_button"
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Add Allergy Dialog ───────────────────────────────────────────────────────

function AddAllergyDialog({
  patientId,
  open,
  onClose,
}: {
  patientId: bigint;
  open: boolean;
  onClose: () => void;
}) {
  const addAllergy = useAddAllergy();
  const [form, setForm] = useState({
    allergen: "",
    severity: "",
    reaction: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.allergen.trim() || !form.severity) {
      toast.error("Allergen and severity are required");
      return;
    }
    try {
      await addAllergy.mutateAsync({
        patientId,
        allergen: form.allergen,
        severity: form.severity,
        reaction: form.reaction,
        notes: form.notes,
      });
      toast.success("Allergy added");
      onClose();
      setForm({ allergen: "", severity: "", reaction: "", notes: "" });
    } catch {
      toast.error("Failed to add allergy");
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent data-ocid="patient_detail.allergy_dialog">
        <DialogHeader>
          <DialogTitle>Add Allergy</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label>
              Allergen <span className="text-destructive">*</span>
            </Label>
            <Input
              value={form.allergen}
              onChange={(e) =>
                setForm((f) => ({ ...f, allergen: e.target.value }))
              }
              placeholder="Penicillin, Peanuts, Latex…"
              required
              data-ocid="patient_detail.allergy_allergen_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>
              Severity <span className="text-destructive">*</span>
            </Label>
            <Select
              value={form.severity}
              onValueChange={(v) => setForm((f) => ({ ...f, severity: v }))}
            >
              <SelectTrigger data-ocid="patient_detail.allergy_severity_select">
                <SelectValue placeholder="Select severity" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mild">Mild</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="severe">Severe</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Reaction Description</Label>
            <Input
              value={form.reaction}
              onChange={(e) =>
                setForm((f) => ({ ...f, reaction: e.target.value }))
              }
              placeholder="Hives, anaphylaxis, rash…"
              data-ocid="patient_detail.allergy_reaction_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Notes</Label>
            <Textarea
              value={form.notes}
              onChange={(e) =>
                setForm((f) => ({ ...f, notes: e.target.value }))
              }
              placeholder="Additional notes…"
              rows={3}
              data-ocid="patient_detail.allergy_notes_input"
            />
          </div>
          <div className="flex gap-3 pt-1">
            <Button
              type="submit"
              disabled={addAllergy.isPending}
              data-ocid="patient_detail.allergy_submit_button"
            >
              {addAllergy.isPending ? "Saving…" : "Add Allergy"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="patient_detail.allergy_cancel_button"
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Add Medication Dialog ────────────────────────────────────────────────────

function AddMedicationDialog({
  patientId,
  open,
  onClose,
}: {
  patientId: bigint;
  open: boolean;
  onClose: () => void;
}) {
  const addMed = useAddMedication();
  const [form, setForm] = useState({
    name: "",
    dosage: "",
    frequency: "",
    startDate: "",
    endDate: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.dosage ||
      !form.frequency ||
      !form.startDate
    ) {
      toast.error("Name, dosage, frequency, and start date are required");
      return;
    }
    try {
      await addMed.mutateAsync({
        patientId,
        name: form.name,
        dosage: form.dosage,
        frequency: form.frequency,
        startDate: form.startDate,
        endDate: form.endDate || undefined,
        notes: form.notes,
        isActive: true,
      });
      toast.success("Medication added");
      onClose();
      setForm({
        name: "",
        dosage: "",
        frequency: "",
        startDate: "",
        endDate: "",
        notes: "",
      });
    } catch {
      toast.error("Failed to add medication");
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent data-ocid="patient_detail.medication_dialog">
        <DialogHeader>
          <DialogTitle>Add Medication</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="col-span-full space-y-1.5">
              <Label>
                Medication Name <span className="text-destructive">*</span>
              </Label>
              <Input
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="Metformin"
                required
                data-ocid="patient_detail.medication_name_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>
                Dosage <span className="text-destructive">*</span>
              </Label>
              <Input
                value={form.dosage}
                onChange={(e) =>
                  setForm((f) => ({ ...f, dosage: e.target.value }))
                }
                placeholder="500mg"
                required
                data-ocid="patient_detail.medication_dosage_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>
                Frequency <span className="text-destructive">*</span>
              </Label>
              <Input
                value={form.frequency}
                onChange={(e) =>
                  setForm((f) => ({ ...f, frequency: e.target.value }))
                }
                placeholder="Twice daily"
                required
                data-ocid="patient_detail.medication_frequency_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>
                Start Date <span className="text-destructive">*</span>
              </Label>
              <Input
                type="date"
                value={form.startDate}
                onChange={(e) =>
                  setForm((f) => ({ ...f, startDate: e.target.value }))
                }
                required
                data-ocid="patient_detail.medication_start_date_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label>End Date</Label>
              <Input
                type="date"
                value={form.endDate}
                onChange={(e) =>
                  setForm((f) => ({ ...f, endDate: e.target.value }))
                }
                data-ocid="patient_detail.medication_end_date_input"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Notes</Label>
            <Textarea
              value={form.notes}
              onChange={(e) =>
                setForm((f) => ({ ...f, notes: e.target.value }))
              }
              placeholder="Take with food, monitor blood glucose…"
              rows={2}
              data-ocid="patient_detail.medication_notes_input"
            />
          </div>
          <div className="flex gap-3 pt-1">
            <Button
              type="submit"
              disabled={addMed.isPending}
              data-ocid="patient_detail.medication_submit_button"
            >
              {addMed.isPending ? "Saving…" : "Add Medication"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="patient_detail.medication_cancel_button"
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Add Medical Record Dialog ────────────────────────────────────────────────

function AddRecordDialog({
  patientId,
  open,
  onClose,
}: {
  patientId: bigint;
  open: boolean;
  onClose: () => void;
}) {
  const addRecord = useAddMedicalRecord();
  const [form, setForm] = useState({
    chiefComplaint: "",
    diagnosis: "",
    treatmentNotes: "",
    followUpInstructions: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.diagnosis.trim() || !form.chiefComplaint.trim()) {
      toast.error("Chief complaint and diagnosis are required");
      return;
    }
    try {
      await addRecord.mutateAsync({
        patientId,
        chiefComplaint: form.chiefComplaint,
        diagnosis: form.diagnosis,
        treatmentNotes: form.treatmentNotes,
        followUpInstructions: form.followUpInstructions,
      });
      toast.success("Medical record added");
      onClose();
      setForm({
        chiefComplaint: "",
        diagnosis: "",
        treatmentNotes: "",
        followUpInstructions: "",
      });
    } catch {
      toast.error("Failed to add medical record");
    }
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-lg"
        data-ocid="patient_detail.record_dialog"
      >
        <DialogHeader>
          <DialogTitle>Add Medical Record</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <Label>
              Chief Complaint <span className="text-destructive">*</span>
            </Label>
            <Input
              value={form.chiefComplaint}
              onChange={(e) =>
                setForm((f) => ({ ...f, chiefComplaint: e.target.value }))
              }
              placeholder="Patient's primary complaint"
              required
              data-ocid="patient_detail.record_complaint_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>
              Diagnosis <span className="text-destructive">*</span>
            </Label>
            <Input
              value={form.diagnosis}
              onChange={(e) =>
                setForm((f) => ({ ...f, diagnosis: e.target.value }))
              }
              placeholder="Type 2 Diabetes Mellitus"
              required
              data-ocid="patient_detail.record_diagnosis_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Treatment Notes</Label>
            <Textarea
              value={form.treatmentNotes}
              onChange={(e) =>
                setForm((f) => ({ ...f, treatmentNotes: e.target.value }))
              }
              placeholder="Prescribed Metformin 500mg, lifestyle modification…"
              rows={3}
              data-ocid="patient_detail.record_treatment_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label>Follow-up Instructions</Label>
            <Textarea
              value={form.followUpInstructions}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  followUpInstructions: e.target.value,
                }))
              }
              placeholder="Return in 3 months for HbA1c check…"
              rows={2}
              data-ocid="patient_detail.record_followup_input"
            />
          </div>
          <div className="flex gap-3 pt-1">
            <Button
              type="submit"
              disabled={addRecord.isPending}
              data-ocid="patient_detail.record_submit_button"
            >
              {addRecord.isPending ? "Saving…" : "Add Record"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="patient_detail.record_cancel_button"
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Vitals Tab ───────────────────────────────────────────────────────────────

function VitalsTab({
  vitals,
  patientId,
  canEdit,
}: {
  vitals: VitalSigns[];
  patientId: bigint;
  canEdit: boolean;
}) {
  const [open, setOpen] = useState(false);
  const latest = vitals[0];

  return (
    <div className="space-y-4">
      {canEdit && (
        <div className="flex justify-end">
          <Button
            type="button"
            size="sm"
            className="gap-2"
            onClick={() => setOpen(true)}
            data-ocid="patient_detail.add_vitals_button"
          >
            <Plus className="w-4 h-4" />
            Record Vitals
          </Button>
        </div>
      )}

      {latest && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2 text-primary">
              <Activity className="w-4 h-4" />
              Latest Vitals — {formatTs(latest.recordedAt)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {latest.heartRate && (
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">
                    {latest.heartRate.toString()}
                  </p>
                  <p className="text-xs text-muted-foreground">bpm (HR)</p>
                </div>
              )}
              {latest.bloodPressureSystolic &&
                latest.bloodPressureDiastolic && (
                  <div className="text-center">
                    <p className="text-2xl font-bold text-foreground">
                      {latest.bloodPressureSystolic.toString()}/
                      {latest.bloodPressureDiastolic.toString()}
                    </p>
                    <p className="text-xs text-muted-foreground">mmHg (BP)</p>
                  </div>
                )}
              {latest.temperature && (
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">
                    {latest.temperature}°
                  </p>
                  <p className="text-xs text-muted-foreground">°C (Temp)</p>
                </div>
              )}
              {latest.weightKg && (
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">
                    {latest.weightKg}
                  </p>
                  <p className="text-xs text-muted-foreground">kg (Weight)</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {vitals.length === 0 ? (
        <div
          className="text-center py-12 bg-card border border-border rounded-lg"
          data-ocid="patient_detail.vitals_empty_state"
        >
          <Activity className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
          <p className="font-medium text-foreground mb-1">No vitals recorded</p>
          <p className="text-sm text-muted-foreground">
            {canEdit
              ? "Use the button above to record the first reading"
              : "No vital signs on file"}
          </p>
        </div>
      ) : (
        <Card className="border-border bg-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm text-muted-foreground">
              History ({vitals.length} records)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">HR</TableHead>
                  <TableHead className="text-right">BP</TableHead>
                  <TableHead className="text-right">Temp</TableHead>
                  <TableHead className="text-right">Weight</TableHead>
                  <TableHead className="text-right">Height</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vitals.map((v, idx) => (
                  <TableRow
                    key={v.id.toString()}
                    data-ocid={`patient_detail.vitals_item.${idx + 1}`}
                  >
                    <TableCell className="text-sm font-medium">
                      {formatTs(v.recordedAt)}
                    </TableCell>
                    <TableCell className="text-right text-sm">
                      {v.heartRate ? `${v.heartRate} bpm` : "—"}
                    </TableCell>
                    <TableCell className="text-right text-sm">
                      {v.bloodPressureSystolic && v.bloodPressureDiastolic
                        ? `${v.bloodPressureSystolic}/${v.bloodPressureDiastolic}`
                        : "—"}
                    </TableCell>
                    <TableCell className="text-right text-sm">
                      {v.temperature ? `${v.temperature}°C` : "—"}
                    </TableCell>
                    <TableCell className="text-right text-sm">
                      {v.weightKg ? `${v.weightKg} kg` : "—"}
                    </TableCell>
                    <TableCell className="text-right text-sm">
                      {v.heightCm ? `${v.heightCm} cm` : "—"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      <AddVitalsDialog
        patientId={patientId}
        open={open}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}

// ─── Allergies Tab ────────────────────────────────────────────────────────────

function AllergiesTab({
  allergies,
  patientId,
  canEdit,
}: {
  allergies: Allergy[];
  patientId: bigint;
  canEdit: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-4">
      {canEdit && (
        <div className="flex justify-end">
          <Button
            type="button"
            size="sm"
            className="gap-2"
            onClick={() => setOpen(true)}
            data-ocid="patient_detail.add_allergy_button"
          >
            <Plus className="w-4 h-4" />
            Add Allergy
          </Button>
        </div>
      )}

      {allergies.length === 0 ? (
        <div
          className="text-center py-12 bg-card border border-border rounded-lg"
          data-ocid="patient_detail.allergies_empty_state"
        >
          <AlertTriangle className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
          <p className="font-medium text-foreground mb-1">
            No allergies on record
          </p>
          <p className="text-sm text-muted-foreground">
            {canEdit
              ? "Add any known allergies using the button above"
              : "No allergy information filed"}
          </p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {allergies.map((a, idx) => (
            <Card
              key={a.id.toString()}
              className="border-border bg-card"
              data-ocid={`patient_detail.allergy_item.${idx + 1}`}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground">
                      {a.allergen}
                    </p>
                    {a.reaction && (
                      <p className="text-sm text-muted-foreground mt-1">
                        Reaction: {a.reaction}
                      </p>
                    )}
                    {a.notes && (
                      <p className="text-xs text-muted-foreground mt-1 italic">
                        {a.notes}
                      </p>
                    )}
                  </div>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-xs capitalize shrink-0",
                      severityStyles[a.severity] ?? "",
                    )}
                  >
                    {a.severity}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <AddAllergyDialog
        patientId={patientId}
        open={open}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}

// ─── Medications Tab ──────────────────────────────────────────────────────────

function MedicationsTab({
  medications,
  patientId,
  canEdit,
}: {
  medications: Medication[];
  patientId: bigint;
  canEdit: boolean;
}) {
  const [open, setOpen] = useState(false);
  const active = medications.filter((m) => m.isActive);
  const past = medications.filter((m) => !m.isActive);

  return (
    <div className="space-y-4">
      {canEdit && (
        <div className="flex justify-end">
          <Button
            type="button"
            size="sm"
            className="gap-2"
            onClick={() => setOpen(true)}
            data-ocid="patient_detail.add_medication_button"
          >
            <Plus className="w-4 h-4" />
            Add Medication
          </Button>
        </div>
      )}

      {medications.length === 0 ? (
        <div
          className="text-center py-12 bg-card border border-border rounded-lg"
          data-ocid="patient_detail.medications_empty_state"
        >
          <Pill className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
          <p className="font-medium text-foreground mb-1">
            No medications on record
          </p>
          <p className="text-sm text-muted-foreground">
            {canEdit
              ? "Add medications using the button above"
              : "No medication information filed"}
          </p>
        </div>
      ) : (
        <>
          {active.length > 0 && (
            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary inline-block" />
                  Active Medications ({active.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead>Name</TableHead>
                      <TableHead>Dosage</TableHead>
                      <TableHead>Frequency</TableHead>
                      <TableHead>Started</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {active.map((m, idx) => (
                      <TableRow
                        key={m.id.toString()}
                        data-ocid={`patient_detail.medication_item.${idx + 1}`}
                      >
                        <TableCell className="font-medium text-sm">
                          {m.name}
                        </TableCell>
                        <TableCell className="text-sm">{m.dosage}</TableCell>
                        <TableCell className="text-sm">{m.frequency}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {m.startDate}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
          {past.length > 0 && (
            <Card className="border-border bg-card">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2 text-muted-foreground">
                  <span className="w-2 h-2 rounded-full bg-muted-foreground inline-block" />
                  Past Medications ({past.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/30">
                      <TableHead>Name</TableHead>
                      <TableHead>Dosage</TableHead>
                      <TableHead>Frequency</TableHead>
                      <TableHead>Period</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {past.map((m, idx) => (
                      <TableRow
                        key={m.id.toString()}
                        className="opacity-70"
                        data-ocid={`patient_detail.past_medication_item.${idx + 1}`}
                      >
                        <TableCell className="font-medium text-sm">
                          {m.name}
                        </TableCell>
                        <TableCell className="text-sm">{m.dosage}</TableCell>
                        <TableCell className="text-sm">{m.frequency}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {m.startDate}
                          {m.endDate ? ` → ${m.endDate}` : ""}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )}
        </>
      )}

      <AddMedicationDialog
        patientId={patientId}
        open={open}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}

// ─── Medical History Tab ──────────────────────────────────────────────────────

function MedicalHistoryTab({
  records,
  patientId,
  canEdit,
}: {
  records: MedicalRecord[];
  patientId: bigint;
  canEdit: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-4">
      {canEdit && (
        <div className="flex justify-end">
          <Button
            type="button"
            size="sm"
            className="gap-2"
            onClick={() => setOpen(true)}
            data-ocid="patient_detail.add_record_button"
          >
            <Plus className="w-4 h-4" />
            Add Record
          </Button>
        </div>
      )}

      {records.length === 0 ? (
        <div
          className="text-center py-12 bg-card border border-border rounded-lg"
          data-ocid="patient_detail.records_empty_state"
        >
          <ClipboardList className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
          <p className="font-medium text-foreground mb-1">No medical history</p>
          <p className="text-sm text-muted-foreground">
            {canEdit
              ? "Add a record after a consultation"
              : "No medical records on file"}
          </p>
        </div>
      ) : (
        <div className="relative space-y-0 pl-5 border-l-2 border-border">
          {records.map((r, idx) => (
            <div
              key={r.id.toString()}
              className="relative pb-6 last:pb-0"
              data-ocid={`patient_detail.record_item.${idx + 1}`}
            >
              <div className="absolute -left-[1.4rem] top-1.5 w-4 h-4 rounded-full border-2 border-primary bg-card" />
              <Card className="border-border bg-card ml-2">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="font-semibold text-foreground">
                      {r.diagnosis}
                    </p>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {formatTs(r.createdAt)}
                    </span>
                  </div>
                  {r.chiefComplaint && (
                    <p className="text-sm text-muted-foreground mb-1">
                      <span className="font-medium text-foreground">
                        Complaint:
                      </span>{" "}
                      {r.chiefComplaint}
                    </p>
                  )}
                  {r.treatmentNotes && (
                    <p className="text-sm text-muted-foreground mb-1">
                      <span className="font-medium text-foreground">
                        Treatment:
                      </span>{" "}
                      {r.treatmentNotes}
                    </p>
                  )}
                  {r.followUpInstructions && (
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">
                        Follow-up:
                      </span>{" "}
                      {r.followUpInstructions}
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      )}

      <AddRecordDialog
        patientId={patientId}
        open={open}
        onClose={() => setOpen(false)}
      />
    </div>
  );
}

// ─── Visits Tab ───────────────────────────────────────────────────────────────

const apptStatusStyles: Record<string, string> = {
  scheduled: "bg-amber-100 text-amber-800 border-amber-200",
  completed: "bg-green-100 text-green-800 border-green-200",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  noShow: "bg-muted text-muted-foreground border-border",
};

function VisitsTab({ patientId }: { patientId: bigint }) {
  // Use a wide date range so we get all appointments, then filter by patientId
  const fromDate = "2020-01-01";
  const toDate = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];
  const { data: appointments, isLoading } = useListAppointments(
    fromDate,
    toDate,
  );
  // Filter by patient
  const patientAppts = (appointments ?? []).filter(
    (a) => a.patientId.toString() === patientId.toString(),
  );

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((n) => (
          <Skeleton key={n} className="h-16 rounded-lg" />
        ))}
      </div>
    );
  }

  if (patientAppts.length === 0) {
    return (
      <div
        className="text-center py-12 bg-card border border-border rounded-lg"
        data-ocid="patient_detail.visits_empty_state"
      >
        <Calendar className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
        <p className="font-medium text-foreground mb-1">No visit history</p>
        <p className="text-sm text-muted-foreground">
          Appointments will appear here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {patientAppts.map((a, idx) => (
        <Card
          key={a.id.toString()}
          className="border-border bg-card"
          data-ocid={`patient_detail.visit_item.${idx + 1}`}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium text-foreground text-sm">
                  {a.scheduledDate} · {a.scheduledStartTime}–
                  {a.scheduledEndTime}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Appointment #{a.id.toString()}
                </p>
                {a.notes && (
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {a.notes}
                  </p>
                )}
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "text-xs shrink-0 capitalize",
                  apptStatusStyles[a.status] ?? "",
                )}
              >
                {a.status}
              </Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// ─── Overview Tab ─────────────────────────────────────────────────────────────

function OverviewTab({
  patient,
  vitals,
  medications,
  allergies,
}: {
  patient: NonNullable<ReturnType<typeof useGetPatient>["data"]>;
  vitals: VitalSigns[];
  medications: Medication[];
  allergies: Allergy[];
}) {
  const activeMeds = medications.filter((m) => m.isActive).length;
  const latestVital = vitals[0];

  const stats = [
    {
      label: "Known Allergies",
      value: allergies.length,
      icon: AlertTriangle,
      color: "text-accent",
    },
    {
      label: "Active Medications",
      value: activeMeds,
      icon: Pill,
      color: "text-primary",
    },
    {
      label: "Medical Records",
      value: "—",
      icon: ClipboardList,
      color: "text-secondary",
    },
    {
      label: "Latest BP",
      value: latestVital?.bloodPressureSystolic
        ? `${latestVital.bloodPressureSystolic}/${latestVital.bloodPressureDiastolic}`
        : "—",
      icon: Heart,
      color: "text-destructive",
    },
  ];

  return (
    <div className="space-y-4">
      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map((s) => (
          <Card key={s.label} className="border-border bg-card">
            <CardContent className="p-4">
              <s.icon className={`w-4 h-4 ${s.color} mb-2`} />
              <p className="text-xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Demographics */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            Demographics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {[
              ["Full Name", `${patient.firstName} ${patient.lastName}`],
              ["Email", patient.email],
              ["Phone", patient.phone],
              ["Gender", patient.gender],
              ["Date of Birth", patient.dateOfBirth],
              ["Address", patient.address || "—"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="data-label text-[10px]">{label}</dt>
                <dd className="text-foreground font-medium capitalize">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>

      {/* Emergency contact */}
      {patient.emergencyContact?.name && (
        <Card className="border-accent/20 bg-accent/5">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2 text-accent">
              <AlertTriangle className="w-4 h-4" />
              Emergency Contact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              <div>
                <dt className="data-label text-[10px]">Name</dt>
                <dd className="text-foreground font-medium">
                  {patient.emergencyContact.name}
                </dd>
              </div>
              <div>
                <dt className="data-label text-[10px]">Phone</dt>
                <dd className="text-foreground font-medium">
                  {patient.emergencyContact.phone}
                </dd>
              </div>
              <div>
                <dt className="data-label text-[10px]">Relationship</dt>
                <dd className="text-foreground font-medium">
                  {patient.emergencyContact.relationship}
                </dd>
              </div>
            </dl>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function PatientDetailPage() {
  const { id } = useParams({ from: "/protected/patients/$id" });
  const navigate = useNavigate();
  const { role } = useAuth();

  const patientId = BigInt(id);
  const { data: patient, isLoading } = useGetPatient(patientId);
  const { data: vitals = [] } = usePatientVitals(patientId);
  const { data: allergies = [] } = usePatientAllergies(patientId);
  const { data: medications = [] } = usePatientMedications(patientId);
  const { data: records = [] } = usePatientMedicalRecords(patientId);

  const isStaff =
    role === "admin" || role === "doctor" || role === "receptionist";
  const canEditMedical = role === "admin" || role === "doctor";

  return (
    <div className="p-5 md:p-7 space-y-5">
      {/* Header row */}
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => navigate({ to: "/patients" })}
          aria-label="Go back to patients"
          data-ocid="patient_detail.back_button"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="font-display text-xl font-bold text-foreground">
          Patient Profile
        </h1>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-10 rounded-lg w-3/4" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      ) : !patient ? (
        <Card>
          <CardContent
            className="p-8 text-center"
            data-ocid="patient_detail.error_state"
          >
            <User className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="font-medium text-foreground mb-1">
              Patient not found
            </p>
            <p className="text-sm text-muted-foreground">
              This patient record may have been removed
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Patient header card */}
          <Card className="border-border bg-card">
            <CardContent className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <Avatar className="w-16 h-16 border-2 border-border shrink-0">
                  <AvatarFallback className="bg-primary/10 text-primary text-xl font-bold">
                    {initials(patient.firstName, patient.lastName)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    {patient.firstName} {patient.lastName}
                  </h2>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {patient.email} · {patient.phone}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <Badge variant="outline" className="text-xs capitalize">
                      {patient.gender}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      DOB: {patient.dateOfBirth}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      Age: {calcAge(patient.dateOfBirth)} yrs
                    </Badge>
                    {allergies.length > 0 && (
                      <Badge
                        variant="outline"
                        className="text-xs bg-destructive/10 text-destructive border-destructive/20"
                      >
                        {allergies.length} Allerg
                        {allergies.length > 1 ? "ies" : "y"}
                      </Badge>
                    )}
                  </div>
                </div>
                {isStaff && (
                  <div className="flex gap-2 shrink-0">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        navigate({
                          to: "/appointments/new",
                          search: { patientId: id },
                        })
                      }
                      className="gap-1.5"
                      data-ocid="patient_detail.book_appointment_button"
                    >
                      <Calendar className="w-4 h-4" />
                      Book Appointment
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Tabbed content */}
          <Tabs defaultValue="overview" data-ocid="patient_detail.tabs">
            <TabsList className="flex-wrap h-auto gap-1">
              <TabsTrigger
                value="overview"
                data-ocid="patient_detail.overview_tab"
              >
                <User className="w-3.5 h-3.5 mr-1.5" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="vitals" data-ocid="patient_detail.vitals_tab">
                <Activity className="w-3.5 h-3.5 mr-1.5" />
                Vitals
              </TabsTrigger>
              <TabsTrigger
                value="allergies"
                data-ocid="patient_detail.allergies_tab"
              >
                <AlertTriangle className="w-3.5 h-3.5 mr-1.5" />
                Allergies
                {allergies.length > 0 && (
                  <span className="ml-1.5 bg-destructive/15 text-destructive text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {allergies.length}
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger
                value="medications"
                data-ocid="patient_detail.medications_tab"
              >
                <Pill className="w-3.5 h-3.5 mr-1.5" />
                Medications
              </TabsTrigger>
              <TabsTrigger
                value="history"
                data-ocid="patient_detail.history_tab"
              >
                <FileText className="w-3.5 h-3.5 mr-1.5" />
                History
              </TabsTrigger>
              <TabsTrigger value="visits" data-ocid="patient_detail.visits_tab">
                <Calendar className="w-3.5 h-3.5 mr-1.5" />
                Visits
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-4">
              <OverviewTab
                patient={patient}
                vitals={vitals}
                medications={medications}
                allergies={allergies}
              />
            </TabsContent>

            <TabsContent value="vitals" className="mt-4">
              <VitalsTab
                vitals={vitals}
                patientId={patientId}
                canEdit={canEditMedical}
              />
            </TabsContent>

            <TabsContent value="allergies" className="mt-4">
              <AllergiesTab
                allergies={allergies}
                patientId={patientId}
                canEdit={isStaff}
              />
            </TabsContent>

            <TabsContent value="medications" className="mt-4">
              <MedicationsTab
                medications={medications}
                patientId={patientId}
                canEdit={canEditMedical}
              />
            </TabsContent>

            <TabsContent value="history" className="mt-4">
              <MedicalHistoryTab
                records={records}
                patientId={patientId}
                canEdit={canEditMedical}
              />
            </TabsContent>

            <TabsContent value="visits" className="mt-4">
              <VisitsTab patientId={patientId} />
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
}
