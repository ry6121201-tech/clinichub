import { useActor } from "@caffeineai/core-infrastructure";
import {
  type UseQueryResult,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AllergyInput,
  AppointmentInput,
  AppointmentUpdateInput,
  InvoiceInput,
  MedicalRecordInput,
  MedicationInput,
  PatientProfileInput,
  PaymentInput,
  PaymentStatus,
  ProviderAvailabilityInput,
  ServiceCatalogInput,
  StaffProfileInput,
  VitalSignsInput,
} from "../backend.d";
import type {
  Appointment,
  AppointmentMetrics,
  Invoice,
  PatientProfile,
  RevenueReport,
  ServiceCatalogItem,
  StaffProfile,
} from "../types";

// ─── Patients ────────────────────────────────────────────────────────────────

export function useListPatients(): UseQueryResult<PatientProfile[]> {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["patients"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPatients();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetPatient(patientId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["patient", patientId?.toString()],
    queryFn: async () => {
      if (!actor || patientId == null) return null;
      return actor.getPatientById(patientId);
    },
    enabled: !!actor && !isFetching && patientId != null,
  });
}

export function useSearchPatients(query: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["patients", "search", query],
    queryFn: async () => {
      if (!actor || !query.trim()) return [];
      return actor.searchPatients(query);
    },
    enabled: !!actor && !isFetching && query.trim().length > 0,
  });
}

export function useRegisterPatient() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: PatientProfileInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.registerPatient(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["patients"] }),
  });
}

export function usePatientVitals(patientId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["vitals", patientId?.toString()],
    queryFn: async () => {
      if (!actor || patientId == null) return [];
      return actor.getPatientVitals(patientId);
    },
    enabled: !!actor && !isFetching && patientId != null,
  });
}

export function useAddVitalSigns() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: VitalSignsInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addVitalSigns(input);
    },
    onSuccess: (_data, variables) =>
      qc.invalidateQueries({
        queryKey: ["vitals", variables.patientId.toString()],
      }),
  });
}

export function usePatientAllergies(patientId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["allergies", patientId?.toString()],
    queryFn: async () => {
      if (!actor || patientId == null) return [];
      return actor.getPatientAllergies(patientId);
    },
    enabled: !!actor && !isFetching && patientId != null,
  });
}

export function useAddAllergy() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: AllergyInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addAllergy(input);
    },
    onSuccess: (_data, variables) =>
      qc.invalidateQueries({
        queryKey: ["allergies", variables.patientId.toString()],
      }),
  });
}

export function usePatientMedications(patientId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["medications", patientId?.toString()],
    queryFn: async () => {
      if (!actor || patientId == null) return [];
      return actor.getPatientMedications(patientId);
    },
    enabled: !!actor && !isFetching && patientId != null,
  });
}

export function useAddMedication() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: MedicationInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addMedication(input);
    },
    onSuccess: (_data, variables) =>
      qc.invalidateQueries({
        queryKey: ["medications", variables.patientId.toString()],
      }),
  });
}

export function usePatientMedicalRecords(patientId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["records", patientId?.toString()],
    queryFn: async () => {
      if (!actor || patientId == null) return [];
      return actor.getPatientMedicalRecords(patientId);
    },
    enabled: !!actor && !isFetching && patientId != null,
  });
}

export function useAddMedicalRecord() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: MedicalRecordInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addMedicalRecord(input);
    },
    onSuccess: (_data, variables) =>
      qc.invalidateQueries({
        queryKey: ["records", variables.patientId.toString()],
      }),
  });
}

// ─── Staff ───────────────────────────────────────────────────────────────────

export function useListStaff(): UseQueryResult<StaffProfile[]> {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["staff"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listStaff();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListProviders(): UseQueryResult<StaffProfile[]> {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["providers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProviders();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetStaff(staffId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["staff", staffId?.toString()],
    queryFn: async () => {
      if (!actor || staffId == null) return null;
      return actor.getStaffById(staffId);
    },
    enabled: !!actor && !isFetching && staffId != null,
  });
}

export function useCreateStaffMember() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      input,
      principal,
    }: {
      input: StaffProfileInput;
      principal: import("@icp-sdk/core/principal").Principal;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createStaffMember(input, principal);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["staff"] });
      qc.invalidateQueries({ queryKey: ["providers"] });
    },
  });
}

export function useUpdateStaffMember() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      staffId,
      input,
    }: {
      staffId: bigint;
      input: StaffProfileInput;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateStaffMember(staffId, input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["staff"] });
      qc.invalidateQueries({ queryKey: ["providers"] });
    },
  });
}

export function useDeactivateStaffMember() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (staffId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deactivateStaffMember(staffId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staff"] }),
  });
}

