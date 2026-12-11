import { describe, expect, it } from "vitest";
import { vehicles } from "@/data/ameena-fleet";
import { getServiceByCategory, SERVICES } from "@/lib/ameena-services";
import {
  buildCompactFleetSearch,
  filterAndSortVehicles,
  getAvailableFilterOptions,
  getRelatedVehicles,
  sanitizeCategory,
  sanitizeFleetSearch,
} from "@/lib/fleet-filters";

describe("Stage A2 fleet filters & service definitions", () => {
  it("exposes all six dedicated service definitions mapped cleanly to categories", () => {
    expect(SERVICES).toHaveLength(6);
    for (const service of SERVICES) {
      expect(getServiceByCategory(service.category).slug).toBe(service.slug);
    }
  });

  it("sanitizes invalid URL query parameters safely without leaking unknown values", () => {
    expect(sanitizeCategory("unknown")).toBe("all");
    expect(sanitizeCategory("wedding")).toBe("wedding");

    expect(
      sanitizeFleetSearch({
        category: "bogus",
        seats: "99",
        sort: "price-asc",
        q: "  Swift  ",
      }),
    ).toEqual({ q: "  Swift  " });
  });

  it("hides irrelevant car filters when browsing motorcycles", () => {
    const bikeOptions = getAvailableFilterOptions("bike");
    expect(bikeOptions.showSeatFilter).toBe(false);
    expect(bikeOptions.showFuelFilter).toBe(false);
    expect(bikeOptions.showTransmissionFilter).toBe(false);

    const allOptions = getAvailableFilterOptions("all");
    expect(allOptions.showSeatFilter).toBe(true);
    expect(allOptions.showFuelFilter).toBe(true);
    expect(allOptions.showTransmissionFilter).toBe(true);
  });

  it("filters by query, category, seats, and sorts deterministically without pricing", () => {
    const swifts = filterAndSortVehicles({
      category: "selfdrive",
      q: "swift",
      type: "",
      fuel: "",
      transmission: "",
      seats: "any",
      sort: "curated",
    });
    expect(swifts).toHaveLength(1);
    expect(swifts[0]?.id).toBe("sd-swift");

    const largeCoaches = filterAndSortVehicles({
      category: "all",
      q: "",
      type: "",
      fuel: "",
      transmission: "",
      seats: "12+",
      sort: "seats-desc",
    });
    expect(largeCoaches.length).toBeGreaterThanOrEqual(4);
    expect(largeCoaches[0]?.seats).toBe(40);

    // Seat filter should not wipe out motorcycles when category is explicitly bike
    const bikes = filterAndSortVehicles({
      category: "bike",
      q: "",
      type: "",
      fuel: "",
      transmission: "",
      seats: "4-5",
      sort: "name-asc",
    });
    expect(bikes).toHaveLength(8);
  });

  it("builds compact URL search state and returns related vehicles from the same category", () => {
    expect(
      buildCompactFleetSearch({
        category: "bike",
        q: "  Bullet ",
        type: "",
        fuel: "",
        transmission: "",
        seats: "4-5",
        sort: "name-asc",
      }),
    ).toEqual({ category: "bike", q: "Bullet", sort: "name-asc" });

    const swift = vehicles.find((v) => v.id === "sd-swift");
    expect(swift).toBeDefined();
    if (swift) {
      const related = getRelatedVehicles(swift, 3);
      expect(related).toHaveLength(3);
      expect(related.every((item) => item.category === "selfdrive" && item.id !== "sd-swift")).toBe(
        true,
      );
    }
  });
});
