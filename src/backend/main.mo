import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import PatientTypes "types/patients";
import StaffTypes "types/staff";
import ApptTypes "types/appointments";
import BillingTypes "types/billing";
import Common "types/common";
import PatientsMixin "mixins/patients-api";
import StaffMixin "mixins/staff-api";
import AppointmentsMixin "mixins/appointments-api";
import BillingMixin "mixins/billing-api";

actor {
  // Authorization
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // --- Patient state ---
  let patients = List.empty<PatientTypes.PatientProfile>();
  let principalPatientIndex = Map.empty<Common.UserId, Common.PatientId>();
  let patientVitals = List.empty<PatientTypes.VitalSigns>();
  let patientAllergies = List.empty<PatientTypes.Allergy>();
  let patientMedications = List.empty<PatientTypes.Medication>();
  let patientRecords = List.empty<PatientTypes.MedicalRecord>();
  let nextPatientId = { var n : Nat = 0 };
  let nextVitalsId = { var n : Nat = 0 };
  let nextAllergyId = { var n : Nat = 0 };
  let nextMedicationId = { var n : Nat = 0 };
  let nextRecordId = { var n : Nat = 0 };

  include PatientsMixin(
    accessControlState,
    patients,
    principalPatientIndex,
    patientVitals,
    patientAllergies,
    patientMedications,
    patientRecords,
    nextPatientId,
    nextVitalsId,
    nextAllergyId,
    nextMedicationId,
    nextRecordId,
  );

  // --- Staff state ---
  let staffList = List.empty<StaffTypes.StaffProfile>();
  let principalStaffIndex = Map.empty<Common.UserId, Common.StaffId>();
  let providerAvailabilities = Map.empty<Common.StaffId, StaffTypes.ProviderAvailability>();
  let nextStaffId = { var n : Nat = 0 };
  let nextAvailabilityId = { var n : Nat = 0 };

  include StaffMixin(
    accessControlState,
    staffList,
    principalStaffIndex,
    providerAvailabilities,
    nextStaffId,
    nextAvailabilityId,
  );

  // --- Appointments state ---
  let appointments = List.empty<ApptTypes.Appointment>();
  let nextAppointmentId = { var n : Nat = 0 };

  include AppointmentsMixin(
    accessControlState,
    appointments,
    patients,
    principalPatientIndex,
    staffList,
    principalStaffIndex,
    providerAvailabilities,
    nextAppointmentId,
  );

  // --- Billing state ---
  let services = List.empty<BillingTypes.ServiceCatalogItem>();
  let invoices = List.empty<BillingTypes.Invoice>();
  let payments = List.empty<BillingTypes.Payment>();
  let nextServiceId = { var n : Nat = 0 };
  let nextInvoiceId = { var n : Nat = 0 };
  let nextPaymentId = { var n : Nat = 0 };

  include BillingMixin(
    accessControlState,
    appointments,
    patients,
    principalPatientIndex,
    services,
    invoices,
    payments,
    nextServiceId,
    nextInvoiceId,
    nextPaymentId,
  );
};
