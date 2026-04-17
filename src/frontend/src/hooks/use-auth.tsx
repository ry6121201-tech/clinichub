import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import { createActor } from "../backend";
import type {
  AppRole,
  PatientProfile,
  StaffProfile,
  UserContext,
} from "../types";

const AuthContext = createContext<UserContext | null>(null);

function deriveRole(
  staffProfile: StaffProfile | null,
  patientProfile: PatientProfile | null,
): AppRole {
  if (staffProfile) {
    return staffProfile.role as AppRole;
  }
  if (patientProfile) {
    return "patient";
  }
  return "guest";
}

function deriveDisplayName(
  staffProfile: StaffProfile | null,
  patientProfile: PatientProfile | null,
): string {
  if (staffProfile) {
    return `${staffProfile.firstName} ${staffProfile.lastName}`;
  }
  if (patientProfile) {
    return `${patientProfile.firstName} ${patientProfile.lastName}`;
  }
  return "User";
}

function AuthProviderInner({ children }: { children: ReactNode }) {
  const { login, clear, isAuthenticated, isInitializing, loginStatus } =
    useInternetIdentity();
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const [_roleResolved, setRoleResolved] = useState(false);

  const isLoggingIn = loginStatus === "logging-in";

  // Fetch staff profile first
  const {
    data: staffProfile,
    isLoading: staffLoading,
    isFetched: staffFetched,
  } = useQuery<StaffProfile | null>({
    queryKey: ["myStaffProfile"],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getMyStaffProfile();
      } catch {
        return null;
      }
    },
    enabled: !!actor && !actorFetching && isAuthenticated,
    retry: false,
  });

  // Fetch patient profile if not staff
  const {
    data: patientProfile,
    isLoading: patientLoading,
    isFetched: patientFetched,
  } = useQuery<PatientProfile | null>({
    queryKey: ["myPatientProfile"],
    queryFn: async () => {
      if (!actor) return null;
      try {
        return await actor.getMyPatientProfile();
      } catch {
        return null;
      }
    },
    enabled:
      !!actor &&
      !actorFetching &&
      isAuthenticated &&
      staffFetched &&
      !staffProfile,
    retry: false,
  });

  useEffect(() => {
    if (!isAuthenticated) {
      setRoleResolved(false);
      return;
    }
    if (staffFetched && (staffProfile || patientFetched)) {
      setRoleResolved(true);
    }
  }, [isAuthenticated, staffFetched, patientFetched, staffProfile]);

  const logout = () => {
    clear();
    queryClient.clear();
    setRoleResolved(false);
  };

  const role = deriveRole(staffProfile ?? null, patientProfile ?? null);
  const displayName = deriveDisplayName(
    staffProfile ?? null,
    patientProfile ?? null,
  );

  const isLoading =
    isInitializing ||
    isLoggingIn ||
    actorFetching ||
    (isAuthenticated &&
      (staffLoading || (staffFetched && !staffProfile && patientLoading)));

  const value: UserContext = {
    isAuthenticated,
    principal: null,
    role,
    staffProfile: staffProfile ?? null,
    patientProfile: patientProfile ?? null,
    displayName,
    login,
    logout,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  return <AuthProviderInner>{children}</AuthProviderInner>;
}

export function useAuth(): UserContext {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
