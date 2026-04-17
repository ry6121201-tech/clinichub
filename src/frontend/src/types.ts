import type {
  Allergy as BackendAllergy,
  Appointment as BackendAppointment,
  Invoice as BackendInvoice,
  MedicalRecord as BackendMedicalRecord,
  Medication as BackendMedication,
  PatientProfile as BackendPatientProfile,
  RevenueReport as BackendRevenueReport,
  ServiceCatalogItem as BackendServiceCatalogItem,
  StaffProfile as BackendStaffProfile,
  VitalSigns as BackendVitalSigns,
} from "./backend.d";

// Re-export backend enums as values (must import from backend.d.ts which is NOT type-only)
export { AppointmentStatus, PaymentStatus, StaffRole } from "./backend.d";

// Re-export backend types directly
export type PatientProfile = BackendPatientProfile;
export type StaffProfile = BackendStaffProfile;
export type Appointment = BackendAppointment;
export type VitalSigns = BackendVitalSigns;
export type Allergy = BackendAllergy;
export type Medication = BackendMedication;
export type MedicalRecord = BackendMedicalRecord;
export type ServiceCatalogItem = BackendServiceCatalogItem;
export type Invoice = BackendInvoice;
export type RevenueReport = BackendRevenueReport;

// App-level role type (includes patient)
export type AppRole = "admin" | "doctor" | "receptionist" | "patient" | "guest";

export interface AppointmentMetrics {
  byStatus: Array<[string, bigint]>;
  byDoctor: Array<[bigint, bigint]>;
}

export interface NavItem {
  label: string;
  path: string;
  icon: string;
  roles: AppRole[];
}

export interface UserContext {
  isAuthenticated: boolean;
  principal: string | null;
  role: AppRole;
  staffProfile: StaffProfile | null;
  patientProfile: PatientProfile | null;
  displayName: string;
  login: () => void;
  logout: () => void;
  isLoading: boolean;
}
