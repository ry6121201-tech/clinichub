import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Nat "mo:core/Nat";
import Common "../types/common";
import ApptTypes "../types/appointments";
import StaffTypes "../types/staff";

module {
  // Create a new appointment
  public func createAppointment(
    appointments : List.List<ApptTypes.Appointment>,
    nextId : Nat,
    caller : Common.UserId,
    input : ApptTypes.AppointmentInput,
  ) : (ApptTypes.Appointment, Nat) {
    let now = Time.now();
    let appt : ApptTypes.Appointment = {
      id = nextId;
      patientId = input.patientId;
      staffId = input.staffId;
      serviceId = input.serviceId;
      scheduledDate = input.scheduledDate;
      scheduledStartTime = input.scheduledStartTime;
      scheduledEndTime = input.scheduledEndTime;
      status = #scheduled;
      notes = input.notes;
      createdAt = now;
      createdBy = caller;
      updatedAt = now;
    };
    appointments.add(appt);
    (appt, nextId + 1);
  };

  // Get appointment by id
  public func getAppointmentById(
    appointments : List.List<ApptTypes.Appointment>,
    id : Common.AppointmentId,
  ) : ?ApptTypes.Appointment {
    appointments.find(func(a) { a.id == id });
  };

  // List appointments by patient
  public func getPatientAppointments(
    appointments : List.List<ApptTypes.Appointment>,
    patientId : Common.PatientId,
  ) : [ApptTypes.Appointment] {
    appointments.filter(func(a) { a.patientId == patientId }).toArray();
  };

  // List appointments by staff/provider
  public func getStaffAppointments(
    appointments : List.List<ApptTypes.Appointment>,
    staffId : Common.StaffId,
  ) : [ApptTypes.Appointment] {
    appointments.filter(func(a) { a.staffId == staffId }).toArray();
  };

  // List appointments by exact date
  public func getAppointmentsByDate(
    appointments : List.List<ApptTypes.Appointment>,
    date : Text,
  ) : [ApptTypes.Appointment] {
    appointments.filter(func(a) { a.scheduledDate == date }).toArray();
  };

  // List appointments by date range (inclusive, ISO date strings)
  public func getAppointmentsByDateRange(
    appointments : List.List<ApptTypes.Appointment>,
    fromDate : Text,
    toDate : Text,
  ) : [ApptTypes.Appointment] {
    appointments.filter(func(a) {
      a.scheduledDate >= fromDate and a.scheduledDate <= toDate;
    }).toArray();
  };

  // Update appointment fields (reschedule, status change, notes)
  public func updateAppointment(
    appointments : List.List<ApptTypes.Appointment>,
    _caller : Common.UserId,
    input : ApptTypes.AppointmentUpdateInput,
  ) : ?ApptTypes.Appointment {
    var result : ?ApptTypes.Appointment = null;
    appointments.mapInPlace(func(a) {
      if (a.id == input.appointmentId) {
        let updated : ApptTypes.Appointment = {
          a with
          scheduledDate = switch (input.scheduledDate) { case (?d) d; case null a.scheduledDate };
          scheduledStartTime = switch (input.scheduledStartTime) { case (?t) t; case null a.scheduledStartTime };
          scheduledEndTime = switch (input.scheduledEndTime) { case (?t) t; case null a.scheduledEndTime };
          staffId = switch (input.staffId) { case (?s) s; case null a.staffId };
          serviceId = switch (input.serviceId) { case (?s) s; case null a.serviceId };
          status = switch (input.status) { case (?s) s; case null a.status };
          notes = switch (input.notes) { case (?n) n; case null a.notes };
          updatedAt = Time.now();
        };
        result := ?updated;
        updated;
      } else { a };
    });
    result;
  };

  // Cancel appointment (sets status to #cancelled)
  public func cancelAppointment(
    appointments : List.List<ApptTypes.Appointment>,
    id : Common.AppointmentId,
    _caller : Common.UserId,
  ) : Bool {
    var found = false;
    appointments.mapInPlace(func(a) {
      if (a.id == id and a.status == #scheduled) {
        found := true;
        { a with status = #cancelled; updatedAt = Time.now() };
      } else { a };
    });
    found;
  };

  // Helper: zero-pad single-digit numbers for time strings
  func padTwo(n : Nat) : Text {
    if (n < 10) { "0" # n.toText() } else { n.toText() };
  };

  // Generate available slots based on staff availability config
  public func getAvailableSlots(
    appointments : List.List<ApptTypes.Appointment>,
    availability : ?StaffTypes.ProviderAvailability,
    staffId : Common.StaffId,
    date : Text,
  ) : [ApptTypes.AvailableSlot] {
    switch (availability) {
      case null { [] };
      case (?avail) {
        // Check if date is blocked
        let isBlocked = avail.blockedDates.find(func(d) { d == date }) != null;
        if (isBlocked) { return [] };

        // Parse YYYY-MM-DD
        let parts = date.split(#char '-');
        let partsArr = parts.toArray();
        if (partsArr.size() != 3) { return [] };

        let yearOpt = Nat.fromText(partsArr[0]);
        let monthOpt = Nat.fromText(partsArr[1]);
        let dayOpt = Nat.fromText(partsArr[2]);

        switch (yearOpt, monthOpt, dayOpt) {
          case (?yr, ?mo, ?dy) {
            // Zeller's congruence to get day-of-week (0=Sunday)
            let m = if (mo < 3) { mo + 12 } else { mo };
            let y = if (mo < 3 and yr > 0) { yr - 1 } else { yr };
            let k = y % 100;
            let j = y / 100;
            let h = (dy + (13 * (m + 1)) / 5 + k + k / 4 + j / 4 + 5 * j) % 7;
            let dow = (h + 6) % 7; // convert Zeller (0=Sat) to 0=Sun

            // Find matching schedule entry for this day
            let scheduleOpt = avail.weeklySchedule.find(func(s) {
              s.dayOfWeek == dow and s.isAvailable;
            });

            switch (scheduleOpt) {
              case null { [] };
              case (?schedule) {
                let bookedSlots = appointments.filter(func(a) {
                  a.staffId == staffId and a.scheduledDate == date and
                  (a.status == #scheduled or a.status == #completed);
                });

                let durationMins = avail.appointmentDurationMinutes;
                if (durationMins == 0) { return [] };

                let startMinTotal = schedule.startHour * 60 + schedule.startMinute;
                let endMinTotal = schedule.endHour * 60 + schedule.endMinute;

                let breakStart = switch (avail.breakStartHour, avail.breakStartMinute) {
                  case (?bh, ?bm) { ?(bh * 60 + bm) };
                  case _ { null };
                };
                let breakEnd = switch (avail.breakEndHour, avail.breakEndMinute) {
                  case (?bh, ?bm) { ?(bh * 60 + bm) };
                  case _ { null };
                };

                let slots = List.empty<ApptTypes.AvailableSlot>();
                var current = startMinTotal;
                label slotLoop while (current + durationMins <= endMinTotal) {
                  let slotEnd = current + durationMins;

                  let inBreak = switch (breakStart, breakEnd) {
                    case (?bs, ?be) { current < be and slotEnd > bs };
                    case _ { false };
                  };

                  if (not inBreak) {
                    let startStr = padTwo(current / 60) # ":" # padTwo(current % 60);
                    let endStr = padTwo(slotEnd / 60) # ":" # padTwo(slotEnd % 60);

                    let isBooked = bookedSlots.any(func(a) {
                      a.scheduledStartTime == startStr;
                    });

                    if (not isBooked) {
                      slots.add({
                        date = date;
                        startTime = startStr;
                        endTime = endStr;
                        staffId = staffId;
                      });
                    };
                  };
                  current := slotEnd;
                };
                slots.toArray();
              };
            };
          };
          case _ { [] };
        };
      };
    };
  };

  // Get today's appointments for a staff member
  public func getTodaysAppointments(
    appointments : List.List<ApptTypes.Appointment>,
    today : Text,
  ) : [ApptTypes.Appointment] {
    appointments.filter(func(a) { a.scheduledDate == today }).toArray();
  };
};
