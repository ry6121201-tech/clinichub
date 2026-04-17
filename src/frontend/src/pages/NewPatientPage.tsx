import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRegisterPatient } from "@/hooks/use-backend";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ShieldAlert, UserPlus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  insuranceProvider: string;
  insuranceNumber: string;
  emergencyContact: { name: string; phone: string; relationship: string };
}

const INITIAL: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  insuranceProvider: "",
  insuranceNumber: "",
  emergencyContact: { name: "", phone: "", relationship: "" },
};

export default function NewPatientPage() {
  const navigate = useNavigate();
  const registerMutation = useRegisterPatient();
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<
    Partial<Record<keyof FormState | "phone", string>>
  >({});

  const set = (key: keyof FormState, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const setEC = (key: keyof FormState["emergencyContact"], value: string) =>
    setForm((f) => ({
      ...f,
      emergencyContact: { ...f.emergencyContact, [key]: value },
    }));

  function validate(): boolean {
    const newErrors: typeof errors = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name is required";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!form.phone.trim()) newErrors.phone = "Phone is required";
    else if (!/^\+?[\d\s\-()]{7,20}$/.test(form.phone))
      newErrors.phone = "Invalid phone format";
    if (!form.dateOfBirth) newErrors.dateOfBirth = "Date of birth is required";
    else if (new Date(form.dateOfBirth) >= new Date())
      newErrors.dateOfBirth = "Date of birth cannot be in the future";
    if (!form.gender) newErrors.gender = "Gender is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const result = await registerMutation.mutateAsync({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        phone: form.phone,
        dateOfBirth: form.dateOfBirth,
        gender: form.gender,
        address: form.address,
        emergencyContact: form.emergencyContact,
      });
      toast.success(
        `${form.firstName} ${form.lastName} registered successfully`,
      );
      navigate({ to: "/patients/$id", params: { id: result.id.toString() } });
    } catch {
      toast.error("Failed to register patient. Please try again.");
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="p-5 md:p-7 space-y-5 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => navigate({ to: "/patients" })}
          aria-label="Go back"
          data-ocid="new_patient.back_button"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="font-display text-xl font-bold text-foreground">
            Register New Patient
          </h1>
          <p className="text-sm text-muted-foreground">
            Fill in the patient's personal and contact details
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Personal Information */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-primary" />
              Personal Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="firstName">
                  First Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="firstName"
                  value={form.firstName}
                  onChange={(e) => set("firstName", e.target.value)}
                  placeholder="Jane"
                  aria-invalid={!!errors.firstName}
                  data-ocid="new_patient.first_name_input"
                />
                {errors.firstName && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="new_patient.first_name_field_error"
                  >
                    {errors.firstName}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="lastName">
                  Last Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="lastName"
                  value={form.lastName}
                  onChange={(e) => set("lastName", e.target.value)}
                  placeholder="Smith"
                  aria-invalid={!!errors.lastName}
                  data-ocid="new_patient.last_name_input"
                />
                {errors.lastName && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="new_patient.last_name_field_error"
                  >
                    {errors.lastName}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="dob">
                  Date of Birth <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="dob"
                  type="date"
                  max={today}
                  value={form.dateOfBirth}
                  onChange={(e) => set("dateOfBirth", e.target.value)}
                  aria-invalid={!!errors.dateOfBirth}
                  data-ocid="new_patient.dob_input"
                />
                {errors.dateOfBirth && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="new_patient.dob_field_error"
                  >
                    {errors.dateOfBirth}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="gender">
                  Gender <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={form.gender}
                  onValueChange={(v) => set("gender", v)}
                >
                  <SelectTrigger
                    id="gender"
                    aria-invalid={!!errors.gender}
                    data-ocid="new_patient.gender_select"
                  >
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                {errors.gender && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="new_patient.gender_field_error"
                  >
                    {errors.gender}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold text-foreground">
              Contact Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="phone">
                  Phone <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="+1 (555) 000-0000"
                  aria-invalid={!!errors.phone}
                  data-ocid="new_patient.phone_input"
                />
                {errors.phone && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="new_patient.phone_field_error"
                  >
                    {errors.phone}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email">
                  Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="jane.smith@email.com"
                  aria-invalid={!!errors.email}
                  data-ocid="new_patient.email_input"
                />
                {errors.email && (
                  <p
                    className="text-xs text-destructive"
                    data-ocid="new_patient.email_field_error"
                  >
                    {errors.email}
                  </p>
                )}
              </div>
              <div className="col-span-full space-y-1.5">
                <Label htmlFor="address">Address</Label>
                <Input
                  id="address"
                  value={form.address}
                  onChange={(e) => set("address", e.target.value)}
                  placeholder="123 Main St, City, State 00000"
                  data-ocid="new_patient.address_input"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Insurance */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold text-foreground">
              Insurance Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                <Input
                  id="insuranceProvider"
                  value={form.insuranceProvider}
                  onChange={(e) => set("insuranceProvider", e.target.value)}
                  placeholder="Blue Cross Blue Shield"
                  data-ocid="new_patient.insurance_provider_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="insuranceNumber">Insurance Number</Label>
                <Input
                  id="insuranceNumber"
                  value={form.insuranceNumber}
                  onChange={(e) => set("insuranceNumber", e.target.value)}
                  placeholder="INS-0000000"
                  data-ocid="new_patient.insurance_number_input"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contact */}
        <Card className="border-border bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-accent" />
              Emergency Contact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="ecName">Contact Name</Label>
                <Input
                  id="ecName"
                  value={form.emergencyContact.name}
                  onChange={(e) => setEC("name", e.target.value)}
                  placeholder="John Smith"
                  data-ocid="new_patient.emergency_name_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ecPhone">Contact Phone</Label>
                <Input
                  id="ecPhone"
                  type="tel"
                  value={form.emergencyContact.phone}
                  onChange={(e) => setEC("phone", e.target.value)}
                  placeholder="+1 (555) 000-0001"
                  data-ocid="new_patient.emergency_phone_input"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="ecRelationship">Relationship</Label>
                <Input
                  id="ecRelationship"
                  value={form.emergencyContact.relationship}
                  onChange={(e) => setEC("relationship", e.target.value)}
                  placeholder="Spouse, Parent, Sibling…"
                  data-ocid="new_patient.emergency_relationship_input"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex gap-3 pt-2 pb-6">
          <Button
            type="submit"
            disabled={registerMutation.isPending}
            className="gap-2"
            data-ocid="new_patient.submit_button"
          >
            <UserPlus className="w-4 h-4" />
            {registerMutation.isPending ? "Registering…" : "Register Patient"}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate({ to: "/patients" })}
            data-ocid="new_patient.cancel_button"
          >
            Cancel
          </Button>
        </div>
      </form>
    </div>
  );
}
