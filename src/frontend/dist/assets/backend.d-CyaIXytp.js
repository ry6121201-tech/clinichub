var AppointmentStatus = /* @__PURE__ */ ((AppointmentStatus2) => {
  AppointmentStatus2["scheduled"] = "scheduled";
  AppointmentStatus2["noShow"] = "noShow";
  AppointmentStatus2["cancelled"] = "cancelled";
  AppointmentStatus2["completed"] = "completed";
  return AppointmentStatus2;
})(AppointmentStatus || {});
var PaymentStatus = /* @__PURE__ */ ((PaymentStatus2) => {
  PaymentStatus2["paid"] = "paid";
  PaymentStatus2["unpaid"] = "unpaid";
  PaymentStatus2["partial"] = "partial";
  return PaymentStatus2;
})(PaymentStatus || {});
var StaffRole = /* @__PURE__ */ ((StaffRole2) => {
  StaffRole2["admin"] = "admin";
  StaffRole2["doctor"] = "doctor";
  StaffRole2["receptionist"] = "receptionist";
  return StaffRole2;
})(StaffRole || {});
export {
  AppointmentStatus as A,
  PaymentStatus as P,
  StaffRole as S
};
