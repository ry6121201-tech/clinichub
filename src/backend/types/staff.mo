import Common "common";

module {
  public type StaffRole = {
    #admin;
    #doctor;
    #receptionist;
  };

  public type StaffProfile = {
    id : Common.StaffId;
    principal : Common.UserId;
    firstName : Text;
    lastName : Text;
    role : StaffRole;
    specialization : Text;
    phone : Text;
    email : Text;
    isActive : Bool;
    createdAt : Common.Timestamp;
  };

  public type WeeklyScheduleEntry = {
    dayOfWeek : Nat; // 0=Sunday, 1=Monday...6=Saturday
    startHour : Nat;
    startMinute : Nat;
    endHour : Nat;
    endMinute : Nat;
    isAvailable : Bool;
  };

  public type ProviderAvailability = {
    id : Common.AvailabilityId;
    staffId : Common.StaffId;
    weeklySchedule : [WeeklyScheduleEntry];
    appointmentDurationMinutes : Nat;
    breakStartHour : ?Nat;
    breakStartMinute : ?Nat;
    breakEndHour : ?Nat;
    breakEndMinute : ?Nat;
    blockedDates : [Text]; // ISO date strings YYYY-MM-DD
    updatedAt : Common.Timestamp;
  };

  public type StaffProfileInput = {
    firstName : Text;
    lastName : Text;
    role : StaffRole;
    specialization : Text;
    phone : Text;
    email : Text;
  };

  public type ProviderAvailabilityInput = {
    staffId : Common.StaffId;
    weeklySchedule : [WeeklyScheduleEntry];
    appointmentDurationMinutes : Nat;
    breakStartHour : ?Nat;
    breakStartMinute : ?Nat;
    breakEndHour : ?Nat;
    breakEndMinute : ?Nat;
    blockedDates : [Text];
  };
};
