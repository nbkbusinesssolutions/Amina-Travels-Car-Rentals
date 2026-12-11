import { categories, vehicles, type Category, type Vehicle } from "@/data/ameena-fleet";
import { whatsappLink } from "@/lib/ameena";

export type ServiceCategory = Exclude<Category, "all">;
export type EnquiryCategory = ServiceCategory | "";
export type EnquiryIntent = "vehicle" | "service" | "help";
export type AirportDirection = "pickup" | "drop";
export type CorporateSchedule = "one-time" | "recurring";

export type EnquiryFieldId =
  | "category"
  | "vehicleId"
  | "travelDate"
  | "returnDate"
  | "pickupTime"
  | "returnTime"
  | "selfdrive.passengers"
  | "wedding.eventVenue"
  | "airport.direction"
  | "airport.pickupLocation"
  | "airport.dropDestination"
  | "airport.passengers"
  | "corporate.schedule"
  | "corporate.journeyPurpose"
  | "corporate.passengers"
  | "bus.passengers"
  | "bus.pickupLocation"
  | "bus.destination"
  | "notes";

export type EnquiryDraft = {
  category: EnquiryCategory;
  vehicleMode: "vehicle" | "help";
  vehicleId: string;
  travelDate: string;
  returnDate: string;
  pickupTime: string;
  returnTime: string;
  timeTbc: boolean;
  selfdrive: {
    pickupArea: string;
    destination: string;
    passengers: string;
  };
  wedding: {
    eventVenue: string;
    pickupArea: string;
    duration: string;
  };
  airport: {
    direction: AirportDirection;
    pickupLocation: string;
    dropDestination: string;
    flightInfo: string;
    passengers: string;
    luggage: string;
  };
  corporate: {
    schedule: CorporateSchedule;
    recurringDetails: string;
    journeyPurpose: string;
    pickupLocation: string;
    passengers: string;
    companyName: string;
  };
  bus: {
    passengers: string;
    pickupLocation: string;
    destination: string;
    itinerary: string;
    luggage: string;
  };
  bike: {
    pickupArea: string;
  };
  notes: string;
};

export type EnquiryReviewItem = {
  label: string;
  value: string;
};

export type EnquiryValidationError = {
  field: EnquiryFieldId;
  message: string;
};

export type EnquiryValidationResult = {
  valid: boolean;
  errors: Partial<Record<EnquiryFieldId, string>>;
  errorList: EnquiryValidationError[];
};

export const MAX_NOTES_LENGTH = 500;

export function createEmptyEnquiryDraft(
  overrides: Partial<Pick<EnquiryDraft, "category" | "vehicleMode" | "vehicleId">> = {},
): EnquiryDraft {
  return {
    category: overrides.category ?? "",
    vehicleMode: overrides.vehicleMode ?? "help",
    vehicleId: overrides.vehicleId ?? "",
    travelDate: "",
    returnDate: "",
    pickupTime: "",
    returnTime: "",
    timeTbc: false,
    selfdrive: { pickupArea: "", destination: "", passengers: "" },
    wedding: { eventVenue: "", pickupArea: "", duration: "" },
    airport: {
      direction: "pickup",
      pickupLocation: "",
      dropDestination: "",
      flightInfo: "",
      passengers: "",
      luggage: "",
    },
    corporate: {
      schedule: "one-time",
      recurringDetails: "",
      journeyPurpose: "",
      pickupLocation: "",
      passengers: "",
      companyName: "",
    },
    bus: {
      passengers: "",
      pickupLocation: "",
      destination: "",
      itinerary: "",
      luggage: "",
    },
    bike: { pickupArea: "" },
    notes: "",
  };
}

export function getServiceLabel(category: EnquiryCategory): string {
  return categories.find((item) => item.id === category)?.name ?? "";
}

export function getVehicleById(id: string | undefined): Vehicle | undefined {
  if (!id) return undefined;
  return vehicles.find((item) => item.id === id);
}

