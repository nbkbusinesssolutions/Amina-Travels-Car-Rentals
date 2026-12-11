import { createContext, useCallback, useContext, useMemo, useReducer, type ReactNode } from "react";
import { categories, type Category, type Vehicle } from "@/data/ameena-fleet";
import { whatsappLink } from "@/lib/ameena";
import {
  createEmptyEnquiryDraft,
  getServiceLabel,
  getVehicleById,
  istToday,
  reconcileCategorySwitch,
  type AirportDirection,
  type CorporateSchedule,
  type EnquiryCategory,
  type EnquiryDraft,
  type EnquiryIntent,
  type ServiceCategory,
} from "@/lib/enquiry-schema";

export { istToday };
export type { EnquiryCategory, EnquiryIntent };

/**
 * Shared, in-memory, non-PII enquiry context across all routes.
 * Uses a single atomic reducer so cross-field reconciliation and route-entry
 * updates never call nested state setters during React render/updater replay.
 */
export type Enquiry = {
  category: EnquiryCategory;
  vehicleId?: string;
  vehicleName?: string;
  travelDate: string; // ISO yyyy-mm-dd, "" when not set
  returnDate: string; // ISO yyyy-mm-dd, "" when not set
  intent?: EnquiryIntent;
};

export type EnquiryStep = 1 | 2;

const RANGE_CATEGORIES: ReadonlyArray<EnquiryCategory> = ["", "selfdrive", "bike"];

type EnquiryEntryParams = {
  vehicle?: string | undefined;
  service?: string | undefined;
  intent?: string | undefined;
};

type StoreState = {
  draft: EnquiryDraft;
  intent?: EnquiryIntent;
  step: EnquiryStep;
  reconcileNotice: string;
};

type StoreAction =
  | { type: "SET_STEP"; step: EnquiryStep }
  | { type: "CLEAR_NOTICE" }
  | { type: "SET_ENQUIRY"; next: Enquiry }
  | { type: "UPDATE_DRAFT"; updater: (prev: EnquiryDraft) => EnquiryDraft }
  | { type: "SET_CATEGORY"; nextCategory: EnquiryCategory }
  | { type: "SET_AIRPORT_DIRECTION"; direction: AirportDirection }
  | { type: "SET_CORPORATE_SCHEDULE"; schedule: CorporateSchedule }
  | { type: "SELECT_SERVICE"; category: EnquiryCategory }
  | { type: "SELECT_VEHICLE"; vehicle: Vehicle }
  | { type: "SELECT_HELP"; category: EnquiryCategory }
  | { type: "APPLY_ROUTE_ENTRY"; params: EnquiryEntryParams }
  | { type: "CLEAR_DATES" }
  | { type: "CLEAR_ALL" };

const INITIAL_STORE_STATE: StoreState = {
  draft: createEmptyEnquiryDraft(),
  step: 1,
  reconcileNotice: "",
};

const VALID_SERVICE_SET = new Set<string>(
  categories.filter((c) => c.id !== "all").map((c) => c.id),
);

function toValidServiceCategory(raw: string | undefined): ServiceCategory | undefined {
  if (raw && VALID_SERVICE_SET.has(raw)) return raw as ServiceCategory;
  return undefined;
}

