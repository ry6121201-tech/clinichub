import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import {
  useDeactivateStaffMember,
  useGetProviderAvailability,
  useGetStaff,
  useSetProviderAvailability,
  useUpdateStaffMember,
} from "@/hooks/use-backend";
import type { StaffProfile } from "@/types";
import { StaffRole } from "@/types";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  Clock,
  Edit,
  Mail,
  Phone,
  Save,
  Shield,
  Stethoscope,
  User,
  UserX,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { WeeklyScheduleEntry } from "../backend.d";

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

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const HOURS = Array.from({ length: 24 }, (_, i) => i);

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

// ─── Edit Staff Dialog ─────────────────────────────────────────────────────────

type EditForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialization: string;
};

function EditStaffDialog({
  member,
  open,
  onClose,
}: {
  member: StaffProfile;
  open: boolean;
  onClose: () => void;
}) {
  const updateStaff = useUpdateStaffMember();
  const [form, setForm] = useState<EditForm>({
    firstName: member.firstName,
    lastName: member.lastName,
    email: member.email,
    phone: member.phone,
    specialization: member.specialization,
  });
  const set = <K extends keyof EditForm>(k: K, v: string) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateStaff.mutateAsync({
        staffId: member.id,
        input: {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          role: member.role,
          specialization: form.specialization,
        },
      });
      toast.success("Staff member updated successfully");
      onClose();
    } catch {
      toast.error("Failed to update staff member");
    }
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md" data-ocid="staff_detail.edit_dialog">
        <DialogHeader>
          <DialogTitle className="font-display">Edit Staff Member</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="ef-first">First Name</Label>
              <Input
                id="ef-first"
                value={form.firstName}
                onChange={(e) => set("firstName", e.target.value)}
                data-ocid="staff_detail.edit_first_name_input"
                required
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ef-last">Last Name</Label>
              <Input
                id="ef-last"
                value={form.lastName}
                onChange={(e) => set("lastName", e.target.value)}
                data-ocid="staff_detail.edit_last_name_input"
                required
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ef-email">Email</Label>
            <Input
              id="ef-email"
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              data-ocid="staff_detail.edit_email_input"
              required
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ef-phone">Phone</Label>
            <Input
              id="ef-phone"
              value={form.phone}
              onChange={(e) => set("phone", e.target.value)}
              data-ocid="staff_detail.edit_phone_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="ef-spec">Specialization</Label>
            <Input
              id="ef-spec"
              value={form.specialization}
              onChange={(e) => set("specialization", e.target.value)}
              data-ocid="staff_detail.edit_specialization_input"
            />
          </div>
          <div className="rounded-md bg-muted/50 p-3 text-xs text-muted-foreground border border-border">
            <Shield className="w-3.5 h-3.5 inline mr-1" />
            Role cannot be changed after creation
          </div>
          <div className="flex gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              data-ocid="staff_detail.edit_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={updateStaff.isPending}
              data-ocid="staff_detail.edit_save_button"
            >
              <Save className="w-4 h-4 mr-1.5" />
              {updateStaff.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Availability Tab ──────────────────────────────────────────────────────────

function AvailabilityTab({ staffId }: { staffId: bigint }) {
  const { data: availability, isLoading } = useGetProviderAvailability(staffId);
  const setAvailability = useSetProviderAvailability();

  const [schedule, setSchedule] = useState<WeeklyScheduleEntry[]>(
    DAYS.map((_, i) => ({
      dayOfWeek: BigInt(i),
      isAvailable: i < 5,
      startHour: BigInt(9),
      startMinute: BigInt(0),
      endHour: BigInt(17),
      endMinute: BigInt(0),
    })),
  );
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (
      availability?.weeklySchedule &&
      availability.weeklySchedule.length > 0
    ) {
      const merged = DAYS.map((_, i) => {
        const existing = availability.weeklySchedule.find(
          (e) => Number(e.dayOfWeek) === i,
        );
        return (
          existing ?? {
            dayOfWeek: BigInt(i),
            isAvailable: false,
            startHour: BigInt(9),
            startMinute: BigInt(0),
            endHour: BigInt(17),
            endMinute: BigInt(0),
          }
        );
      });
      setSchedule(merged);
    }
  }, [availability]);

  const updateDay = (dayIdx: number, updates: Partial<WeeklyScheduleEntry>) => {
    setSchedule((prev) =>
      prev.map((d, i) => (i === dayIdx ? { ...d, ...updates } : d)),
    );
  };

  const handleSave = async () => {
    try {
      await setAvailability.mutateAsync({
        staffId,
        weeklySchedule: schedule,
        blockedDates: availability?.blockedDates ?? [],
        appointmentDurationMinutes:
          availability?.appointmentDurationMinutes ?? BigInt(30),
      });
      toast.success("Availability saved");
      setEditing(false);
    } catch {
      toast.error("Failed to save availability");
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-5 space-y-3">
          {[1, 2, 3, 4, 5].map((n) => (
            <Skeleton key={n} className="h-12 rounded-lg" />
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <CardTitle className="text-sm flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          Weekly Schedule
        </CardTitle>
        {editing ? (
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setEditing(false)}
              data-ocid="staff_detail.availability_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleSave}
              disabled={setAvailability.isPending}
              data-ocid="staff_detail.availability_save_button"
            >
              <Save className="w-3.5 h-3.5 mr-1" />
              {setAvailability.isPending ? "Saving..." : "Save"}
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setEditing(true)}
            data-ocid="staff_detail.availability_edit_button"
          >
            <Edit className="w-3.5 h-3.5 mr-1" />
            Edit
          </Button>
        )}
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <div className="space-y-2">
          {schedule.map((day, i) => (
            <div
              key={DAYS[i]}
              className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${
                day.isAvailable
                  ? "border-border bg-card"
                  : "border-border bg-muted/30 opacity-60"
              }`}
              data-ocid={`staff_detail.availability.${i + 1}`}
            >
              <div className="w-24 shrink-0">
                <p className="text-sm font-medium text-foreground">{DAYS[i]}</p>
              </div>
              <Switch
                checked={day.isAvailable}
                disabled={!editing}
                onCheckedChange={(checked) =>
                  updateDay(i, { isAvailable: checked })
                }
                data-ocid={`staff_detail.availability_toggle.${i + 1}`}
              />
              {day.isAvailable ? (
                <div className="flex items-center gap-2 flex-1">
                  <Clock className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  {editing ? (
                    <>
                      <Select
                        value={String(day.startHour)}
                        onValueChange={(v) =>
                          updateDay(i, { startHour: BigInt(v) })
                        }
                      >
                        <SelectTrigger
                          className="h-7 w-20 text-xs"
                          data-ocid={`staff_detail.start_hour.${i + 1}`}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {HOURS.map((h) => (
                            <SelectItem key={h} value={String(h)}>
                              {String(h).padStart(2, "0")}:00
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <span className="text-muted-foreground text-xs">to</span>
                      <Select
                        value={String(day.endHour)}
                        onValueChange={(v) =>
                          updateDay(i, { endHour: BigInt(v) })
                        }
                      >
                        <SelectTrigger
                          className="h-7 w-20 text-xs"
                          data-ocid={`staff_detail.end_hour.${i + 1}`}
                        >
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {HOURS.map((h) => (
                            <SelectItem key={h} value={String(h)}>
                              {String(h).padStart(2, "0")}:00
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </>
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      {String(Number(day.startHour)).padStart(2, "0")}:00 –{" "}
                      {String(Number(day.endHour)).padStart(2, "0")}:00
                    </span>
                  )}
                </div>
              ) : (
                <p className="text-xs text-muted-foreground flex-1">
                  Not available
                </p>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Profile Tab ───────────────────────────────────────────────────────────────

function ProfileTab({ member }: { member: StaffProfile }) {
  const hireDate = new Date(
    Number(member.createdAt) / 1_000_000,
  ).toLocaleDateString();
  return (
    <div className="space-y-4">
      {/* Contact */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            Contact Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <p className="data-label">Email</p>
              <p className="text-sm text-foreground mt-0.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                {member.email}
              </p>
            </div>
            <div>
              <p className="data-label">Phone</p>
              <p className="text-sm text-foreground mt-0.5 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                {member.phone || "—"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Professional */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-primary" />
            Professional Information
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {member.specialization && (
              <div>
                <p className="data-label">Specialization</p>
                <p className="text-sm text-foreground mt-0.5 flex items-center gap-1.5">
                  <Stethoscope className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  {member.specialization}
                </p>
              </div>
            )}
            <div>
              <p className="data-label">Hire Date</p>
              <p className="text-sm text-foreground mt-0.5">{hireDate}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Role & Permissions */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            Role &amp; Permissions
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 pt-0 space-y-2">
          <div className="flex items-center gap-3">
            <RoleBadge role={member.role} />
            <span className="text-sm text-muted-foreground">
              {member.role === StaffRole.admin
                ? "Full system access — can manage staff, patients, billing"
                : member.role === StaffRole.doctor
                  ? "Can view patients, manage appointments, write medical records"
                  : "Can manage appointments and patient registration"}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function StaffDetailPage() {
  const { id } = useParams({ from: "/protected/staff/$id" });
  const navigate = useNavigate();
  const { role: currentUserRole } = useAuth();
  const staffId = BigInt(id);
  const { data: member, isLoading } = useGetStaff(staffId);
  const deactivateMutation = useDeactivateStaffMember();
  const [editOpen, setEditOpen] = useState(false);
  const isAdmin = currentUserRole === "admin";

  const handleDeactivate = async () => {
    try {
      await deactivateMutation.mutateAsync(staffId);
      toast.success(
        member?.isActive
          ? "Staff member deactivated"
          : "Staff member activated",
      );
    } catch {
      toast.error("Operation failed");
    }
  };

  return (
    <div className="p-5 md:p-7 space-y-5">
      {/* Back nav */}
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => navigate({ to: "/staff" })}
          data-ocid="staff_detail.back_button"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <h1 className="font-display text-xl font-bold text-foreground">
          Staff Profile
        </h1>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-64 rounded-xl" />
        </div>
      ) : !member ? (
        <Card>
          <CardContent
            className="p-6 text-center text-muted-foreground"
            data-ocid="staff_detail.error_state"
          >
            Staff member not found
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Header card */}
          <Card className="border-border bg-card">
            <CardContent className="p-5">
              <div className="flex items-start gap-4 flex-wrap">
                <Avatar className="w-16 h-16 border-2 border-border shrink-0">
                  <AvatarFallback
                    className={`text-lg font-bold ${ROLE_CFG[member.role]?.avatarCls ?? "bg-muted text-muted-foreground"}`}
                  >
                    {member.firstName[0]}
                    {member.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div>
                      <h2 className="font-display text-xl font-bold text-foreground">
                        {member.firstName} {member.lastName}
                      </h2>
                      {member.specialization && (
                        <p className="text-sm text-muted-foreground mt-0.5 flex items-center gap-1">
                          <Stethoscope className="w-3.5 h-3.5" />
                          {member.specialization}
                        </p>
                      )}
                      <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <RoleBadge role={member.role} />
                        <Badge
                          variant="outline"
                          className={
                            member.isActive
                              ? "bg-green-50 text-green-700 border-green-200 text-xs"
                              : "bg-muted text-muted-foreground text-xs"
                          }
                        >
                          {member.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                    </div>
                    {isAdmin && (
                      <div className="flex items-center gap-2 flex-wrap">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setEditOpen(true)}
                          data-ocid="staff_detail.edit_button"
                        >
                          <Edit className="w-3.5 h-3.5 mr-1.5" />
                          Edit
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button
                              type="button"
                              variant={
                                member.isActive ? "destructive" : "outline"
                              }
                              size="sm"
                              data-ocid="staff_detail.deactivate_button"
                            >
                              <UserX className="w-3.5 h-3.5 mr-1.5" />
                              {member.isActive ? "Deactivate" : "Reactivate"}
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent data-ocid="staff_detail.deactivate_dialog">
                            <AlertDialogHeader>
                              <AlertDialogTitle>
                                {member.isActive ? "Deactivate" : "Reactivate"}{" "}
                                Staff Member?
                              </AlertDialogTitle>
                              <AlertDialogDescription>
                                {member.isActive
                                  ? `${member.firstName} ${member.lastName} will lose access to the system. You can reactivate them later.`
                                  : `${member.firstName} ${member.lastName} will regain access to the system.`}
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel data-ocid="staff_detail.deactivate_cancel_button">
                                Cancel
                              </AlertDialogCancel>
                              <AlertDialogAction
                                onClick={handleDeactivate}
                                className={
                                  member.isActive
                                    ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    : ""
                                }
                                data-ocid="staff_detail.deactivate_confirm_button"
                              >
                                {deactivateMutation.isPending
                                  ? "Processing..."
                                  : "Confirm"}
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs defaultValue="profile" data-ocid="staff_detail.tabs">
            <TabsList>
              <TabsTrigger value="profile" data-ocid="staff_detail.profile_tab">
                <User className="w-4 h-4 mr-1.5" />
                Profile
              </TabsTrigger>
              {member.role === StaffRole.doctor && (
                <TabsTrigger
                  value="availability"
                  data-ocid="staff_detail.availability_tab"
                >
                  <Calendar className="w-4 h-4 mr-1.5" />
                  Availability
                </TabsTrigger>
              )}
            </TabsList>

            <TabsContent value="profile" className="mt-4">
              <ProfileTab member={member} />
            </TabsContent>

            {member.role === StaffRole.doctor && (
              <TabsContent value="availability" className="mt-4">
                <AvailabilityTab staffId={member.id} />
              </TabsContent>
            )}
          </Tabs>

          {editOpen && (
            <EditStaffDialog
              member={member}
              open={editOpen}
              onClose={() => setEditOpen(false)}
            />
          )}
        </>
      )}
    </div>
  );
}
