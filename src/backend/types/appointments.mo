import Common "common";

module {
  public type AppointmentStatus = {
    #scheduled;
    #completed;
    #cancelled;
    #noShow;
  };

  public type Appointment = {
    id : Common.AppointmentId;
    patientId : Common.PatientId;
    staffId : Common.StaffId;
    serviceId : Common.ServiceId;
    scheduledDate : Text; // ISO date YYYY-MM-DD
    scheduledStartTime : Text; // HH:MM
    scheduledEndTime : Text; // HH:MM
    status : AppointmentStatus;
    notes : Text;
    createdAt : Common.Timestamp;
    createdBy : Common.UserId;
    updatedAt : Common.Timestamp;
  };

  public type AppointmentInput = {
    patientId : Common.PatientId;
    staffId : Common.StaffId;
    serviceId : Common.ServiceId;
    scheduledDate : Text;
    scheduledStartTime : Text;
    scheduledEndTime : Text;
    notes : Text;
  };

  public type AppointmentUpdateInput = {
    appointmentId : Common.AppointmentId;
    scheduledDate : ?Text;
    scheduledStartTime : ?Text;
    scheduledEndTime : ?Text;
    staffId : ?Common.StaffId;
    serviceId : ?Common.ServiceId;
    status : ?AppointmentStatus;
    notes : ?Text;
  };

  public type AvailableSlot = {
    date : Text;
    startTime : Text;
    endTime : Text;
    staffId : Common.StaffId;
  };
};
