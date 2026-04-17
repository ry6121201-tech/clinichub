import Common "common";

module {
  public type EmergencyContact = {
    name : Text;
    relationship : Text;
    phone : Text;
  };

  public type PatientProfile = {
    id : Common.PatientId;
    principal : Common.UserId;
    firstName : Text;
    lastName : Text;
    dateOfBirth : Text;
    gender : Text;
    phone : Text;
    email : Text;
    address : Text;
    emergencyContact : EmergencyContact;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type VitalSigns = {
    id : Nat;
    patientId : Common.PatientId;
    appointmentId : ?Common.AppointmentId;
    temperature : ?Float;
    bloodPressureSystolic : ?Nat;
    bloodPressureDiastolic : ?Nat;
    heartRate : ?Nat;
    weightKg : ?Float;
    heightCm : ?Float;
    recordedAt : Common.Timestamp;
    recordedBy : Common.UserId;
  };

  public type Allergy = {
    id : Nat;
    patientId : Common.PatientId;
    allergen : Text;
    reaction : Text;
    severity : Text;
    notes : Text;
  };

  public type Medication = {
    id : Nat;
    patientId : Common.PatientId;
    name : Text;
    dosage : Text;
    frequency : Text;
    startDate : Text;
    endDate : ?Text;
    prescribedBy : ?Common.UserId;
    notes : Text;
    isActive : Bool;
  };

  public type MedicalRecord = {
    id : Nat;
    patientId : Common.PatientId;
    appointmentId : ?Common.AppointmentId;
    chiefComplaint : Text;
    diagnosis : Text;
    treatmentNotes : Text;
    followUpInstructions : Text;
    createdAt : Common.Timestamp;
    createdBy : Common.UserId;
  };

  // Shared API types (no var fields)
  public type PatientProfileInput = {
    firstName : Text;
    lastName : Text;
    dateOfBirth : Text;
    gender : Text;
    phone : Text;
    email : Text;
    address : Text;
    emergencyContact : EmergencyContact;
  };

  public type VitalSignsInput = {
    patientId : Common.PatientId;
    appointmentId : ?Common.AppointmentId;
    temperature : ?Float;
    bloodPressureSystolic : ?Nat;
    bloodPressureDiastolic : ?Nat;
    heartRate : ?Nat;
    weightKg : ?Float;
    heightCm : ?Float;
  };

  public type AllergyInput = {
    patientId : Common.PatientId;
    allergen : Text;
    reaction : Text;
    severity : Text;
    notes : Text;
  };

  public type MedicationInput = {
    patientId : Common.PatientId;
    name : Text;
    dosage : Text;
    frequency : Text;
    startDate : Text;
    endDate : ?Text;
    notes : Text;
    isActive : Bool;
  };

  public type MedicalRecordInput = {
    patientId : Common.PatientId;
    appointmentId : ?Common.AppointmentId;
    chiefComplaint : Text;
    diagnosis : Text;
    treatmentNotes : Text;
    followUpInstructions : Text;
  };
};
