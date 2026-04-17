import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import BillingTypes "../types/billing";
import ApptTypes "../types/appointments";
import PatientTypes "../types/patients";
import BillingLib "../lib/billing";

mixin (
  accessControlState : AccessControl.AccessControlState,
  appointments : List.List<ApptTypes.Appointment>,
  patients : List.List<PatientTypes.PatientProfile>,
  principalPatientIndex : Map.Map<Common.UserId, Common.PatientId>,
  services : List.List<BillingTypes.ServiceCatalogItem>,
  invoices : List.List<BillingTypes.Invoice>,
  payments : List.List<BillingTypes.Payment>,
  nextServiceId : { var n : Nat },
  nextInvoiceId : { var n : Nat },
  nextPaymentId : { var n : Nat },
) {
  // --- Service Catalog ---

  public shared ({ caller }) func createService(input : BillingTypes.ServiceCatalogInput) : async BillingTypes.ServiceCatalogItem {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can manage service catalog");
    };
    let (item, newId) = BillingLib.createService(services, nextServiceId.n, input);
    nextServiceId.n := newId;
    item;
  };

  public shared ({ caller }) func updateService(serviceId : Common.ServiceId, input : BillingTypes.ServiceCatalogInput) : async ?BillingTypes.ServiceCatalogItem {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can manage service catalog");
    };
    BillingLib.updateService(services, serviceId, input);
  };

  public shared ({ caller }) func deleteService(serviceId : Common.ServiceId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can manage service catalog");
    };
    BillingLib.deleteService(services, serviceId);
  };

  public query ({ caller }) func listServices(includeInactive : Bool) : async [BillingTypes.ServiceCatalogItem] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    BillingLib.listServices(services, includeInactive);
  };

  public query ({ caller }) func getServiceById(serviceId : Common.ServiceId) : async ?BillingTypes.ServiceCatalogItem {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    BillingLib.getServiceById(services, serviceId);
  };

  // --- Invoices ---

  public shared ({ caller }) func createInvoice(input : BillingTypes.InvoiceInput) : async BillingTypes.Invoice {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let (invoice, newId) = BillingLib.createInvoice(invoices, services, appointments, nextInvoiceId.n, input);
    nextInvoiceId.n := newId;
    invoice;
  };

  public query ({ caller }) func getMyInvoices() : async [BillingTypes.Invoice] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    switch (principalPatientIndex.get(caller)) {
      case (?patientId) BillingLib.getPatientInvoices(invoices, patientId);
      case null [];
    };
  };

  public query ({ caller }) func getInvoiceById(invoiceId : Common.InvoiceId) : async ?BillingTypes.Invoice {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    BillingLib.getInvoiceById(invoices, invoiceId);
  };

  public query ({ caller }) func listInvoicesByStatus(status : BillingTypes.PaymentStatus) : async [BillingTypes.Invoice] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can list invoices by status");
    };
    BillingLib.listInvoicesByStatus(invoices, status);
  };

  // --- Payments ---

  public shared ({ caller }) func recordPayment(input : BillingTypes.PaymentInput) : async BillingTypes.Payment {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    // Resolve patient from caller
    let patientId = switch (principalPatientIndex.get(caller)) {
      case (?id) id;
      case null 0;
    };
    switch (BillingLib.recordPayment(invoices, payments, nextPaymentId.n, patientId, input)) {
      case (?(payment, newId)) {
        nextPaymentId.n := newId;
        payment;
      };
      case null Runtime.trap("Invoice not found");
    };
  };

  // --- Reports (admin only) ---

  public query ({ caller }) func getRevenueReport(fromDate : Text, toDate : Text) : async BillingTypes.RevenueReport {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view revenue reports");
    };
    BillingLib.generateRevenueReport(invoices, payments, fromDate, toDate);
  };

  public query ({ caller }) func getAppointmentMetrics(fromDate : Text, toDate : Text) : async { byStatus : [(Text, Nat)]; byDoctor : [(Common.StaffId, Nat)] } {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view appointment metrics");
    };
    let rangeAppts = appointments.filter(func(a) {
      a.scheduledDate >= fromDate and a.scheduledDate <= toDate;
    });

    // Count by status
    let statusMap = Map.empty<Text, Nat>();
    rangeAppts.forEach(func(a) {
      let key = switch (a.status) {
        case (#scheduled) "scheduled";
        case (#completed) "completed";
        case (#cancelled) "cancelled";
        case (#noShow) "noShow";
      };
      let existing = switch (statusMap.get(key)) {
        case (?v) v;
        case null 0;
      };
      statusMap.add(key, existing + 1);
    });

    // Count by doctor
    let doctorMap = Map.empty<Common.StaffId, Nat>();
    rangeAppts.forEach(func(a) {
      let existing = switch (doctorMap.get(a.staffId)) {
        case (?v) v;
        case null 0;
      };
      doctorMap.add(a.staffId, existing + 1);
    });

    BillingLib.getAppointmentMetrics(statusMap.toArray(), doctorMap.toArray());
  };
};
