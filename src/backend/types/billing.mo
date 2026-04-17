import Common "common";

module {
  public type PaymentStatus = {
    #unpaid;
    #partial;
    #paid;
  };

  public type ServiceCatalogItem = {
    id : Common.ServiceId;
    name : Text;
    description : Text;
    category : Text;
    price : Nat; // in cents
    durationMinutes : Nat;
    isActive : Bool;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type InvoiceLineItem = {
    serviceId : Common.ServiceId;
    serviceName : Text;
    quantity : Nat;
    unitPrice : Nat;
    total : Nat;
  };

  public type Invoice = {
    id : Common.InvoiceId;
    appointmentId : Common.AppointmentId;
    patientId : Common.PatientId;
    staffId : Common.StaffId;
    lineItems : [InvoiceLineItem];
    subtotal : Nat;
    tax : Nat;
    total : Nat;
    paymentStatus : PaymentStatus;
    amountPaid : Nat;
    notes : Text;
    createdAt : Common.Timestamp;
    updatedAt : Common.Timestamp;
  };

  public type Payment = {
    id : Nat;
    invoiceId : Common.InvoiceId;
    patientId : Common.PatientId;
    amount : Nat;
    method : Text;
    paidAt : Common.Timestamp;
    notes : Text;
  };

  public type ServiceCatalogInput = {
    name : Text;
    description : Text;
    category : Text;
    price : Nat;
    durationMinutes : Nat;
    isActive : Bool;
  };

  public type InvoiceInput = {
    appointmentId : Common.AppointmentId;
    lineItems : [InvoiceLineItemInput];
    tax : Nat;
    notes : Text;
  };

  public type InvoiceLineItemInput = {
    serviceId : Common.ServiceId;
    quantity : Nat;
  };

  public type PaymentInput = {
    invoiceId : Common.InvoiceId;
    amount : Nat;
    method : Text;
    notes : Text;
  };

  public type RevenueReport = {
    totalRevenue : Nat;
    totalInvoices : Nat;
    paidInvoices : Nat;
    pendingRevenue : Nat;
    byDoctor : [(Common.StaffId, Nat)];
    byService : [(Common.ServiceId, Nat)];
  };
};
