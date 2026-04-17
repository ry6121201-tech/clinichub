import { h as createLucideIcon, l as useParams, a as useNavigate, u as useAuth, j as jsxRuntimeExports, B as Button, e as Skeleton, f as User, A as Avatar, q as AvatarFallback, g as Badge, C as Calendar, r as reactExports, i as cn, d as ue } from "./index-LygqwQqj.js";
import { C as Card, c as CardContent, a as CardHeader, b as CardTitle } from "./card-DzzciN9t.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BFDe36J1.js";
import { I as Input } from "./input-DuEPjYIg.js";
import { L as Label } from "./label-CwY0mHz1.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D33_k2GG.js";
import { T as Table, a as TableHeader, b as TableRow, c as TableHead, d as TableBody, e as TableCell } from "./table-DlUHxBnN.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-3BTdFuxQ.js";
import { T as Textarea } from "./textarea-CUjgEFVh.js";
import { n as useGetPatient, o as usePatientVitals, p as usePatientAllergies, q as usePatientMedications, r as usePatientMedicalRecords, j as useListAppointments, s as useAddVitalSigns, t as useAddAllergy, v as useAddMedication, w as useAddMedicalRecord } from "./use-backend-7IN2jTKH.js";
import { A as ArrowLeft } from "./arrow-left-CFkfcI3Z.js";
import { A as Activity, H as Heart } from "./heart-Di5bBvD5.js";
import { T as TriangleAlert } from "./triangle-alert-CPIhLncE.js";
import { F as FileText } from "./file-text-DMQsdU7o.js";
import { C as ClipboardList } from "./clipboard-list-BlqGq1pp.js";
import { P as Plus } from "./plus-G0XmLeK_.js";
import "./index-LOQIx4wp.js";
import "./chevron-down-DWV7J4jl.js";
import "./check-CB88LrGl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    { d: "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z", key: "wa1lgi" }
  ],
  ["path", { d: "m8.5 8.5 7 7", key: "rvfmvr" }]
];
const Pill = createLucideIcon("pill", __iconNode);
function initials(first, last) {
  return `${first[0] ?? ""}${last[0] ?? ""}`.toUpperCase();
}
function calcAge(dob) {
  return Math.floor(
    (Date.now() - new Date(dob).getTime()) / (365.25 * 24 * 60 * 60 * 1e3)
  );
}
function formatTs(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}
const severityStyles = {
  mild: "bg-amber-100 text-amber-800 border-amber-200",
  moderate: "bg-orange-100 text-orange-800 border-orange-200",
  severe: "bg-destructive/10 text-destructive border-destructive/20"
};
function AddVitalsDialog({
  patientId,
  open,
  onClose
}) {
  const addVitals = useAddVitalSigns();
  const [form, setForm] = reactExports.useState({
    heartRate: "",
    weightKg: "",
    heightCm: "",
    temperature: "",
    bpSystolic: "",
    bpDiastolic: ""
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addVitals.mutateAsync({
        patientId,
        heartRate: form.heartRate ? BigInt(form.heartRate) : void 0,
        weightKg: form.weightKg ? Number(form.weightKg) : void 0,
        heightCm: form.heightCm ? Number(form.heightCm) : void 0,
        temperature: form.temperature ? Number(form.temperature) : void 0,
        bloodPressureSystolic: form.bpSystolic ? BigInt(form.bpSystolic) : void 0,
        bloodPressureDiastolic: form.bpDiastolic ? BigInt(form.bpDiastolic) : void 0
      });
      ue.success("Vital signs recorded");
      onClose();
      setForm({
        heartRate: "",
        weightKg: "",
        heightCm: "",
        temperature: "",
        bpSystolic: "",
        bpDiastolic: ""
      });
    } catch {
      ue.error("Failed to record vitals");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "patient_detail.vitals_dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Add Vital Signs" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Heart Rate (bpm)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              min: "20",
              max: "300",
              value: form.heartRate,
              onChange: (e) => setForm((f) => ({ ...f, heartRate: e.target.value })),
              placeholder: "72",
              "data-ocid": "patient_detail.vitals_heart_rate_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Temperature (°C)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              step: "0.1",
              value: form.temperature,
              onChange: (e) => setForm((f) => ({ ...f, temperature: e.target.value })),
              placeholder: "37.0",
              "data-ocid": "patient_detail.vitals_temperature_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Weight (kg)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              step: "0.1",
              value: form.weightKg,
              onChange: (e) => setForm((f) => ({ ...f, weightKg: e.target.value })),
              placeholder: "70",
              "data-ocid": "patient_detail.vitals_weight_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Height (cm)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              value: form.heightCm,
              onChange: (e) => setForm((f) => ({ ...f, heightCm: e.target.value })),
              placeholder: "170",
              "data-ocid": "patient_detail.vitals_height_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "BP Systolic" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              value: form.bpSystolic,
              onChange: (e) => setForm((f) => ({ ...f, bpSystolic: e.target.value })),
              placeholder: "120",
              "data-ocid": "patient_detail.vitals_bp_systolic_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "BP Diastolic" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              value: form.bpDiastolic,
              onChange: (e) => setForm((f) => ({ ...f, bpDiastolic: e.target.value })),
              placeholder: "80",
              "data-ocid": "patient_detail.vitals_bp_diastolic_input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: addVitals.isPending,
            "data-ocid": "patient_detail.vitals_submit_button",
            children: addVitals.isPending ? "Saving…" : "Save Vitals"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: onClose,
            "data-ocid": "patient_detail.vitals_cancel_button",
            children: "Cancel"
          }
        )
      ] })
    ] })
  ] }) });
}
function AddAllergyDialog({
  patientId,
  open,
  onClose
}) {
  const addAllergy = useAddAllergy();
  const [form, setForm] = reactExports.useState({
    allergen: "",
    severity: "",
    reaction: "",
    notes: ""
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.allergen.trim() || !form.severity) {
      ue.error("Allergen and severity are required");
      return;
    }
    try {
      await addAllergy.mutateAsync({
        patientId,
        allergen: form.allergen,
        severity: form.severity,
        reaction: form.reaction,
        notes: form.notes
      });
      ue.success("Allergy added");
      onClose();
      setForm({ allergen: "", severity: "", reaction: "", notes: "" });
    } catch {
      ue.error("Failed to add allergy");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "patient_detail.allergy_dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Add Allergy" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
          "Allergen ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: form.allergen,
            onChange: (e) => setForm((f) => ({ ...f, allergen: e.target.value })),
            placeholder: "Penicillin, Peanuts, Latex…",
            required: true,
            "data-ocid": "patient_detail.allergy_allergen_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
          "Severity ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Select,
          {
            value: form.severity,
            onValueChange: (v) => setForm((f) => ({ ...f, severity: v })),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "patient_detail.allergy_severity_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select severity" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "mild", children: "Mild" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "moderate", children: "Moderate" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: "severe", children: "Severe" })
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Reaction Description" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            value: form.reaction,
            onChange: (e) => setForm((f) => ({ ...f, reaction: e.target.value })),
            placeholder: "Hives, anaphylaxis, rash…",
            "data-ocid": "patient_detail.allergy_reaction_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Notes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            value: form.notes,
            onChange: (e) => setForm((f) => ({ ...f, notes: e.target.value })),
            placeholder: "Additional notes…",
            rows: 3,
            "data-ocid": "patient_detail.allergy_notes_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: addAllergy.isPending,
            "data-ocid": "patient_detail.allergy_submit_button",
            children: addAllergy.isPending ? "Saving…" : "Add Allergy"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: onClose,
            "data-ocid": "patient_detail.allergy_cancel_button",
            children: "Cancel"
          }
        )
      ] })
    ] })
  ] }) });
}
function AddMedicationDialog({
  patientId,
  open,
  onClose
}) {
  const addMed = useAddMedication();
  const [form, setForm] = reactExports.useState({
    name: "",
    dosage: "",
    frequency: "",
    startDate: "",
    endDate: "",
    notes: ""
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.dosage || !form.frequency || !form.startDate) {
      ue.error("Name, dosage, frequency, and start date are required");
      return;
    }
    try {
      await addMed.mutateAsync({
        patientId,
        name: form.name,
        dosage: form.dosage,
        frequency: form.frequency,
        startDate: form.startDate,
        endDate: form.endDate || void 0,
        notes: form.notes,
        isActive: true
      });
      ue.success("Medication added");
      onClose();
      setForm({
        name: "",
        dosage: "",
        frequency: "",
        startDate: "",
        endDate: "",
        notes: ""
      });
    } catch {
      ue.error("Failed to add medication");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "patient_detail.medication_dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Add Medication" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-full space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
            "Medication Name ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.name,
              onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
              placeholder: "Metformin",
              required: true,
              "data-ocid": "patient_detail.medication_name_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
            "Dosage ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.dosage,
              onChange: (e) => setForm((f) => ({ ...f, dosage: e.target.value })),
              placeholder: "500mg",
              required: true,
              "data-ocid": "patient_detail.medication_dosage_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
            "Frequency ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: form.frequency,
              onChange: (e) => setForm((f) => ({ ...f, frequency: e.target.value })),
              placeholder: "Twice daily",
              required: true,
              "data-ocid": "patient_detail.medication_frequency_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
            "Start Date ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "date",
              value: form.startDate,
              onChange: (e) => setForm((f) => ({ ...f, startDate: e.target.value })),
              required: true,
              "data-ocid": "patient_detail.medication_start_date_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "End Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "date",
              value: form.endDate,
              onChange: (e) => setForm((f) => ({ ...f, endDate: e.target.value })),
              "data-ocid": "patient_detail.medication_end_date_input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Notes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Textarea,
          {
            value: form.notes,
            onChange: (e) => setForm((f) => ({ ...f, notes: e.target.value })),
            placeholder: "Take with food, monitor blood glucose…",
            rows: 2,
            "data-ocid": "patient_detail.medication_notes_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: addMed.isPending,
            "data-ocid": "patient_detail.medication_submit_button",
            children: addMed.isPending ? "Saving…" : "Add Medication"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            onClick: onClose,
            "data-ocid": "patient_detail.medication_cancel_button",
            children: "Cancel"
          }
        )
      ] })
    ] })
  ] }) });
}
function AddRecordDialog({
  patientId,
  open,
  onClose
}) {
  const addRecord = useAddMedicalRecord();
  const [form, setForm] = reactExports.useState({
    chiefComplaint: "",
    diagnosis: "",
    treatmentNotes: "",
    followUpInstructions: ""
  });
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.diagnosis.trim() || !form.chiefComplaint.trim()) {
      ue.error("Chief complaint and diagnosis are required");
      return;
    }
    try {
      await addRecord.mutateAsync({
        patientId,
        chiefComplaint: form.chiefComplaint,
        diagnosis: form.diagnosis,
        treatmentNotes: form.treatmentNotes,
        followUpInstructions: form.followUpInstructions
      });
      ue.success("Medical record added");
      onClose();
      setForm({
        chiefComplaint: "",
        diagnosis: "",
        treatmentNotes: "",
        followUpInstructions: ""
      });
    } catch {
      ue.error("Failed to add medical record");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (v) => !v && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "max-w-lg",
      "data-ocid": "patient_detail.record_dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: "Add Medical Record" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
              "Chief Complaint ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.chiefComplaint,
                onChange: (e) => setForm((f) => ({ ...f, chiefComplaint: e.target.value })),
                placeholder: "Patient's primary complaint",
                required: true,
                "data-ocid": "patient_detail.record_complaint_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
              "Diagnosis ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: form.diagnosis,
                onChange: (e) => setForm((f) => ({ ...f, diagnosis: e.target.value })),
                placeholder: "Type 2 Diabetes Mellitus",
                required: true,
                "data-ocid": "patient_detail.record_diagnosis_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Treatment Notes" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                value: form.treatmentNotes,
                onChange: (e) => setForm((f) => ({ ...f, treatmentNotes: e.target.value })),
                placeholder: "Prescribed Metformin 500mg, lifestyle modification…",
                rows: 3,
                "data-ocid": "patient_detail.record_treatment_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: "Follow-up Instructions" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                value: form.followUpInstructions,
                onChange: (e) => setForm((f) => ({
                  ...f,
                  followUpInstructions: e.target.value
                })),
                placeholder: "Return in 3 months for HbA1c check…",
                rows: 2,
                "data-ocid": "patient_detail.record_followup_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: addRecord.isPending,
                "data-ocid": "patient_detail.record_submit_button",
                children: addRecord.isPending ? "Saving…" : "Add Record"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: onClose,
                "data-ocid": "patient_detail.record_cancel_button",
                children: "Cancel"
              }
            )
          ] })
        ] })
      ]
    }
  ) });
}
function VitalsTab({
  vitals,
  patientId,
  canEdit
}) {
  const [open, setOpen] = reactExports.useState(false);
  const latest = vitals[0];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        size: "sm",
        className: "gap-2",
        onClick: () => setOpen(true),
        "data-ocid": "patient_detail.add_vitals_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
          "Record Vitals"
        ]
      }
    ) }),
    latest && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-primary/20 bg-primary/5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm flex items-center gap-2 text-primary", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-4 h-4" }),
        "Latest Vitals — ",
        formatTs(latest.recordedAt)
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
        latest.heartRate && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: latest.heartRate.toString() }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "bpm (HR)" })
        ] }),
        latest.bloodPressureSystolic && latest.bloodPressureDiastolic && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold text-foreground", children: [
            latest.bloodPressureSystolic.toString(),
            "/",
            latest.bloodPressureDiastolic.toString()
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "mmHg (BP)" })
        ] }),
        latest.temperature && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold text-foreground", children: [
            latest.temperature,
            "°"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "°C (Temp)" })
        ] }),
        latest.weightKg && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: latest.weightKg }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "kg (Weight)" })
        ] })
      ] }) })
    ] }),
    vitals.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-12 bg-card border border-border rounded-lg",
        "data-ocid": "patient_detail.vitals_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-10 h-10 text-muted-foreground/30 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No vitals recorded" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: canEdit ? "Use the button above to record the first reading" : "No vital signs on file" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm text-muted-foreground", children: [
        "History (",
        vitals.length,
        " records)"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "HR" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "BP" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Temp" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Weight" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-right", children: "Height" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: vitals.map((v, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          TableRow,
          {
            "data-ocid": `patient_detail.vitals_item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm font-medium", children: formatTs(v.recordedAt) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-sm", children: v.heartRate ? `${v.heartRate} bpm` : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-sm", children: v.bloodPressureSystolic && v.bloodPressureDiastolic ? `${v.bloodPressureSystolic}/${v.bloodPressureDiastolic}` : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-sm", children: v.temperature ? `${v.temperature}°C` : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-sm", children: v.weightKg ? `${v.weightKg} kg` : "—" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right text-sm", children: v.heightCm ? `${v.heightCm} cm` : "—" })
            ]
          },
          v.id.toString()
        )) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AddVitalsDialog,
      {
        patientId,
        open,
        onClose: () => setOpen(false)
      }
    )
  ] });
}
function AllergiesTab({
  allergies,
  patientId,
  canEdit
}) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        size: "sm",
        className: "gap-2",
        onClick: () => setOpen(true),
        "data-ocid": "patient_detail.add_allergy_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
          "Add Allergy"
        ]
      }
    ) }),
    allergies.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-12 bg-card border border-border rounded-lg",
        "data-ocid": "patient_detail.allergies_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-10 h-10 text-muted-foreground/30 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No allergies on record" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: canEdit ? "Add any known allergies using the button above" : "No allergy information filed" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2", children: allergies.map((a, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      Card,
      {
        className: "border-border bg-card",
        "data-ocid": `patient_detail.allergy_item.${idx + 1}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: a.allergen }),
            a.reaction && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
              "Reaction: ",
              a.reaction
            ] }),
            a.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 italic", children: a.notes })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: cn(
                "text-xs capitalize shrink-0",
                severityStyles[a.severity] ?? ""
              ),
              children: a.severity
            }
          )
        ] }) })
      },
      a.id.toString()
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AddAllergyDialog,
      {
        patientId,
        open,
        onClose: () => setOpen(false)
      }
    )
  ] });
}
function MedicationsTab({
  medications,
  patientId,
  canEdit
}) {
  const [open, setOpen] = reactExports.useState(false);
  const active = medications.filter((m) => m.isActive);
  const past = medications.filter((m) => !m.isActive);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        size: "sm",
        className: "gap-2",
        onClick: () => setOpen(true),
        "data-ocid": "patient_detail.add_medication_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
          "Add Medication"
        ]
      }
    ) }),
    medications.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-12 bg-card border border-border rounded-lg",
        "data-ocid": "patient_detail.medications_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { className: "w-10 h-10 text-muted-foreground/30 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No medications on record" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: canEdit ? "Add medications using the button above" : "No medication information filed" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      active.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border bg-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-primary inline-block" }),
          "Active Medications (",
          active.length,
          ")"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Dosage" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Frequency" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Started" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: active.map((m, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TableRow,
            {
              "data-ocid": `patient_detail.medication_item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-medium text-sm", children: m.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm", children: m.dosage }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm", children: m.frequency }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm text-muted-foreground", children: m.startDate })
              ]
            },
            m.id.toString()
          )) })
        ] }) })
      ] }),
      past.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border bg-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm flex items-center gap-2 text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-2 h-2 rounded-full bg-muted-foreground inline-block" }),
          "Past Medications (",
          past.length,
          ")"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Dosage" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Frequency" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { children: "Period" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: past.map((m, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TableRow,
            {
              className: "opacity-70",
              "data-ocid": `patient_detail.past_medication_item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-medium text-sm", children: m.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm", children: m.dosage }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-sm", children: m.frequency }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(TableCell, { className: "text-sm text-muted-foreground", children: [
                  m.startDate,
                  m.endDate ? ` → ${m.endDate}` : ""
                ] })
              ]
            },
            m.id.toString()
          )) })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AddMedicationDialog,
      {
        patientId,
        open,
        onClose: () => setOpen(false)
      }
    )
  ] });
}
function MedicalHistoryTab({
  records,
  patientId,
  canEdit
}) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    canEdit && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        type: "button",
        size: "sm",
        className: "gap-2",
        onClick: () => setOpen(true),
        "data-ocid": "patient_detail.add_record_button",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-4 h-4" }),
          "Add Record"
        ]
      }
    ) }),
    records.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-12 bg-card border border-border rounded-lg",
        "data-ocid": "patient_detail.records_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "w-10 h-10 text-muted-foreground/30 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No medical history" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: canEdit ? "Add a record after a consultation" : "No medical records on file" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative space-y-0 pl-5 border-l-2 border-border", children: records.map((r, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative pb-6 last:pb-0",
        "data-ocid": `patient_detail.record_item.${idx + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -left-[1.4rem] top-1.5 w-4 h-4 rounded-full border-2 border-primary bg-card" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card ml-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: r.diagnosis }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground shrink-0", children: formatTs(r.createdAt) })
            ] }),
            r.chiefComplaint && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Complaint:" }),
              " ",
              r.chiefComplaint
            ] }),
            r.treatmentNotes && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Treatment:" }),
              " ",
              r.treatmentNotes
            ] }),
            r.followUpInstructions && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: "Follow-up:" }),
              " ",
              r.followUpInstructions
            ] })
          ] }) })
        ]
      },
      r.id.toString()
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      AddRecordDialog,
      {
        patientId,
        open,
        onClose: () => setOpen(false)
      }
    )
  ] });
}
const apptStatusStyles = {
  scheduled: "bg-amber-100 text-amber-800 border-amber-200",
  completed: "bg-green-100 text-green-800 border-green-200",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  noShow: "bg-muted text-muted-foreground border-border"
};
function VisitsTab({ patientId }) {
  const fromDate = "2020-01-01";
  const toDate = new Date(Date.now() + 365 * 24 * 60 * 60 * 1e3).toISOString().split("T")[0];
  const { data: appointments, isLoading } = useListAppointments(
    fromDate,
    toDate
  );
  const patientAppts = (appointments ?? []).filter(
    (a) => a.patientId.toString() === patientId.toString()
  );
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-lg" }, n)) });
  }
  if (patientAppts.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-12 bg-card border border-border rounded-lg",
        "data-ocid": "patient_detail.visits_empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-10 h-10 text-muted-foreground/30 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "No visit history" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Appointments will appear here" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: patientAppts.map((a, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: "border-border bg-card",
      "data-ocid": `patient_detail.visit_item.${idx + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-medium text-foreground text-sm", children: [
            a.scheduledDate,
            " · ",
            a.scheduledStartTime,
            "–",
            a.scheduledEndTime
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
            "Appointment #",
            a.id.toString()
          ] }),
          a.notes && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 line-clamp-2", children: a.notes })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: cn(
              "text-xs shrink-0 capitalize",
              apptStatusStyles[a.status] ?? ""
            ),
            children: a.status
          }
        )
      ] }) })
    },
    a.id.toString()
  )) });
}
function OverviewTab({
  patient,
  vitals,
  medications,
  allergies
}) {
  var _a;
  const activeMeds = medications.filter((m) => m.isActive).length;
  const latestVital = vitals[0];
  const stats = [
    {
      label: "Known Allergies",
      value: allergies.length,
      icon: TriangleAlert,
      color: "text-accent"
    },
    {
      label: "Active Medications",
      value: activeMeds,
      icon: Pill,
      color: "text-primary"
    },
    {
      label: "Medical Records",
      value: "—",
      icon: ClipboardList,
      color: "text-secondary"
    },
    {
      label: "Latest BP",
      value: (latestVital == null ? void 0 : latestVital.bloodPressureSystolic) ? `${latestVital.bloodPressureSystolic}/${latestVital.bloodPressureDiastolic}` : "—",
      icon: Heart,
      color: "text-destructive"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: stats.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(s.icon, { className: `w-4 h-4 ${s.color} mb-2` }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold text-foreground", children: s.value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: s.label })
    ] }) }, s.label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-border bg-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-primary" }),
        "Demographics"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx("dl", { className: "grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm", children: [
        ["Full Name", `${patient.firstName} ${patient.lastName}`],
        ["Email", patient.email],
        ["Phone", patient.phone],
        ["Gender", patient.gender],
        ["Date of Birth", patient.dateOfBirth],
        ["Address", patient.address || "—"]
      ].map(([label, value]) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "data-label text-[10px]", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "text-foreground font-medium capitalize", children: value })
      ] }, label)) }) })
    ] }),
    ((_a = patient.emergencyContact) == null ? void 0 : _a.name) && /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "border-accent/20 bg-accent/5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm flex items-center gap-2 text-accent", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-4 h-4" }),
        "Emergency Contact"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "data-label text-[10px]", children: "Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "text-foreground font-medium", children: patient.emergencyContact.name })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "data-label text-[10px]", children: "Phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "text-foreground font-medium", children: patient.emergencyContact.phone })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "data-label text-[10px]", children: "Relationship" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "text-foreground font-medium", children: patient.emergencyContact.relationship })
        ] })
      ] }) })
    ] })
  ] });
}
function PatientDetailPage() {
  const { id } = useParams({ from: "/protected/patients/$id" });
  const navigate = useNavigate();
  const { role } = useAuth();
  const patientId = BigInt(id);
  const { data: patient, isLoading } = useGetPatient(patientId);
  const { data: vitals = [] } = usePatientVitals(patientId);
  const { data: allergies = [] } = usePatientAllergies(patientId);
  const { data: medications = [] } = usePatientMedications(patientId);
  const { data: records = [] } = usePatientMedicalRecords(patientId);
  const isStaff = role === "admin" || role === "doctor" || role === "receptionist";
  const canEditMedical = role === "admin" || role === "doctor";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 md:p-7 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "icon",
          onClick: () => navigate({ to: "/patients" }),
          "aria-label": "Go back to patients",
          "data-ocid": "patient_detail.back_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "Patient Profile" })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 rounded-lg w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 rounded-xl" })
    ] }) : !patient ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      CardContent,
      {
        className: "p-8 text-center",
        "data-ocid": "patient_detail.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-12 h-12 text-muted-foreground/30 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground mb-1", children: "Patient not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "This patient record may have been removed" })
        ]
      }
    ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-start gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-16 h-16 border-2 border-border shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/10 text-primary text-xl font-bold", children: initials(patient.firstName, patient.lastName) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-2xl font-bold text-foreground", children: [
            patient.firstName,
            " ",
            patient.lastName
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
            patient.email,
            " · ",
            patient.phone
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs capitalize", children: patient.gender }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
              "DOB: ",
              patient.dateOfBirth
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-xs", children: [
              "Age: ",
              calcAge(patient.dateOfBirth),
              " yrs"
            ] }),
            allergies.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                variant: "outline",
                className: "text-xs bg-destructive/10 text-destructive border-destructive/20",
                children: [
                  allergies.length,
                  " Allerg",
                  allergies.length > 1 ? "ies" : "y"
                ]
              }
            )
          ] })
        ] }),
        isStaff && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            size: "sm",
            variant: "outline",
            onClick: () => navigate({
              to: "/appointments/new",
              search: { patientId: id }
            }),
            className: "gap-1.5",
            "data-ocid": "patient_detail.book_appointment_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4" }),
              "Book Appointment"
            ]
          }
        ) })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "overview", "data-ocid": "patient_detail.tabs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "flex-wrap h-auto gap-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "overview",
              "data-ocid": "patient_detail.overview_tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-3.5 h-3.5 mr-1.5" }),
                "Overview"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "vitals", "data-ocid": "patient_detail.vitals_tab", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "w-3.5 h-3.5 mr-1.5" }),
            "Vitals"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "allergies",
              "data-ocid": "patient_detail.allergies_tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3.5 h-3.5 mr-1.5" }),
                "Allergies",
                allergies.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-1.5 bg-destructive/15 text-destructive text-[10px] font-bold px-1.5 py-0.5 rounded-full", children: allergies.length })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "medications",
              "data-ocid": "patient_detail.medications_tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Pill, { className: "w-3.5 h-3.5 mr-1.5" }),
                "Medications"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "history",
              "data-ocid": "patient_detail.history_tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-3.5 h-3.5 mr-1.5" }),
                "History"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "visits", "data-ocid": "patient_detail.visits_tab", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5 mr-1.5" }),
            "Visits"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "overview", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          OverviewTab,
          {
            patient,
            vitals,
            medications,
            allergies
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "vitals", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          VitalsTab,
          {
            vitals,
            patientId,
            canEdit: canEditMedical
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "allergies", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          AllergiesTab,
          {
            allergies,
            patientId,
            canEdit: isStaff
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "medications", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          MedicationsTab,
          {
            medications,
            patientId,
            canEdit: canEditMedical
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "history", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          MedicalHistoryTab,
          {
            records,
            patientId,
            canEdit: canEditMedical
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "visits", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(VisitsTab, { patientId }) })
      ] })
    ] })
  ] });
}
export {
  PatientDetailPage as default
};