export function useGetProviderAvailability(staffId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["availability", staffId?.toString()],
    queryFn: async () => {
      if (!actor || staffId == null) return null;
      return actor.getProviderAvailability(staffId);
    },
    enabled: !!actor && !isFetching && staffId != null,
  });
}

export function useSetProviderAvailability() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: ProviderAvailabilityInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.setProviderAvailability(input);
    },
    onSuccess: (_data, variables) =>
      qc.invalidateQueries({
        queryKey: ["availability", variables.staffId.toString()],
      }),
  });
}

// ─── Appointments ─────────────────────────────────────────────────────────────

export function useListAppointments(
  fromDate: string,
  toDate: string,
): UseQueryResult<Appointment[]> {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["appointments", fromDate, toDate],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAppointmentsByDateRange(fromDate, toDate);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyAppointments(): UseQueryResult<Appointment[]> {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["myAppointments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyAppointments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAppointment(appointmentId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["appointment", appointmentId?.toString()],
    queryFn: async () => {
      if (!actor || appointmentId == null) return null;
      return actor.getAppointmentById(appointmentId);
    },
    enabled: !!actor && !isFetching && appointmentId != null,
  });
}

export function useTodaysAppointments(staffId: bigint, today: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["todaysAppointments", staffId.toString(), today],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTodaysAppointments(staffId, today);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAvailableSlots(staffId: bigint | null, date: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["slots", staffId?.toString(), date],
    queryFn: async () => {
      if (!actor || staffId == null || !date) return [];
      return actor.getAvailableSlots(staffId, date);
    },
    enabled: !!actor && !isFetching && staffId != null && !!date,
  });
}

export function useCreateAppointment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: AppointmentInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createAppointment(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["appointments"] });
      qc.invalidateQueries({ queryKey: ["myAppointments"] });
    },
  });
}

export function useUpdateAppointment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: AppointmentUpdateInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateAppointment(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["appointments"] });
      qc.invalidateQueries({ queryKey: ["myAppointments"] });
    },
  });
}

export function useCancelAppointment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (appointmentId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.cancelAppointment(appointmentId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["appointments"] });
      qc.invalidateQueries({ queryKey: ["myAppointments"] });
    },
  });
}

// ─── Services ─────────────────────────────────────────────────────────────────

export function useListServices(
  includeInactive = false,
): UseQueryResult<ServiceCatalogItem[]> {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["services", includeInactive],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listServices(includeInactive);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetService(serviceId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["service", serviceId?.toString()],
    queryFn: async () => {
      if (!actor || serviceId == null) return null;
      return actor.getServiceById(serviceId);
    },
    enabled: !!actor && !isFetching && serviceId != null,
  });
}

export function useCreateService() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: ServiceCatalogInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createService(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["services"] }),
  });
}

export function useUpdateService() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      serviceId,
      input,
    }: {
      serviceId: bigint;
      input: ServiceCatalogInput;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateService(serviceId, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["services"] }),
  });
}

export function useDeleteService() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (serviceId: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteService(serviceId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["services"] }),
  });
}

// ─── Billing ─────────────────────────────────────────────────────────────────

export function useMyInvoices(): UseQueryResult<Invoice[]> {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["myInvoices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyInvoices();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useListInvoices(status: PaymentStatus | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["invoices", status],
    queryFn: async () => {
      if (!actor || status == null) return [];
      return actor.listInvoicesByStatus(status);
    },
    enabled: !!actor && !isFetching && status != null,
  });
}

export function useGetInvoice(invoiceId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["invoice", invoiceId?.toString()],
    queryFn: async () => {
      if (!actor || invoiceId == null) return null;
      return actor.getInvoiceById(invoiceId);
    },
    enabled: !!actor && !isFetching && invoiceId != null,
  });
}

export function useCreateInvoice() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: InvoiceInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createInvoice(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["invoices"] });
      qc.invalidateQueries({ queryKey: ["myInvoices"] });
    },
  });
}

export function useRecordPayment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: PaymentInput) => {
      if (!actor) throw new Error("Actor not available");
      return actor.recordPayment(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["invoices"] });
      qc.invalidateQueries({ queryKey: ["myInvoices"] });
    },
  });
}

// ─── Reports ─────────────────────────────────────────────────────────────────

export function useRevenueReport(
  fromDate: string,
  toDate: string,
): UseQueryResult<RevenueReport> {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["revenueReport", fromDate, toDate],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getRevenueReport(fromDate, toDate);
    },
    enabled: !!actor && !isFetching && !!fromDate && !!toDate,
  });
}

export function useAppointmentMetrics(
  fromDate: string,
  toDate: string,
): UseQueryResult<AppointmentMetrics> {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["appointmentMetrics", fromDate, toDate],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getAppointmentMetrics(fromDate, toDate);
    },
    enabled: !!actor && !isFetching && !!fromDate && !!toDate,
  });
}
