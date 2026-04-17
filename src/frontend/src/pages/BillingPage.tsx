import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import {
  useCreateInvoice,
  useListInvoices,
  useListPatients,
  useListServices,
  useMyInvoices,
} from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import type { Invoice } from "@/types";
import { PaymentStatus } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  AlertCircle,
  ChevronRight,
  CreditCard,
  DollarSign,
  Plus,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

function fmtDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const STATUS_STYLES: Record<string, string> = {
  [PaymentStatus.paid]: "bg-green-100 text-green-800 border-green-200",
  [PaymentStatus.unpaid]: "bg-red-100 text-red-800 border-red-200",
  [PaymentStatus.partial]: "bg-amber-100 text-amber-800 border-amber-200",
};

const STATUS_LABELS: Record<string, string> = {
  [PaymentStatus.paid]: "Paid",
  [PaymentStatus.unpaid]: "Unpaid",
  [PaymentStatus.partial]: "Partial",
};

// ─── Summary Metrics ──────────────────────────────────────────────────────────

function BillingSummary({ invoices }: { invoices: Invoice[] | undefined }) {
  if (!invoices) return null;

  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();

  const totalOutstanding = invoices
    .filter(
      (inv) =>
        inv.paymentStatus === PaymentStatus.unpaid ||
        inv.paymentStatus === PaymentStatus.partial,
    )
    .reduce((sum, inv) => sum + Number(inv.total) - Number(inv.amountPaid), 0);

  const thisMonthCollected = invoices
    .filter(
      (inv) =>
        inv.paymentStatus === PaymentStatus.paid &&
        Number(inv.updatedAt) / 1_000_000 >= monthStart,
    )
    .reduce((sum, inv) => sum + Number(inv.amountPaid), 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <Card className="border-border bg-card">
        <CardContent className="p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
            <AlertCircle className="w-5 h-5 text-accent" />
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Total Outstanding
            </p>
            <p className="text-2xl font-bold font-mono text-accent">
              ${(totalOutstanding / 100).toFixed(2)}
            </p>
          </div>
        </CardContent>
      </Card>
      <Card className="border-border bg-card">
        <CardContent className="p-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              This Month Collected
            </p>
            <p className="text-2xl font-bold font-mono text-primary">
              ${(thisMonthCollected / 100).toFixed(2)}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Invoice Table Row / Mobile Card ─────────────────────────────────────────

function InvoiceRow({
  invoice,
  idx,
  showPatient,
  onClick,
}: {
  invoice: Invoice;
  idx: number;
  showPatient: boolean;
  onClick: () => void;
}) {
  return (
    <>
      {/* Desktop row */}
      <tr
        className="hidden md:table-row hover:bg-muted/30 cursor-pointer transition-colors"
        onClick={onClick}
        onKeyDown={(e) => e.key === "Enter" && onClick()}
        tabIndex={0}
        data-ocid={`billing.item.${idx + 1}`}
      >
        <td className="px-4 py-3.5 font-medium text-foreground">
          #{invoice.id.toString()}
        </td>
        {showPatient && (
          <td className="px-4 py-3.5 text-muted-foreground">
            Patient #{invoice.patientId.toString()}
          </td>
        )}
        <td className="px-4 py-3.5 text-muted-foreground">
          {fmtDate(invoice.createdAt)}
        </td>
        <td className="px-4 py-3.5 text-muted-foreground">
          {invoice.lineItems.map((li) => li.serviceName).join(", ") || "—"}
        </td>
        <td className="px-4 py-3.5 text-right font-mono font-semibold text-foreground">
          {fmt(invoice.total)}
        </td>
        <td className="px-4 py-3.5">
          <Badge
            variant="outline"
            className={cn("text-xs", STATUS_STYLES[invoice.paymentStatus])}
          >
            {STATUS_LABELS[invoice.paymentStatus] ?? invoice.paymentStatus}
          </Badge>
        </td>
        <td className="px-4 py-3.5 text-right">
          <ChevronRight className="w-4 h-4 text-muted-foreground ml-auto" />
        </td>
      </tr>

      {/* Mobile card */}
      <button
        type="button"
        className="md:hidden w-full flex items-center justify-between py-3.5 hover:bg-muted/40 rounded-lg px-2 -mx-2 transition-colors text-left"
        onClick={onClick}
        data-ocid={`billing.item.${idx + 1}`}
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
            <CreditCard className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">
              Invoice #{invoice.id.toString()}
            </p>
            <p className="text-xs text-muted-foreground">
              {fmtDate(invoice.createdAt)} · {fmt(invoice.total)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Badge
            variant="outline"
            className={cn("text-xs", STATUS_STYLES[invoice.paymentStatus])}
          >
            {STATUS_LABELS[invoice.paymentStatus] ?? invoice.paymentStatus}
          </Badge>
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        </div>
      </button>
    </>
  );
}

// ─── Invoice List ─────────────────────────────────────────────────────────────

function InvoiceList({
  invoices,
  isLoading,
  showPatient,
  emptyLabel,
}: {
  invoices: Invoice[] | undefined;
  isLoading: boolean;
  showPatient: boolean;
  emptyLabel: string;
}) {
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="space-y-2 p-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <Skeleton key={n} className="h-14 rounded-lg" />
        ))}
      </div>
    );
  }

  if (!invoices || invoices.length === 0) {
    return (
      <div className="text-center py-14" data-ocid="billing.empty_state">
        <CreditCard className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
        <p className="font-medium text-foreground mb-1">No invoices found</p>
        <p className="text-sm text-muted-foreground">{emptyLabel}</p>
      </div>
    );
  }

  return (
    <div data-ocid="billing.list">
      {/* Desktop table */}
      <table className="w-full text-sm hidden md:table">
        <thead>
          <tr className="border-b border-border bg-muted/40">
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
              Invoice #
            </th>
            {showPatient && (
              <th className="text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
                Patient
              </th>
            )}
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
              Date
            </th>
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
              Services
            </th>
            <th className="text-right px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
              Amount
            </th>
            <th className="text-left px-4 py-3 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
              Status
            </th>
            <th className="w-8" />
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {invoices.map((invoice, idx) => (
            <InvoiceRow
              key={invoice.id.toString()}
              invoice={invoice}
              idx={idx}
              showPatient={showPatient}
              onClick={() =>
                navigate({
                  to: "/billing/$id",
                  params: { id: invoice.id.toString() },
                })
              }
            />
          ))}
        </tbody>
      </table>

      {/* Mobile list */}
      <div className="md:hidden divide-y divide-border px-2">
        {invoices.map((invoice, idx) => (
          <InvoiceRow
            key={invoice.id.toString()}
            invoice={invoice}
            idx={idx}
            showPatient={showPatient}
            onClick={() =>
              navigate({
                to: "/billing/$id",
                params: { id: invoice.id.toString() },
              })
            }
          />
        ))}
      </div>
    </div>
  );
}

