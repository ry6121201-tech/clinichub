import { Skeleton } from "@/components/ui/skeleton";
import { AuthProvider, useAuth } from "@/hooks/use-auth";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import Layout from "./components/Layout";

// ─── Lazy page imports ────────────────────────────────────────────────────────
const LoginPage = lazy(() => import("./pages/LoginPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const AppointmentsPage = lazy(() => import("./pages/AppointmentsPage"));
const AppointmentDetailPage = lazy(
  () => import("./pages/AppointmentDetailPage"),
);
const NewAppointmentPage = lazy(() => import("./pages/NewAppointmentPage"));
const PatientsPage = lazy(() => import("./pages/PatientsPage"));
const PatientDetailPage = lazy(() => import("./pages/PatientDetailPage"));
const NewPatientPage = lazy(() => import("./pages/NewPatientPage"));
const StaffPage = lazy(() => import("./pages/StaffPage"));
const StaffDetailPage = lazy(() => import("./pages/StaffDetailPage"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const BillingPage = lazy(() => import("./pages/BillingPage"));
const InvoiceDetailPage = lazy(() => import("./pages/InvoiceDetailPage"));
const ReportsPage = lazy(() => import("./pages/ReportsPage"));

// ─── Page skeleton fallback ───────────────────────────────────────────────────
function PageSkeleton() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-8 w-48" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-28 rounded-xl" />
        <Skeleton className="h-28 rounded-xl" />
      </div>
      <Skeleton className="h-64 rounded-xl" />
    </div>
  );
}

// ─── Auth guard wrapper ───────────────────────────────────────────────────────
function ProtectedLayout() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <Layout>
        <PageSkeleton />
      </Layout>
    );
  }

  if (!isAuthenticated) {
    throw redirect({ to: "/" });
  }

  return (
    <Layout>
      <Suspense fallback={<PageSkeleton />}>
        <Outlet />
      </Suspense>
    </Layout>
  );
}

// ─── Route tree ───────────────────────────────────────────────────────────────
const rootRoute = createRootRoute({
  component: () => (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  ),
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageSkeleton />}>
      <LoginPage />
    </Suspense>
  ),
});

const protectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "protected",
  component: ProtectedLayout,
});

const dashboardRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const appointmentsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/appointments",
  component: AppointmentsPage,
});

const newAppointmentRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/appointments/new",
  component: NewAppointmentPage,
});

const appointmentDetailRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/appointments/$id",
  component: AppointmentDetailPage,
});

const patientsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/patients",
  component: PatientsPage,
});

const newPatientRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/patients/new",
  component: NewPatientPage,
});

const patientDetailRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/patients/$id",
  component: PatientDetailPage,
});

const staffRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/staff",
  component: StaffPage,
});

const staffDetailRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/staff/$id",
  component: StaffDetailPage,
});

const servicesRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/services",
  component: ServicesPage,
});

const billingRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/billing",
  component: BillingPage,
});

const invoiceDetailRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/billing/$id",
  component: InvoiceDetailPage,
});

const reportsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/reports",
  component: ReportsPage,
});

const routeTree = rootRoute.addChildren([
  loginRoute,
  protectedRoute.addChildren([
    dashboardRoute,
    appointmentsRoute,
    newAppointmentRoute,
    appointmentDetailRoute,
    patientsRoute,
    newPatientRoute,
    patientDetailRoute,
    staffRoute,
    staffDetailRoute,
    servicesRoute,
    billingRoute,
    invoiceDetailRoute,
    reportsRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
