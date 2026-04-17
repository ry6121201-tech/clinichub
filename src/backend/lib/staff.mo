import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import Types "../types/staff";

module {
  // Create a new staff member
  public func createStaff(
    staffList : List.List<Types.StaffProfile>,
    principalIndex : Map.Map<Common.UserId, Common.StaffId>,
    nextId : Nat,
    principal : Common.UserId,
    input : Types.StaffProfileInput,
  ) : (Types.StaffProfile, Nat) {
    let profile : Types.StaffProfile = {
      id = nextId;
      principal = principal;
      firstName = input.firstName;
      lastName = input.lastName;
      role = input.role;
      specialization = input.specialization;
      phone = input.phone;
      email = input.email;
      isActive = true;
      createdAt = Time.now();
    };
    staffList.add(profile);
    principalIndex.add(principal, nextId);
    (profile, nextId + 1);
  };

  // Get staff by principal
  public func getStaffByPrincipal(
    staffList : List.List<Types.StaffProfile>,
    principalIndex : Map.Map<Common.UserId, Common.StaffId>,
    principal : Common.UserId,
  ) : ?Types.StaffProfile {
    switch (principalIndex.get(principal)) {
      case (?id) {
        staffList.find(func(s) { s.id == id });
      };
      case null null;
    };
  };

  // Get staff by id
  public func getStaffById(
    staffList : List.List<Types.StaffProfile>,
    id : Common.StaffId,
  ) : ?Types.StaffProfile {
    staffList.find(func(s) { s.id == id });
  };

  // List all staff members
  public func listStaff(
    staffList : List.List<Types.StaffProfile>,
  ) : [Types.StaffProfile] {
    staffList.toArray();
  };

  // Update staff profile
  public func updateStaff(
    staffList : List.List<Types.StaffProfile>,
    id : Common.StaffId,
    input : Types.StaffProfileInput,
  ) : ?Types.StaffProfile {
    var updated : ?Types.StaffProfile = null;
    staffList.mapInPlace(func(s) {
      if (s.id == id) {
        let newProfile : Types.StaffProfile = {
          s with
          firstName = input.firstName;
          lastName = input.lastName;
          role = input.role;
          specialization = input.specialization;
          phone = input.phone;
          email = input.email;
        };
        updated := ?newProfile;
        newProfile;
      } else { s };
    });
    updated;
  };

  // Deactivate staff member
  public func deactivateStaff(
    staffList : List.List<Types.StaffProfile>,
    id : Common.StaffId,
  ) : Bool {
    var found = false;
    staffList.mapInPlace(func(s) {
      if (s.id == id) {
        found := true;
        { s with isActive = false };
      } else { s };
    });
    found;
  };

  // Set provider availability (upsert)
  public func setProviderAvailability(
    availabilities : Map.Map<Common.StaffId, Types.ProviderAvailability>,
    nextId : Nat,
    input : Types.ProviderAvailabilityInput,
  ) : (Types.ProviderAvailability, Nat) {
    let existing = availabilities.get(input.staffId);
    let avId = switch (existing) {
      case (?av) av.id;
      case null nextId;
    };
    let newNextId = switch (existing) {
      case (?_) nextId;
      case null nextId + 1;
    };
    let availability : Types.ProviderAvailability = {
      id = avId;
      staffId = input.staffId;
      weeklySchedule = input.weeklySchedule;
      appointmentDurationMinutes = input.appointmentDurationMinutes;
      breakStartHour = input.breakStartHour;
      breakStartMinute = input.breakStartMinute;
      breakEndHour = input.breakEndHour;
      breakEndMinute = input.breakEndMinute;
      blockedDates = input.blockedDates;
      updatedAt = Time.now();
    };
    availabilities.add(input.staffId, availability);
    (availability, newNextId);
  };

  // Get provider availability
  public func getProviderAvailability(
    availabilities : Map.Map<Common.StaffId, Types.ProviderAvailability>,
    staffId : Common.StaffId,
  ) : ?Types.ProviderAvailability {
    availabilities.get(staffId);
  };

  // List all providers (doctors only)
  public func listProviders(
    staffList : List.List<Types.StaffProfile>,
  ) : [Types.StaffProfile] {
    staffList.filter(func(s) {
      switch (s.role) {
        case (#doctor) true;
        case (_) false;
      };
    }).toArray();
  };
};
