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
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { useGetInvoice, useRecordPayment } from "@/hooks/use-backend";
import { cn } from "@/lib/utils";
import { PaymentStatus } from "@/types";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  CreditCard,
  Download,
  Receipt,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function fmt(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

function fmtDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function fmtDateShort(ts: bigint): string {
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

// ─── Record Payment Dialog ────────────────────────────────────────────────────

function RecordPaymentDialog({
  invoiceId,
  remaining,
  onClose,
}: {
  invoiceId: bigint;
  remaining: number;
  onClose: () => void;
}) {
  const recordPayment = useRecordPayment();
  const [amount, setAmount] = useState((remaining / 100).toFixed(2));
  const [method, setMethod] = useState("cash");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  async function handleSubmit() {
    const parsed = Number.parseFloat(amount);
    if (!amount || Number.isNaN(parsed) || parsed <= 0) {
      toast.error("Enter a valid payment amount.");
      return;
    }
    try {
      await recordPayment.mutateAsync({
        invoiceId,
        amount: BigInt(Math.round(parsed * 100)),
        method,
        notes: date,
      });
      toast.success("Payment recorded successfully.");
      onClose();
    } catch {
      toast.error("Failed to record payment. Please try again.");
    }
  }

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent
        className="max-w-sm"
        data-ocid="invoice_detail.payment_dialog"
      >
        <DialogHeader>
          <DialogTitle>Record Payment</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="pay-amount">Amount *</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm select-none">
                $
              </span>
              <Input
                id="pay-amount"
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="pl-6"
                data-ocid="invoice_detail.payment_amount_input"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pay-method">Payment Method *</Label>
            <Select value={method} onValueChange={setMethod}>
              <SelectTrigger
                id="pay-method"
                data-ocid="invoice_detail.payment_method_select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="cash">Cash</SelectItem>
                <SelectItem value="card">Card</SelectItem>
                <SelectItem value="insurance">Insurance</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="pay-date">Date *</Label>
            <Input
              id="pay-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              data-ocid="invoice_detail.payment_date_input"
            />
          </div>
        </div>
        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            data-ocid="invoice_detail.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleSubmit}
            disabled={recordPayment.isPending}
            data-ocid="invoice_detail.submit_button"
          >
            {recordPayment.isPending ? "Processing…" : "Record Payment"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function InvoiceDetailPage() {
  const { id } = useParams({ from: "/protected/billing/$id" });
  const navigate = useNavigate();
  const { role } = useAuth();
  const isStaff =
    role === "admin" || role === "receptionist" || role === "doctor";

  const invoiceId = BigInt(id);
  const { data: invoice, isLoading } = useGetInvoice(invoiceId);
  const [showPayment, setShowPayment] = useState(false);

  const remaining = invoice
    ? Number(invoice.total) - Number(invoice.amountPaid)
    : 0;

  // Derive mock payment history from amountPaid (real data would come from a separate query)
  const hasPaidAmount = invoice && Number(invoice.amountPaid) > 0;

  return (
    <div className="p-5 md:p-7 space-y-5 max-w-3xl mx-auto">
      {/* Back nav */}
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => navigate({ to: "/billing" })}
          data-ocid="invoice_detail.back_button"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="font-display text-xl font-bold text-foreground">
            Invoice Details
          </h1>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          <Skeleton className="h-24 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
        </div>
      ) : !invoice ? (
        <Card>
          <CardContent
            className="p-10 text-center text-muted-foreground"
            data-ocid="invoice_detail.error_state"
          >
            <Receipt className="w-12 h-12 mx-auto mb-3 text-muted-foreground/30" />
            <p className="font-medium text-foreground mb-1">
              Invoice not found
            </p>
            <p className="text-sm">
              This invoice may have been deleted or doesn't exist.
            </p>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Invoice Header Card */}
          <Card className="border-border bg-card">
            <CardContent className="p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Receipt className="w-5 h-5 text-primary" />
                    <h2 className="font-display text-xl font-bold text-foreground">
                      Invoice #{invoice.id.toString()}
                    </h2>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" />
                    {fmtDate(invoice.createdAt)}
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-sm px-3 py-1 self-start",
                    STATUS_STYLES[invoice.paymentStatus],
                  )}
                >
                  {STATUS_LABELS[invoice.paymentStatus] ??
                    invoice.paymentStatus}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Patient & Appointment Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="border-border bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2 text-muted-foreground font-semibold uppercase tracking-wide">
                  <User className="w-4 h-4" />
                  Patient
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="font-medium text-foreground">
                  Patient #{invoice.patientId.toString()}
                </p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  ID: {invoice.patientId.toString()}
                </p>
              </CardContent>
            </Card>
            <Card className="border-border bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2 text-muted-foreground font-semibold uppercase tracking-wide">
                  <CreditCard className="w-4 h-4" />
                  Appointment
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="font-medium text-foreground">
                  Appointment #{invoice.appointmentId.toString()}
                </p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Staff #{invoice.staffId.toString()}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Line Items */}
          <Card className="border-border bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold text-foreground">
                Line Items
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="text-left px-4 py-2.5 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
                      Service
                    </th>
                    <th className="text-right px-4 py-2.5 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
                      Qty
                    </th>
                    <th className="text-right px-4 py-2.5 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
                      Unit Price
                    </th>
                    <th className="text-right px-4 py-2.5 font-semibold text-muted-foreground uppercase text-xs tracking-wide">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {invoice.lineItems.map((item, idx) => (
                    <tr key={`${item.serviceId.toString()}-${idx}`}>
                      <td className="px-4 py-3 text-foreground font-medium">
                        {item.serviceName}
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground">
                        {item.quantity.toString()}
                      </td>
                      <td className="px-4 py-3 text-right text-muted-foreground font-mono">
                        {fmt(item.unitPrice)}
                      </td>
                      <td className="px-4 py-3 text-right text-foreground font-mono font-semibold">
                        {fmt(item.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Totals */}
              <div className="px-4 py-4 space-y-1.5 bg-muted/30 border-t border-border">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="font-mono">{fmt(invoice.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Tax (10%)</span>
                  <span className="font-mono">{fmt(invoice.tax)}</span>
                </div>
                <Separator className="my-1.5" />
                <div className="flex justify-between text-base font-bold text-foreground">
                  <span>Total</span>
                  <span className="font-mono">{fmt(invoice.total)}</span>
                </div>
                {hasPaidAmount && (
                  <div className="flex justify-between text-sm text-green-700 dark:text-green-400">
                    <span>Amount Paid</span>
                    <span className="font-mono">{fmt(invoice.amountPaid)}</span>
                  </div>
                )}
                {invoice.paymentStatus !== PaymentStatus.paid &&
                  remaining > 0 && (
                    <div className="flex justify-between text-sm font-semibold text-accent">
                      <span>Balance Due</span>
                      <span className="font-mono">
                        ${(remaining / 100).toFixed(2)}
                      </span>
                    </div>
                  )}
              </div>
            </CardContent>
          </Card>

          {/* Payment History */}
          {hasPaidAmount && (
            <Card className="border-border bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-foreground">
                  Payment History
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="divide-y divide-border">
                  <div className="flex items-center justify-between py-3 text-sm">
                    <div>
                      <p className="font-medium text-foreground">
                        Payment recorded
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {fmtDateShort(invoice.updatedAt)}
                      </p>
                    </div>
                    <span className="font-mono font-semibold text-green-700 dark:text-green-400">
                      {fmt(invoice.amountPaid)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Notes */}
          {invoice.notes && (
            <Card className="border-border bg-card">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                  Notes
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-foreground">{invoice.notes}</p>
              </CardContent>
            </Card>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            {isStaff && invoice.paymentStatus !== PaymentStatus.paid && (
              <Button
                type="button"
                className="gap-2"
                onClick={() => setShowPayment(true)}
                data-ocid="invoice_detail.record_payment_button"
              >
                <CreditCard className="w-4 h-4" />
                Record Payment
              </Button>
            )}
            <Button
              type="button"
              variant="outline"
              className="gap-2"
              onClick={() =>
                toast.info(
                  "PDF download is not yet available. Check back soon.",
                )
              }
              data-ocid="invoice_detail.download_button"
            >
              <Download className="w-4 h-4" />
              Download Invoice
            </Button>
          </div>
        </>
      )}

      {/* Record Payment Dialog */}
      {showPayment && invoice && (
        <RecordPaymentDialog
          invoiceId={invoice.id}
          remaining={remaining}
          onClose={() => setShowPayment(false)}
        />
      )}
    </div>
  );
}
