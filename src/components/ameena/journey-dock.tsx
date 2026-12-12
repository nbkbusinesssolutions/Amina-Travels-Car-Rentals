import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Calendar, CalendarCheck, Car } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { categories, type Category } from "@/data/ameena-fleet";
import { istToday, useEnquiry } from "@/lib/enquiry-context";

const journeyTypes = categories.filter(
  (item): item is typeof item & { id: Exclude<Category, "all"> } => item.id !== "all",
);

const RETURN_ELIGIBLE: ReadonlyArray<string> = ["", "selfdrive", "bike", "bus"];

/**
 * Journey dock (Stage A1 Roadbook): the homepage's structured enquiry entry.
 * Collects a journey type and optional dates with IST validation, stores
 * selections in EnquiryProvider, and navigates cleanly to /fleet.
 */
export function JourneyDock() {
  const navigate = useNavigate({ from: "/" });
  const { enquiry, setEnquiry } = useEnquiry();
  const [category, setCategory] = useState<Exclude<Category, "all"> | "">(enquiry.category);
  const [travelDate, setTravelDate] = useState(enquiry.travelDate);
  const [returnDate, setReturnDate] = useState(enquiry.returnDate);
  const [error, setError] = useState("");
  const [invalidField, setInvalidField] = useState<"travel" | "return" | null>(null);

  const travelRef = useRef<HTMLInputElement>(null);
  const returnRef = useRef<HTMLInputElement>(null);

  const showReturn = RETURN_ELIGIBLE.includes(category);
  const minTravel = istToday();
  const minReturn = travelDate && travelDate >= minTravel ? travelDate : minTravel;

  const handleCategoryChange = (next: Exclude<Category, "all"> | "") => {
    setCategory(next);
    if (!RETURN_ELIGIBLE.includes(next)) {
      setReturnDate("");
      if (invalidField === "return") setInvalidField(null);
    }
    setError("");
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    for (const field of [travelRef.current, returnRef.current])
      if (field?.validity.badInput) {
        field.reportValidity();
        return;
      }
    const today = istToday();

    if (travelDate && travelDate < today) {
      setError("Choose a current or future travel date.");
      setInvalidField("travel");
      travelRef.current?.focus();
      return;
    }

    if (showReturn && returnDate && returnDate < today) {
      setError("Choose a current or future return date.");
      setInvalidField("return");
      returnRef.current?.focus();
      return;
    }

    if (showReturn && travelDate && returnDate && returnDate < travelDate) {
      setError("Return date can’t be before the travel date.");
      setInvalidField("return");
      returnRef.current?.focus();
      return;
    }

    setError("");
    setInvalidField(null);
    setEnquiry({
      category,
      travelDate,
      returnDate: showReturn ? returnDate : "",
    });
    void navigate({ to: "/fleet", search: category ? { category } : {} });
  };

  return (
    <section className="rb-dock-wrap" aria-label="Find a vehicle">
      <div className="rb-container">
        <form
          className={`rb-dock ${showReturn ? "rb-dock-has-return" : ""}`}
          onSubmit={handleSubmit}
          noValidate
        >
          <label className="rb-dock-field">
            <span className="rb-dock-label">
              <Car size={15} aria-hidden="true" />
              Service <em>(optional)</em>
            </span>
            <select
              value={category}
              onChange={(event) =>
                handleCategoryChange(event.target.value as Exclude<Category, "all"> | "")
              }
            >
              <option value="">All services</option>
              {journeyTypes.map((type) => (
                <option key={type.id} value={type.id}>
                  {type.name}
                </option>
              ))}
            </select>
          </label>
          <label className="rb-dock-field">
            <span className="rb-dock-label">
              <Calendar size={15} aria-hidden="true" />
              Travel date <em>(optional)</em>
            </span>
            <input
              ref={travelRef}
              type="date"
              value={travelDate}
              min={minTravel}
              aria-invalid={invalidField === "travel" ? true : undefined}
              aria-describedby={invalidField === "travel" && error ? "dock-error" : undefined}
              onChange={(event) => {
                setTravelDate(event.target.value);
                setError("");
                setInvalidField(null);
              }}
            />
          </label>
          {showReturn && (
            <label className="rb-dock-field">
              <span className="rb-dock-label">
                <CalendarCheck size={15} aria-hidden="true" />
                Return date <em>(optional)</em>
              </span>
              <input
                ref={returnRef}
                type="date"
                value={returnDate}
                min={minReturn}
                aria-invalid={invalidField === "return" ? true : undefined}
                aria-describedby={invalidField === "return" && error ? "dock-error" : undefined}
                onChange={(event) => {
                  setReturnDate(event.target.value);
                  setError("");
                  setInvalidField(null);
                }}
              />
            </label>
          )}
          <div className="rb-dock-action">
            <button className="rb-dock-submit" type="submit">
              Find a vehicle <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </form>
        {error && (
          <p id="dock-error" className="rb-dock-error" role="alert">
            {error}
          </p>
        )}
        <p className="rb-dock-helper">
          Skip any field. Dates help us quote and don’t reserve a vehicle.
        </p>
      </div>
    </section>
  );
}
