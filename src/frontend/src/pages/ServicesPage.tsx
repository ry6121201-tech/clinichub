import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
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
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import {
  useCreateService,
  useDeleteService,
  useListServices,
  useUpdateService,
} from "@/hooks/use-backend";
import type { ServiceCatalogItem } from "@/types";
import { Clock, Pencil, Plus, Stethoscope, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type CategoryFilter = "all" | "consultation" | "procedure" | "lab";

const CATEGORY_LABELS: Record<string, string> = {
  consultation: "Consultation",
  procedure: "Procedure",
  lab: "Lab",
};

const CATEGORY_VARIANTS: Record<string, string> = {
  consultation: "bg-primary/10 text-primary border-primary/20",
  procedure: "bg-secondary/10 text-secondary border-secondary/20",
  lab: "bg-accent/10 text-accent border-accent/20",
};

function formatPrice(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

interface ServiceFormData {
  name: string;
  category: string;
  price: string;
  durationMinutes: string;
  description: string;
}

const EMPTY_FORM: ServiceFormData = {
  name: "",
  category: "consultation",
  price: "",
  durationMinutes: "",
  description: "",
};

function ServiceFormDialog({
  open,
  onClose,
  service,
}: {
  open: boolean;
  onClose: () => void;
  service?: ServiceCatalogItem;
}) {
  const createService = useCreateService();
  const updateService = useUpdateService();
  const [form, setForm] = useState<ServiceFormData>(() =>
    service
      ? {
          name: service.name,
          category: service.category,
          price: (Number(service.price) / 100).toFixed(2),
          durationMinutes: service.durationMinutes.toString(),
          description: service.description,
        }
      : EMPTY_FORM,
  );

  const set = (key: keyof ServiceFormData) => (val: string) =>
    setForm((f) => ({ ...f, [key]: val }));

  async function handleSubmit() {
    if (
      !form.name.trim() ||
      !form.category ||
      !form.price ||
      !form.durationMinutes
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }
    const input = {
      name: form.name.trim(),
      category: form.category,
      price: BigInt(Math.round(Number.parseFloat(form.price) * 100)),
      durationMinutes: BigInt(Number.parseInt(form.durationMinutes, 10)),
      description: form.description.trim(),
      isActive: true,
    };
    try {
      if (service) {
        await updateService.mutateAsync({ serviceId: service.id, input });
        toast.success("Service updated successfully.");
      } else {
        await createService.mutateAsync(input);
        toast.success("Service created successfully.");
      }
      onClose();
    } catch {
      toast.error("Failed to save service. Please try again.");
    }
  }

  const isPending = createService.isPending || updateService.isPending;

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md" data-ocid="services.dialog">
        <DialogHeader>
          <DialogTitle>
            {service ? "Edit Service" : "Add New Service"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="svc-name">Name *</Label>
            <Input
              id="svc-name"
              value={form.name}
              onChange={(e) => set("name")(e.target.value)}
              placeholder="e.g. General Consultation"
              data-ocid="services.name_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="svc-category">Category *</Label>
            <Select value={form.category} onValueChange={set("category")}>
              <SelectTrigger
                id="svc-category"
                data-ocid="services.category_select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="consultation">Consultation</SelectItem>
                <SelectItem value="procedure">Procedure</SelectItem>
                <SelectItem value="lab">Lab</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="svc-price">Price (USD) *</Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm select-none">
                  $
                </span>
                <Input
                  id="svc-price"
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => set("price")(e.target.value)}
                  className="pl-6"
                  placeholder="0.00"
                  data-ocid="services.price_input"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="svc-duration">Duration (min) *</Label>
              <Input
                id="svc-duration"
                type="number"
                min="1"
                value={form.durationMinutes}
                onChange={(e) => set("durationMinutes")(e.target.value)}
                placeholder="30"
                data-ocid="services.duration_input"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="svc-desc">Description</Label>
            <Textarea
              id="svc-desc"
              rows={3}
              value={form.description}
              onChange={(e) => set("description")(e.target.value)}
              placeholder="Brief description of the service…"
              data-ocid="services.description_textarea"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            data-ocid="services.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={isPending}
            data-ocid="services.submit_button"
          >
            {isPending ? "Saving…" : service ? "Save Changes" : "Add Service"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default function ServicesPage() {
  const { role } = useAuth();
  const isAdmin = role === "admin";
  const { data: services, isLoading } = useListServices(isAdmin);
  const deleteService = useDeleteService();

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [editService, setEditService] = useState<ServiceCatalogItem | null>(
    null,
  );
  const [deleteTarget, setDeleteTarget] = useState<ServiceCatalogItem | null>(
    null,
  );
  const [showAdd, setShowAdd] = useState(false);

  const filtered =
    categoryFilter === "all"
      ? (services ?? [])
      : (services ?? []).filter((s) => s.category === categoryFilter);

  async function handleDelete() {
    if (!deleteTarget) return;
    try {
      await deleteService.mutateAsync(deleteTarget.id);
      toast.success(`"${deleteTarget.name}" has been removed.`);
      setDeleteTarget(null);
    } catch {
      toast.error("Failed to delete service. Please try again.");
    }
  }

  return (
    <div className="p-5 md:p-7 space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Service Catalog
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {services?.length ?? 0} services available
          </p>
        </div>
        {isAdmin && (
          <Button
            type="button"
            className="gap-2 self-start sm:self-auto"
            onClick={() => setShowAdd(true)}
            data-ocid="services.add_button"
          >
            <Plus className="w-4 h-4" />
            Add Service
          </Button>
        )}
      </div>

      {/* Category Tabs */}
      <Tabs
        value={categoryFilter}
        onValueChange={(v) => setCategoryFilter(v as CategoryFilter)}
      >
        <TabsList>
          <TabsTrigger value="all" data-ocid="services.all_tab">
            All
          </TabsTrigger>
          <TabsTrigger
            value="consultation"
            data-ocid="services.consultation_tab"
          >
            Consultation
          </TabsTrigger>
          <TabsTrigger value="procedure" data-ocid="services.procedure_tab">
            Procedure
          </TabsTrigger>
          <TabsTrigger value="lab" data-ocid="services.lab_tab">
            Lab
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Content */}
      {isLoading ? (
        <div className="space-y-2">
          {[1, 2, 3, 4].map((n) => (
            <Skeleton key={n} className="h-16 rounded-lg" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="text-center py-16 rounded-xl border border-border bg-card"
          data-ocid="services.empty_state"
        >
          <Stethoscope className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="font-medium text-foreground mb-1">No services found</p>
          <p className="text-sm text-muted-foreground">
            {categoryFilter !== "all"
              ? "No services in this category yet"
              : "Add your first service to get started"}
          </p>
          {isAdmin && categoryFilter === "all" && (
            <Button
              type="button"
              className="mt-4 gap-2"
              onClick={() => setShowAdd(true)}
              data-ocid="services.empty_add_button"
            >
              <Plus className="w-4 h-4" />
              Add Service
            </Button>
          )}
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block">
            <Card className="border-border bg-card">
              <CardContent className="p-0">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/40">
                      <th className="text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
                        Service
                      </th>
                      <th className="text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
                        Category
                      </th>
                      <th className="text-right px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
                        Price
                      </th>
                      <th className="text-right px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
                        Duration
                      </th>
                      <th className="text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
                        Description
                      </th>
                      {isAdmin && (
                        <th className="text-right px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
                          Actions
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {filtered.map((service, idx) => (
                      <tr
                        key={service.id.toString()}
                        className="hover:bg-muted/30 transition-colors"
                        data-ocid={`services.item.${idx + 1}`}
                      >
                        <td className="px-4 py-3.5 font-medium text-foreground">
                          {service.name}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-sm text-xs font-medium border ${CATEGORY_VARIANTS[service.category] ?? "bg-muted/40 text-foreground border-border"}`}
                          >
                            {CATEGORY_LABELS[service.category] ??
                              service.category}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right font-mono font-semibold text-foreground">
                          {formatPrice(service.price)}
                        </td>
                        <td className="px-4 py-3.5 text-right text-muted-foreground">
                          {service.durationMinutes.toString()} min
                        </td>
                        <td className="px-4 py-3.5 text-muted-foreground max-w-[240px]">
                          <span className="line-clamp-1">
                            {service.description || "—"}
                          </span>
                        </td>
                        {isAdmin && (
                          <td className="px-4 py-3.5 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => setEditService(service)}
                                data-ocid={`services.edit_button.${idx + 1}`}
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </Button>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
                                onClick={() => setDeleteTarget(service)}
                                data-ocid={`services.delete_button.${idx + 1}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {filtered.map((service, idx) => (
              <Card
                key={service.id.toString()}
                className="border-border bg-card"
                data-ocid={`services.item.${idx + 1}`}
              >
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-foreground text-base">
                      {service.name}
                    </p>
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-sm text-xs font-medium border shrink-0 ${CATEGORY_VARIANTS[service.category] ?? "bg-muted/40 text-foreground border-border"}`}
                    >
                      {CATEGORY_LABELS[service.category] ?? service.category}
                    </span>
                  </div>
                  {service.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {service.description}
                    </p>
                  )}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="font-mono font-bold text-foreground">
                        {formatPrice(service.price)}
                      </span>
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="w-3.5 h-3.5" />
                        {service.durationMinutes.toString()} min
                      </span>
                    </div>
                    {isAdmin && (
                      <div className="flex items-center gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => setEditService(service)}
                          data-ocid={`services.edit_button.${idx + 1}`}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => setDeleteTarget(service)}
                          data-ocid={`services.delete_button.${idx + 1}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* Add / Edit Dialog */}
      {(showAdd || editService) && (
        <ServiceFormDialog
          open
          service={editService ?? undefined}
          onClose={() => {
            setShowAdd(false);
            setEditService(null);
          }}
        />
      )}

      {/* Delete Confirmation */}
      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
      >
        <AlertDialogContent data-ocid="services.delete_dialog">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Service</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <span className="font-semibold text-foreground">
                {deleteTarget?.name}
              </span>
              ? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => setDeleteTarget(null)}
              data-ocid="services.cancel_button"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={deleteService.isPending}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              data-ocid="services.confirm_button"
            >
              {deleteService.isPending ? "Deleting…" : "Delete Service"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
