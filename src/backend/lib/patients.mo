import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Common "../types/common";
import Types "../types/patients";

module {
  // Register or update patient profile linked to caller principal
  public func registerPatient(
    patients : List.List<Types.PatientProfile>,
    principalIndex : Map.Map<Common.UserId, Common.PatientId>,
    nextId : Nat,
    caller : Common.UserId,
    input : Types.PatientProfileInput,
  ) : (Types.PatientProfile, Nat) {
    let now = Time.now();
    // Check if patient already exists for this principal
    switch (principalIndex.get(caller)) {
      case (?existingId) {
        // Update existing patient profile
        var updated : ?Types.PatientProfile = null;
        patients.mapInPlace(func(p) {
          if (p.id == existingId) {
            let newProfile : Types.PatientProfile = {
              p with
              firstName = input.firstName;
              lastName = input.lastName;
              dateOfBirth = input.dateOfBirth;
              gender = input.gender;
              phone = input.phone;
              email = input.email;
              address = input.address;
              emergencyContact = input.emergencyContact;
              updatedAt = now;
            };
            updated := ?newProfile;
            newProfile;
          } else { p };
        });
        switch (updated) {
          case (?p) (p, nextId);
          case null {
            // Fallback: create new (shouldn't happen)
            let profile : Types.PatientProfile = {
              id = nextId;
              principal = caller;
              firstName = input.firstName;
              lastName = input.lastName;
              dateOfBirth = input.dateOfBirth;
              gender = input.gender;
              phone = input.phone;
              email = input.email;
              address = input.address;
              emergencyContact = input.emergencyContact;
              createdAt = now;
              updatedAt = now;
            };
            patients.add(profile);
            principalIndex.add(caller, nextId);
            (profile, nextId + 1);
          };
        };
      };
      case null {
        // Create new patient
        let profile : Types.PatientProfile = {
          id = nextId;
          principal = caller;
          firstName = input.firstName;
          lastName = input.lastName;
          dateOfBirth = input.dateOfBirth;
          gender = input.gender;
          phone = input.phone;
          email = input.email;
          address = input.address;
          emergencyContact = input.emergencyContact;
          createdAt = now;
          updatedAt = now;
        };
        patients.add(profile);
        principalIndex.add(caller, nextId);
        (profile, nextId + 1);
      };
    };
  };

  // Get patient by their principal
  public func getPatientByPrincipal(
    patients : List.List<Types.PatientProfile>,
    principalIndex : Map.Map<Common.UserId, Common.PatientId>,
    caller : Common.UserId,
  ) : ?Types.PatientProfile {
    switch (principalIndex.get(caller)) {
      case (?id) {
        patients.find(func(p) { p.id == id });
      };
      case null null;
    };
  };

  // Get patient by id
  public func getPatientById(
    patients : List.List<Types.PatientProfile>,
    id : Common.PatientId,
  ) : ?Types.PatientProfile {
    patients.find(func(p) { p.id == id });
  };

  // List all patients (for admin/staff)
  public func listPatients(
    patients : List.List<Types.PatientProfile>,
  ) : [Types.PatientProfile] {
    patients.toArray();
  };

  // Search patients by name or DOB
  public func searchPatients(
    patients : List.List<Types.PatientProfile>,
    searchQuery : Text,
  ) : [Types.PatientProfile] {
    let q = searchQuery.toLower();
    patients.filter(func(p) {
      let fullName = (p.firstName # " " # p.lastName).toLower();
      fullName.contains(#text q) or p.dateOfBirth.contains(#text q) or
      p.email.toLower().contains(#text q);
    }).toArray();
  };

  // Add vital signs record
  public func addVitalSigns(
    vitals : List.List<Types.VitalSigns>,
    nextId : Nat,
    caller : Common.UserId,
    input : Types.VitalSignsInput,
  ) : (Types.VitalSigns, Nat) {
    let record : Types.VitalSigns = {
      id = nextId;
      patientId = input.patientId;
      appointmentId = input.appointmentId;
      temperature = input.temperature;
      bloodPressureSystolic = input.bloodPressureSystolic;
      bloodPressureDiastolic = input.bloodPressureDiastolic;
      heartRate = input.heartRate;
      weightKg = input.weightKg;
      heightCm = input.heightCm;
      recordedAt = Time.now();
      recordedBy = caller;
    };
    vitals.add(record);
    (record, nextId + 1);
  };

  // Get vital signs for a patient
  public func getPatientVitals(
    vitals : List.List<Types.VitalSigns>,
    patientId : Common.PatientId,
  ) : [Types.VitalSigns] {
    vitals.filter(func(v) { v.patientId == patientId }).toArray();
  };

  // Add allergy
  public func addAllergy(
    allergies : List.List<Types.Allergy>,
    nextId : Nat,
    patientId : Common.PatientId,
    input : Types.AllergyInput,
  ) : (Types.Allergy, Nat) {
    let record : Types.Allergy = {
      id = nextId;
      patientId = patientId;
      allergen = input.allergen;
      reaction = input.reaction;
      severity = input.severity;
      notes = input.notes;
    };
    allergies.add(record);
    (record, nextId + 1);
  };

  // Get allergies for a patient
  public func getPatientAllergies(
    allergies : List.List<Types.Allergy>,
    patientId : Common.PatientId,
  ) : [Types.Allergy] {
    allergies.filter(func(a) { a.patientId == patientId }).toArray();
  };

  // Add/update medication
  public func addMedication(
    medications : List.List<Types.Medication>,
    nextId : Nat,
    caller : Common.UserId,
    input : Types.MedicationInput,
  ) : (Types.Medication, Nat) {
    let record : Types.Medication = {
      id = nextId;
      patientId = input.patientId;
      name = input.name;
      dosage = input.dosage;
      frequency = input.frequency;
      startDate = input.startDate;
      endDate = input.endDate;
      prescribedBy = ?caller;
      notes = input.notes;
      isActive = input.isActive;
    };
    medications.add(record);
    (record, nextId + 1);
  };

  // Get medications for a patient
  public func getPatientMedications(
    medications : List.List<Types.Medication>,
    patientId : Common.PatientId,
  ) : [Types.Medication] {
    medications.filter(func(m) { m.patientId == patientId }).toArray();
  };

  // Add medical record
  public func addMedicalRecord(
    records : List.List<Types.MedicalRecord>,
    nextId : Nat,
    caller : Common.UserId,
    input : Types.MedicalRecordInput,
  ) : (Types.MedicalRecord, Nat) {
    let record : Types.MedicalRecord = {
      id = nextId;
      patientId = input.patientId;
      appointmentId = input.appointmentId;
      chiefComplaint = input.chiefComplaint;
      diagnosis = input.diagnosis;
      treatmentNotes = input.treatmentNotes;
      followUpInstructions = input.followUpInstructions;
      createdAt = Time.now();
      createdBy = caller;
    };
    records.add(record);
    (record, nextId + 1);
  };

  // Get medical records for a patient
  public func getPatientMedicalRecords(
    records : List.List<Types.MedicalRecord>,
    patientId : Common.PatientId,
  ) : [Types.MedicalRecord] {
    records.filter(func(r) { r.patientId == patientId }).toArray();
  };
};
