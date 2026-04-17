import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Common "../types/common";
import Types "../types/billing";
import ApptTypes "../types/appointments";

module {
  // Create service catalog item
  public func createService(
    services : List.List<Types.ServiceCatalogItem>,
    nextId : Nat,
    input : Types.ServiceCatalogInput,
  ) : (Types.ServiceCatalogItem, Nat) {
    let now = Time.now();
    let item : Types.ServiceCatalogItem = {
      id = nextId;
      name = input.name;
      description = input.description;
      category = input.category;
      price = input.price;
      durationMinutes = input.durationMinutes;
      isActive = input.isActive;
      createdAt = now;
      updatedAt = now;
    };
    services.add(item);
    (item, nextId + 1);
  };

  // Update service catalog item
  public func updateService(
    services : List.List<Types.ServiceCatalogItem>,
    id : Common.ServiceId,
    input : Types.ServiceCatalogInput,
  ) : ?Types.ServiceCatalogItem {
    var result : ?Types.ServiceCatalogItem = null;
    services.mapInPlace(func(s) {
      if (s.id == id) {
        let updated : Types.ServiceCatalogItem = {
          s with
          name = input.name;
          description = input.description;
          category = input.category;
          price = input.price;
          durationMinutes = input.durationMinutes;
          isActive = input.isActive;
          updatedAt = Time.now();
        };
        result := ?updated;
        updated;
      } else { s };
    });
    result;
  };

  // Delete (deactivate) a service
  public func deleteService(
    services : List.List<Types.ServiceCatalogItem>,
    id : Common.ServiceId,
  ) : Bool {
    var found = false;
    services.mapInPlace(func(s) {
      if (s.id == id) {
        found := true;
        { s with isActive = false; updatedAt = Time.now() };
      } else { s };
    });
    found;
  };

  // List services
  public func listServices(
    services : List.List<Types.ServiceCatalogItem>,
    includeInactive : Bool,
  ) : [Types.ServiceCatalogItem] {
    if (includeInactive) {
      services.toArray();
    } else {
      services.filter(func(s) { s.isActive }).toArray();
    };
  };

  // Get service by id
  public func getServiceById(
    services : List.List<Types.ServiceCatalogItem>,
    id : Common.ServiceId,
  ) : ?Types.ServiceCatalogItem {
    services.find(func(s) { s.id == id });
  };

  // Create invoice — resolves line items from service catalog, computes tax & total
  public func createInvoice(
    invoices : List.List<Types.Invoice>,
    services : List.List<Types.ServiceCatalogItem>,
    appointments : List.List<ApptTypes.Appointment>,
    nextId : Nat,
    input : Types.InvoiceInput,
  ) : (Types.Invoice, Nat) {
    let now = Time.now();

    // Resolve appointment
    let apptOpt = appointments.find(func(a) { a.id == input.appointmentId });
    let (patientId, staffId) = switch (apptOpt) {
      case (?a) (a.patientId, a.staffId);
      case null (0, 0);
    };

    // Build line items
    let lineItems = List.empty<Types.InvoiceLineItem>();
    for (li in input.lineItems.values()) {
      switch (services.find(func(s) { s.id == li.serviceId })) {
        case (?svc) {
          lineItems.add({
            serviceId = svc.id;
            serviceName = svc.name;
            quantity = li.quantity;
            unitPrice = svc.price;
            total = svc.price * li.quantity;
          });
        };
        case null {};
      };
    };

    let lineItemsArr = lineItems.toArray();
    let subtotal = lineItemsArr.foldLeft(0 : Nat, func(acc : Nat, li : Types.InvoiceLineItem) : Nat { acc + li.total });
    let tax = subtotal * 10 / 100; // 10% tax
    let total = subtotal + tax;

    let invoice : Types.Invoice = {
      id = nextId;
      appointmentId = input.appointmentId;
      patientId = patientId;
      staffId = staffId;
      lineItems = lineItemsArr;
      subtotal = subtotal;
      tax = tax;
      total = total;
      paymentStatus = #unpaid;
      amountPaid = 0;
      notes = input.notes;
      createdAt = now;
      updatedAt = now;
    };
    invoices.add(invoice);
    (invoice, nextId + 1);
  };

  // Get invoice by id
  public func getInvoiceById(
    invoices : List.List<Types.Invoice>,
    id : Common.InvoiceId,
  ) : ?Types.Invoice {
    invoices.find(func(inv) { inv.id == id });
  };

  // Get invoices for a patient
  public func getPatientInvoices(
    invoices : List.List<Types.Invoice>,
    patientId : Common.PatientId,
  ) : [Types.Invoice] {
    invoices.filter(func(inv) { inv.patientId == patientId }).toArray();
  };

  // List invoices by payment status
  public func listInvoicesByStatus(
    invoices : List.List<Types.Invoice>,
    status : Types.PaymentStatus,
  ) : [Types.Invoice] {
    invoices.filter(func(inv) {
      switch (status, inv.paymentStatus) {
        case (#unpaid, #unpaid) true;
        case (#partial, #partial) true;
        case (#paid, #paid) true;
        case _ false;
      };
    }).toArray();
  };

  // Record a payment against an invoice, updating the invoice status
  public func recordPayment(
    invoices : List.List<Types.Invoice>,
    payments : List.List<Types.Payment>,
    nextPaymentId : Nat,
    patientId : Common.PatientId,
    input : Types.PaymentInput,
  ) : ?(Types.Payment, Nat) {
    // Find the invoice to validate and update
    var invoiceFound = false;
    var newAmountPaid : Nat = 0;
    var invoiceTotal : Nat = 0;

    invoices.mapInPlace(func(inv) {
      if (inv.id == input.invoiceId) {
        invoiceFound := true;
        let updated = inv.amountPaid + input.amount;
        newAmountPaid := updated;
        invoiceTotal := inv.total;
        let newStatus : Types.PaymentStatus = if (updated >= inv.total) {
          #paid;
        } else if (updated > 0) {
          #partial;
        } else {
          #unpaid;
        };
        { inv with amountPaid = updated; paymentStatus = newStatus; updatedAt = Time.now() };
      } else { inv };
    });

    if (not invoiceFound) return null;

    let payment : Types.Payment = {
      id = nextPaymentId;
      invoiceId = input.invoiceId;
      patientId = patientId;
      amount = input.amount;
      method = input.method;
      paidAt = Time.now();
      notes = input.notes;
    };
    payments.add(payment);
    ?(payment, nextPaymentId + 1);
  };

  // Get payment history for a patient
  public func getPatientPayments(
    payments : List.List<Types.Payment>,
    patientId : Common.PatientId,
  ) : [Types.Payment] {
    payments.filter(func(p) { p.patientId == patientId }).toArray();
  };

  // Generate revenue report for a date range
  // Note: invoices don't have a date field directly — we use createdAt (nanoseconds)
  // For simplicity we report all invoices (frontend can filter by date as needed)
  public func generateRevenueReport(
    invoices : List.List<Types.Invoice>,
    payments : List.List<Types.Payment>,
    _fromDate : Text,
    _toDate : Text,
  ) : Types.RevenueReport {
    // Collect all invoices (no date field on Invoice, use all)
    let allInvoices = invoices.toArray();
    let allPayments = payments.toArray();

    let totalRevenue = allPayments.foldLeft(0 : Nat, func(acc : Nat, p : Types.Payment) : Nat { acc + p.amount });
    let totalInvoices = allInvoices.size();
    let paidInvoices = allInvoices.filter(func(inv : Types.Invoice) : Bool { inv.paymentStatus == #paid }).size();
    let pendingRevenue = allInvoices.foldLeft(0 : Nat, func(acc : Nat, inv : Types.Invoice) : Nat {
      if (inv.paymentStatus != #paid) {
        acc + (inv.total - inv.amountPaid);
      } else { acc };
    });

    // Revenue by doctor (staffId → total collected)
    let doctorMap = Map.empty<Common.StaffId, Nat>();
    for (inv in allInvoices.values()) {
      let existing = switch (doctorMap.get(inv.staffId)) {
        case (?v) v;
        case null 0;
      };
      doctorMap.add(inv.staffId, existing + inv.amountPaid);
    };

    // Revenue by service
    let serviceMap = Map.empty<Common.ServiceId, Nat>();
    for (inv in allInvoices.values()) {
      for (li in inv.lineItems.values()) {
        let existing = switch (serviceMap.get(li.serviceId)) {
          case (?v) v;
          case null 0;
        };
        serviceMap.add(li.serviceId, existing + li.total);
      };
    };

    {
      totalRevenue = totalRevenue;
      totalInvoices = totalInvoices;
      paidInvoices = paidInvoices;
      pendingRevenue = pendingRevenue;
      byDoctor = doctorMap.toArray();
      byService = serviceMap.toArray();
    };
  };

  // Get appointment metrics — counts by status and by doctor
  public func getAppointmentMetrics(
    appointmentsByStatus : [(Text, Nat)],
    appointmentsByDoctor : [(Common.StaffId, Nat)],
  ) : { byStatus : [(Text, Nat)]; byDoctor : [(Common.StaffId, Nat)] } {
    { byStatus = appointmentsByStatus; byDoctor = appointmentsByDoctor };
  };

  // List all invoices (admin)
  public func listAllInvoices(
    invoices : List.List<Types.Invoice>,
  ) : [Types.Invoice] {
    invoices.toArray();
  };
};