export function getVehiclesForCategory(category: EnquiryCategory): Vehicle[] {
  if (!category) return [];
  return vehicles.filter((item) => item.category === category);
}

export function isRangeService(category: EnquiryCategory): boolean {
  return category === "selfdrive" || category === "bike";
}

export function allowsOptionalReturnDate(category: EnquiryCategory): boolean {
  return category === "selfdrive" || category === "bike" || category === "bus";
}

/** Today's calendar date in Asia/Kolkata (IST) as YYYY-MM-DD. */
export function istToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Current time-of-day minutes (0..1439) in Asia/Kolkata (IST). */
export function istNowMinutes(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  return hour * 60 + minute;
}

/** Validates real YYYY-MM-DD calendar date (e.g., rejects 2026-02-30). */
export function isValidIsoDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return false;
  const utc = new Date(Date.UTC(year, month - 1, day));
  return (
    utc.getUTCFullYear() === year && utc.getUTCMonth() === month - 1 && utc.getUTCDate() === day
  );
}

export function parseTimeMinutes(value: string): number | null {
  const match = /^(\d{2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  return hour * 60 + minute;
}

export function isPositiveWholeNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!/^\d+$/.test(trimmed)) return false;
  return Number(trimmed) > 0;
}

export function formatHumanDate(isoDate: string): string {
  if (!isValidIsoDate(isoDate)) return isoDate;
  const [y, m, d] = isoDate.split("-").map(Number);
  const utcMidday = new Date(Date.UTC(y ?? 2026, (m ?? 1) - 1, d ?? 1, 6, 30, 0));
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(utcMidday);
}