function storeReducer(state: StoreState, action: StoreAction): StoreState {
  switch (action.type) {
    case "SET_STEP":
      return { ...state, step: action.step };

    case "CLEAR_NOTICE":
      return { ...state, reconcileNotice: "" };

    case "SET_ENQUIRY": {
      const switched = reconcileCategorySwitch(state.draft, action.next.category);
      const chosen = action.next.vehicleId ? getVehicleById(action.next.vehicleId) : undefined;
      const vehicleMatches = Boolean(chosen && chosen.category === action.next.category);
      return {
        draft: {
          ...switched.nextDraft,
          category: action.next.category,
          travelDate: action.next.travelDate,
          returnDate: RANGE_CATEGORIES.includes(action.next.category) ? action.next.returnDate : "",
          ...(vehicleMatches && chosen
            ? { vehicleMode: "vehicle" as const, vehicleId: chosen.id }
            : {}),
        },
        ...(action.next.intent ? { intent: action.next.intent } : {}),
        step: 1,
        reconcileNotice: "",
      };
    }

    case "UPDATE_DRAFT":
      return {
        ...state,
        draft: action.updater(state.draft),
      };

    case "SET_CATEGORY": {
      const { nextDraft, notice } = reconcileCategorySwitch(state.draft, action.nextCategory);
      return {
        ...state,
        draft: nextDraft,
        intent: "service",
        reconcileNotice: notice,
      };
    }

    case "SET_AIRPORT_DIRECTION": {
      const base =
        state.draft.category === "airport"
          ? state.draft
          : reconcileCategorySwitch(state.draft, "airport").nextDraft;
      return {
        ...state,
        draft: {
          ...base,
          category: "airport",
          airport: { ...base.airport, direction: action.direction },
        },
      };
    }

    case "SET_CORPORATE_SCHEDULE": {
      const base =
        state.draft.category === "corporate"
          ? state.draft
          : reconcileCategorySwitch(state.draft, "corporate").nextDraft;
      return {
        ...state,
        draft: {
          ...base,
          category: "corporate",
          corporate: { ...base.corporate, schedule: action.schedule },
        },
      };
    }

    case "SELECT_SERVICE": {
      const { nextDraft, notice } = reconcileCategorySwitch(state.draft, action.category);
      return {
        draft: nextDraft,
        intent: "service",
        step: 1,
        reconcileNotice: notice || state.reconcileNotice,
      };
    }

    case "SELECT_VEHICLE": {
      const { nextDraft, notice } = reconcileCategorySwitch(state.draft, action.vehicle.category);
      return {
        draft: {
          ...nextDraft,
          category: action.vehicle.category,
          vehicleMode: "vehicle",
          vehicleId: action.vehicle.id,
        },
        intent: "vehicle",
        step: 1,
        reconcileNotice: notice || state.reconcileNotice,
      };
    }

    case "SELECT_HELP": {
      const base =
        action.category && state.draft.category !== action.category
          ? reconcileCategorySwitch(state.draft, action.category).nextDraft
          : {
              ...state.draft,
              ...(action.category ? { category: action.category } : {}),
            };
      return {
        ...state,
        draft: {
          ...base,
          vehicleMode: "help",
          vehicleId: "",
        },
        intent: "help",
        step: 1,
      };
    }

    case "APPLY_ROUTE_ENTRY": {
      const validService = toValidServiceCategory(action.params.service);
      const requestedVehicleId = action.params.vehicle?.trim();

      if (requestedVehicleId) {
        const chosen = getVehicleById(requestedVehicleId);
        if (chosen) {
          const { nextDraft, notice } = reconcileCategorySwitch(state.draft, chosen.category);
          const conflictNotice =
            validService && validService !== chosen.category
              ? `Selected ${chosen.name}, which belongs to ${getServiceLabel(chosen.category)}.`
              : notice;
          return {
            draft: {
              ...nextDraft,
              category: chosen.category,
              vehicleMode: "vehicle",
              vehicleId: chosen.id,
            },
            intent: "vehicle",
            step: 1,
            reconcileNotice: conflictNotice,
          };
        }

        const base = validService
          ? reconcileCategorySwitch(state.draft, validService).nextDraft
          : state.draft;
        return {
          draft: {
            ...base,
            vehicleMode: "help",
            vehicleId: "",
          },
          intent: "help",
          step: 1,
          reconcileNotice: "",
        };
      }

      if (validService) {
        const { nextDraft, notice } =
          state.draft.category === validService
            ? { nextDraft: state.draft, notice: "" }
            : reconcileCategorySwitch(state.draft, validService);
        return {
          draft:
            action.params.intent === "help"
              ? { ...nextDraft, vehicleMode: "help", vehicleId: "" }
              : nextDraft,
          intent: action.params.intent === "help" ? "help" : "service",
          step: 1,
          reconcileNotice: notice || state.reconcileNotice,
        };
      }

      if (action.params.intent === "help") {
        return {
          ...state,
          draft: {
            ...state.draft,
            vehicleMode: "help",
            vehicleId: "",
          },
          intent: "help",
          step: 1,
        };
      }

      return state;
    }

    case "CLEAR_DATES":
      return {
        ...state,
        draft: {
          ...state.draft,
          travelDate: "",
          returnDate: "",
          pickupTime: "",
          returnTime: "",
        },
      };

    case "CLEAR_ALL":
      return INITIAL_STORE_STATE;
  }
}

