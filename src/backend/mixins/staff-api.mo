import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import StaffTypes "../types/staff";
import StaffLib "../lib/staff";

mixin (
  accessControlState : AccessControl.AccessControlState,
  staffList : List.List<StaffTypes.StaffProfile>,
  principalStaffIndex : Map.Map<Common.UserId, Common.StaffId>,
  providerAvailabilities : Map.Map<Common.StaffId, StaffTypes.ProviderAvailability>,
  nextStaffId : { var n : Nat },
  nextAvailabilityId : { var n : Nat },
) {

  // --- Staff Directory ---

  public shared ({ caller }) func createStaffMember(input : StaffTypes.StaffProfileInput, principal : Principal) : async StaffTypes.StaffProfile {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create staff members");
    };
    let (profile, newId) = StaffLib.createStaff(
      staffList,
      principalStaffIndex,
      nextStaffId.n,
      principal,
      input,
    );
    nextStaffId.n := newId;
    profile;
  };

  public query ({ caller }) func getMyStaffProfile() : async ?StaffTypes.StaffProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    StaffLib.getStaffByPrincipal(staffList, principalStaffIndex, caller);
  };

  public query ({ caller }) func getStaffById(staffId : Common.StaffId) : async ?StaffTypes.StaffProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      switch (principalStaffIndex.get(caller)) {
        case (?ownId) {
          if (ownId != staffId) {
            Runtime.trap("Unauthorized: Can only view your own staff profile");
          };
        };
        case null {
          Runtime.trap("Unauthorized: Not a registered staff member");
        };
      };
    };
    StaffLib.getStaffById(staffList, staffId);
  };

  public query ({ caller }) func listStaff() : async [StaffTypes.StaffProfile] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    StaffLib.listStaff(staffList);
  };

  public shared ({ caller }) func updateStaffMember(staffId : Common.StaffId, input : StaffTypes.StaffProfileInput) : async ?StaffTypes.StaffProfile {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      switch (principalStaffIndex.get(caller)) {
        case (?ownId) {
          if (ownId != staffId) {
            Runtime.trap("Unauthorized: Can only update your own staff profile");
          };
        };
        case null {
          Runtime.trap("Unauthorized: Not a registered staff member");
        };
      };
    };
    StaffLib.updateStaff(staffList, staffId, input);
  };

  public shared ({ caller }) func deactivateStaffMember(staffId : Common.StaffId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can deactivate staff members");
    };
    StaffLib.deactivateStaff(staffList, staffId);
  };

  // --- Provider Availability ---

  public shared ({ caller }) func setProviderAvailability(input : StaffTypes.ProviderAvailabilityInput) : async StaffTypes.ProviderAvailability {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      switch (principalStaffIndex.get(caller)) {
        case (?ownId) {
          if (ownId != input.staffId) {
            Runtime.trap("Unauthorized: Can only set your own availability");
          };
        };
        case null {
          Runtime.trap("Unauthorized: Not a registered staff member");
        };
      };
    };
    let (availability, newId) = StaffLib.setProviderAvailability(
      providerAvailabilities,
      nextAvailabilityId.n,
      input,
    );
    nextAvailabilityId.n := newId;
    availability;
  };

  public query ({ caller }) func getProviderAvailability(staffId : Common.StaffId) : async ?StaffTypes.ProviderAvailability {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    StaffLib.getProviderAvailability(providerAvailabilities, staffId);
  };

  public query ({ caller }) func listProviders() : async [StaffTypes.StaffProfile] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    StaffLib.listProviders(staffList);
  };
};
