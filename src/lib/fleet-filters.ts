import { categories, vehicles, type Category, type Vehicle } from "@/data/ameena-fleet";

export type SeatFilter = "any" | "2" | "4-5" | "6-7" | "12+";
export type SortOption = "curated" | "name-asc" | "seats-asc" | "seats-desc";

export type FleetSearch = {
  category?: Category;
  q?: string;
  type?: string;
  fuel?: string;
  transmission?: string;
  seats?: SeatFilter;
  sort?: SortOption;
  vehicle?: string;
};

export const INITIAL_VISIBLE_COUNT = 9;
export const SHOW_MORE_STEP = 9;

const VALID_CATEGORIES = new Set<string>(categories.map((c) => c.id));
const VALID_SEATS = new Set<SeatFilter>(["any", "2", "4-5", "6-7", "12+"]);
const VALID_SORTS = new Set<SortOption>(["curated", "name-asc", "seats-asc", "seats-desc"]);

export function sanitizeCategory(raw: unknown): Category {
  if (typeof raw === "string" && VALID_CATEGORIES.has(raw)) {
    return raw as Category;
  }
  return "all";
}

export function sanitizeSeatFilter(raw: unknown): SeatFilter {
  if (typeof raw === "string" && VALID_SEATS.has(raw as SeatFilter)) {
    return raw as SeatFilter;
  }
  return "any";
}

export function sanitizeSortOption(raw: unknown): SortOption {
  if (typeof raw === "string" && VALID_SORTS.has(raw as SortOption)) {
    return raw as SortOption;
  }
  return "curated";
}

export function sanitizeFleetSearch(search: Record<string, unknown>): FleetSearch {
  const category =
    typeof search["category"] === "string" &&
    VALID_CATEGORIES.has(search["category"]) &&
    search["category"] !== "all"
      ? (search["category"] as Category)
      : undefined;
  const q = typeof search["q"] === "string" && search["q"].trim() ? search["q"] : undefined;
  const type =
    typeof search["type"] === "string" && search["type"].trim() ? search["type"] : undefined;
  const fuel =
    typeof search["fuel"] === "string" && search["fuel"].trim() ? search["fuel"] : undefined;
  const transmission =
    typeof search["transmission"] === "string" && search["transmission"].trim()
      ? search["transmission"]
      : undefined;
  const seatsRaw = sanitizeSeatFilter(search["seats"]);
  const seats = seatsRaw !== "any" ? seatsRaw : undefined;
  const sortRaw = sanitizeSortOption(search["sort"]);
  const sort = sortRaw !== "curated" ? sortRaw : undefined;
  const vehicle =
    typeof search["vehicle"] === "string" && search["vehicle"].trim()
      ? search["vehicle"]
      : undefined;

  return {
    ...(category ? { category } : {}),
    ...(q ? { q } : {}),
    ...(type ? { type } : {}),
    ...(fuel ? { fuel } : {}),
    ...(transmission ? { transmission } : {}),
    ...(seats ? { seats } : {}),
    ...(sort ? { sort } : {}),
    ...(vehicle ? { vehicle } : {}),
  };
}

export function matchesSeatFilter(seats: number, filter: SeatFilter): boolean {
  switch (filter) {
    case "any":
      return true;
    case "2":
      return seats === 2;
    case "4-5":
      return seats >= 4 && seats <= 5;
    case "6-7":
      return seats >= 6 && seats <= 7;
    case "12+":
      return seats >= 12;
  }
}

export function getAvailableFilterOptions(category: Category) {
  const pool =
    category === "all" ? vehicles : vehicles.filter((vehicle) => vehicle.category === category);

  const types = [...new Set(pool.map((v) => v.type))].sort((a, b) => a.localeCompare(b));
  const fuels = [...new Set(pool.map((v) => v.fuel))].sort((a, b) => a.localeCompare(b));
  const transmissions = [...new Set(pool.map((v) => v.transmission))].sort((a, b) =>
    a.localeCompare(b),
  );
  const showSeatFilter = category !== "bike";
  const showFuelFilter = fuels.length > 1;
  const showTransmissionFilter = transmissions.length > 1;
  const showTypeFilter = types.length > 1;

  return {
    types,
    fuels,
    transmissions,
    showTypeFilter,
    showFuelFilter,
    showTransmissionFilter,
    showSeatFilter,
  };
}

export function filterAndSortVehicles(params: {
  category: Category;
  q: string;
  type: string;
  fuel: string;
  transmission: string;
  seats: SeatFilter;
  sort: SortOption;
}): Vehicle[] {
  const needle = params.q.trim().toLowerCase();
  const categoryNameMap = new Map(categories.map((c) => [c.id, c.name.toLowerCase()]));

  const filtered = vehicles.filter((vehicle) => {
    if (params.category !== "all" && vehicle.category !== params.category) return false;
    if (params.type && vehicle.type !== params.type) return false;
    if (params.fuel && vehicle.fuel !== params.fuel) return false;
    if (params.transmission && vehicle.transmission !== params.transmission) return false;
    if (params.category !== "bike" && !matchesSeatFilter(vehicle.seats, params.seats)) return false;

    if (needle) {
      const catLabel = categoryNameMap.get(vehicle.category) ?? "";
      const haystack =
        `${vehicle.name} ${vehicle.type} ${vehicle.description} ${vehicle.fuel} ${vehicle.transmission} ${catLabel}`.toLowerCase();
      if (!haystack.includes(needle)) return false;
    }

    return true;
  });

  if (params.sort === "curated") return filtered;

  return [...filtered].sort((a, b) => {
    if (params.sort === "name-asc") return a.name.localeCompare(b.name);
    if (params.sort === "seats-asc") return a.seats - b.seats || a.name.localeCompare(b.name);
    return b.seats - a.seats || a.name.localeCompare(b.name);
  });
}

export function buildCompactFleetSearch(state: {
  category: Category;
  q: string;
  type: string;
  fuel: string;
  transmission: string;
  seats: SeatFilter;
  sort: SortOption;
}): FleetSearch {
  const q = state.q.trim();
  return {
    ...(state.category !== "all" ? { category: state.category } : {}),
    ...(q ? { q } : {}),
    ...(state.type ? { type: state.type } : {}),
    ...(state.fuel ? { fuel: state.fuel } : {}),
    ...(state.transmission ? { transmission: state.transmission } : {}),
    ...(state.seats !== "any" && state.category !== "bike" ? { seats: state.seats } : {}),
    ...(state.sort !== "curated" ? { sort: state.sort } : {}),
  };
}

export function getRelatedVehicles(vehicle: Vehicle, limit = 3): Vehicle[] {
  return vehicles
    .filter((candidate) => candidate.category === vehicle.category && candidate.id !== vehicle.id)
    .slice(0, limit);
}