type EnquiryContextValue = {
  enquiry: Enquiry;
  draft: EnquiryDraft;
  step: EnquiryStep;
  reconcileNotice: string;
  setStep: (next: EnquiryStep) => void;
  clearReconcileNotice: () => void;
  setEnquiry: (next: Enquiry) => void;
  updateDraft: (updater: (prev: EnquiryDraft) => EnquiryDraft) => void;
  setDraftCategory: (nextCategory: EnquiryCategory) => void;
  setAirportDirection: (direction: AirportDirection) => void;
  setCorporateSchedule: (schedule: CorporateSchedule) => void;
  selectServiceContext: (category: EnquiryCategory) => void;
  selectVehicleContext: (vehicle: Vehicle) => void;
  selectHelpContext: (category?: EnquiryCategory) => void;
  applyRouteEntryParams: (params: EnquiryEntryParams) => { invalidVehicleId?: string };
  clearDates: () => void;
  clearEnquiry: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

function projectEnquiry(draft: EnquiryDraft, intent?: EnquiryIntent): Enquiry {
  const chosen = draft.vehicleMode === "vehicle" ? getVehicleById(draft.vehicleId) : undefined;
  return {
    category: draft.category,
    travelDate: draft.travelDate,
    returnDate: RANGE_CATEGORIES.includes(draft.category) ? draft.returnDate : "",
    ...(chosen ? { vehicleId: chosen.id, vehicleName: chosen.name } : {}),
    ...(intent ? { intent } : {}),
  };
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(storeReducer, INITIAL_STORE_STATE);

  const setStep = useCallback((next: EnquiryStep) => {
    dispatch({ type: "SET_STEP", step: next });
  }, []);

  const clearReconcileNotice = useCallback(() => {
    dispatch({ type: "CLEAR_NOTICE" });
  }, []);

  const setEnquiry = useCallback((next: Enquiry) => {
    dispatch({ type: "SET_ENQUIRY", next });
  }, []);

  const updateDraft = useCallback((updater: (prev: EnquiryDraft) => EnquiryDraft) => {
    dispatch({ type: "UPDATE_DRAFT", updater });
  }, []);

  const setDraftCategory = useCallback((nextCategory: EnquiryCategory) => {
    dispatch({ type: "SET_CATEGORY", nextCategory });
  }, []);

  const setAirportDirection = useCallback((direction: AirportDirection) => {
    dispatch({ type: "SET_AIRPORT_DIRECTION", direction });
  }, []);

  const setCorporateSchedule = useCallback((schedule: CorporateSchedule) => {
    dispatch({ type: "SET_CORPORATE_SCHEDULE", schedule });
  }, []);

  const selectServiceContext = useCallback((category: EnquiryCategory) => {
    dispatch({ type: "SELECT_SERVICE", category });
  }, []);

  const selectVehicleContext = useCallback((vehicle: Vehicle) => {
    dispatch({ type: "SELECT_VEHICLE", vehicle });
  }, []);

  const selectHelpContext = useCallback((category: EnquiryCategory = "") => {
    dispatch({ type: "SELECT_HELP", category });
  }, []);

  const applyRouteEntryParams = useCallback(
    (params: EnquiryEntryParams): { invalidVehicleId?: string } => {
      dispatch({ type: "APPLY_ROUTE_ENTRY", params });
      const requestedVehicleId = params.vehicle?.trim();
      if (requestedVehicleId && !getVehicleById(requestedVehicleId)) {
        return { invalidVehicleId: requestedVehicleId };
      }
      return {};
    },
    [],
  );

  const clearDates = useCallback(() => {
    dispatch({ type: "CLEAR_DATES" });
  }, []);

  const clearEnquiry = useCallback(() => {
    dispatch({ type: "CLEAR_ALL" });
  }, []);

  const enquiry = useMemo(
    () => projectEnquiry(state.draft, state.intent),
    [state.draft, state.intent],
  );

  const value = useMemo<EnquiryContextValue>(
    () => ({
      enquiry,
      draft: state.draft,
      step: state.step,
      reconcileNotice: state.reconcileNotice,
      setStep,
      clearReconcileNotice,
      setEnquiry,
      updateDraft,
      setDraftCategory,
      setAirportDirection,
      setCorporateSchedule,
      selectServiceContext,
      selectVehicleContext,
      selectHelpContext,
      applyRouteEntryParams,
      clearDates,
      clearEnquiry,
    }),
    [
      enquiry,
      state.draft,
      state.step,
      state.reconcileNotice,
      setStep,
      clearReconcileNotice,
      setEnquiry,
      updateDraft,
      setDraftCategory,
      setAirportDirection,
      setCorporateSchedule,
      selectServiceContext,
      selectVehicleContext,
      selectHelpContext,
      applyRouteEntryParams,
      clearDates,
      clearEnquiry,
    ],
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used within an EnquiryProvider");
  return ctx;
}

/** Renders any dates on the enquiry as extra lines for a WhatsApp message. Empty when nothing is set. */
export function enquiryDateLines(enquiry: Enquiry): string {
  const lines: string[] = [];
  if (enquiry.travelDate) lines.push(`Travel date: ${enquiry.travelDate}`);
  if (enquiry.returnDate && RANGE_CATEGORIES.includes(enquiry.category)) {
    lines.push(`Return date: ${enquiry.returnDate}`);
  }
  return lines.join("\n");
}

/** Builds a structured WhatsApp quotation URL preserving service, vehicle, dates, and optional notes without PII. */
export function buildEnquiryWhatsappUrl(options: {
  enquiry: Enquiry;
  category?: EnquiryCategory;
  vehicle?: Vehicle;
  intent?: EnquiryIntent;
  extraNotes?: string[];
}): string {
  const effectiveCategory =
    options.vehicle?.category ?? options.category ?? options.enquiry.category;
  const serviceLabel = categories.find((c) => c.id === effectiveCategory)?.name;
  const effectiveVehicleName =
    options.vehicle?.name ??
    (options.intent === "help"
      ? "Help me choose"
      : options.enquiry.vehicleId && options.enquiry.category === effectiveCategory
        ? options.enquiry.vehicleName
        : undefined);

  const lines = ["Hello Ameena Travels, I would like a rental quotation."];
  if (serviceLabel && effectiveCategory) {
    lines.push(`Service: ${serviceLabel}`);
  }
  if (effectiveVehicleName) {
    lines.push(`Vehicle: ${effectiveVehicleName}`);
  } else if (options.intent === "help") {
    lines.push("Vehicle: Help me choose");
  }

  const dates = enquiryDateLines({
    ...options.enquiry,
    category: effectiveCategory,
  });
  if (dates) lines.push(dates);

  if (options.extraNotes) {
    for (const note of options.extraNotes) {
      if (note.trim()) lines.push(note.trim());
    }
  }

  lines.push("Please confirm availability, quotation and applicable rental requirements.");
  return whatsappLink(lines.join("\n"));
}
