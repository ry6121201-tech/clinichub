import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { useRouter } from "@tanstack/react-router";
import {
  Activity,
  Calendar,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  LayoutDashboard,
  LogOut,
  Menu,
  Stethoscope,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import Sidebar from "./Sidebar";

interface LayoutProps {
  children: React.ReactNode;
}

const roleColors: Record<string, string> = {
  admin: "bg-primary/15 text-primary border-primary/25",
  doctor: "bg-secondary/15 text-secondary border-secondary/25",
  receptionist: "bg-accent/15 text-accent border-accent/25",
  patient: "bg-chart-4/15 text-chart-4 border-chart-4/25",
  guest: "bg-muted text-muted-foreground border-border",
};

const roleLabels: Record<string, string> = {
  admin: "Admin",
  doctor: "Doctor",
  receptionist: "Receptionist",
  patient: "Patient",
  guest: "Guest",
};

export default function Layout({ children }: LayoutProps) {
  const { displayName, role, logout, isAuthenticated } = useAuth();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden md:flex flex-col border-r border-border bg-card transition-all duration-300 shrink-0",
          sidebarCollapsed ? "w-16" : "w-64",
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-border">
          <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10 shrink-0">
            <Stethoscope className="w-5 h-5 text-primary" />
          </div>
          {!sidebarCollapsed && (
            <span className="font-display font-bold text-lg text-foreground tracking-tight">
              ClinicHub
            </span>
          )}
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-3">
          <Sidebar collapsed={sidebarCollapsed} />
        </div>

        {/* Collapse toggle */}
        <div className="border-t border-border p-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="w-full justify-center text-muted-foreground hover:text-foreground"
            data-ocid="layout.sidebar_toggle"
            aria-label={
              sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"
            }
          >
            {sidebarCollapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </Button>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="p-0 w-72 bg-card">
          <div className="flex items-center gap-3 px-4 py-5 border-b border-border">
            <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/10">
              <Stethoscope className="w-5 h-5 text-primary" />
            </div>
            <span className="font-display font-bold text-lg text-foreground tracking-tight">
              ClinicHub
            </span>
          </div>
          <div className="py-3">
            <Sidebar
              collapsed={false}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        </SheetContent>
      </Sheet>

      {/* Main content area */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Header */}
        <header className="flex items-center justify-between px-4 md:px-6 py-3.5 border-b border-border shrink-0 bg-gradient-to-r from-primary/8 via-primary/5 to-card bg-card">
          {/* Mobile menu trigger */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-muted-foreground"
            onClick={() => setMobileOpen(true)}
            data-ocid="layout.mobile_menu_button"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </Button>

          {/* Desktop breadcrumb placeholder */}
          <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
            <Stethoscope className="w-4 h-4 text-primary" />
            <span className="font-medium text-foreground">ClinicHub</span>
          </div>

          {/* Right side actions */}
          {isAuthenticated && (
            <div className="flex items-center gap-3 ml-auto">
              <Badge
                variant="outline"
                className={cn(
                  "text-xs font-medium",
                  roleColors[role] ?? roleColors.guest,
                )}
                data-ocid="layout.role_badge"
              >
                {roleLabels[role] ?? role}
              </Badge>
              <Separator orientation="vertical" className="h-6" />
              <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8 border border-border">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden sm:block text-sm font-medium text-foreground max-w-[140px] truncate">
                  {displayName}
                </span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="text-muted-foreground hover:text-foreground gap-1.5"
                data-ocid="layout.logout_button"
                aria-label="Logout"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          )}
        </header>

        {/* Page content */}
        <main
          className="flex-1 overflow-y-auto bg-background"
          data-ocid="layout.main_content"
        >
          {children}
        </main>

        {/* Footer */}
        <footer className="shrink-0 border-t border-border bg-card px-4 md:px-6 py-2.5 flex items-center justify-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
