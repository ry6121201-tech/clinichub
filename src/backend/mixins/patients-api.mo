import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import PatientTypes "../types/patients";
import PatientLib "../lib/patients";

mixin (
  accessControlState : AccessControl.AccessControlState,
  patients : List.List<PatientTypes.PatientProfile>,
  principalPatientIndex : Map.Map<Common.UserId, Common.PatientId>,
  patientVitals : List.List<PatientTypes.VitalSigns>,
  patientAllergies : List.List<PatientTypes.Allergy>,
  patientMedications : List.List<PatientTypes.Medication>,
  patientRecords : List.List<PatientTypes.MedicalRecord>,
  nextPatientId : { var n : Nat },
  nextVitalsId : { var n : Nat },
  nextAllergyId : { var n : Nat },
  nextMedicationId : { var n : Nat },
  nextRecordId : { var n : Nat },
) {

  // --- Patient Profile ---

  public shared ({ caller }) func registerPatient(input : PatientTypes.PatientProfileInput) : async PatientTypes.PatientProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to register as patient");
    };
    let (profile, newId) = PatientLib.registerPatient(
      patients,
      principalPatientIndex,
      nextPatientId.n,
      caller,
      input,
    );
    nextPatientId.n := newId;
    profile;
  };

  public query ({ caller }) func getMyPatientProfile() : async ?PatientTypes.PatientProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    PatientLib.getPatientByPrincipal(patients, principalPatientIndex, caller);
  };

  public query ({ caller }) func getPatientById(patientId : Common.PatientId) : async ?PatientTypes.PatientProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      switch (principalPatientIndex.get(caller)) {
        case (?ownId) {
          if (ownId != patientId) {
            Runtime.trap("Unauthorized: Patients can only view their own profile");
          };
        };
        case null {
          Runtime.trap("Unauthorized: Not registered as patient");
        };
      };
    };
    PatientLib.getPatientById(patients, patientId);
  };

  public query ({ caller }) func listPatients() : async [PatientTypes.PatientProfile] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only staff can list all patients");
    };
    PatientLib.listPatients(patients);
  };

  public query ({ caller }) func searchPatients(searchQuery : Text) : async [PatientTypes.PatientProfile] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only staff can search patients");
    };
    PatientLib.searchPatients(patients, searchQuery);
  };

  // --- Vital Signs ---

  public shared ({ caller }) func addVitalSigns(input : PatientTypes.VitalSignsInput) : async PatientTypes.VitalSigns {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only staff can record vital signs");
    };
    let (record, newId) = PatientLib.addVitalSigns(
      patientVitals,
      nextVitalsId.n,
      caller,
      input,
    );
    nextVitalsId.n := newId;
    record;
  };

  public query ({ caller }) func getPatientVitals(patientId : Common.PatientId) : async [PatientTypes.VitalSigns] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      switch (principalPatientIndex.get(caller)) {
        case (?ownId) {
          if (ownId != patientId) {
            Runtime.trap("Unauthorized: Patients can only view their own vitals");
          };
        };
        case null {
          Runtime.trap("Unauthorized: Not registered as patient");
        };
      };
    };
    PatientLib.getPatientVitals(patientVitals, patientId);
  };

  // --- Allergies ---

  public shared ({ caller }) func addAllergy(input : PatientTypes.AllergyInput) : async PatientTypes.Allergy {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only staff can record allergies");
    };
    let (record, newId) = PatientLib.addAllergy(
      patientAllergies,
      nextAllergyId.n,
      input.patientId,
      input,
    );
    nextAllergyId.n := newId;
    record;
  };

  public query ({ caller }) func getPatientAllergies(patientId : Common.PatientId) : async [PatientTypes.Allergy] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      switch (principalPatientIndex.get(caller)) {
        case (?ownId) {
          if (ownId != patientId) {
            Runtime.trap("Unauthorized: Patients can only view their own allergies");
          };
        };
        case null {
          Runtime.trap("Unauthorized: Not registered as patient");
        };
      };
    };
    PatientLib.getPatientAllergies(patientAllergies, patientId);
  };

  // --- Medications ---

  public shared ({ caller }) func addMedication(input : PatientTypes.MedicationInput) : async PatientTypes.Medication {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only staff can prescribe medications");
    };
    let (record, newId) = PatientLib.addMedication(
      patientMedications,
      nextMedicationId.n,
      caller,
      input,
    );
    nextMedicationId.n := newId;
    record;
  };

  public query ({ caller }) func getPatientMedications(patientId : Common.PatientId) : async [PatientTypes.Medication] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      switch (principalPatientIndex.get(caller)) {
        case (?ownId) {
          if (ownId != patientId) {
            Runtime.trap("Unauthorized: Patients can only view their own medications");
          };
        };
        case null {
          Runtime.trap("Unauthorized: Not registered as patient");
        };
      };
    };
    PatientLib.getPatientMedications(patientMedications, patientId);
  };

  // --- Medical Records ---

  public shared ({ caller }) func addMedicalRecord(input : PatientTypes.MedicalRecordInput) : async PatientTypes.MedicalRecord {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only staff can create medical records");
    };
    let (record, newId) = PatientLib.addMedicalRecord(
      patientRecords,
      nextRecordId.n,
      caller,
      input,
    );
    nextRecordId.n := newId;
    record;
  };

  public query ({ caller }) func getPatientMedicalRecords(patientId : Common.PatientId) : async [PatientTypes.MedicalRecord] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      switch (principalPatientIndex.get(caller)) {
        case (?ownId) {
          if (ownId != patientId) {
            Runtime.trap("Unauthorized: Patients can only view their own medical records");
          };
        };
        case null {
          Runtime.trap("Unauthorized: Not registered as patient");
        };
      };
    };
    PatientLib.getPatientMedicalRecords(patientRecords, patientId);
  };
};
