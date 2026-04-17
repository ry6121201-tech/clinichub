import { h as createLucideIcon, r as reactExports, t as useComposedRefs, J as useControllableState, j as jsxRuntimeExports, I as Primitive, v as composeEventHandlers, y as createContextScope, i as cn, l as useParams, a as useNavigate, u as useAuth, B as Button, e as Skeleton, A as Avatar, q as AvatarFallback, S as Stethoscope, g as Badge, f as User, C as Calendar, d as ue } from "./index-LygqwQqj.js";
import { A as AlertDialog, h as AlertDialogTrigger, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./alert-dialog-ME2tzpW-.js";
import { C as Card, c as CardContent, a as CardHeader, b as CardTitle } from "./card-DzzciN9t.js";
import { D as Dialog, a as DialogContent, b as DialogHeader, c as DialogTitle } from "./dialog-BFDe36J1.js";
import { I as Input } from "./input-DuEPjYIg.js";
import { L as Label } from "./label-CwY0mHz1.js";
import { u as usePrevious, e as useSize, S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-D33_k2GG.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-3BTdFuxQ.js";
import { G as useGetStaff, J as useDeactivateStaffMember, K as useGetProviderAvailability, L as useSetProviderAvailability, M as useUpdateStaffMember } from "./use-backend-7IN2jTKH.js";
import { S as StaffRole } from "./backend.d-CyaIXytp.js";
import { A as ArrowLeft } from "./arrow-left-CFkfcI3Z.js";
import { M as Mail } from "./mail-CJVQy-RD.js";
import { P as Phone } from "./phone-Cv5Troha.js";
import { S as Shield } from "./shield-CTEf3WeF.js";
import { S as Save } from "./save-1jgYlWE1.js";
import { C as Clock } from "./clock-n1aNs2RM.js";
import "./index-LOQIx4wp.js";
import "./chevron-down-DWV7J4jl.js";
import "./check-CB88LrGl.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
];
const Briefcase = createLucideIcon("briefcase", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
];
const SquarePen = createLucideIcon("square-pen", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "17", x2: "22", y1: "8", y2: "13", key: "3nzzx3" }],
  ["line", { x1: "22", x2: "17", y1: "8", y2: "13", key: "1swrse" }]
];
const UserX = createLucideIcon("user-x", __iconNode);
var SWITCH_NAME = "Switch";
var [createSwitchContext] = createContextScope(SWITCH_NAME);
var [SwitchProvider, useSwitchContext] = createSwitchContext(SWITCH_NAME);
var Switch$1 = reactExports.forwardRef(
  (props, forwardedRef) => {
    const {
      __scopeSwitch,
      name,
      checked: checkedProp,
      defaultChecked,
      required,
      disabled,
      value = "on",
      onCheckedChange,
      form,
      ...switchProps
    } = props;
    const [button, setButton] = reactExports.useState(null);
    const composedRefs = useComposedRefs(forwardedRef, (node) => setButton(node));
    const hasConsumerStoppedPropagationRef = reactExports.useRef(false);
    const isFormControl = button ? form || !!button.closest("form") : true;
    const [checked, setChecked] = useControllableState({
      prop: checkedProp,
      defaultProp: defaultChecked ?? false,
      onChange: onCheckedChange,
      caller: SWITCH_NAME
    });
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(SwitchProvider, { scope: __scopeSwitch, checked, disabled, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Primitive.button,
        {
          type: "button",
          role: "switch",
          "aria-checked": checked,
          "aria-required": required,
          "data-state": getState(checked),
          "data-disabled": disabled ? "" : void 0,
          disabled,
          value,
          ...switchProps,
          ref: composedRefs,
          onClick: composeEventHandlers(props.onClick, (event) => {
            setChecked((prevChecked) => !prevChecked);
            if (isFormControl) {
              hasConsumerStoppedPropagationRef.current = event.isPropagationStopped();
              if (!hasConsumerStoppedPropagationRef.current) event.stopPropagation();
            }
          })
        }
      ),
      isFormControl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        SwitchBubbleInput,
        {
          control: button,
          bubbles: !hasConsumerStoppedPropagationRef.current,
          name,
          value,
          checked,
          required,
          disabled,
          form,
          style: { transform: "translateX(-100%)" }
        }
      )
    ] });
  }
);
Switch$1.displayName = SWITCH_NAME;
var THUMB_NAME = "SwitchThumb";
var SwitchThumb = reactExports.forwardRef(
  (props, forwardedRef) => {
    const { __scopeSwitch, ...thumbProps } = props;
    const context = useSwitchContext(THUMB_NAME, __scopeSwitch);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      Primitive.span,
      {
        "data-state": getState(context.checked),
        "data-disabled": context.disabled ? "" : void 0,
        ...thumbProps,
        ref: forwardedRef
      }
    );
  }
);
SwitchThumb.displayName = THUMB_NAME;
var BUBBLE_INPUT_NAME = "SwitchBubbleInput";
var SwitchBubbleInput = reactExports.forwardRef(
  ({
    __scopeSwitch,
    control,
    checked,
    bubbles = true,
    ...props
  }, forwardedRef) => {
    const ref = reactExports.useRef(null);
    const composedRefs = useComposedRefs(ref, forwardedRef);
    const prevChecked = usePrevious(checked);
    const controlSize = useSize(control);
    reactExports.useEffect(() => {
      const input = ref.current;
      if (!input) return;
      const inputProto = window.HTMLInputElement.prototype;
      const descriptor = Object.getOwnPropertyDescriptor(
        inputProto,
        "checked"
      );
      const setChecked = descriptor.set;
      if (prevChecked !== checked && setChecked) {
        const event = new Event("click", { bubbles });
        setChecked.call(input, checked);
        input.dispatchEvent(event);
      }
    }, [prevChecked, checked, bubbles]);
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "input",
      {
        type: "checkbox",
        "aria-hidden": true,
        defaultChecked: checked,
        ...props,
        tabIndex: -1,
        ref: composedRefs,
        style: {
          ...props.style,
          ...controlSize,
          position: "absolute",
          pointerEvents: "none",
          opacity: 0,
          margin: 0
        }
      }
    );
  }
);
SwitchBubbleInput.displayName = BUBBLE_INPUT_NAME;
function getState(checked) {
  return checked ? "checked" : "unchecked";
}
var Root = Switch$1;
var Thumb = SwitchThumb;
function Switch({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "switch",
      className: cn(
        "peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
        className
      ),
      ...props,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Thumb,
        {
          "data-slot": "switch-thumb",
          className: cn(
            "bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0"
          )
        }
      )
    }
  );
}
const ROLE_CFG = {
  [StaffRole.doctor]: {
    label: "Doctor",
    cls: "bg-primary/10 text-primary border-primary/20",
    avatarCls: "bg-primary/10 text-primary"
  },
  [StaffRole.receptionist]: {
    label: "Receptionist",
    cls: "bg-secondary/10 text-secondary border-secondary/20",
    avatarCls: "bg-secondary/10 text-secondary"
  },
  [StaffRole.admin]: {
    label: "Admin",
    cls: "bg-accent/10 text-accent border-accent/20",
    avatarCls: "bg-accent/10 text-accent"
  }
};
const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday"
];
const HOURS = Array.from({ length: 24 }, (_, i) => i);
function RoleBadge({ role }) {
  const cfg = ROLE_CFG[role] ?? {
    label: role,
    cls: "bg-muted text-muted-foreground"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: `text-xs font-medium ${cfg.cls}`, children: cfg.label });
}
function EditStaffDialog({
  member,
  open,
  onClose
}) {
  const updateStaff = useUpdateStaffMember();
  const [form, setForm] = reactExports.useState({
    firstName: member.firstName,
    lastName: member.lastName,
    email: member.email,
    phone: member.phone,
    specialization: member.specialization
  });
  const set = (k, v) => setForm((prev) => ({ ...prev, [k]: v }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateStaff.mutateAsync({
        staffId: member.id,
        input: {
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          role: member.role,
          specialization: form.specialization
        }
      });
      ue.success("Staff member updated successfully");
      onClose();
    } catch {
      ue.error("Failed to update staff member");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange: (o) => !o && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "staff_detail.edit_dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Edit Staff Member" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4 mt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ef-first", children: "First Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ef-first",
              value: form.firstName,
              onChange: (e) => set("firstName", e.target.value),
              "data-ocid": "staff_detail.edit_first_name_input",
              required: true
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ef-last", children: "Last Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ef-last",
              value: form.lastName,
              onChange: (e) => set("lastName", e.target.value),
              "data-ocid": "staff_detail.edit_last_name_input",
              required: true
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ef-email", children: "Email" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "ef-email",
            type: "email",
            value: form.email,
            onChange: (e) => set("email", e.target.value),
            "data-ocid": "staff_detail.edit_email_input",
            required: true
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ef-phone", children: "Phone" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "ef-phone",
            value: form.phone,
            onChange: (e) => set("phone", e.target.value),
            "data-ocid": "staff_detail.edit_phone_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ef-spec", children: "Specialization" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            id: "ef-spec",
            value: form.specialization,
            onChange: (e) => set("specialization", e.target.value),
            "data-ocid": "staff_detail.edit_specialization_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-md bg-muted/50 p-3 text-xs text-muted-foreground border border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-3.5 h-3.5 inline mr-1" }),
        "Role cannot be changed after creation"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            className: "flex-1",
            onClick: onClose,
            "data-ocid": "staff_detail.edit_cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "submit",
            className: "flex-1",
            disabled: updateStaff.isPending,
            "data-ocid": "staff_detail.edit_save_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-4 h-4 mr-1.5" }),
              updateStaff.isPending ? "Saving..." : "Save Changes"
            ]
          }
        )
      ] })
    ] })
  ] }) });
}
function AvailabilityTab({ staffId }) {
  const { data: availability, isLoading } = useGetProviderAvailability(staffId);
  const setAvailability = useSetProviderAvailability();
  const [schedule, setSchedule] = reactExports.useState(
    DAYS.map((_, i) => ({
      dayOfWeek: BigInt(i),
      isAvailable: i < 5,
      startHour: BigInt(9),
      startMinute: BigInt(0),
      endHour: BigInt(17),
      endMinute: BigInt(0)
    }))
  );
  const [editing, setEditing] = reactExports.useState(false);
  reactExports.useEffect(() => {
    if ((availability == null ? void 0 : availability.weeklySchedule) && availability.weeklySchedule.length > 0) {
      const merged = DAYS.map((_, i) => {
        const existing = availability.weeklySchedule.find(
          (e) => Number(e.dayOfWeek) === i
        );
        return existing ?? {
          dayOfWeek: BigInt(i),
          isAvailable: false,
          startHour: BigInt(9),
          startMinute: BigInt(0),
          endHour: BigInt(17),
          endMinute: BigInt(0)
        };
      });
      setSchedule(merged);
    }
  }, [availability]);
  const updateDay = (dayIdx, updates) => {
    setSchedule(
      (prev) => prev.map((d, i) => i === dayIdx ? { ...d, ...updates } : d)
    );
  };
  const handleSave = async () => {
    try {
      await setAvailability.mutateAsync({
        staffId,
        weeklySchedule: schedule,
        blockedDates: (availability == null ? void 0 : availability.blockedDates) ?? [],
        appointmentDurationMinutes: (availability == null ? void 0 : availability.appointmentDurationMinutes) ?? BigInt(30)
      });
      ue.success("Availability saved");
      setEditing(false);
    } catch {
      ue.error("Failed to save availability");
    }
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5 space-y-3", children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 rounded-lg" }, n)) }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(CardHeader, { className: "pb-3 flex flex-row items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 text-primary" }),
        "Weekly Schedule"
      ] }),
      editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            size: "sm",
            onClick: () => setEditing(false),
            "data-ocid": "staff_detail.availability_cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            type: "button",
            size: "sm",
            onClick: handleSave,
            disabled: setAvailability.isPending,
            "data-ocid": "staff_detail.availability_save_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { className: "w-3.5 h-3.5 mr-1" }),
              setAvailability.isPending ? "Saving..." : "Save"
            ]
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          type: "button",
          variant: "outline",
          size: "sm",
          onClick: () => setEditing(true),
          "data-ocid": "staff_detail.availability_edit_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-3.5 h-3.5 mr-1" }),
            "Edit"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4 pt-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: schedule.map((day, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `flex items-center gap-3 p-3 rounded-lg border transition-colors ${day.isAvailable ? "border-border bg-card" : "border-border bg-muted/30 opacity-60"}`,
        "data-ocid": `staff_detail.availability.${i + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: DAYS[i] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              checked: day.isAvailable,
              disabled: !editing,
              onCheckedChange: (checked) => updateDay(i, { isAvailable: checked }),
              "data-ocid": `staff_detail.availability_toggle.${i + 1}`
            }
          ),
          day.isAvailable ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" }),
            editing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: String(day.startHour),
                  onValueChange: (v) => updateDay(i, { startHour: BigInt(v) }),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "h-7 w-20 text-xs",
                        "data-ocid": `staff_detail.start_hour.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: HOURS.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: String(h), children: [
                      String(h).padStart(2, "0"),
                      ":00"
                    ] }, h)) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "to" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Select,
                {
                  value: String(day.endHour),
                  onValueChange: (v) => updateDay(i, { endHour: BigInt(v) }),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      SelectTrigger,
                      {
                        className: "h-7 w-20 text-xs",
                        "data-ocid": `staff_detail.end_hour.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: HOURS.map((h) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: String(h), children: [
                      String(h).padStart(2, "0"),
                      ":00"
                    ] }, h)) })
                  ]
                }
              )
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-muted-foreground", children: [
              String(Number(day.startHour)).padStart(2, "0"),
              ":00 –",
              " ",
              String(Number(day.endHour)).padStart(2, "0"),
              ":00"
            ] })
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground flex-1", children: "Not available" })
        ]
      },
      DAYS[i]
    )) }) })
  ] });
}
function ProfileTab({ member }) {
  const hireDate = new Date(
    Number(member.createdAt) / 1e6
  ).toLocaleDateString();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-primary" }),
        "Contact Information"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4 pt-0 space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "data-label", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground mt-0.5 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" }),
            member.email
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "data-label", children: "Phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground mt-0.5 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" }),
            member.phone || "—"
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-4 h-4 text-primary" }),
        "Professional Information"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4 pt-0 space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
        member.specialization && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "data-label", children: "Specialization" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-foreground mt-0.5 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { className: "w-3.5 h-3.5 text-muted-foreground shrink-0" }),
            member.specialization
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "data-label", children: "Hire Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mt-0.5", children: hireDate })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-4 h-4 text-primary" }),
        "Role & Permissions"
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-4 pt-0 space-y-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(RoleBadge, { role: member.role }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: member.role === StaffRole.admin ? "Full system access — can manage staff, patients, billing" : member.role === StaffRole.doctor ? "Can view patients, manage appointments, write medical records" : "Can manage appointments and patient registration" })
      ] }) })
    ] })
  ] });
}
function StaffDetailPage() {
  var _a;
  const { id } = useParams({ from: "/protected/staff/$id" });
  const navigate = useNavigate();
  const { role: currentUserRole } = useAuth();
  const staffId = BigInt(id);
  const { data: member, isLoading } = useGetStaff(staffId);
  const deactivateMutation = useDeactivateStaffMember();
  const [editOpen, setEditOpen] = reactExports.useState(false);
  const isAdmin = currentUserRole === "admin";
  const handleDeactivate = async () => {
    try {
      await deactivateMutation.mutateAsync(staffId);
      ue.success(
        (member == null ? void 0 : member.isActive) ? "Staff member deactivated" : "Staff member activated"
      );
    } catch {
      ue.error("Operation failed");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 md:p-7 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "icon",
          onClick: () => navigate({ to: "/staff" }),
          "data-ocid": "staff_detail.back_button",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-xl font-bold text-foreground", children: "Staff Profile" })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 rounded-xl" })
    ] }) : !member ? /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      CardContent,
      {
        className: "p-6 text-center text-muted-foreground",
        "data-ocid": "staff_detail.error_state",
        children: "Staff member not found"
      }
    ) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "border-border bg-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "w-16 h-16 border-2 border-border shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          AvatarFallback,
          {
            className: `text-lg font-bold ${((_a = ROLE_CFG[member.role]) == null ? void 0 : _a.avatarCls) ?? "bg-muted text-muted-foreground"}`,
            children: [
              member.firstName[0],
              member.lastName[0]
            ]
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-xl font-bold text-foreground", children: [
              member.firstName,
              " ",
              member.lastName
            ] }),
            member.specialization && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5 flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { className: "w-3.5 h-3.5" }),
              member.specialization
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-2 flex-wrap", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(RoleBadge, { role: member.role }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: member.isActive ? "bg-green-50 text-green-700 border-green-200 text-xs" : "bg-muted text-muted-foreground text-xs",
                  children: member.isActive ? "Active" : "Inactive"
                }
              )
            ] })
          ] }),
          isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                type: "button",
                variant: "outline",
                size: "sm",
                onClick: () => setEditOpen(true),
                "data-ocid": "staff_detail.edit_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { className: "w-3.5 h-3.5 mr-1.5" }),
                  "Edit"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialog, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTrigger, { asChild: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "button",
                  variant: member.isActive ? "destructive" : "outline",
                  size: "sm",
                  "data-ocid": "staff_detail.deactivate_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(UserX, { className: "w-3.5 h-3.5 mr-1.5" }),
                    member.isActive ? "Deactivate" : "Reactivate"
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogContent, { "data-ocid": "staff_detail.deactivate_dialog", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogTitle, { children: [
                    member.isActive ? "Deactivate" : "Reactivate",
                    " ",
                    "Staff Member?"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { children: member.isActive ? `${member.firstName} ${member.lastName} will lose access to the system. You can reactivate them later.` : `${member.firstName} ${member.lastName} will regain access to the system.` })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogCancel, { "data-ocid": "staff_detail.deactivate_cancel_button", children: "Cancel" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    AlertDialogAction,
                    {
                      onClick: handleDeactivate,
                      className: member.isActive ? "bg-destructive text-destructive-foreground hover:bg-destructive/90" : "",
                      "data-ocid": "staff_detail.deactivate_confirm_button",
                      children: deactivateMutation.isPending ? "Processing..." : "Confirm"
                    }
                  )
                ] })
              ] })
            ] })
          ] })
        ] }) })
      ] }) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "profile", "data-ocid": "staff_detail.tabs", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsTrigger, { value: "profile", "data-ocid": "staff_detail.profile_tab", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 mr-1.5" }),
            "Profile"
          ] }),
          member.role === StaffRole.doctor && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            TabsTrigger,
            {
              value: "availability",
              "data-ocid": "staff_detail.availability_tab",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-4 h-4 mr-1.5" }),
                "Availability"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "profile", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProfileTab, { member }) }),
        member.role === StaffRole.doctor && /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "availability", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvailabilityTab, { staffId: member.id }) })
      ] }),
      editOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
        EditStaffDialog,
        {
          member,
          open: editOpen,
          onClose: () => setEditOpen(false)
        }
      )
    ] })
  ] });
}
export {
  StaffDetailPage as default
};
