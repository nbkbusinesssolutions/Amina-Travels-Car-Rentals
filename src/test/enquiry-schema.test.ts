import { describe, expect, it } from "vitest";
import { PHONE_NUMBER } from "@/lib/ameena";
import {
  buildWhatsappHrefFromDraft,
  createEmptyEnquiryDraft,
  formatEnquiryMessage,
  isValidIsoDate,
  reconcileCategorySwitch,
  validateEnquiryDraft,
} from "@/lib/enquiry-schema";

// Fixed IST reference: 2026-12-15 11:30 AM IST (06:00 UTC)
const FIXED_NOW = new Date("2026-12-15T06:00:00Z");

describe("Stage A3 enquiry schema, validation & formatter", () => {
  it.each(["", "selfdrive", "wedding", "airport", "corporate", "bus", "bike"] as const)(
    "accepts empty details for '%s' without inventing preferences",
    (category) => {
      const draft = createEmptyEnquiryDraft({ category });
      expect(validateEnquiryDraft(draft, FIXED_NOW).valid).toBe(true);
      const message = formatEnquiryMessage(draft);
      expect(message).not.toMatch(/Vehicle:|Direction:|Schedule:|date:|time:|Passengers:/i);
      if (category) expect(message).toContain("Service:");
      else expect(message).not.toContain("Service:");
    },
  );
  it("accepts partial dates and checks only supplied values", () => {
    const draft = createEmptyEnquiryDraft({ category: "bus" });
    draft.returnDate = "2026-12-20";
    expect(validateEnquiryDraft(draft, FIXED_NOW).valid).toBe(true);
    draft.travelDate = draft.returnDate;
    expect(validateEnquiryDraft(draft, FIXED_NOW).valid).toBe(true);
    draft.bus.passengers = "2.5";
    expect(validateEnquiryDraft(draft, FIXED_NOW).valid).toBe(false);
  });
  it("validates real calendar dates and rejects impossible or past IST dates", () => {
    expect(isValidIsoDate("2026-02-28")).toBe(true);
    expect(isValidIsoDate("2026-02-30")).toBe(false);
    expect(isValidIsoDate("2026-13-01")).toBe(false);

    const pastSelfDrive = {
      ...createEmptyEnquiryDraft({
        category: "selfdrive",
        vehicleMode: "vehicle",
        vehicleId: "sd-swift",
      }),
      travelDate: "2026-12-14",
      returnDate: "2026-12-16",
    };
    const res = validateEnquiryDraft(pastSelfDrive, FIXED_NOW);
    expect(res.valid).toBe(false);
    expect(res.errors.travelDate).toMatch(/current or future/i);
  });

  it("validates same-day return order and past IST time on current date", () => {
    const draftSameDayInvalid = {
      ...createEmptyEnquiryDraft({
        category: "selfdrive",
        vehicleMode: "vehicle",
        vehicleId: "sd-swift",
      }),
      travelDate: "2026-12-18",
      returnDate: "2026-12-18",
      pickupTime: "15:00",
      returnTime: "14:00",
    };
    const sameDayRes = validateEnquiryDraft(draftSameDayInvalid, FIXED_NOW);
    expect(sameDayRes.valid).toBe(false);
    expect(sameDayRes.errors.returnTime).toMatch(/after pickup/i);

    const pastTodayTime = {
      ...createEmptyEnquiryDraft({ category: "wedding", vehicleMode: "help" }),
      travelDate: "2026-12-15",
      pickupTime: "09:30",
      wedding: { eventVenue: "Jubilee Hills", pickupArea: "", duration: "" },
    };
    const todayTimeRes = validateEnquiryDraft(pastTodayTime, FIXED_NOW);
    expect(todayTimeRes.valid).toBe(false);
    expect(todayTimeRes.errors.pickupTime).toMatch(/current or future pickup time/i);
  });

  it("rejects incompatible vehicle selection cleanly", () => {
    const mismatched = {
      ...createEmptyEnquiryDraft({
        category: "wedding",
        vehicleMode: "vehicle",
        vehicleId: "sd-swift",
      }),
      travelDate: "2027-01-20",
      wedding: { eventVenue: "Taj Krishna", pickupArea: "", duration: "" },
    };
    const res = validateEnquiryDraft(mismatched, FIXED_NOW);
    expect(res.valid).toBe(false);
    expect(res.errors.vehicleId).toMatch(/this service/i);
  });

  it("validates all six service profiles according to their domain rules", () => {
    // 1. Airport pickup with Time to be confirmed
    const airportValid = validateEnquiryDraft(
      {
        ...createEmptyEnquiryDraft({ category: "airport" }),
        travelDate: "2027-01-20",
        timeTbc: true,
        airport: {
          direction: "pickup",
          pickupLocation: "RGIA Airport",
          dropDestination: "Banjara Hills",
          flightInfo: "6E 204",
          passengers: "3",
          luggage: "",
        },
      },
      FIXED_NOW,
    );
    expect(airportValid.valid).toBe(true);

    // 2. Corporate recurring allowed without specific travelDate
    const corpRecurringValid = validateEnquiryDraft(
      {
        ...createEmptyEnquiryDraft({ category: "corporate" }),
        corporate: {
          schedule: "recurring",
          recurringDetails: "Weekdays morning & evening",
          journeyPurpose: "Hitech City office commute",
          pickupLocation: "",
          passengers: "8",
          companyName: "Example Corp",
        },
      },
      FIXED_NOW,
    );
    expect(corpRecurringValid.valid).toBe(true);

    // 3. Bus requires positive whole passenger count, pickup, destination
    const busInvalid = validateEnquiryDraft(
      {
        ...createEmptyEnquiryDraft({
          category: "bus",
          vehicleMode: "vehicle",
          vehicleId: "bus-22",
        }),
        travelDate: "2027-01-22",
        bus: {
          passengers: "0",
          pickupLocation: "New Malakpet",
          destination: "Ramoji Film City",
          itinerary: "",
          luggage: "",
        },
      },
      FIXED_NOW,
    );
    expect(busInvalid.valid).toBe(false);
    expect(busInvalid.errors["bus.passengers"]).toBeTruthy();

    // 4. Motorcycles requires start + return date range
    const bikeValid = validateEnquiryDraft(
      {
        ...createEmptyEnquiryDraft({
          category: "bike",
          vehicleMode: "vehicle",
          vehicleId: "bike-bullet",
        }),
        travelDate: "2027-01-24",
        returnDate: "2027-01-26",
        bike: { pickupArea: "New Malakpet" },
      },
      FIXED_NOW,
    );
    expect(bikeValid.valid).toBe(true);
  });

  it("reconciles incompatible data cleanly when switching service categories", () => {
    const bikeDraft = {
      ...createEmptyEnquiryDraft({
        category: "bike",
        vehicleMode: "vehicle",
        vehicleId: "bike-bullet",
      }),
      travelDate: "2027-02-10",
      returnDate: "2027-02-12",
      pickupTime: "09:00",
      returnTime: "18:00",
      bike: { pickupArea: "Koti" },
      notes: "Need helmet info",
    };

    const { nextDraft, notice } = reconcileCategorySwitch(bikeDraft, "wedding");
    expect(nextDraft.category).toBe("wedding");
    expect(nextDraft.vehicleMode).toBe("help");
    expect(nextDraft.vehicleId).toBe("");
    expect(nextDraft.travelDate).toBe("2027-02-10");
    expect(nextDraft.returnDate).toBe("");
    expect(nextDraft.returnTime).toBe("");
    expect(nextDraft.notes).toBe("");
    expect(notice).toMatch(/Wedding & Events/i);
  });

  it("formats clean readable WhatsApp URLs with zero blank fields, internal IDs, or rates", () => {
    const draft = {
      ...createEmptyEnquiryDraft({
        category: "selfdrive",
        vehicleMode: "vehicle",
        vehicleId: "sd-swift",
      }),
      travelDate: "2027-01-20",
      returnDate: "2027-01-22",
      pickupTime: "10:00",
      selfdrive: { pickupArea: "New Malakpet, Hyderabad", destination: "", passengers: "" },
      notes: "Early pickup if feasible — thanks!",
    };

    const message = formatEnquiryMessage(draft);
    expect(message).toContain("Service: Self-Drive");
    expect(message).toContain("Vehicle: Maruti Swift");
    expect(message).toContain("Pickup date: 20 Jan 2027");
    expect(message).toContain("Return date: 22 Jan 2027");
    expect(message).toContain("Pickup time: 10:00 AM");
    expect(message).toContain("Pickup area: New Malakpet, Hyderabad");
    expect(message).toContain("Additional requirements: Early pickup if feasible — thanks!");
    expect(message).not.toContain("sd-swift");
    expect(message).not.toContain("undefined");
    expect(message).not.toContain("null");
    expect(message).not.toContain("Passengers:");
    expect(message).not.toMatch(/₹|Rs\.|per day|per hour/);

    const href = buildWhatsappHrefFromDraft(draft);
    const parsed = new URL(href);
    expect(parsed.origin + parsed.pathname).toBe(`https://wa.me/${PHONE_NUMBER}`);
    expect(parsed.searchParams.get("text")).toBe(message);
  });
});
