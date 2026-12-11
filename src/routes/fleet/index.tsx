import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Calendar, MessageCircle, Search, SlidersHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { VehicleCard } from "@/components/ameena/vehicle-card";
import { categories, type Category, vehicles } from "@/data/ameena-fleet";
import { PHONE_TEL } from "@/lib/ameena";
import { getServiceByCategory } from "@/lib/ameena-services";
import { useEnquiry } from "@/lib/enquiry-context";
import { buildSeoHead } from "@/lib/seo";
import {
  buildCompactFleetSearch,
  filterAndSortVehicles,
  getAvailableFilterOptions,
  INITIAL_VISIBLE_COUNT,
  sanitizeCategory,
  sanitizeFleetSearch,
  sanitizeSeatFilter,
  sanitizeSortOption,
  SHOW_MORE_STEP,
  type SeatFilter,
  type SortOption,
} from "@/lib/fleet-filters";

export const Route = createFileRoute("/fleet/")({
  validateSearch: (search: Record<string, unknown>) => sanitizeFleetSearch(search),
  head: () =>
    buildSeoHead({
      title: "Explore Vehicle Rentals | Ameena Travels Hyderabad",
      description:
        "Browse Ameena Travels vehicle listings by service, model, fuel, seats, and transmission. Request a personalised rental quotation in Hyderabad.",
      path: "/fleet",
    }),
  component: FleetPage,
});

function FleetPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/fleet/" });
  const { enquiry, selectServiceContext, selectHelpContext, clearDates } = useEnquiry();

  const activeCategory = sanitizeCategory(search.category);
  const activeQuery = search.q ?? "";
  const activeType = search.type ?? "";
  const activeFuel = search.fuel ?? "";
  const activeTransmission = search.transmission ?? "";
  const activeSeats = activeCategory === "bike" ? "any" : sanitizeSeatFilter(search.seats);
  const rawSort = sanitizeSortOption(search.sort);
  const activeSort =
    activeCategory === "bike" && (rawSort === "seats-asc" || rawSort === "seats-desc")
      ? "curated"
      : rawSort;

  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_COUNT);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Legacy ?vehicle=<id> compatibility: redirect valid IDs to dedicated /fleet/$vehicleId.
  useEffect(() => {
    if (!search.vehicle) return;
    const exists = vehicles.some((v) => v.id === search.vehicle);
    if (exists) {
      void navigate({
        to: "/fleet/$vehicleId",
        params: { vehicleId: search.vehicle },
        replace: true,
      });
    } else {
      void navigate({
        to: "/fleet",
        search: buildCompactFleetSearch({
          category: activeCategory,
          q: activeQuery,
          type: activeType,
          fuel: activeFuel,
          transmission: activeTransmission,
          seats: activeSeats,
          sort: activeSort,
        }),
        replace: true,
      });
    }
  }, [
    search.vehicle,
    navigate,
    activeCategory,
    activeQuery,
    activeType,
    activeFuel,
    activeTransmission,
    activeSeats,
    activeSort,
  ]);

  const filterOptions = useMemo(() => getAvailableFilterOptions(activeCategory), [activeCategory]);

  const validType = filterOptions.types.includes(activeType) ? activeType : "";
  const validFuel = filterOptions.fuels.includes(activeFuel) ? activeFuel : "";
  const validTransmission = filterOptions.transmissions.includes(activeTransmission)
    ? activeTransmission
    : "";

  const filtered = useMemo(
    () =>
      filterAndSortVehicles({
        category: activeCategory,
        q: activeQuery,
        type: validType,
        fuel: validFuel,
        transmission: validTransmission,
        seats: activeSeats,
        sort: activeSort,
      }),
    [activeCategory, activeQuery, validType, validFuel, validTransmission, activeSeats, activeSort],
  );

  const visibleVehicles = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);

  const currentSearch = useMemo(
    () =>
      buildCompactFleetSearch({
        category: activeCategory,
        q: activeQuery,
        type: validType,
        fuel: validFuel,
        transmission: validTransmission,
        seats: activeSeats,
        sort: activeSort,
      }),
    [activeCategory, activeQuery, validType, validFuel, validTransmission, activeSeats, activeSort],
  );

  const updateSearch = (
    patch: Partial<{
      category: Category;
      q: string;
      type: string;
      fuel: string;
      transmission: string;
      seats: SeatFilter;
      sort: SortOption;
    }>,
  ) => {
    const nextCategory = patch.category ?? activeCategory;
    const nextOptions = getAvailableFilterOptions(nextCategory);
    const nextType = patch.type ?? validType;
    const nextFuel = patch.fuel ?? validFuel;
    const nextTrans = patch.transmission ?? validTransmission;
    const nextSeats = patch.seats ?? activeSeats;
    const nextSort = patch.sort ?? activeSort;

    setVisibleCount(INITIAL_VISIBLE_COUNT);

    if (patch.category !== undefined) {
      selectServiceContext(patch.category === "all" ? "" : patch.category);
    }

    void navigate({
      to: "/fleet",
      search: buildCompactFleetSearch({
        category: nextCategory,
        q: patch.q ?? activeQuery,
        type: nextOptions.types.includes(nextType) ? nextType : "",
        fuel: nextOptions.fuels.includes(nextFuel) ? nextFuel : "",
        transmission: nextOptions.transmissions.includes(nextTrans) ? nextTrans : "",
        seats: nextCategory === "bike" ? "any" : nextSeats,
        sort:
          nextCategory === "bike" && (nextSort === "seats-asc" || nextSort === "seats-desc")
            ? "curated"
            : nextSort,
      }),
      replace: true,
    });
  };

  const resetAllFilters = () => {
    setVisibleCount(INITIAL_VISIBLE_COUNT);
    selectServiceContext("");
    void navigate({ to: "/fleet", search: {}, replace: true });
  };

  const activeFilterChips: { key: string; label: string; onClear: () => void }[] = [];
  if (activeCategory !== "all") {
    const catName = categories.find((c) => c.id === activeCategory)?.name ?? activeCategory;
    activeFilterChips.push({
      key: "category",
      label: `Service: ${catName}`,
      onClear: () => updateSearch({ category: "all" }),
    });
  }
  if (activeQuery.trim()) {
    activeFilterChips.push({
      key: "q",
      label: `Search: “${activeQuery.trim()}”`,
      onClear: () => updateSearch({ q: "" }),
    });
  }
  if (validType) {
    activeFilterChips.push({
      key: "type",
      label: `Type: ${validType}`,
      onClear: () => updateSearch({ type: "" }),
    });
  }
  if (validFuel) {
    activeFilterChips.push({
      key: "fuel",
      label: `Fuel: ${validFuel}`,
      onClear: () => updateSearch({ fuel: "" }),
    });
  }
  if (validTransmission) {
    activeFilterChips.push({
      key: "transmission",
      label: `Transmission: ${validTransmission === "Auto" ? "Automatic" : validTransmission}`,
      onClear: () => updateSearch({ transmission: "" }),
    });
  }
  if (activeSeats !== "any") {
    activeFilterChips.push({
      key: "seats",
      label: `Seats: ${activeSeats}`,
      onClear: () => updateSearch({ seats: "any" }),
    });
  }

  const secondaryFilterCount =
    (validType ? 1 : 0) +
    (validFuel ? 1 : 0) +
    (validTransmission ? 1 : 0) +
    (activeSeats !== "any" ? 1 : 0) +
    (activeSort !== "curated" ? 1 : 0);

  const activeServiceDef =
    activeCategory !== "all" ? getServiceByCategory(activeCategory) : undefined;

  const helpCategory = activeCategory === "all" ? enquiry.category : activeCategory;
  const helpSearch = {
    ...(helpCategory ? { service: helpCategory } : {}),
    intent: "help" as const,
  };

  return (
    <div className="ameena-app">
      <SiteHeader />
      <main id="main-content" className="rb-catalogue-page">
        <section className="rb-pagehead" aria-labelledby="fleet-title">
          <div className="rb-container">
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              The catalogue / Hyderabad
            </p>
            <div className="rb-pagehead-row">
              <div>
                <h1 id="fleet-title">Explore the fleet.</h1>
                <p className="rb-pagehead-lead">
                  Choose a service, search by model, or compare recorded specifications. Catalogue
                  listings do not indicate physical availability.
                </p>
              </div>
              {activeServiceDef && (
                <Link
                  to={activeServiceDef.path}
                  className="button button-outline rb-service-guide-link"
                >
                  {activeServiceDef.name} guide <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              )}
            </div>

            {enquiry.travelDate && (
              <div className="rb-enquiry-context-bar" role="status">
                <p>
                  <Calendar size={15} aria-hidden="true" />
                  <span>
                    Enquiry dates carried from home: <strong>{enquiry.travelDate}</strong>
                    {enquiry.returnDate &&
                    (activeCategory === "all" ||
                      activeCategory === "selfdrive" ||
                      activeCategory === "bike")
                      ? ` to ${enquiry.returnDate}`
                      : ""}
                  </span>
                </p>
                <button type="button" onClick={clearDates}>
                  Clear dates
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="rb-catalogue-controls" aria-label="Filter the vehicle catalogue">
          <div className="rb-container">
            <div className="rb-category-strip" role="group" aria-label="Service categories">
              {categories.map((category) => {
                const count =
                  category.id === "all"
                    ? vehicles.length
                    : vehicles.filter((v) => v.category === category.id).length;
                const isSelected = category.id === activeCategory;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => updateSearch({ category: category.id })}
                    className={`rb-cat-chip ${isSelected ? "rb-cat-chip-active" : ""}`}
                    aria-pressed={isSelected}
                  >
                    <span>{category.name}</span>
                    <small>{count}</small>
                  </button>
                );
              })}
            </div>

            <div className="rb-filter-shell">
              <div className="rb-filter-primary">
                <label className="rb-filter-field rb-filter-search">
                  <span>Search vehicles</span>
                  <span className="rb-input-wrap">
                    <Search size={17} aria-hidden="true" />
                    <input
                      type="search"
                      value={activeQuery}
                      onChange={(event) => updateSearch({ q: event.target.value })}
                      placeholder="Search Swift, Innova, coach"
                    />
                  </span>
                </label>
                <button
                  type="button"
                  className="rb-mobile-filter-toggle"
                  aria-expanded={mobileFiltersOpen}
                  aria-controls="fleet-secondary-filters"
                  onClick={() => setMobileFiltersOpen((prev) => !prev)}
                >
                  <SlidersHorizontal size={16} aria-hidden="true" />
                  <span>Filters</span>
                  {secondaryFilterCount > 0 && <small>{secondaryFilterCount}</small>}
                </button>
              </div>

              <div
                id="fleet-secondary-filters"
                className={`rb-filter-secondary ${mobileFiltersOpen ? "rb-filter-secondary-open" : ""}`}
              >
                {filterOptions.showTypeFilter && (
                  <label className="rb-filter-field">
                    <span>Vehicle type</span>
                    <select
                      value={validType}
                      onChange={(event) => updateSearch({ type: event.target.value })}
                    >
                      <option value="">All types</option>
                      {filterOptions.types.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {filterOptions.showSeatFilter && (
                  <label className="rb-filter-field">
                    <span>Recorded seats</span>
                    <select
                      value={activeSeats}
                      onChange={(event) =>
                        updateSearch({ seats: event.target.value as SeatFilter })
                      }
                    >
                      <option value="any">Any seats</option>
                      <option value="2">2 seats</option>
                      <option value="4-5">4–5 seats</option>
                      <option value="6-7">6–7 seats</option>
                      <option value="12+">12+ seats</option>
                    </select>
                  </label>
                )}

                {filterOptions.showFuelFilter && (
                  <label className="rb-filter-field">
                    <span>Fuel</span>
                    <select
                      value={validFuel}
                      onChange={(event) => updateSearch({ fuel: event.target.value })}
                    >
                      <option value="">Any fuel</option>
                      {filterOptions.fuels.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {filterOptions.showTransmissionFilter && (
                  <label className="rb-filter-field">
                    <span>Transmission</span>
                    <select
                      value={validTransmission}
                      onChange={(event) => updateSearch({ transmission: event.target.value })}
                    >
                      <option value="">Any transmission</option>
                      {filterOptions.transmissions.map((tr) => (
                        <option key={tr} value={tr}>
                          {tr === "Auto" ? "Automatic" : tr}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                <label className="rb-filter-field">
                  <span>Sort</span>
                  <select
                    value={activeSort}
                    onChange={(event) => updateSearch({ sort: event.target.value as SortOption })}
                  >
                    <option value="curated">Catalogue order</option>
                    <option value="name-asc">Model A–Z</option>
                    {filterOptions.showSeatFilter && (
                      <>
                        <option value="seats-asc">Seats: lowest first</option>
                        <option value="seats-desc">Seats: largest first</option>
                      </>
                    )}
                  </select>
                </label>

                {filtered.length > 0 && (
                  <div className="rb-filter-reset-wrap">
                    <button
                      type="button"
                      className="button button-outline rb-filter-clear"
                      onClick={resetAllFilters}
                      disabled={activeFilterChips.length === 0 && activeSort === "curated"}
                    >
                      Clear filters
                    </button>
                  </div>
                )}
              </div>
            </div>

            {activeFilterChips.length > 0 && (
              <div className="rb-active-filters" aria-label="Active filters">
                {activeFilterChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    className="rb-active-chip"
                    onClick={chip.onClear}
                  >
                    <span>{chip.label}</span>
                    <X size={13} aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="rb-catalogue-results" aria-label="Catalogue results">
          <div className="rb-container">
            <div className="rb-results-bar" role="status" aria-live="polite">
              <p>
                <strong>{filtered.length}</strong>{" "}
                {filtered.length === 1 ? "catalogue listing" : "catalogue listings"} · showing{" "}
                <strong>{visibleVehicles.length}</strong>
              </p>
              <span>{categories.find((c) => c.id === activeCategory)?.description}</span>
            </div>

            {filtered.length > 0 ? (
              <>
                <div key={`grid-${activeCategory}`} className="rb-catalogue-grid rb-grid-swap">
                  {visibleVehicles.map((vehicle) => (
                    <VehicleCard
                      key={vehicle.id}
                      vehicle={vehicle}
                      headingLevel="h2"
                      fleetSearch={currentSearch}
                    />
                  ))}
                </div>

                {visibleVehicles.length < filtered.length && (
                  <div className="rb-show-more-wrap">
                    <button
                      type="button"
                      className="button button-outline"
                      onClick={() => setVisibleCount((prev) => prev + SHOW_MORE_STEP)}
                    >
                      Show more vehicles ({filtered.length - visibleVehicles.length} remaining)
                    </button>
                  </div>
                )}

                <p className="rb-catalogue-footnote">
                  Photographs are representative of the vehicle type on record. Recorded
                  specifications require confirmation by the team.
                </p>
              </>
            ) : (
              <div className="rb-empty-state">
                <h2>No vehicles match your filters.</h2>
                <p>
                  Try changing your search or filters, or ask the team to help choose a vehicle.
                </p>
                <div className="rb-empty-actions">
                  <button type="button" className="button button-primary" onClick={resetAllFilters}>
                    Clear filters
                  </button>
                  <Link
                    to="/enquiry"
                    search={helpSearch}
                    onClick={() => selectHelpContext(helpCategory)}
                    className="button button-outline"
                  >
                    Help me choose
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="rb-closing" aria-labelledby="fleet-help-title">
          <div className="rb-container rb-closing-inner">
            <div>
              <h2 id="fleet-help-title">Need help choosing a vehicle?</h2>
              <p>
                Tell us your service type, passenger count, and travel dates for a personalised
                quotation.
              </p>
            </div>
            <div className="rb-closing-actions">
              <Link
                className="button button-primary"
                to="/enquiry"
                search={helpSearch}
                onClick={() => selectHelpContext(helpCategory)}
              >
                <MessageCircle size={18} aria-hidden="true" />
                Help me choose
              </Link>
              <a className="button button-outline" href={PHONE_TEL}>
                Call the team
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