export function formatHumanTime(hhmm: string): string {
  const mins = parseTimeMinutes(hhmm);
  if (mins === null) return hhmm;
  const hour24 = Math.floor(mins / 60);
  const minute = mins % 60;
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${String(minute).padStart(2, "0")} ${period}`;
}

/**
 * Reconciles state when switching service categories:
 * preserves compatible dates (`travelDate`, and `returnDate`/`returnTime` only between
 * range services) and explicitly clears incompatible vehicle selection, locations, and notes.
 */
export function reconcileCategorySwitch(
  current: EnquiryDraft,
  nextCategory: EnquiryCategory,
): { nextDraft: EnquiryDraft; notice: string } {
  if (current.category === nextCategory) {
    return { nextDraft: current, notice: "" };
  }

  const prevLabel = getServiceLabel(current.category);
  const nextLabel = getServiceLabel(nextCategory);
  const keepsRange =
    (isRangeService(current.category) || current.category === "") &&
    allowsOptionalReturnDate(nextCategory);

  const selectedVehicle = getVehicleById(current.vehicleId);
  const vehicleMatches = Boolean(selectedVehicle && selectedVehicle.category === nextCategory);

  const clearedItems: string[] = [];
  if (current.vehicleMode === "vehicle" && current.vehicleId && !vehicleMatches) {
    clearedItems.push("selected vehicle");
  }
  if (!keepsRange && (current.returnDate || current.returnTime)) {
    clearedItems.push("return date and time");
  }
  if (current.category && current.notes.trim()) {
    clearedItems.push("previous notes");
  }

  const nextDraft: EnquiryDraft = {
    ...createEmptyEnquiryDraft({
      category: nextCategory,
      vehicleMode: vehicleMatches ? "vehicle" : "help",
      vehicleId: vehicleMatches && selectedVehicle ? selectedVehicle.id : "",
    }),
    travelDate: current.travelDate,
    returnDate: keepsRange ? current.returnDate : "",
    pickupTime: current.pickupTime,
    returnTime: keepsRange ? current.returnTime : "",
    timeTbc: nextCategory === "selfdrive" || nextCategory === "bike" ? false : current.timeTbc,
    selfdrive:
      current.category === "selfdrive" ? current.selfdrive : createEmptyEnquiryDraft().selfdrive,
    wedding: current.category === "wedding" ? current.wedding : createEmptyEnquiryDraft().wedding,
    airport: current.category === "airport" ? current.airport : createEmptyEnquiryDraft().airport,
    corporate:
      current.category === "corporate" ? current.corporate : createEmptyEnquiryDraft().corporate,
    bus: current.category === "bus" ? current.bus : createEmptyEnquiryDraft().bus,
    bike: current.category === "bike" ? current.bike : createEmptyEnquiryDraft().bike,
    notes: current.category === "" ? current.notes : "",
  };

  if (
    current.category !== "" &&
    nextCategory !== "" &&
    (clearedItems.length > 0 || current.travelDate)
  ) {
    const parts: string[] = [`Switched from ${prevLabel} to ${nextLabel}.`];
    if (clearedItems.length > 0) {
      parts.push(`Cleared incompatible ${clearedItems.join(", ")}.`);
    }
    if (current.travelDate) {
      parts.push("Carried your travel date forward—please verify it suits this service.");
    }
    return { nextDraft, notice: parts.join(" ") };
  }

  return { nextDraft, notice: "" };
}

export function validateEnquiryDraft(
  draft: EnquiryDraft,
  now: Date = new Date(),
): EnquiryValidationResult {
  const errors: Partial<Record<EnquiryFieldId, string>> = {};
  const errorList: EnquiryValidationError[] = [];

  const addError = (field: EnquiryFieldId, message: string) => {
    if (!errors[field]) {
      errors[field] = message;
      errorList.push({ field, message });
    }
  };

  const today = istToday(now);
  const nowMinutes = istNowMinutes(now);

  if (!draft.category) {
    addError("category", "Choose a service.");
    return { valid: false, errors, errorList };
  }

  if (draft.vehicleMode === "vehicle") {
    const chosen = getVehicleById(draft.vehicleId);
    if (!chosen || chosen.category !== draft.category) {
      addError("vehicleId", "Select a vehicle from this service or choose Help me choose.");
    }
  }

  const requiresStartDate =
    draft.category !== "corporate" || draft.corporate.schedule === "one-time";

  if (requiresStartDate && !draft.travelDate) {
    addError("travelDate", "Choose a current or future date.");
  } else if (draft.travelDate) {
    if (!isValidIsoDate(draft.travelDate)) {
      addError("travelDate", "Enter a valid calendar date.");
    } else if (draft.travelDate < today) {
      addError("travelDate", "Choose a current or future date.");
    }
  }

  const pickupMins = draft.pickupTime ? parseTimeMinutes(draft.pickupTime) : null;
  if (draft.pickupTime && pickupMins === null && !draft.timeTbc) {
    addError("pickupTime", "Enter a valid pickup time.");
  } else if (
    !draft.timeTbc &&
    draft.travelDate === today &&
    pickupMins !== null &&
    pickupMins < nowMinutes
  ) {
    addError("pickupTime", "Choose a current or future pickup time for today (IST).");
  }

  if (draft.category === "selfdrive" || draft.category === "bike") {
    if (!draft.returnDate) {
      addError("returnDate", "Enter a return date after pickup.");
    } else if (!isValidIsoDate(draft.returnDate)) {
      addError("returnDate", "Enter a valid return date.");
    } else if (draft.returnDate < today) {
      addError("returnDate", "Choose a current or future return date.");
    } else if (
      draft.travelDate &&
      isValidIsoDate(draft.travelDate) &&
      draft.returnDate < draft.travelDate
    ) {
      addError("returnDate", "Enter a return date on or after pickup.");
    }

    const returnMins = draft.returnTime ? parseTimeMinutes(draft.returnTime) : null;
    if (draft.returnTime && returnMins === null) {
      addError("returnTime", "Enter a valid return time.");
    }

    if (
      draft.travelDate &&
      draft.returnDate &&
      draft.travelDate === draft.returnDate &&
      isValidIsoDate(draft.travelDate)
    ) {
      if (pickupMins === null || returnMins === null || returnMins <= pickupMins) {
        if (pickupMins === null) {
          addError("pickupTime", "For a same-day rental, enter pickup and return times.");
        }
        addError(
          "returnTime",
          "For a same-day rental, enter pickup and return times with return after pickup.",
        );
      }
    }
  }

  if (draft.category === "selfdrive") {
    if (draft.selfdrive.passengers.trim() && !isPositiveWholeNumber(draft.selfdrive.passengers)) {
      addError("selfdrive.passengers", "Enter a positive whole number of passengers.");
    }
  }

  if (draft.category === "wedding") {
    if (!draft.wedding.eventVenue.trim()) {
      addError("wedding.eventVenue", "Enter the event venue or area.");
    }
  }

  if (draft.category === "airport") {
    if (draft.airport.direction !== "pickup" && draft.airport.direction !== "drop") {
      addError("airport.direction", "Select a transfer direction.");
    }
    if (!draft.timeTbc && pickupMins === null) {
      addError("pickupTime", "Enter a transfer time or choose To be confirmed.");
    }
    if (!draft.airport.pickupLocation.trim()) {
      addError("airport.pickupLocation", "Enter a pickup location.");
    }
    if (!draft.airport.dropDestination.trim()) {
      addError("airport.dropDestination", "Enter a drop-off destination.");
    }
    if (draft.airport.passengers.trim() && !isPositiveWholeNumber(draft.airport.passengers)) {
      addError("airport.passengers", "Enter a positive whole number of passengers.");
    }
  }

  if (draft.category === "corporate") {
    if (draft.corporate.schedule !== "one-time" && draft.corporate.schedule !== "recurring") {
      addError("corporate.schedule", "Select a corporate schedule.");
    }
    if (!draft.corporate.journeyPurpose.trim()) {
      addError("corporate.journeyPurpose", "Enter your destination or business requirement.");
    }
    if (draft.corporate.passengers.trim() && !isPositiveWholeNumber(draft.corporate.passengers)) {
      addError("corporate.passengers", "Enter a positive whole number of passengers.");
    }
  }

  if (draft.category === "bus") {
    if (!draft.bus.passengers.trim() || !isPositiveWholeNumber(draft.bus.passengers)) {
      addError("bus.passengers", "Enter a positive whole number of passengers.");
    }
    if (!draft.bus.pickupLocation.trim()) {
      addError("bus.pickupLocation", "Enter a pickup location.");
    }
    if (!draft.bus.destination.trim()) {
      addError("bus.destination", "Enter a destination.");
    }
    if (draft.returnDate) {
      if (!isValidIsoDate(draft.returnDate)) {
        addError("returnDate", "Enter a valid return date.");
      } else if (
        draft.travelDate &&
        isValidIsoDate(draft.travelDate) &&
        draft.returnDate < draft.travelDate
      ) {
        addError("returnDate", "Return date cannot precede the travel date.");
      }
      const returnMins = draft.returnTime ? parseTimeMinutes(draft.returnTime) : null;
      if (draft.returnTime && returnMins === null) {
        addError("returnTime", "Enter a valid return time.");
      } else if (
        draft.travelDate === draft.returnDate &&
        pickupMins !== null &&
        returnMins !== null &&
        returnMins <= pickupMins
      ) {
        addError("returnTime", "Return time must be after departure time on the same day.");
      }
    }
  }

  if (draft.notes.trim().length > MAX_NOTES_LENGTH) {
    addError("notes", `Keep additional requirements within ${MAX_NOTES_LENGTH} characters.`);
  }

  return {
    valid: errorList.length === 0,
    errors,
    errorList,
  };
}

/** Builds clean plain-language summary rows matching only the active service. */
export function buildEnquirySummaryItems(draft: EnquiryDraft): EnquiryReviewItem[] {
  const items: EnquiryReviewItem[] = [];
  const serviceLabel = getServiceLabel(draft.category);
  if (serviceLabel) items.push({ label: "Service", value: serviceLabel });

  const chosen = getVehicleById(draft.vehicleId);
  if (draft.vehicleMode === "vehicle" && chosen && chosen.category === draft.category) {
    items.push({ label: "Vehicle", value: chosen.name });
  } else {
    items.push({ label: "Vehicle", value: "Help me choose" });
  }

  const formattedDate = draft.travelDate ? formatHumanDate(draft.travelDate) : "";
  const formattedReturn = draft.returnDate ? formatHumanDate(draft.returnDate) : "";
  const formattedPickupTime = draft.pickupTime ? formatHumanTime(draft.pickupTime) : "";
  const formattedReturnTime = draft.returnTime ? formatHumanTime(draft.returnTime) : "";

  switch (draft.category) {
    case "selfdrive": {
      if (formattedDate) items.push({ label: "Pickup date", value: formattedDate });
      if (formattedPickupTime) items.push({ label: "Pickup time", value: formattedPickupTime });
      if (formattedReturn) items.push({ label: "Return date", value: formattedReturn });
      if (formattedReturnTime) items.push({ label: "Return time", value: formattedReturnTime });
      if (draft.selfdrive.pickupArea.trim()) {
        items.push({ label: "Pickup area", value: draft.selfdrive.pickupArea.trim() });
      }
      if (draft.selfdrive.destination.trim()) {
        items.push({ label: "Destination / route", value: draft.selfdrive.destination.trim() });
      }
      if (draft.selfdrive.passengers.trim()) {
        items.push({ label: "Passengers", value: draft.selfdrive.passengers.trim() });
      }
      break;
    }
    case "wedding": {
      if (formattedDate) items.push({ label: "Event date", value: formattedDate });
      if (draft.timeTbc) {
        items.push({ label: "Event timing", value: "To be confirmed" });
      } else if (formattedPickupTime) {
        items.push({ label: "Event timing", value: formattedPickupTime });
      }
      if (draft.wedding.eventVenue.trim()) {
        items.push({ label: "Venue / area", value: draft.wedding.eventVenue.trim() });
      }
      if (draft.wedding.pickupArea.trim()) {
        items.push({ label: "Pickup location", value: draft.wedding.pickupArea.trim() });
      }
      if (draft.wedding.duration.trim()) {
        items.push({ label: "Duration", value: draft.wedding.duration.trim() });
      }
      break;
    }
    case "airport": {
      items.push({
        label: "Direction",
        value:
          draft.airport.direction === "pickup"
            ? "Airport pickup (RGIA to Hyderabad city)"
            : "Airport drop (Hyderabad city to RGIA)",
      });
      if (formattedDate) items.push({ label: "Travel date", value: formattedDate });
      if (draft.timeTbc) {
        items.push({ label: "Pickup time", value: "To be confirmed" });
      } else if (formattedPickupTime) {
        items.push({ label: "Pickup time", value: formattedPickupTime });
      }
      if (draft.airport.pickupLocation.trim()) {
        items.push({ label: "Pickup location", value: draft.airport.pickupLocation.trim() });
      }
      if (draft.airport.dropDestination.trim()) {
        items.push({ label: "Drop-off destination", value: draft.airport.dropDestination.trim() });
      }
      if (draft.airport.flightInfo.trim()) {
        items.push({ label: "Flight details", value: draft.airport.flightInfo.trim() });
      }
      if (draft.airport.passengers.trim()) {
        items.push({ label: "Passengers", value: draft.airport.passengers.trim() });
      }
      if (draft.airport.luggage.trim()) {
        items.push({ label: "Luggage notes", value: draft.airport.luggage.trim() });
      }
      break;
    }
    case "corporate": {
      items.push({
        label: "Schedule",
        value:
          draft.corporate.schedule === "recurring"
            ? "Recurring corporate requirement"
            : "One-time business journey",
      });
      if (formattedDate) {
        items.push({
          label: draft.corporate.schedule === "recurring" ? "Proposed start date" : "Travel date",
          value: formattedDate,
        });
      }
      if (draft.corporate.schedule === "recurring" && draft.corporate.recurringDetails.trim()) {
        items.push({ label: "Schedule details", value: draft.corporate.recurringDetails.trim() });
      }
      if (!draft.timeTbc && formattedPickupTime) {
        items.push({ label: "Reporting time", value: formattedPickupTime });
      } else if (draft.timeTbc) {
        items.push({ label: "Reporting time", value: "To be confirmed" });
      }
      if (draft.corporate.pickupLocation.trim()) {
        items.push({ label: "Pickup location", value: draft.corporate.pickupLocation.trim() });
      }
      if (draft.corporate.journeyPurpose.trim()) {
        items.push({
          label: "Destination / purpose",
          value: draft.corporate.journeyPurpose.trim(),
        });
      }
      if (draft.corporate.passengers.trim()) {
        items.push({ label: "Passengers", value: draft.corporate.passengers.trim() });
      }
      if (draft.corporate.companyName.trim()) {
        items.push({ label: "Company", value: draft.corporate.companyName.trim() });
      }
      break;
    }
    case "bus": {
      if (formattedDate) items.push({ label: "Travel date", value: formattedDate });
      if (draft.timeTbc) {
        items.push({ label: "Departure time", value: "To be confirmed" });
      } else if (formattedPickupTime) {
        items.push({ label: "Departure time", value: formattedPickupTime });
      }
      if (draft.bus.passengers.trim()) {
        items.push({ label: "Passengers", value: draft.bus.passengers.trim() });
      }
      if (draft.bus.pickupLocation.trim()) {
        items.push({ label: "Pickup location", value: draft.bus.pickupLocation.trim() });
      }
      if (draft.bus.destination.trim()) {
        items.push({ label: "Destination", value: draft.bus.destination.trim() });
      }
      if (formattedReturn) items.push({ label: "Return date", value: formattedReturn });
      if (formattedReturnTime) items.push({ label: "Return time", value: formattedReturnTime });
      if (draft.bus.itinerary.trim()) {
        items.push({ label: "Itinerary", value: draft.bus.itinerary.trim() });
      }
      if (draft.bus.luggage.trim()) {
        items.push({ label: "Luggage notes", value: draft.bus.luggage.trim() });
      }
      break;
    }
    case "bike": {
      if (formattedDate) items.push({ label: "Start date", value: formattedDate });
      if (formattedPickupTime) items.push({ label: "Pickup time", value: formattedPickupTime });
      if (formattedReturn) items.push({ label: "Return date", value: formattedReturn });
      if (formattedReturnTime) items.push({ label: "Return time", value: formattedReturnTime });
      if (draft.bike.pickupArea.trim()) {
        items.push({ label: "Pickup area", value: draft.bike.pickupArea.trim() });
      }
      break;
    }
    default: {
      if (formattedDate) items.push({ label: "Travel date", value: formattedDate });
      if (formattedReturn) items.push({ label: "Return date", value: formattedReturn });
      break;
    }
  }

  if (draft.notes.trim()) {
    items.push({ label: "Additional requirements", value: draft.notes.trim() });
  }

  return items;
}

/** Single structured WhatsApp message formatter omitting blank fields and internal IDs. */
export function formatEnquiryMessage(draft: EnquiryDraft): string {
  const summaryItems = buildEnquirySummaryItems(draft);
  const lines = ["Hello Ameena Travels, I would like a rental quotation.", ""];
  for (const item of summaryItems) {
    lines.push(`${item.label}: ${item.value}`);
  }
  lines.push("");
  lines.push("Please confirm availability, quotation and applicable rental requirements.");
  return lines.join("\n");
}

export function buildWhatsappHrefFromDraft(draft: EnquiryDraft): string {
  return whatsappLink(formatEnquiryMessage(draft));
}
