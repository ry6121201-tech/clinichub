import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import {
  useAppointmentMetrics,
  useListProviders,
  useListServices,
  useRevenueReport,
} from "@/hooks/use-backend";
import type { AppointmentMetrics, RevenueReport, StaffProfile } from "@/types";
import { format } from "date-fns";
import {
  AlertCircle,
  BarChart3,
  CalendarIcon,
  Download,
  Filter,
  Lock,
  TrendingUp,
} from "lucide-react";
import { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type DatePreset = "this-week" | "this-month" | "last-month" | "custom";

// ─── Date range helpers ───────────────────────────────────────────────────────

function getPresetDates(preset: DatePreset): { from: string; to: string } {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  const fmt = (d: Date) =>
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  if (preset === "this-week") {
    const from = new Date(now);
    from.setDate(now.getDate() - 6);
    return { from: fmt(from), to: fmt(now) };
  }
  if (preset === "this-month") {
    const from = new Date(now.getFullYear(), now.getMonth(), 1);
    const to = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return { from: fmt(from), to: fmt(to) };
  }
  if (preset === "last-month") {
    const from = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const to = new Date(now.getFullYear(), now.getMonth(), 0);
    return { from: fmt(from), to: fmt(to) };
  }
  return { from: fmt(now), to: fmt(now) };
}

// ─── Currency formatter ───────────────────────────────────────────────────────

function fmtCurrency(cents: bigint): string {
  const dollars = Number(cents) / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(dollars);
}

// ─── CSV export helpers ───────────────────────────────────────────────────────

function downloadCsv(filename: string, rows: string[][]): void {
  const content = rows
    .map((r) => r.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function exportAppointmentsCsv(
  metrics: AppointmentMetrics,
  providers: StaffProfile[],
) {
  const providerMap = new Map(providers.map((p) => [p.id, p]));
  const rows: string[][] = [["Doctor", "Total", "Utilization %"]];
  const total = metrics.byStatus.reduce((a, [, n]) => a + n, 0n);
  for (const [doctorId, docTotal] of metrics.byDoctor) {
    const doc = providerMap.get(doctorId);
    const name = doc
      ? `${doc.firstName} ${doc.lastName}`
      : `Doctor ${doctorId}`;
    const util = total > 0n ? `${Number((docTotal * 100n) / total)}%` : "0%";
    rows.push([name, String(docTotal), util]);
  }
  downloadCsv("appointments-report.csv", rows);
}

function exportRevenueCsv(report: RevenueReport, providers: StaffProfile[]) {
  const providerMap = new Map(providers.map((p) => [p.id, p]));
  const rows: string[][] = [["Doctor", "Revenue"]];
  for (const [doctorId, rev] of report.byDoctor) {
    const doc = providerMap.get(doctorId);
    const name = doc
      ? `${doc.firstName} ${doc.lastName}`
      : `Doctor ${doctorId}`;
    rows.push([name, fmtCurrency(rev)]);
  }
  downloadCsv("revenue-report.csv", rows);
}

// ─── Metric card ─────────────────────────────────────────────────────────────

interface MetricCardProps {
  label: string;
  value: string;
  sub?: string;
  accent?: "teal" | "green" | "red" | "amber";
}

function MetricCard({ label, value, sub, accent = "teal" }: MetricCardProps) {
  const accentMap: Record<string, string> = {
    teal: "border-l-primary",
    green: "border-l-secondary",
    red: "border-l-destructive",
    amber: "border-l-accent",
  };
  return (
    <Card className={`card-clinical border-l-4 ${accentMap[accent]}`}>
      <CardContent className="pt-5 pb-4">
        <p className="text-sm text-muted-foreground font-medium">{label}</p>
        <p className="text-2xl font-bold text-foreground mt-1 tabular-nums">
          {value}
        </p>
        {sub && <p className="text-xs text-muted-foreground mt-1">{sub}</p>}
      </CardContent>
    </Card>
  );
}

// ─── Skeleton row ─────────────────────────────────────────────────────────────

function SkeletonRow({ cols }: { cols: number }) {
  return (
    <tr>
      {Array.from({ length: cols }, (_, i) => i).map((colIdx) => (
        <td key={colIdx} className="px-4 py-3">
          <Skeleton className="h-4 w-full" />
        </td>
      ))}
    </tr>
  );
}

// ─── Status bar (CSS-only, no chart library) ──────────────────────────────────

interface StatusBarProps {
  label: string;
  value: bigint;
  total: bigint;
  colorClass: string;
}

function StatusBar({ label, value, total, colorClass }: StatusBarProps) {
  const pct = total > 0n ? Number((value * 100n) / total) : 0;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="font-medium text-foreground">{label}</span>
        <span className="text-muted-foreground tabular-nums">
          {String(value)} ({pct}%)
        </span>
      </div>
      <div className="h-3 rounded-full bg-muted overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${colorClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

// ─── Filter bar ───────────────────────────────────────────────────────────────

interface FilterBarProps {
  preset: DatePreset;
  setPreset: (p: DatePreset) => void;
  customFrom: Date | undefined;
  setCustomFrom: (d: Date | undefined) => void;
  customTo: Date | undefined;
  setCustomTo: (d: Date | undefined) => void;
  doctorFilter: string;
  setDoctorFilter: (v: string) => void;
  serviceFilter: string;
  setServiceFilter: (v: string) => void;
  onApply: () => void;
}

function FilterBar({
  preset,
  setPreset,
  customFrom,
  setCustomFrom,
  customTo,
  setCustomTo,
  doctorFilter,
  setDoctorFilter,
  serviceFilter,
  setServiceFilter,
  onApply,
}: FilterBarProps) {
  const { data: providers = [] } = useListProviders();
  const { data: services = [] } = useListServices();

  return (
    <Card className="card-clinical">
      <CardContent className="pt-4 pb-4">
        <div className="flex flex-wrap gap-3 items-end">
          {/* Date range preset */}
          <div className="space-y-1 min-w-[160px]">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Date Range
            </p>
            <Select
              value={preset}
              onValueChange={(v) => setPreset(v as DatePreset)}
            >
              <SelectTrigger
                className="h-9"
                data-ocid="reports.date_range.select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="this-week">This Week</SelectItem>
                <SelectItem value="this-month">This Month</SelectItem>
                <SelectItem value="last-month">Last Month</SelectItem>
                <SelectItem value="custom">Custom Range</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Custom from */}
          {preset === "custom" && (
            <>
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  From
                </p>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className="h-9 gap-2 text-sm"
                      data-ocid="reports.custom_from.button"
                    >
                      <CalendarIcon className="h-4 w-4" />
                      {customFrom
                        ? format(customFrom, "MMM d, yyyy")
                        : "Pick date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={customFrom}
                      onSelect={setCustomFrom}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  To
                </p>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className="h-9 gap-2 text-sm"
                      data-ocid="reports.custom_to.button"
                    >
                      <CalendarIcon className="h-4 w-4" />
                      {customTo ? format(customTo, "MMM d, yyyy") : "Pick date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={customTo}
                      onSelect={setCustomTo}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </>
          )}

          {/* Doctor filter */}
          <div className="space-y-1 min-w-[180px]">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Doctor
            </p>
            <Select value={doctorFilter} onValueChange={setDoctorFilter}>
              <SelectTrigger
                className="h-9"
                data-ocid="reports.doctor_filter.select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Doctors</SelectItem>
                {providers.map((p) => (
                  <SelectItem key={String(p.id)} value={String(p.id)}>
                    Dr. {p.firstName} {p.lastName}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Service filter */}
          <div className="space-y-1 min-w-[180px]">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
              Service
            </p>
            <Select value={serviceFilter} onValueChange={setServiceFilter}>
              <SelectTrigger
                className="h-9"
                data-ocid="reports.service_filter.select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                {services.map((s) => (
                  <SelectItem key={String(s.id)} value={String(s.id)}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Apply button */}
          <Button
            type="button"
            onClick={onApply}
            className="h-9 gap-2"
            data-ocid="reports.apply_filters.button"
          >
            <Filter className="h-4 w-4" />
            Apply Filters
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Appointments tab ─────────────────────────────────────────────────────────

interface AppointmentsTabProps {
  fromDate: string;
  toDate: string;
  providers: StaffProfile[];
}

function AppointmentsTab({
  fromDate,
  toDate,
  providers,
}: AppointmentsTabProps) {
  const {
    data: metrics,
    isLoading,
    isError,
  } = useAppointmentMetrics(fromDate, toDate);

  const providerMap = new Map(providers.map((p) => [p.id, p]));

  const statusMap: Record<string, bigint> = {};
  if (metrics) {
    for (const [status, count] of metrics.byStatus) {
      statusMap[status] = count;
    }
  }

  const total = metrics ? metrics.byStatus.reduce((a, [, n]) => a + n, 0n) : 0n;
  const totalCompleted = statusMap.completed ?? 0n;
  const totalCancelled = statusMap.cancelled ?? 0n;
  const totalNoShow = statusMap.noShow ?? 0n;
  const totalScheduled = statusMap.scheduled ?? 0n;

  const handleExport = () => {
    if (!metrics) return;
    exportAppointmentsCsv(metrics, providers);
  };

  if (isError) {
    return (
      <Alert variant="destructive" data-ocid="reports.appointments.error_state">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Failed to load appointments report</AlertTitle>
        <AlertDescription>
          Unable to fetch appointment metrics. Please try again.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6" data-ocid="reports.appointments.section">
      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading ? (
          <>
            <Skeleton
              className="h-24 rounded-xl"
              data-ocid="reports.appointments.loading_state"
            />
            <Skeleton className="h-24 rounded-xl" />
            <Skeleton className="h-24 rounded-xl" />
            <Skeleton className="h-24 rounded-xl" />
          </>
        ) : (
          <>
            <MetricCard
              label="Total Appointments"
              value={String(total)}
              sub={`${fromDate} – ${toDate}`}
              accent="teal"
            />
            <MetricCard
              label="Completed"
              value={String(totalCompleted)}
              sub={
                total > 0n
                  ? `${Number((totalCompleted * 100n) / total)}% completion rate`
                  : "—"
              }
              accent="green"
            />
            <MetricCard
              label="Cancelled"
              value={String(totalCancelled)}
              accent="red"
            />
            <MetricCard
              label="No-Shows"
              value={String(totalNoShow)}
              accent="amber"
            />
          </>
        )}
      </div>

      {/* Doctor breakdown table */}
      <Card className="card-clinical">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Breakdown by Doctor</CardTitle>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={handleExport}
              disabled={!metrics}
              data-ocid="reports.appointments.export_button"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Doctor
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">
                    Total
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell">
                    Completed
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">
                    Cancelled
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">
                    No-Show
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">
                    Utilization
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <>
                    <SkeletonRow cols={6} />
                    <SkeletonRow cols={6} />
                    <SkeletonRow cols={6} />
                  </>
                ) : !metrics || metrics.byDoctor.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-4 py-10 text-center text-muted-foreground"
                      data-ocid="reports.appointments.empty_state"
                    >
                      No appointment data for this period.
                    </td>
                  </tr>
                ) : (
                  metrics.byDoctor.map(([doctorId, docTotal], idx) => {
                    const doc = providerMap.get(doctorId);
                    const name = doc
                      ? `Dr. ${doc.firstName} ${doc.lastName}`
                      : `Doctor ${doctorId}`;
                    const util =
                      total > 0n
                        ? `${Number((docTotal * 100n) / total)}%`
                        : "—";
                    return (
                      <tr
                        key={String(doctorId)}
                        className="border-b border-border hover:bg-muted/30 transition-colors"
                        data-ocid={`reports.appointments.doctor_row.${idx + 1}`}
                      >
                        <td className="px-4 py-3 font-medium text-foreground">
                          {name}
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums">
                          {String(docTotal)}
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums hidden sm:table-cell text-muted-foreground">
                          —
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums hidden md:table-cell text-muted-foreground">
                          —
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums hidden md:table-cell text-muted-foreground">
                          —
                        </td>
                        <td className="px-4 py-3 text-right">
                          <Badge variant="secondary">{util}</Badge>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Status distribution bars */}
      <Card className="card-clinical">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Status Distribution</CardTitle>
          <CardDescription>
            Visual breakdown of appointment outcomes for this period
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading ? (
            <div
              className="space-y-4"
              data-ocid="reports.distribution.loading_state"
            >
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
              <Skeleton className="h-8 w-full" />
            </div>
          ) : total === 0n ? (
            <p
              className="text-sm text-muted-foreground text-center py-4"
              data-ocid="reports.distribution.empty_state"
            >
              No data available for this period.
            </p>
          ) : (
            <>
              <StatusBar
                label="Scheduled"
                value={totalScheduled}
                total={total}
                colorClass="bg-primary"
              />
              <StatusBar
                label="Completed"
                value={totalCompleted}
                total={total}
                colorClass="bg-secondary"
              />
              <StatusBar
                label="Cancelled"
                value={totalCancelled}
                total={total}
                colorClass="bg-destructive"
              />
              <StatusBar
                label="No-Show"
                value={totalNoShow}
                total={total}
                colorClass="bg-accent"
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Revenue tab ──────────────────────────────────────────────────────────────

interface RevenueTabProps {
  fromDate: string;
  toDate: string;
  providers: StaffProfile[];
}

function RevenueTab({ fromDate, toDate, providers }: RevenueTabProps) {
  const {
    data: report,
    isLoading,
    isError,
  } = useRevenueReport(fromDate, toDate);
  const { data: services = [] } = useListServices();

  const serviceMap = new Map(services.map((s) => [s.id, s]));
  const providerMap = new Map(providers.map((p) => [p.id, p]));

  const handleExport = () => {
    if (!report) return;
    exportRevenueCsv(report, providers);
  };

  if (isError) {
    return (
      <Alert variant="destructive" data-ocid="reports.revenue.error_state">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>Failed to load revenue report</AlertTitle>
        <AlertDescription>
          Unable to fetch revenue data. Please try again.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6" data-ocid="reports.revenue.section">
      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {isLoading ? (
          <>
            <Skeleton
              className="h-24 rounded-xl"
              data-ocid="reports.revenue.loading_state"
            />
            <Skeleton className="h-24 rounded-xl" />
            <Skeleton className="h-24 rounded-xl" />
          </>
        ) : (
          <>
            <MetricCard
              label="Total Collected"
              value={fmtCurrency(report?.totalRevenue ?? 0n)}
              sub={`${report ? Number(report.paidInvoices) : 0} paid invoices`}
              accent="teal"
            />
            <MetricCard
              label="Total Outstanding"
              value={fmtCurrency(report?.pendingRevenue ?? 0n)}
              sub={`${
                report
                  ? Number(report.totalInvoices) - Number(report.paidInvoices)
                  : 0
              } pending invoices`}
              accent="amber"
            />
            <MetricCard
              label="This Period Revenue"
              value={fmtCurrency(
                (report?.totalRevenue ?? 0n) + (report?.pendingRevenue ?? 0n),
              )}
              sub={`${report ? Number(report.totalInvoices) : 0} total invoices`}
              accent="green"
            />
          </>
        )}
      </div>

      {/* By service table */}
      <Card className="card-clinical">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Revenue by Service</CardTitle>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="gap-2"
              onClick={handleExport}
              disabled={!report}
              data-ocid="reports.revenue.export_button"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Service Name
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">
                    Count
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">
                    Revenue
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <>
                    <SkeletonRow cols={3} />
                    <SkeletonRow cols={3} />
                    <SkeletonRow cols={3} />
                  </>
                ) : !report || report.byService.length === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-10 text-center text-muted-foreground"
                      data-ocid="reports.revenue_by_service.empty_state"
                    >
                      No service revenue data for this period.
                    </td>
                  </tr>
                ) : (
                  report.byService.map(([serviceId, revenue], idx) => {
                    const svc = serviceMap.get(serviceId);
                    const name = svc?.name ?? `Service ${serviceId}`;
                    return (
                      <tr
                        key={String(serviceId)}
                        className="border-b border-border hover:bg-muted/30 transition-colors"
                        data-ocid={`reports.revenue_service.item.${idx + 1}`}
                      >
                        <td className="px-4 py-3 font-medium text-foreground">
                          {name}
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums text-muted-foreground">
                          —
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums font-semibold text-foreground">
                          {fmtCurrency(revenue)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* By doctor table */}
      <Card className="card-clinical">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Revenue by Doctor</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left px-4 py-3 font-medium text-muted-foreground">
                    Doctor Name
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">
                    Appointments
                  </th>
                  <th className="text-right px-4 py-3 font-medium text-muted-foreground">
                    Revenue
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <>
                    <SkeletonRow cols={3} />
                    <SkeletonRow cols={3} />
                    <SkeletonRow cols={3} />
                  </>
                ) : !report || report.byDoctor.length === 0 ? (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-10 text-center text-muted-foreground"
                      data-ocid="reports.revenue_by_doctor.empty_state"
                    >
                      No doctor revenue data for this period.
                    </td>
                  </tr>
                ) : (
                  report.byDoctor.map(([doctorId, revenue], idx) => {
                    const doc = providerMap.get(doctorId);
                    const name = doc
                      ? `Dr. ${doc.firstName} ${doc.lastName}`
                      : `Doctor ${doctorId}`;
                    return (
                      <tr
                        key={String(doctorId)}
                        className="border-b border-border hover:bg-muted/30 transition-colors"
                        data-ocid={`reports.revenue_doctor.item.${idx + 1}`}
                      >
                        <td className="px-4 py-3 font-medium text-foreground">
                          {name}
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums text-muted-foreground">
                          —
                        </td>
                        <td className="px-4 py-3 text-right tabular-nums font-semibold text-foreground">
                          {fmtCurrency(revenue)}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ─── Access denied ────────────────────────────────────────────────────────────

function AccessDenied() {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 gap-6 text-center"
      data-ocid="reports.access_denied.section"
    >
      <div className="rounded-full bg-muted p-6">
        <Lock className="h-10 w-10 text-muted-foreground" />
      </div>
      <div className="space-y-2 max-w-sm">
        <h2 className="text-xl font-semibold text-foreground">
          Access Restricted
        </h2>
        <p className="text-muted-foreground text-sm">
          Reports are available for administrators and doctors only. Contact
          your clinic administrator if you need access.
        </p>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function ReportsPage() {
  const { role } = useAuth();
  const { data: providers = [] } = useListProviders();

  const [preset, setPreset] = useState<DatePreset>("this-month");
  const [customFrom, setCustomFrom] = useState<Date | undefined>();
  const [customTo, setCustomTo] = useState<Date | undefined>();
  const [doctorFilter, setDoctorFilter] = useState("all");
  const [serviceFilter, setServiceFilter] = useState("all");

  const [appliedDates, setAppliedDates] = useState<{
    from: string;
    to: string;
  }>(() => getPresetDates("this-month"));

  const handleApply = () => {
    if (preset === "custom") {
      if (!customFrom || !customTo) return;
      const pad = (n: number) => String(n).padStart(2, "0");
      const fmt = (d: Date) =>
        `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
      setAppliedDates({ from: fmt(customFrom), to: fmt(customTo) });
    } else {
      setAppliedDates(getPresetDates(preset));
    }
  };

  if (role !== "admin" && role !== "doctor") {
    return <AccessDenied />;
  }

  return (
    <div className="space-y-6 p-1" data-ocid="reports.page">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2">
            <BarChart3 className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">
              Reports &amp; Analytics
            </h1>
            <p className="text-sm text-muted-foreground">
              {appliedDates.from} – {appliedDates.to}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground capitalize">
            {role} View
          </span>
        </div>
      </div>

      <Separator />

      {/* Filter bar */}
      <FilterBar
        preset={preset}
        setPreset={setPreset}
        customFrom={customFrom}
        setCustomFrom={setCustomFrom}
        customTo={customTo}
        setCustomTo={setCustomTo}
        doctorFilter={doctorFilter}
        setDoctorFilter={setDoctorFilter}
        serviceFilter={serviceFilter}
        setServiceFilter={setServiceFilter}
        onApply={handleApply}
      />

      {/* Tabs */}
      <Tabs defaultValue="appointments" data-ocid="reports.tabs">
        <TabsList className="w-full sm:w-auto">
          <TabsTrigger
            value="appointments"
            className="gap-2"
            data-ocid="reports.appointments.tab"
          >
            <CalendarIcon className="h-4 w-4" />
            Appointments
          </TabsTrigger>
          <TabsTrigger
            value="revenue"
            className="gap-2"
            data-ocid="reports.revenue.tab"
          >
            <TrendingUp className="h-4 w-4" />
            Revenue
          </TabsTrigger>
        </TabsList>

        <TabsContent value="appointments" className="mt-6">
          <AppointmentsTab
            fromDate={appliedDates.from}
            toDate={appliedDates.to}
            providers={providers}
          />
        </TabsContent>

        <TabsContent value="revenue" className="mt-6">
          <RevenueTab
            fromDate={appliedDates.from}
            toDate={appliedDates.to}
            providers={providers}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
