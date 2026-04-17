var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentResult, _currentMutation, _mutateOptions, _MutationObserver_instances, updateResult_fn, notify_fn, _a;
import { M as Subscribable, N as shallowEqualObjects, Q as hashKey, V as getDefaultState, Y as notifyManager, Z as useQueryClient, r as reactExports, _ as noop, $ as shouldThrowError, a0 as useActor, a1 as useQuery, a2 as createActor } from "./index-LygqwQqj.js";
var MutationObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _MutationObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentMutation);
    __privateAdd(this, _mutateOptions);
    __privateSet(this, _client, client);
    this.setOptions(options);
    this.bindMethods();
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this);
    this.reset = this.reset.bind(this);
  }
  setOptions(options) {
    var _a2;
    const prevOptions = this.options;
    this.options = __privateGet(this, _client).defaultMutationOptions(options);
    if (!shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getMutationCache().notify({
        type: "observerOptionsUpdated",
        mutation: __privateGet(this, _currentMutation),
        observer: this
      });
    }
    if ((prevOptions == null ? void 0 : prevOptions.mutationKey) && this.options.mutationKey && hashKey(prevOptions.mutationKey) !== hashKey(this.options.mutationKey)) {
      this.reset();
    } else if (((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state.status) === "pending") {
      __privateGet(this, _currentMutation).setOptions(this.options);
    }
  }
  onUnsubscribe() {
    var _a2;
    if (!this.hasListeners()) {
      (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    }
  }
  onMutationUpdate(action) {
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this, action);
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  reset() {
    var _a2;
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, void 0);
    __privateMethod(this, _MutationObserver_instances, updateResult_fn).call(this);
    __privateMethod(this, _MutationObserver_instances, notify_fn).call(this);
  }
  mutate(variables, options) {
    var _a2;
    __privateSet(this, _mutateOptions, options);
    (_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.removeObserver(this);
    __privateSet(this, _currentMutation, __privateGet(this, _client).getMutationCache().build(__privateGet(this, _client), this.options));
    __privateGet(this, _currentMutation).addObserver(this);
    return __privateGet(this, _currentMutation).execute(variables);
  }
}, _client = new WeakMap(), _currentResult = new WeakMap(), _currentMutation = new WeakMap(), _mutateOptions = new WeakMap(), _MutationObserver_instances = new WeakSet(), updateResult_fn = function() {
  var _a2;
  const state = ((_a2 = __privateGet(this, _currentMutation)) == null ? void 0 : _a2.state) ?? getDefaultState();
  __privateSet(this, _currentResult, {
    ...state,
    isPending: state.status === "pending",
    isSuccess: state.status === "success",
    isError: state.status === "error",
    isIdle: state.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, notify_fn = function(action) {
  notifyManager.batch(() => {
    var _a2, _b, _c, _d, _e, _f, _g, _h;
    if (__privateGet(this, _mutateOptions) && this.hasListeners()) {
      const variables = __privateGet(this, _currentResult).variables;
      const onMutateResult = __privateGet(this, _currentResult).context;
      const context = {
        client: __privateGet(this, _client),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((action == null ? void 0 : action.type) === "success") {
        try {
          (_b = (_a2 = __privateGet(this, _mutateOptions)).onSuccess) == null ? void 0 : _b.call(
            _a2,
            action.data,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_d = (_c = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _d.call(
            _c,
            action.data,
            null,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      } else if ((action == null ? void 0 : action.type) === "error") {
        try {
          (_f = (_e = __privateGet(this, _mutateOptions)).onError) == null ? void 0 : _f.call(
            _e,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
        try {
          (_h = (_g = __privateGet(this, _mutateOptions)).onSettled) == null ? void 0 : _h.call(
            _g,
            void 0,
            action.error,
            variables,
            onMutateResult,
            context
          );
        } catch (e) {
          void Promise.reject(e);
        }
      }
    }
    this.listeners.forEach((listener) => {
      listener(__privateGet(this, _currentResult));
    });
  });
}, _a);
function useMutation(options, queryClient) {
  const client = useQueryClient();
  const [observer] = reactExports.useState(
    () => new MutationObserver(
      client,
      options
    )
  );
  reactExports.useEffect(() => {
    observer.setOptions(options);
  }, [observer, options]);
  const result = reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => observer.subscribe(notifyManager.batchCalls(onStoreChange)),
      [observer]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  const mutate = reactExports.useCallback(
    (variables, mutateOptions) => {
      observer.mutate(variables, mutateOptions).catch(noop);
    },
    [observer]
  );
  if (result.error && shouldThrowError(observer.options.throwOnError, [result.error])) {
    throw result.error;
  }
  return { ...result, mutate, mutateAsync: result.mutate };
}
function useListPatients() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["patients"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPatients();
    },
    enabled: !!actor && !isFetching
  });
}
function useGetPatient(patientId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["patient", patientId == null ? void 0 : patientId.toString()],
    queryFn: async () => {
      if (!actor || patientId == null) return null;
      return actor.getPatientById(patientId);
    },
    enabled: !!actor && !isFetching && patientId != null
  });
}
function useSearchPatients(query) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["patients", "search", query],
    queryFn: async () => {
      if (!actor || !query.trim()) return [];
      return actor.searchPatients(query);
    },
    enabled: !!actor && !isFetching && query.trim().length > 0
  });
}
function useRegisterPatient() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.registerPatient(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["patients"] })
  });
}
function usePatientVitals(patientId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["vitals", patientId == null ? void 0 : patientId.toString()],
    queryFn: async () => {
      if (!actor || patientId == null) return [];
      return actor.getPatientVitals(patientId);
    },
    enabled: !!actor && !isFetching && patientId != null
  });
}
function useAddVitalSigns() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addVitalSigns(input);
    },
    onSuccess: (_data, variables) => qc.invalidateQueries({
      queryKey: ["vitals", variables.patientId.toString()]
    })
  });
}
function usePatientAllergies(patientId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["allergies", patientId == null ? void 0 : patientId.toString()],
    queryFn: async () => {
      if (!actor || patientId == null) return [];
      return actor.getPatientAllergies(patientId);
    },
    enabled: !!actor && !isFetching && patientId != null
  });
}
function useAddAllergy() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addAllergy(input);
    },
    onSuccess: (_data, variables) => qc.invalidateQueries({
      queryKey: ["allergies", variables.patientId.toString()]
    })
  });
}
function usePatientMedications(patientId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["medications", patientId == null ? void 0 : patientId.toString()],
    queryFn: async () => {
      if (!actor || patientId == null) return [];
      return actor.getPatientMedications(patientId);
    },
    enabled: !!actor && !isFetching && patientId != null
  });
}
function useAddMedication() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addMedication(input);
    },
    onSuccess: (_data, variables) => qc.invalidateQueries({
      queryKey: ["medications", variables.patientId.toString()]
    })
  });
}
function usePatientMedicalRecords(patientId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["records", patientId == null ? void 0 : patientId.toString()],
    queryFn: async () => {
      if (!actor || patientId == null) return [];
      return actor.getPatientMedicalRecords(patientId);
    },
    enabled: !!actor && !isFetching && patientId != null
  });
}
function useAddMedicalRecord() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addMedicalRecord(input);
    },
    onSuccess: (_data, variables) => qc.invalidateQueries({
      queryKey: ["records", variables.patientId.toString()]
    })
  });
}
function useListStaff() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["staff"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listStaff();
    },
    enabled: !!actor && !isFetching
  });
}
function useListProviders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["providers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProviders();
    },
    enabled: !!actor && !isFetching
  });
}
function useGetStaff(staffId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["staff", staffId == null ? void 0 : staffId.toString()],
    queryFn: async () => {
      if (!actor || staffId == null) return null;
      return actor.getStaffById(staffId);
    },
    enabled: !!actor && !isFetching && staffId != null
  });
}
function useCreateStaffMember() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      input,
      principal
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createStaffMember(input, principal);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["staff"] });
      qc.invalidateQueries({ queryKey: ["providers"] });
    }
  });
}
function useUpdateStaffMember() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      staffId,
      input
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateStaffMember(staffId, input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["staff"] });
      qc.invalidateQueries({ queryKey: ["providers"] });
    }
  });
}
function useDeactivateStaffMember() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (staffId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deactivateStaffMember(staffId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["staff"] })
  });
}
function useGetProviderAvailability(staffId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["availability", staffId == null ? void 0 : staffId.toString()],
    queryFn: async () => {
      if (!actor || staffId == null) return null;
      return actor.getProviderAvailability(staffId);
    },
    enabled: !!actor && !isFetching && staffId != null
  });
}
function useSetProviderAvailability() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.setProviderAvailability(input);
    },
    onSuccess: (_data, variables) => qc.invalidateQueries({
      queryKey: ["availability", variables.staffId.toString()]
    })
  });
}
function useListAppointments(fromDate, toDate) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["appointments", fromDate, toDate],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAppointmentsByDateRange(fromDate, toDate);
    },
    enabled: !!actor && !isFetching
  });
}
function useMyAppointments() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["myAppointments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyAppointments();
    },
    enabled: !!actor && !isFetching
  });
}
function useGetAppointment(appointmentId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["appointment", appointmentId == null ? void 0 : appointmentId.toString()],
    queryFn: async () => {
      if (!actor || appointmentId == null) return null;
      return actor.getAppointmentById(appointmentId);
    },
    enabled: !!actor && !isFetching && appointmentId != null
  });
}
function useTodaysAppointments(staffId, today) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["todaysAppointments", staffId.toString(), today],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTodaysAppointments(staffId, today);
    },
    enabled: !!actor && !isFetching
  });
}
function useAvailableSlots(staffId, date) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["slots", staffId == null ? void 0 : staffId.toString(), date],
    queryFn: async () => {
      if (!actor || staffId == null || !date) return [];
      return actor.getAvailableSlots(staffId, date);
    },
    enabled: !!actor && !isFetching && staffId != null && !!date
  });
}
function useCreateAppointment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createAppointment(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["appointments"] });
      qc.invalidateQueries({ queryKey: ["myAppointments"] });
    }
  });
}
function useUpdateAppointment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateAppointment(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["appointments"] });
      qc.invalidateQueries({ queryKey: ["myAppointments"] });
    }
  });
}
function useCancelAppointment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (appointmentId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.cancelAppointment(appointmentId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["appointments"] });
      qc.invalidateQueries({ queryKey: ["myAppointments"] });
    }
  });
}
function useListServices(includeInactive = false) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["services", includeInactive],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listServices(includeInactive);
    },
    enabled: !!actor && !isFetching
  });
}
function useGetService(serviceId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["service", serviceId == null ? void 0 : serviceId.toString()],
    queryFn: async () => {
      if (!actor || serviceId == null) return null;
      return actor.getServiceById(serviceId);
    },
    enabled: !!actor && !isFetching && serviceId != null
  });
}
function useCreateService() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createService(input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["services"] })
  });
}
function useUpdateService() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      serviceId,
      input
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateService(serviceId, input);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["services"] })
  });
}
function useDeleteService() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (serviceId) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteService(serviceId);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["services"] })
  });
}
function useMyInvoices() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["myInvoices"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyInvoices();
    },
    enabled: !!actor && !isFetching
  });
}
function useListInvoices(status) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["invoices", status],
    queryFn: async () => {
      if (!actor || status == null) return [];
      return actor.listInvoicesByStatus(status);
    },
    enabled: !!actor && !isFetching && status != null
  });
}
function useGetInvoice(invoiceId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["invoice", invoiceId == null ? void 0 : invoiceId.toString()],
    queryFn: async () => {
      if (!actor || invoiceId == null) return null;
      return actor.getInvoiceById(invoiceId);
    },
    enabled: !!actor && !isFetching && invoiceId != null
  });
}
function useCreateInvoice() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.createInvoice(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["invoices"] });
      qc.invalidateQueries({ queryKey: ["myInvoices"] });
    }
  });
}
function useRecordPayment() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.recordPayment(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["invoices"] });
      qc.invalidateQueries({ queryKey: ["myInvoices"] });
    }
  });
}
function useRevenueReport(fromDate, toDate) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["revenueReport", fromDate, toDate],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getRevenueReport(fromDate, toDate);
    },
    enabled: !!actor && !isFetching && !!fromDate && !!toDate
  });
}
function useAppointmentMetrics(fromDate, toDate) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["appointmentMetrics", fromDate, toDate],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getAppointmentMetrics(fromDate, toDate);
    },
    enabled: !!actor && !isFetching && !!fromDate && !!toDate
  });
}
export {
  useUpdateService as A,
  useListStaff as B,
  useRevenueReport as C,
  useAppointmentMetrics as D,
  useTodaysAppointments as E,
  useGetAppointment as F,
  useGetStaff as G,
  useGetService as H,
  useUpdateAppointment as I,
  useDeactivateStaffMember as J,
  useGetProviderAvailability as K,
  useSetProviderAvailability as L,
  useUpdateStaffMember as M,
  useCreateStaffMember as N,
  useListPatients as a,
  useListServices as b,
  useListProviders as c,
  useAvailableSlots as d,
  useListInvoices as e,
  useMyInvoices as f,
  useCreateInvoice as g,
  useGetInvoice as h,
  useRecordPayment as i,
  useListAppointments as j,
  useMyAppointments as k,
  useCancelAppointment as l,
  useSearchPatients as m,
  useGetPatient as n,
  usePatientVitals as o,
  usePatientAllergies as p,
  usePatientMedications as q,
  usePatientMedicalRecords as r,
  useAddVitalSigns as s,
  useAddAllergy as t,
  useCreateAppointment as u,
  useAddMedication as v,
  useAddMedicalRecord as w,
  useRegisterPatient as x,
  useDeleteService as y,
  useCreateService as z
};
