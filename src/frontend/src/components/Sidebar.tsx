import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import type { AppRole } from "@/types";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Calendar,
  CreditCard,
  LayoutDashboard,
  Receipt,
  Settings,
  Stethoscope,
  User,
  Users,
} from "lucide-react";

interface SidebarProps {
  collapsed: boolean;
  onNavigate?: () => void;
}

interface NavItem {
  label: string;
  path: string;
  icon: React.ElementType;
  roles: AppRole[];
  ocid: string;
  isDynamic?: boolean; // patient "My Profile" needs special handling
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Dashboard",
    path: "/dashboard",
    icon: LayoutDashboard,
    roles: ["admin", "doctor", "receptionist", "patient"],
    ocid: "sidebar.dashboard_link",
  },
  {
    label: "Appointments",
    path: "/appointments",
    icon: Calendar,
    roles: ["admin", "receptionist"],
    ocid: "sidebar.appointments_link",
  },
  {
    label: "My Appointments",
    path: "/appointments",
    icon: Calendar,
    roles: ["doctor", "patient"],
    ocid: "sidebar.my_appointments_link",
  },
  {
    label: "Patients",
    path: "/patients",
    icon: Users,
    roles: ["admin", "doctor", "receptionist"],
    ocid: "sidebar.patients_link",
  },
  {
    label: "My Profile",
    path: "/patients",
    icon: User,
    roles: ["patient"],
    ocid: "sidebar.my_profile_link",
    isDynamic: true,
  },
  {
    label: "Staff",
    path: "/staff",
    icon: Stethoscope,
    roles: ["admin"],
    ocid: "sidebar.staff_link",
  },
  {
    label: "Services",
    path: "/services",
    icon: Settings,
    roles: ["admin"],
    ocid: "sidebar.services_link",
  },
  {
    label: "Billing",
    path: "/billing",
    icon: CreditCard,
    roles: ["admin", "receptionist"],
    ocid: "sidebar.billing_link",
  },
  {
    label: "My Invoices",
    path: "/billing",
    icon: Receipt,
    roles: ["patient"],
    ocid: "sidebar.my_invoices_link",
  },
  {
    label: "Reports",
    path: "/reports",
    icon: BarChart3,
    roles: ["admin", "doctor"],
    ocid: "sidebar.reports_link",
  },
];

export default function Sidebar({ collapsed, onNavigate }: SidebarProps) {
  const { role, patientProfile } = useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(role));

  return (
    <nav className="flex flex-col gap-0.5 px-2" aria-label="Main navigation">
      {visibleItems.map((item) => {
        const Icon = item.icon;
        // For "My Profile", navigate to the patient's actual profile page if we have their ID
        const resolvedPath =
          item.isDynamic && patientProfile?.id
            ? `/patients/${patientProfile.id.toString()}`
            : item.path;

        const isActive =
          item.path === "/dashboard"
            ? currentPath === item.path
            : currentPath.startsWith(item.path);

        return (
          <Link
            key={item.ocid}
            to={resolvedPath}
            onClick={onNavigate}
            data-ocid={item.ocid}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group min-h-[44px]",
              isActive
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon
              className={cn(
                "w-5 h-5 shrink-0",
                isActive
                  ? "text-primary-foreground"
                  : "text-muted-foreground group-hover:text-foreground",
              )}
            />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </Link>
        );
      })}
    </nav>
  );
}
