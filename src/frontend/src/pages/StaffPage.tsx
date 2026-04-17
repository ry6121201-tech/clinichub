import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import { useCreateStaffMember, useListStaff } from "@/hooks/use-backend";
import type { StaffProfile } from "@/types";
import { StaffRole } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  ChevronRight,
  Mail,
  Phone,
  Plus,
  Stethoscope,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Role badge ────────────────────────────────────────────────────────────────

const ROLE_CFG: Record<
  StaffRole,
  { label: string; cls: string; avatarCls: string }
> = {
  [StaffRole.doctor]: {
    label: "Doctor",
    cls: "bg-primary/10 text-primary border-primary/20",
    avatarCls: "bg-primary/10 text-primary",
  },
  [StaffRole.receptionist]: {
    label: "Receptionist",
    cls: "bg-secondary/10 text-secondary border-secondary/20",
    avatarCls: "bg-secondary/10 text-secondary",
  },
  [StaffRole.admin]: {
    label: "Admin",
    cls: "bg-accent/10 text-accent border-accent/20",
    avatarCls: "bg-accent/10 text-accent",
  },
};

function RoleBadge({ role }: { role: StaffRole }) {
  const cfg = ROLE_CFG[role] ?? {
    label: role,
    cls: "bg-muted text-muted-foreground",
  };
  return (
    <Badge variant="outline" className={`text-xs font-medium ${cfg.cls}`}>
      {cfg.label}
    </Badge>
  );
}

function StatusBadge({ isActive }: { isActive: boolean }) {
  return (
    <Badge
      variant="outline"
      className={
        isActive
          ? "bg-primary/10 text-primary border-primary/20 text-xs"
          : "bg-muted text-muted-foreground border-border text-xs"
      }
    >
      {isActive ? "Active" : "Inactive"}
    </Badge>
  );
}

// ─── Staff Card ────────────────────────────────────────────────────────────────

function StaffCard({
  member,
  index,
  onClick,
}: { member: StaffProfile; index: number; onClick: () => void }) {
  const initials =
    `${member.firstName[0] ?? ""}${member.lastName[0] ?? ""}`.toUpperCase();
  const cfg = ROLE_CFG[member.role];

  return (
    <button
      type="button"
      className="card-clinical p-4 text-left w-full group"
      onClick={onClick}
      data-ocid={`staff.item.${index}`}
    >
      <div className="flex items-start gap-3">
        <Avatar className="w-12 h-12 border-2 border-border shrink-0">
          <AvatarFallback
            className={`text-sm font-bold ${cfg?.avatarCls ?? "bg-muted text-muted-foreground"}`}
          >
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className="font-display font-semibold text-foreground text-sm truncate">
              {member.firstName} {member.lastName}
            </p>
            <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5 group-hover:text-primary transition-colors" />
          </div>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <RoleBadge role={member.role} />
            <StatusBadge isActive={member.isActive} />
          </div>
          {member.specialization && (
            <p className="text-xs text-muted-foreground mt-1.5 flex items-center gap-1">
              <Stethoscope className="w-3 h-3 shrink-0" />
              <span className="truncate">{member.specialization}</span>
            </p>
          )}
          <div className="mt-1.5 space-y-0.5">
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Mail className="w-3 h-3 shrink-0" />
              <span className="truncate">{member.email}</span>
            </p>
            {member.phone && (
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <Phone className="w-3 h-3 shrink-0" />
                {member.phone}
              </p>
            )}
          </div>
        </div>
      </div>
    </button>
  );
}

// ─── Add Staff Dialog ──────────────────────────────────────────────────────────

type AddForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: StaffRole;
  specialization: string;
};

const EMPTY_FORM: AddForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  role: StaffRole.doctor,
  specialization: "",
};