// ─── Create Invoice Dialog ────────────────────────────────────────────────────

function CreateInvoiceDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { data: patients } = useListPatients();
  const { data: services } = useListServices(false);
  const createInvoice = useCreateInvoice();

  const [patientId, setPatientId] = useState("");
  const [appointmentId, setAppointmentId] = useState("");
  const [selectedServiceId, setSelectedServiceId] = useState("");
  const [notes, setNotes] = useState("");

  async function handleSubmit() {
    if (!patientId || !appointmentId || !selectedServiceId) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      await createInvoice.mutateAsync({
        appointmentId: BigInt(appointmentId),
        tax: BigInt(0),
        notes,
        lineItems: [
          { serviceId: BigInt(selectedServiceId), quantity: BigInt(1) },
        ],
      });
      toast.success("Invoice created successfully.");
      onClose();
    } catch {
      toast.error("Failed to create invoice. Please try again.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md" data-ocid="billing.create_dialog">
        <DialogHeader>
          <DialogTitle>Create Invoice</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="inv-patient">Patient *</Label>
            <Select value={patientId} onValueChange={setPatientId}>
              <SelectTrigger
                id="inv-patient"
                data-ocid="billing.patient_select"
              >
                <SelectValue placeholder="Select patient…" />
              </SelectTrigger>
              <SelectContent>
                {(patients ?? []).map((p) => (
                  <SelectItem key={p.id.toString()} value={p.id.toString()}>
                    {p.firstName} {p.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="inv-appt">Appointment ID *</Label>
            <Input
              id="inv-appt"
              type="number"
              min="1"
              value={appointmentId}
              onChange={(e) => setAppointmentId(e.target.value)}
              placeholder="e.g. 1"
              data-ocid="billing.appointment_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="inv-service">Service *</Label>
            <Select
              value={selectedServiceId}
              onValueChange={setSelectedServiceId}
            >
              <SelectTrigger
                id="inv-service"
                data-ocid="billing.service_select"
              >
                <SelectValue placeholder="Select service…" />
              </SelectTrigger>
              <SelectContent>
                {(services ?? []).map((s) => (
                  <SelectItem key={s.id.toString()} value={s.id.toString()}>
                    {s.name} — {fmt(s.price)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="inv-notes">Notes</Label>
            <Input
              id="inv-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional notes…"
              data-ocid="billing.notes_input"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            data-ocid="billing.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={createInvoice.isPending}
            data-ocid="billing.submit_button"
          >
            {createInvoice.isPending ? "Creating…" : "Create Invoice"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function BillingPage() {
  const { role } = useAuth();
  const isPatient = role === "patient";
  const isStaff = role === "admin" || role === "receptionist";

  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showCreate, setShowCreate] = useState(false);

  // For staff: fetch all invoices by status or all
  const { data: unpaidInvoices, isLoading: unpaidLoading } = useListInvoices(
    isPatient ? null : PaymentStatus.unpaid,
  );
  const { data: paidInvoices, isLoading: paidLoading } = useListInvoices(
    isPatient ? null : PaymentStatus.paid,
  );
  const { data: partialInvoices, isLoading: partialLoading } = useListInvoices(
    isPatient ? null : PaymentStatus.partial,
  );
  const { data: myInvoices, isLoading: myLoading } = useMyInvoices();

  const allStaffInvoices = [
    ...(unpaidInvoices ?? []),
    ...(paidInvoices ?? []),
    ...(partialInvoices ?? []),
  ];

  const allStaffLoading = unpaidLoading || paidLoading || partialLoading;

  const filteredStaffInvoices =
    statusFilter === "all"
      ? allStaffInvoices
      : allStaffInvoices.filter((inv) => inv.paymentStatus === statusFilter);

  return (
    <div className="p-5 md:p-7 space-y-5">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Billing
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {isPatient
              ? "Your invoices and payments"
              : "Manage clinic invoices"}
          </p>
        </div>
        {isStaff && (
          <Button
            type="button"
            className="gap-2 self-start sm:self-auto"
            onClick={() => setShowCreate(true)}
            data-ocid="billing.create_button"
          >
            <Plus className="w-4 h-4" />
            Create Invoice
          </Button>
        )}
      </div>

      {/* Summary Metrics — staff only */}
      {isStaff && !allStaffLoading && (
        <BillingSummary invoices={allStaffInvoices} />
      )}

      {/* Tabs */}
      {isPatient ? (
        /* Patient view */
        <Card className="border-border bg-card">
          <CardHeader className="pb-0">
            <CardTitle className="text-base flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-primary" />
              My Invoices
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-3">
            <InvoiceList
              invoices={myInvoices}
              isLoading={myLoading}
              showPatient={false}
              emptyLabel="No invoices for your account yet."
            />
          </CardContent>
        </Card>
      ) : (
        /* Admin / Receptionist view */
        <Tabs defaultValue="all" onValueChange={setStatusFilter}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <TabsList>
              <TabsTrigger value="all" data-ocid="billing.all_tab">
                All Invoices
              </TabsTrigger>
              <TabsTrigger
                value={PaymentStatus.unpaid}
                data-ocid="billing.unpaid_tab"
              >
                Unpaid
              </TabsTrigger>
              <TabsTrigger
                value={PaymentStatus.partial}
                data-ocid="billing.partial_tab"
              >
                Partial
              </TabsTrigger>
              <TabsTrigger
                value={PaymentStatus.paid}
                data-ocid="billing.paid_tab"
              >
                Paid
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value={statusFilter} className="mt-4">
            <Card className="border-border bg-card">
              <CardContent className="p-0 overflow-x-auto">
                <InvoiceList
                  invoices={filteredStaffInvoices}
                  isLoading={allStaffLoading}
                  showPatient
                  emptyLabel={
                    statusFilter === "all"
                      ? "No invoices yet."
                      : `No ${statusFilter} invoices.`
                  }
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}

      {/* Create Invoice Dialog */}
      {showCreate && (
        <CreateInvoiceDialog open onClose={() => setShowCreate(false)} />
      )}
    </div>
  );
}
