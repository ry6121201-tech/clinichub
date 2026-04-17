import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import ApptTypes "../types/appointments";
import StaffTypes "../types/staff";
import PatientTypes "../types/patients";
import AppointmentLib "../lib/appointments";

mixin (
  accessControlState : AccessControl.AccessControlState,
  appointments : List.List<ApptTypes.Appointment>,
  patients : List.List<PatientTypes.PatientProfile>,
  principalPatientIndex : Map.Map<Common.UserId, Common.PatientId>,
  staffList : List.List<StaffTypes.StaffProfile>,
  principalStaffIndex : Map.Map<Common.UserId, Common.StaffId>,
  providerAvailabilities : Map.Map<Common.StaffId, StaffTypes.ProviderAvailability>,
  nextAppointmentId : { var n : Nat },
) {
  // --- Create Appointment ---

  public shared ({ caller }) func createAppointment(input : ApptTypes.AppointmentInput) : async ApptTypes.Appointment {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to create an appointment");
    };
    let (appt, newId) = AppointmentLib.createAppointment(
      appointments,
      nextAppointmentId.n,
      caller,
      input,
    );
    nextAppointmentId.n := newId;
    appt;
  };

  // --- Get Appointment By ID ---

  public query ({ caller }) func getAppointmentById(appointmentId : Common.AppointmentId) : async ?ApptTypes.Appointment {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AppointmentLib.getAppointmentById(appointments, appointmentId);
  };

  // --- Patient: Get My Appointments ---

  public query ({ caller }) func getMyAppointments() : async [ApptTypes.Appointment] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (principalPatientIndex.get(caller)) {
      case (?patientId) AppointmentLib.getPatientAppointments(appointments, patientId);
      case null [];
    };
  };

  // --- Staff: List Appointments for a Provider ---

  public query ({ caller }) func listAppointmentsByStaff(staffId : Common.StaffId) : async [ApptTypes.Appointment] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AppointmentLib.getStaffAppointments(appointments, staffId);
  };

  // --- List Appointments by Date Range (admin/staff) ---

  public query ({ caller }) func listAppointmentsByDateRange(fromDate : Text, toDate : Text) : async [ApptTypes.Appointment] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AppointmentLib.getAppointmentsByDateRange(appointments, fromDate, toDate);
  };

  // --- Update Appointment ---

  public shared ({ caller }) func updateAppointment(input : ApptTypes.AppointmentUpdateInput) : async ?ApptTypes.Appointment {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AppointmentLib.updateAppointment(appointments, caller, input);
  };

  // --- Cancel Appointment ---

  public shared ({ caller }) func cancelAppointment(appointmentId : Common.AppointmentId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AppointmentLib.cancelAppointment(appointments, appointmentId, caller);
  };

  // --- Get Available Slots ---

  public query ({ caller }) func getAvailableSlots(staffId : Common.StaffId, date : Text) : async [ApptTypes.AvailableSlot] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let availability = providerAvailabilities.get(staffId);
    AppointmentLib.getAvailableSlots(appointments, availability, staffId, date);
  };

  // --- Get Today's Appointments (for a staff member, date passed by caller) ---

  public query ({ caller }) func getTodaysAppointments(staffId : Common.StaffId, todayDate : Text) : async [ApptTypes.Appointment] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let staffAppts = List.fromArray<ApptTypes.Appointment>(
      AppointmentLib.getStaffAppointments(appointments, staffId)
    );
    AppointmentLib.getTodaysAppointments(staffAppts, todayDate);
  };
};
