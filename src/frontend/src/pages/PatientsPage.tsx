import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAuth } from "@/hooks/use-auth";
import { useListPatients, useSearchPatients } from "@/hooks/use-backend";
import { useNavigate } from "@tanstack/react-router";
import { ChevronRight, Plus, Search, UserRound, Users } from "lucide-react";
import { useEffect, useState } from "react";

function patientInitials(first: string, last: string) {
  return `${first[0] ?? ""}${last[0] ?? ""}`.toUpperCase();
}

function calcAge(dob: string): string {
  const birth = new Date(dob);
  if (Number.isNaN(birth.getTime())) return "—";
  const yrs = Math.floor(
    (Date.now() - birth.getTime()) / (365.25 * 24 * 60 * 60 * 1000),
  );
  return `${yrs} yrs`;
}

function PatientDirectory() {
  const { role } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(t);
  }, [query]);

  const { data: allPatients, isLoading: allLoading } = useListPatients();
  const { data: searchResults, isLoading: searchLoading } =
    useSearchPatients(debounced);

  const patients = debounced ? (searchResults ?? []) : (allPatients ?? []);
  const isLoading = debounced ? searchLoading : allLoading;

  return (
    <div className="p-5 md:p-7 space-y-5">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Patients
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {isLoading
              ? "Loading…"
              : `${patients.length} patient${patients.length !== 1 ? "s" : ""} registered`}
          </p>
        </div>
        {(role === "admin" || role === "receptionist") && (
          <Button
            onClick={() => navigate({ to: "/patients/new" })}
            className="gap-2 shrink-0"
            data-ocid="patients.register_button"
          >
            <Plus className="w-4 h-4" />
            Register New Patient
          </Button>
        )}
      </div>

      {/* Search bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <Input
          placeholder="Search by name, phone, or email…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-9"
          data-ocid="patients.search_input"
        />
      </div>

      {/* Desktop table */}
      <Card className="border-border bg-card hidden md:block">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            Patient Directory
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="p-6 space-y-3">
              {[1, 2, 3, 4, 5].map((n) => (
                <Skeleton key={n} className="h-12 rounded-lg" />
              ))}
            </div>
          ) : patients.length === 0 ? (
            <div className="text-center py-16" data-ocid="patients.empty_state">
              <UserRound className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="font-medium text-foreground mb-1">
                No patients found
              </p>
              <p className="text-sm text-muted-foreground">
                {debounced
                  ? `No results for "${debounced}"`
                  : "Register the first patient to get started"}
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="font-semibold">Patient</TableHead>
                  <TableHead className="font-semibold">DOB / Age</TableHead>
                  <TableHead className="font-semibold">Phone</TableHead>
                  <TableHead className="font-semibold">Gender</TableHead>
                  <TableHead className="font-semibold text-right">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {patients.map((p, idx) => (
                  <TableRow
                    key={p.id.toString()}
                    className="hover:bg-muted/30 cursor-pointer transition-colors"
                    data-ocid={`patients.item.${idx + 1}`}
                    onClick={() =>
                      navigate({
                        to: "/patients/$id",
                        params: { id: p.id.toString() },
                      })
                    }
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-8 h-8 border border-border shrink-0">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                            {patientInitials(p.firstName, p.lastName)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="font-medium text-foreground text-sm">
                            {p.firstName} {p.lastName}
                          </p>
                          <p className="text-xs text-muted-foreground truncate max-w-[200px]">
                            {p.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">
                      <span className="text-foreground">{p.dateOfBirth}</span>
                      <span className="text-muted-foreground ml-2 text-xs">
                        ({calcAge(p.dateOfBirth)})
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {p.phone}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-xs capitalize">
                        {p.gender}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-primary hover:text-primary/80 h-7 text-xs gap-1"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate({
                            to: "/patients/$id",
                            params: { id: p.id.toString() },
                          });
                        }}
                        data-ocid={`patients.view_button.${idx + 1}`}
                      >
                        View
                        <ChevronRight className="w-3.5 h-3.5" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Mobile card layout */}
      <div className="md:hidden space-y-3">
        {isLoading ? (
          [1, 2, 3].map((n) => <Skeleton key={n} className="h-20 rounded-lg" />)
        ) : patients.length === 0 ? (
          <div
            className="text-center py-16 bg-card rounded-lg border border-border"
            data-ocid="patients.empty_state"
          >
            <UserRound className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="font-medium text-foreground mb-1">
              No patients found
            </p>
            <p className="text-sm text-muted-foreground">
              {debounced
                ? `No results for "${debounced}"`
                : "Register the first patient"}
            </p>
          </div>
        ) : (
          patients.map((p, idx) => (
            <button
              type="button"
              key={p.id.toString()}
              className="w-full text-left bg-card border border-border rounded-lg p-4 flex items-center gap-3 hover:bg-muted/40 transition-colors"
              onClick={() =>
                navigate({
                  to: "/patients/$id",
                  params: { id: p.id.toString() },
                })
              }
              data-ocid={`patients.item.${idx + 1}`}
            >
              <Avatar className="w-10 h-10 border border-border shrink-0">
                <AvatarFallback className="bg-primary/10 text-primary text-sm font-bold">
                  {patientInitials(p.firstName, p.lastName)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-foreground truncate">
                  {p.firstName} {p.lastName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {p.phone} · {p.dateOfBirth}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
            </button>
          ))
        )}
      </div>
    </div>
  );
}

export default function PatientsPage() {
  const { role, patientProfile, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();

  // Redirect patients to their own profile
  useEffect(() => {
    if (!authLoading && role === "patient" && patientProfile) {
      navigate({
        to: "/patients/$id",
        params: { id: patientProfile.id.toString() },
      });
    }
  }, [authLoading, role, patientProfile, navigate]);

  if (!authLoading && role === "patient") {
    return null;
  }

  return <PatientDirectory />;
}
