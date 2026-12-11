import { describe, expect, it } from "vitest";
import { vehicles } from "@/data/ameena-fleet";
import { buildEnquiryWhatsappUrl, enquiryDateLines, istToday } from "@/lib/enquiry-context";

describe("Journey dock enquiry context", () => {
  it("keeps an empty date selection out of the quote handoff", () => {
    expect(enquiryDateLines({ category: "selfdrive", travelDate: "", returnDate: "" })).toBe("");
  });

  it("carries travel and return dates as non-PII quote details", () => {
    expect(
      enquiryDateLines({ category: "bike", travelDate: "2026-12-15", returnDate: "2026-12-17" }),
    ).toBe("Travel date: 2026-12-15\nReturn date: 2026-12-17");
  });

  it("returns an ISO-style calendar date for the India time zone", () => {
    expect(istToday()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("builds structured WhatsApp links with vehicle, service, and compatible dates only", () => {
    const swift = vehicles.find((v) => v.id === "sd-swift");
    if (!swift) throw new Error("Expected sd-swift in fleet");

    const url = buildEnquiryWhatsappUrl({
      enquiry: {
        category: "selfdrive",
        travelDate: "2026-12-20",
        returnDate: "2026-12-22",
      },
      vehicle: swift,
      intent: "vehicle",
      extraNotes: ["Segment focus: Compact & Hatchbacks"],
    });

    const parsed = new URL(url);
    const text = parsed.searchParams.get("text") ?? "";
    expect(text).toContain("Service: Self-Drive");
    expect(text).toContain("Vehicle: Maruti Swift");
    expect(text).toContain("Travel date: 2026-12-20");
    expect(text).toContain("Return date: 2026-12-22");
    expect(text).toContain("Segment focus: Compact & Hatchbacks");

    const weddingUrl = buildEnquiryWhatsappUrl({
      enquiry: {
        category: "selfdrive",
        travelDate: "2026-12-20",
        returnDate: "2026-12-22",
      },
      category: "wedding",
      intent: "help",
    });
    const weddingText = new URL(weddingUrl).searchParams.get("text") ?? "";
    expect(weddingText).toContain("Service: Wedding & Event");
    expect(weddingText).toContain("Vehicle: Help me choose");
    expect(weddingText).toContain("Travel date: 2026-12-20");
    expect(weddingText).not.toContain("Return date:");
  });
});