function AddStaffDialog({
  open,
  onClose,
}: { open: boolean; onClose: () => void }) {
  const createStaff = useCreateStaffMember();
  const [form, setForm] = useState<AddForm>(EMPTY_FORM);
  const set = <K extends keyof AddForm>(k: K, v: AddForm[K]) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email) {
      toast.error("First name, last name, and email are required");
      return;
    }
    if (form.role === StaffRole.doctor && !form.specialization) {
      toast.error("Specialization is required for doctors");
      return;
    }
    try {
      const { Principal } = await import("@icp-sdk/core/principal");
      await createStaff.mutateAsync({
        input: {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          role: form.role,
          specialization: form.specialization,
        },
        principal: Principal.anonymous(),
      });
      toast.success("Staff member added successfully");
      setForm(EMPTY_FORM);
      onClose();
    } catch {
      toast.error("Failed to add staff member");
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md" data-ocid="staff.add_dialog">
        <DialogHeader>
          <DialogTitle className="font-display">Add Staff Member</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="sf-first">First Name</Label>
              <Input
                id="sf-first"
                placeholder="Jane"
                value={form.firstName}
                onChange={(e) => set("firstName", e.target.value)}
                data-ocid="staff.first_name_input"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="sf-last">Last Name</Label>
              <Input
                id="sf-last"
                placeholder="Smith"
                value={form.lastName}
                onChange={(e) => set("lastName", e.target.value)}
                data-ocid="staff.last_name_input"
                required
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="sf-email">Email</Label>
            <Input
              id="sf-email"
              type="email"
              placeholder="jane.smith@clinic.com"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              data-ocid="staff.email_input"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="sf-phone">Phone</Label>
            <Input
              id="sf-phone"
              placeholder="+1 (555) 000-0000"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              data-ocid="staff.phone_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="sf-role">Role</Label>
            <Select
              value={form.role}
              onValueChange={(v) => set("role", v as StaffRole)}
            >
              <SelectTrigger id="sf-role" data-ocid="staff.role_select">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={StaffRole.doctor}>Doctor</SelectItem>
                <SelectItem value={StaffRole.receptionist}>
                  Receptionist
                </SelectItem>
                <SelectItem value={StaffRole.admin}>Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="sf-spec">
              Specialization
              {form.role === StaffRole.doctor && (
                <span className="text-destructive ml-1">*</span>
              )}
            </Label>
            <Input
              id="sf-spec"
              placeholder="e.g. Cardiology, General Practice"
              value={form.specialization}
              onChange={(e) => set("specialization", e.target.value)}
              data-ocid="staff.specialization_input"
            />
          </div>
          <div className="flex gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              data-ocid="staff.add_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={createStaff.isPending}
              data-ocid="staff.add_submit_button"
            >
              {createStaff.isPending ? "Adding..." : "Add Member"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

type FilterTab = "all" | "doctors" | "receptionists" | "admins";

export default function StaffPage() {
  const { role } = useAuth();
  const navigate = useNavigate();
  const { data: staff, isLoading } = useListStaff();
  const [filter, setFilter] = useState<FilterTab>("all");
  const [addOpen, setAddOpen] = useState(false);
  const isAdmin = role === "admin";

  const filtered = (staff ?? []).filter((m) => {
    if (filter === "doctors") return m.role === StaffRole.doctor;
    if (filter === "receptionists") return m.role === StaffRole.receptionist;
    if (filter === "admins") return m.role === StaffRole.admin;
    return true;
  });

  return (
    <div className="p-5 md:p-7 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <h1 className="font-display text-2xl font-bold text-foreground">
            Staff Directory
          </h1>
          {staff && staff.length > 0 && (
            <Badge
              variant="secondary"
              className="text-xs"
              data-ocid="staff.count_badge"
            >
              {staff.length}
            </Badge>
          )}
        </div>
        {isAdmin && (
          <Button
            onClick={() => setAddOpen(true)}
            className="gap-2"
            data-ocid="staff.add_staff_button"
          >
            <Plus className="w-4 h-4" />
            Add Staff Member
          </Button>
        )}
      </div>

      {/* Filter Tabs */}
      <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterTab)}>
        <TabsList>
          <TabsTrigger value="all" data-ocid="staff.filter.all_tab">
            All
          </TabsTrigger>
          <TabsTrigger value="doctors" data-ocid="staff.filter.doctors_tab">
            Doctors
          </TabsTrigger>
          <TabsTrigger
            value="receptionists"
            data-ocid="staff.filter.receptionists_tab"
          >
            Receptionists
          </TabsTrigger>
          <TabsTrigger value="admins" data-ocid="staff.filter.admins_tab">
            Admins
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <Skeleton key={n} className="h-36 rounded-lg" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <Card>
          <CardContent
            className="p-10 flex flex-col items-center text-center"
            data-ocid="staff.empty_state"
          >
            <Users className="w-12 h-12 text-muted-foreground/30 mb-3" />
            <p className="font-medium text-foreground mb-1">
              No staff members found
            </p>
            <p className="text-sm text-muted-foreground">
              {filter === "all"
                ? "Add a staff member to get started"
                : `No ${filter} in the system yet`}
            </p>
            {isAdmin && filter === "all" && (
              <Button
                size="sm"
                className="mt-4 gap-2"
                onClick={() => setAddOpen(true)}
                data-ocid="staff.empty_add_button"
              >
                <Plus className="w-4 h-4" />
                Add Staff Member
              </Button>
            )}
          </CardContent>
        </Card>
      ) : (
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
          data-ocid="staff.list"
        >
          {filtered.map((member, idx) => (
            <StaffCard
              key={member.id.toString()}
              member={member}
              index={idx + 1}
              onClick={() =>
                navigate({
                  to: "/staff/$id",
                  params: { id: member.id.toString() },
                })
              }
            />
          ))}
        </div>
      )}

      <AddStaffDialog open={addOpen} onClose={() => setAddOpen(false)} />
    </div>
  );
}
