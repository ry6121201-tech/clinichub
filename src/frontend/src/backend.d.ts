import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface InvoiceInput {
    tax: bigint;
    lineItems: Array<InvoiceLineItemInput>;
    notes: string;
    appointmentId: AppointmentId;
}
export type Timestamp = bigint;
export interface EmergencyContact {
    relationship: string;
    name: string;
    phone: string;
}
export interface StaffProfileInput {
    role: StaffRole;
    email: string;
    specialization: string;
    phone: string;
    lastName: string;
    firstName: string;
}
export interface StaffProfile {
    id: StaffId;
    principal: UserId;
    createdAt: Timestamp;
    role: StaffRole;
    isActive: boolean;
    email: string;
    specialization: string;
    phone: string;
    lastName: string;
    firstName: string;
}
export interface PatientProfileInput {
    dateOfBirth: string;
    emergencyContact: EmergencyContact;
    email: string;
    address: string;
    gender: string;
    phone: string;
    lastName: string;
    firstName: string;
}
export type AvailabilityId = bigint;
export type PatientId = bigint;
export type AppointmentId = bigint;
export interface RevenueReport {
    paidInvoices: bigint;
    byService: Array<[ServiceId, bigint]>;
    pendingRevenue: bigint;
    totalRevenue: bigint;
    totalInvoices: bigint;
    byDoctor: Array<[StaffId, bigint]>;
}
export interface ProviderAvailability {
    id: AvailabilityId;
    staffId: StaffId;
    blockedDates: Array<string>;
    breakEndHour?: bigint;
    weeklySchedule: Array<WeeklyScheduleEntry>;
    breakStartHour?: bigint;
    appointmentDurationMinutes: bigint;
    updatedAt: Timestamp;
    breakEndMinute?: bigint;
    breakStartMinute?: bigint;
}
export interface WeeklyScheduleEntry {
    endHour: bigint;
    dayOfWeek: bigint;
    isAvailable: boolean;
    endMinute: bigint;
    startMinute: bigint;
    startHour: bigint;
}
export interface AppointmentUpdateInput {
    status?: AppointmentStatus;
    staffId?: StaffId;
    scheduledDate?: string;
    notes?: string;
    serviceId?: ServiceId;
    scheduledStartTime?: string;
    appointmentId: AppointmentId;
    scheduledEndTime?: string;
}
export interface PaymentInput {
    method: string;
    invoiceId: InvoiceId;
    notes: string;
    amount: bigint;
}
export interface PatientProfile {
    id: PatientId;
    principal: UserId;
    dateOfBirth: string;
    createdAt: Timestamp;
    emergencyContact: EmergencyContact;
    email: string;
    updatedAt: Timestamp;
    address: string;
    gender: string;
    phone: string;
    lastName: string;
    firstName: string;
}
export interface AllergyInput {
    patientId: PatientId;
    notes: string;
    severity: string;
    allergen: string;
    reaction: string;
}
export interface VitalSigns {
    id: bigint;
    heightCm?: number;
    patientId: PatientId;
    temperature?: number;
    recordedAt: Timestamp;
    recordedBy: UserId;
    weightKg?: number;
    heartRate?: bigint;
    bloodPressureDiastolic?: bigint;
    bloodPressureSystolic?: bigint;
    appointmentId?: AppointmentId;
}
export interface MedicalRecordInput {
    treatmentNotes: string;
    patientId: PatientId;
    diagnosis: string;
    appointmentId?: AppointmentId;
    followUpInstructions: string;
    chiefComplaint: string;
}
export type ServiceId = bigint;
export interface MedicationInput {
    endDate?: string;
    dosage: string;
    patientId: PatientId;
    name: string;
    isActive: boolean;
    notes: string;
    frequency: string;
    startDate: string;
}
export type StaffId = bigint;
export interface MedicalRecord {
    id: bigint;
    treatmentNotes: string;
    patientId: PatientId;
    createdAt: Timestamp;
    createdBy: UserId;
    diagnosis: string;
    appointmentId?: AppointmentId;
    followUpInstructions: string;
    chiefComplaint: string;
}
export interface AvailableSlot {
    startTime: string;
    staffId: StaffId;
    endTime: string;
    date: string;
}
export interface AppointmentInput {
    staffId: StaffId;
    scheduledDate: string;
    patientId: PatientId;
    notes: string;
    serviceId: ServiceId;
    scheduledStartTime: string;
    scheduledEndTime: string;
}
export interface Payment {
    id: bigint;
    method: string;
    patientId: PatientId;
    invoiceId: InvoiceId;
    notes: string;
    amount: bigint;
    paidAt: Timestamp;
}
export interface Invoice {
    id: InvoiceId;
    tax: bigint;
    lineItems: Array<InvoiceLineItem>;
    total: bigint;
    paymentStatus: PaymentStatus;
    staffId: StaffId;
    patientId: PatientId;
    createdAt: Timestamp;
    amountPaid: bigint;
    updatedAt: Timestamp;
    notes: string;
    appointmentId: AppointmentId;
    subtotal: bigint;
}
export interface ProviderAvailabilityInput {
    staffId: StaffId;
    blockedDates: Array<string>;
    breakEndHour?: bigint;
    weeklySchedule: Array<WeeklyScheduleEntry>;
    breakStartHour?: bigint;
    appointmentDurationMinutes: bigint;
    breakEndMinute?: bigint;
    breakStartMinute?: bigint;
}
export interface Allergy {
    id: bigint;
    patientId: PatientId;
    notes: string;
    severity: string;
    allergen: string;
    reaction: string;
}
export type UserId = Principal;
export interface ServiceCatalogItem {
    id: ServiceId;
    name: string;
    createdAt: Timestamp;
    description: string;
    isActive: boolean;
    updatedAt: Timestamp;
    durationMinutes: bigint;
    category: string;
    price: bigint;
}
export interface InvoiceLineItemInput {
    quantity: bigint;
    serviceId: ServiceId;
}
export type InvoiceId = bigint;
export interface ServiceCatalogInput {
    name: string;
    description: string;
    isActive: boolean;
    durationMinutes: bigint;
    category: string;
    price: bigint;
}
export interface VitalSignsInput {
    heightCm?: number;
    patientId: PatientId;
    temperature?: number;
    weightKg?: number;
    heartRate?: bigint;
    bloodPressureDiastolic?: bigint;
    bloodPressureSystolic?: bigint;
    appointmentId?: AppointmentId;
}
export interface Appointment {
    id: AppointmentId;
    status: AppointmentStatus;
    staffId: StaffId;
    scheduledDate: string;
    patientId: PatientId;
    createdAt: Timestamp;
    createdBy: UserId;
    updatedAt: Timestamp;
    notes: string;
    serviceId: ServiceId;
    scheduledStartTime: string;
    scheduledEndTime: string;
}
export interface InvoiceLineItem {
    serviceName: string;
    total: bigint;
    quantity: bigint;
    serviceId: ServiceId;
    unitPrice: bigint;
}
export interface Medication {
    id: bigint;
    prescribedBy?: UserId;
    endDate?: string;
    dosage: string;
    patientId: PatientId;
    name: string;
    isActive: boolean;
    notes: string;
    frequency: string;
    startDate: string;
}
export enum AppointmentStatus {
    scheduled = "scheduled",
    noShow = "noShow",
    cancelled = "cancelled",
    completed = "completed"
}
export enum PaymentStatus {
    paid = "paid",
    unpaid = "unpaid",
    partial = "partial"
}
export enum StaffRole {
    admin = "admin",
    doctor = "doctor",
    receptionist = "receptionist"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addAllergy(input: AllergyInput): Promise<Allergy>;
    addMedicalRecord(input: MedicalRecordInput): Promise<MedicalRecord>;
    addMedication(input: MedicationInput): Promise<Medication>;
    addVitalSigns(input: VitalSignsInput): Promise<VitalSigns>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    cancelAppointment(appointmentId: AppointmentId): Promise<boolean>;
    createAppointment(input: AppointmentInput): Promise<Appointment>;
    createInvoice(input: InvoiceInput): Promise<Invoice>;
    createService(input: ServiceCatalogInput): Promise<ServiceCatalogItem>;
    createStaffMember(input: StaffProfileInput, principal: Principal): Promise<StaffProfile>;
    deactivateStaffMember(staffId: StaffId): Promise<boolean>;
    deleteService(serviceId: ServiceId): Promise<boolean>;
    getAppointmentById(appointmentId: AppointmentId): Promise<Appointment | null>;
    getAppointmentMetrics(fromDate: string, toDate: string): Promise<{
        byStatus: Array<[string, bigint]>;
        byDoctor: Array<[StaffId, bigint]>;
    }>;
    getAvailableSlots(staffId: StaffId, date: string): Promise<Array<AvailableSlot>>;
    getCallerUserRole(): Promise<UserRole>;
    getInvoiceById(invoiceId: InvoiceId): Promise<Invoice | null>;
    getMyAppointments(): Promise<Array<Appointment>>;
    getMyInvoices(): Promise<Array<Invoice>>;
    getMyPatientProfile(): Promise<PatientProfile | null>;
    getMyStaffProfile(): Promise<StaffProfile | null>;
    getPatientAllergies(patientId: PatientId): Promise<Array<Allergy>>;
    getPatientById(patientId: PatientId): Promise<PatientProfile | null>;
    getPatientMedicalRecords(patientId: PatientId): Promise<Array<MedicalRecord>>;
    getPatientMedications(patientId: PatientId): Promise<Array<Medication>>;
    getPatientVitals(patientId: PatientId): Promise<Array<VitalSigns>>;
    getProviderAvailability(staffId: StaffId): Promise<ProviderAvailability | null>;
    getRevenueReport(fromDate: string, toDate: string): Promise<RevenueReport>;
    getServiceById(serviceId: ServiceId): Promise<ServiceCatalogItem | null>;
    getStaffById(staffId: StaffId): Promise<StaffProfile | null>;
    getTodaysAppointments(staffId: StaffId, todayDate: string): Promise<Array<Appointment>>;
    isCallerAdmin(): Promise<boolean>;
    listAppointmentsByDateRange(fromDate: string, toDate: string): Promise<Array<Appointment>>;
    listAppointmentsByStaff(staffId: StaffId): Promise<Array<Appointment>>;
    listInvoicesByStatus(status: PaymentStatus): Promise<Array<Invoice>>;
    listPatients(): Promise<Array<PatientProfile>>;
    listProviders(): Promise<Array<StaffProfile>>;
    listServices(includeInactive: boolean): Promise<Array<ServiceCatalogItem>>;
    listStaff(): Promise<Array<StaffProfile>>;
    recordPayment(input: PaymentInput): Promise<Payment>;
    registerPatient(input: PatientProfileInput): Promise<PatientProfile>;
    searchPatients(searchQuery: string): Promise<Array<PatientProfile>>;
    setProviderAvailability(input: ProviderAvailabilityInput): Promise<ProviderAvailability>;
    updateAppointment(input: AppointmentUpdateInput): Promise<Appointment | null>;
    updateService(serviceId: ServiceId, input: ServiceCatalogInput): Promise<ServiceCatalogItem | null>;
    updateStaffMember(staffId: StaffId, input: StaffProfileInput): Promise<StaffProfile | null>;
}
