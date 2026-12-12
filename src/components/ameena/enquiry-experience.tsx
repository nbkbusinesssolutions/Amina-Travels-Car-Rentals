import { WhatsAppIcon } from "./campaign";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Edit3,
  Phone,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { categories } from "@/data/ameena-fleet";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/ameena";
import { resolveFleetAsset } from "@/lib/ameena-assets";
import { useEnquiry } from "@/lib/enquiry-context";
import {
  buildEnquirySummaryItems,
  buildWhatsappHrefFromDraft,
  formatEnquiryMessage,
  getServiceLabel,
  getVehicleById,
  getVehiclesForCategory,
  istToday,
  MAX_NOTES_LENGTH,
  validateEnquiryDraft,
  type EnquiryCategory,
  type EnquiryDraft,
  type EnquiryFieldId,
} from "@/lib/enquiry-schema";
import { AssetMedia, RoadbookVehicleIllustration } from "@/components/ameena/roadbook-graphics";

const SERVICE_OPTIONS = categories.filter(
  (c): c is typeof c & { id: Exclude<typeof c.id, "all"> } => c.id !== "all",
);

const FIELD_DOM_IDS: Record<EnquiryFieldId, string> = {
  category: "enq-service",
  vehicleId: "enq-vehicle",
  travelDate: "enq-travel-date",
  returnDate: "enq-return-date",
  pickupTime: "enq-pickup-time",
  returnTime: "enq-return-time",
  "selfdrive.passengers": "enq-sd-passengers",
  "wedding.eventVenue": "enq-wed-venue",
  "airport.direction": "enq-air-direction",
  "airport.pickupLocation": "enq-air-pickup",
  "airport.dropDestination": "enq-air-drop",
  "airport.passengers": "enq-air-passengers",
  "corporate.schedule": "enq-corp-schedule",
  "corporate.journeyPurpose": "enq-corp-purpose",
  "corporate.passengers": "enq-corp-passengers",
  "bus.passengers": "enq-bus-passengers",
  "bus.pickupLocation": "enq-bus-pickup",
  "bus.destination": "enq-bus-destination",
  notes: "enq-notes",
};

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <span id={id} className="rb-field-error" role="alert">
      <AlertCircle size={14} aria-hidden="true" />
      <span>{message}</span>
    </span>
  );
}

function RoadbookEnquiryProgress({ step }: { step: 1 | 2 }) {
  return (
    <nav className="rb-enq-progress" aria-label="Enquiry progress">
      <div
        className={`rb-enq-step ${step === 1 ? "rb-enq-step-active" : "rb-enq-step-done"}`}
        aria-current={step === 1 ? "step" : undefined}
      >
        <span className="rb-enq-step-num" aria-hidden="true">
          {step === 2 ? <Check size={14} strokeWidth={2.5} /> : "01"}
        </span>
        <div>
          <strong>Trip details</strong>
          <span>All fields optional</span>
        </div>
      </div>

      <span
        className={`rb-enq-route-line ${step === 2 ? "rb-enq-route-line-done" : ""}`}
        aria-hidden="true"
      />

      <div
        className={`rb-enq-step ${step === 2 ? "rb-enq-step-active" : ""}`}
        aria-current={step === 2 ? "step" : undefined}
      >
        <span className="rb-enq-step-num" aria-hidden="true">
          02
        </span>
        <div>
          <strong>Review enquiry</strong>
          <span>Check your message</span>
        </div>
      </div>
    </nav>
  );
}

export function EnquiryExperience({ invalidVehicleId }: { invalidVehicleId?: string }) {
  const {
    draft,
    step,
    reconcileNotice,
    setStep,
    clearReconcileNotice,
    updateDraft,
    setDraftCategory,
    selectVehicleContext,
  } = useEnquiry();

  const [errors, setErrors] = useState<Partial<Record<EnquiryFieldId, string>>>({});
  const [hasSubmittedStep1, setHasSubmittedStep1] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  const step1HeadingRef = useRef<HTMLHeadingElement>(null);
  const step2HeadingRef = useRef<HTMLHeadingElement>(null);
  const previewPreRef = useRef<HTMLPreElement>(null);

  const today = istToday();

  const categoryVehicles = getVehiclesForCategory(draft.category);
  const selectedVehicle =
    draft.vehicleMode === "vehicle" ? getVehicleById(draft.vehicleId) : undefined;
  const validSelectedVehicle =
    selectedVehicle && selectedVehicle.category === draft.category ? selectedVehicle : undefined;

  const summaryItems = buildEnquirySummaryItems(draft);
  const formattedMessage = formatEnquiryMessage(draft);
  const whatsappHref = buildWhatsappHrefFromDraft(draft);

  const selectedAsset = validSelectedVehicle
    ? resolveFleetAsset(
        validSelectedVehicle.image,
        validSelectedVehicle.type,
        validSelectedVehicle.category,
      )
    : undefined;

  const backTarget = validSelectedVehicle
    ? { to: "/fleet/$vehicleId" as const, params: { vehicleId: validSelectedVehicle.id } }
    : draft.category
      ? { to: "/fleet" as const, search: { category: draft.category } }
      : { to: "/fleet" as const, search: {} };

  useEffect(() => {
    setCopyState("idle");
  }, [step, draft]);

  useEffect(() => {
    if (!hasSubmittedStep1) return;
    setErrors(validateEnquiryDraft(draft).errors);
  }, [draft, hasSubmittedStep1]);

  const patchDraft = (updater: (prev: EnquiryDraft) => EnquiryDraft) => {
    updateDraft(updater);
  };

  const handleCategorySelect = (nextCat: EnquiryCategory) => {
    setDraftCategory(nextCat);
    setErrors({});
    setHasSubmittedStep1(false);
  };

  const handleStep1Submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    for (const input of event.currentTarget.querySelectorAll("input"))
      if (input.validity.badInput) {
        input.reportValidity();
        return;
      }
    setHasSubmittedStep1(true);
    const result = validateEnquiryDraft(draft);
    setErrors(result.errors);

    if (!result.valid) {
      const firstField = result.errorList[0]?.field;
      if (firstField) {
        const targetId = FIELD_DOM_IDS[firstField];
        const el = document.getElementById(targetId);
        if (el) {
          el.focus();
          el.scrollIntoView({ behavior: "instant", block: "center" });
        }
      }
      return;
    }

    setStep(2);
    requestAnimationFrame(() => {
      step2HeadingRef.current?.focus();
      window.scrollTo({ top: 0, behavior: "instant" });
    });
  };

  const handleReturnToEdit = () => {
    setStep(1);
    requestAnimationFrame(() => {
      step1HeadingRef.current?.focus();
      window.scrollTo({ top: 0, behavior: "instant" });
    });
  };

  const handleCopyDraft = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
        throw new Error("Clipboard unavailable");
      }
      await navigator.clipboard.writeText(formattedMessage);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
      previewPreRef.current?.focus();
    }
  };

  const isSameDayRange =
    (draft.category === "selfdrive" || draft.category === "bike") &&
    Boolean(draft.travelDate) &&
    Boolean(draft.returnDate) &&
    draft.travelDate === draft.returnDate;

  const dateLabelForCategory =
    draft.category === "wedding"
      ? "Event date"
      : draft.category === "selfdrive"
        ? "Pickup date"
        : draft.category === "bike"
          ? "Start date"
          : draft.category === "corporate" && draft.corporate.schedule === "recurring"
            ? "Proposed start date"
            : "Travel date";

  const timeLabelForCategory =
    draft.category === "wedding"
      ? "Event timing"
      : draft.category === "airport"
        ? "Transfer time"
        : draft.category === "corporate"
          ? "Reporting time"
          : draft.category === "bus"
            ? "Departure time"
            : "Pickup time";

  const minReturn = draft.travelDate && draft.travelDate >= today ? draft.travelDate : today;
  const errorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg)) as Array<
    [EnquiryFieldId, string]
  >;

  return (
    <main id="main-content" className="rb-enquiry-page" data-step={step}>
      <section className="rb-pagehead" aria-labelledby="enquiry-title">
        <div className="rb-container">
          <div className="rb-detail-crumbs rb-enq-crumbs">
            <Link {...backTarget} className="rb-crumb-link">
              <ArrowLeft size={16} aria-hidden="true" />
              Continue browsing
            </Link>
            <a href={PHONE_TEL} className="rb-text-link">
              <Phone size={15} aria-hidden="true" />
              Call {PHONE_DISPLAY}
            </a>
          </div>

          <p className="rb-eyebrow">
            <span className="rb-eyebrow-mark" aria-hidden="true" />
            Your rental enquiry
          </p>
          <h1 id="enquiry-title">{step === 1 ? "Tell us about your trip" : "Ready to chat?"}</h1>
          <p className="rb-pagehead-lead">
            {step === 1
              ? "Share whatever details you have. We’ll help you with the rest."
              : "Check your message. You can add details in WhatsApp."}
          </p>
          <RoadbookEnquiryProgress step={step} />

          {invalidVehicleId && (
            <div className="rb-enq-notice rb-enq-notice-warn" role="status">
              <AlertCircle size={16} aria-hidden="true" />
              <span>
                Listing ID <code>{invalidVehicleId}</code> was not found in our 35-vehicle
                catalogue. General enquiry and vehicle below or keep <strong>Help me choose</strong>
                .
              </span>
            </div>
          )}

          {reconcileNotice && (
            <div className="rb-enq-notice" role="status">
              <span>{reconcileNotice}</span>
              <button type="button" onClick={clearReconcileNotice}>
                Dismiss
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="rb-enq-main">
        <div className={`rb-container rb-enq-layout ${step === 2 ? "rb-enq-layout-review" : ""}`}>
          {/* Left column: Step 1 Form OR Step 2 Actions */}
          <div className="rb-enq-primary">
            {step === 1 ? (
              <form className="rb-enq-card rb-enq-stage" onSubmit={handleStep1Submit} noValidate>
                <div className="rb-enq-card-head">
                  <h2 id="step-1-heading" ref={step1HeadingRef} tabIndex={-1}>
                    Your trip
                  </h2>
                  <span>All fields optional</span>
                </div>

                {errorEntries.length > 0 && (
                  <div className="rb-enq-error-summary" role="alert">
                    <strong>Please check the highlighted fields before continuing:</strong>
                    <ul>
                      {errorEntries.map(([field, msg]) => (
                        <li key={field}>
                          <button
                            type="button"
                            onClick={() => document.getElementById(FIELD_DOM_IDS[field])?.focus()}
                          >
                            {msg}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rb-enq-grid">
                  {/* Service Selector */}
                  <div className="rb-enq-field">
                    <label htmlFor="enq-service">Service</label>
                    <select
                      id="enq-service"
                      value={draft.category}
                      aria-invalid={errors.category ? true : undefined}
                      aria-describedby={errors.category ? "err-category" : undefined}
                      onChange={(e) => handleCategorySelect(e.target.value as EnquiryCategory)}
                    >
                      <option value="">General enquiry</option>
                      {SERVICE_OPTIONS.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name}
                        </option>
                      ))}
                    </select>
                    <FieldError id="err-category" message={errors.category} />
                  </div>

                  {/* Preferred Vehicle or Help me choose */}
                  <div className="rb-enq-field">
                    <label htmlFor="enq-vehicle">Preferred vehicle</label>
                    <select
                      id="enq-vehicle"
                      value={draft.vehicleMode === "help" ? "help" : draft.vehicleId}
                      aria-invalid={errors.vehicleId ? true : undefined}
                      aria-describedby={errors.vehicleId ? "err-vehicle" : "hint-vehicle"}
                      onChange={(e) => {
                        const val = e.target.value;
                        const chosen = getVehicleById(val);
                        if (chosen) selectVehicleContext(chosen);
                        else
                          patchDraft((prev) => ({ ...prev, vehicleMode: "help", vehicleId: "" }));
                      }}
                    >
                      <option value="help">No preference</option>
                      {!draft.category &&
                        SERVICE_OPTIONS.map((service) => (
                          <optgroup key={service.id} label={service.name}>
                            {getVehiclesForCategory(service.id).map((v) => (
                              <option key={v.id} value={v.id}>
                                {v.name} ({v.seats} seats)
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      {categoryVehicles.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.name} ({v.type} · {v.seats} seats)
                        </option>
                      ))}
                    </select>
                    <span id="hint-vehicle" className="rb-field-hint">
                      {draft.category
                        ? "Choose a listed model or let the team recommend one."
                        : "You can choose a vehicle without selecting a service first."}
                    </span>
                    <FieldError id="err-vehicle" message={errors.vehicleId} />
                  </div>

                  {/* Service-specific progressive controls */}
                  {draft.category === "airport" && (
                    <div className="rb-enq-field rb-enq-field-full">
                      <span className="rb-field-label" id="air-dir-label">
                        Transfer direction
                      </span>
                      <div
                        id="enq-air-direction"
                        className="rb-segment-group"
                        role="group"
                        aria-labelledby="air-dir-label"
                      >
                        <button
                          type="button"
                          className={`rb-cat-chip ${
                            draft.airport.direction === "pickup" ? "rb-cat-chip-active" : ""
                          }`}
                          aria-pressed={draft.airport.direction === "pickup"}
                          onClick={() =>
                            patchDraft((prev) => ({
                              ...prev,
                              airport: {
                                ...prev.airport,
                                direction: prev.airport.direction === "pickup" ? "" : "pickup",
                              },
                            }))
                          }
                        >
                          Airport pickup (RGIA → City)
                        </button>
                        <button
                          type="button"
                          className={`rb-cat-chip ${
                            draft.airport.direction === "drop" ? "rb-cat-chip-active" : ""
                          }`}
                          aria-pressed={draft.airport.direction === "drop"}
                          onClick={() =>
                            patchDraft((prev) => ({
                              ...prev,
                              airport: {
                                ...prev.airport,
                                direction: prev.airport.direction === "drop" ? "" : "drop",
                              },
                            }))
                          }
                        >
                          Airport drop (City → RGIA)
                        </button>
                      </div>
                      <FieldError id="err-air-direction" message={errors["airport.direction"]} />
                    </div>
                  )}

                  {draft.category === "corporate" && (
                    <div className="rb-enq-field rb-enq-field-full">
                      <span className="rb-field-label" id="corp-sched-label">
                        Schedule type
                      </span>
                      <div
                        id="enq-corp-schedule"
                        className="rb-segment-group"
                        role="group"
                        aria-labelledby="corp-sched-label"
                      >
                        <button
                          type="button"
                          className={`rb-cat-chip ${
                            draft.corporate.schedule === "one-time" ? "rb-cat-chip-active" : ""
                          }`}
                          aria-pressed={draft.corporate.schedule === "one-time"}
                          onClick={() =>
                            patchDraft((prev) => ({
                              ...prev,
                              corporate: {
                                ...prev.corporate,
                                schedule: prev.corporate.schedule === "one-time" ? "" : "one-time",
                              },
                            }))
                          }
                        >
                          One-time journey
                        </button>
                        <button
                          type="button"
                          className={`rb-cat-chip ${
                            draft.corporate.schedule === "recurring" ? "rb-cat-chip-active" : ""
                          }`}
                          aria-pressed={draft.corporate.schedule === "recurring"}
                          onClick={() =>
                            patchDraft((prev) => ({
                              ...prev,
                              corporate: {
                                ...prev.corporate,
                                schedule:
                                  prev.corporate.schedule === "recurring" ? "" : "recurring",
                              },
                            }))
                          }
                        >
                          Recurring requirement
                        </button>
                      </div>
                      <FieldError id="err-corp-sched" message={errors["corporate.schedule"]} />
                    </div>
                  )}

                  <>
                    {/* Primary Date */}
                    <div className="rb-enq-field">
                      <label htmlFor="enq-travel-date">{dateLabelForCategory}</label>
                      <input
                        id="enq-travel-date"
                        type="date"
                        value={draft.travelDate}
                        min={today}
                        aria-invalid={errors.travelDate ? true : undefined}
                        aria-describedby={errors.travelDate ? "err-travel-date" : undefined}
                        onChange={(e) =>
                          patchDraft((prev) => ({ ...prev, travelDate: e.target.value }))
                        }
                      />
                      <FieldError id="err-travel-date" message={errors.travelDate} />
                    </div>

                    {(draft.category || draft.pickupTime || draft.returnTime) && (
                      <div className="rb-enq-field">
                        <label htmlFor="enq-pickup-time">{timeLabelForCategory}</label>
                        <input
                          id="enq-pickup-time"
                          type="time"
                          value={draft.timeTbc ? "" : draft.pickupTime}
                          disabled={draft.timeTbc}
                          aria-invalid={errors.pickupTime ? true : undefined}
                          aria-describedby={errors.pickupTime ? "err-pickup-time" : undefined}
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              timeTbc: false,
                              pickupTime: e.target.value,
                            }))
                          }
                        />
                        {(draft.category === "airport" ||
                          draft.category === "wedding" ||
                          draft.category === "corporate" ||
                          draft.category === "bus") && (
                          <label className="rb-checkbox-inline">
                            <input
                              type="checkbox"
                              checked={draft.timeTbc}
                              onChange={(e) =>
                                patchDraft((prev) => ({
                                  ...prev,
                                  timeTbc: e.target.checked,
                                  ...(e.target.checked ? { pickupTime: "" } : {}),
                                }))
                              }
                            />
                            <span>Time to be confirmed</span>
                          </label>
                        )}
                        <FieldError id="err-pickup-time" message={errors.pickupTime} />
                      </div>
                    )}
                  </>
                  {(!draft.category ||
                    draft.category === "selfdrive" ||
                    draft.category === "bike" ||
                    draft.category === "bus") && (
                    <>
                      <div className="rb-enq-field">
                        {" "}
                        <label htmlFor="enq-return-date">Return date </label>
                        <input
                          id="enq-return-date"
                          type="date"
                          value={draft.returnDate}
                          min={minReturn}
                          aria-invalid={errors.returnDate ? true : undefined}
                          aria-describedby={
                            errors.returnDate
                              ? "err-return-date"
                              : isSameDayRange
                                ? "hint-same-day"
                                : undefined
                          }
                          onChange={(e) =>
                            patchDraft((prev) => ({ ...prev, returnDate: e.target.value }))
                          }
                        />
                        {isSameDayRange && !errors.returnDate && (
                          <span id="hint-same-day" className="rb-field-hint">
                            Same-day trip? You can share times later on WhatsApp.
                          </span>
                        )}
                        <FieldError id="err-return-date" message={errors.returnDate} />
                      </div>

                      {(draft.category || draft.pickupTime || draft.returnTime) && (
                        <div className="rb-enq-field">
                          <label htmlFor="enq-return-time">Return time</label>{" "}
                          <input
                            id="enq-return-time"
                            type="time"
                            value={draft.returnTime}
                            aria-invalid={errors.returnTime ? true : undefined}
                            aria-describedby={errors.returnTime ? "err-return-time" : undefined}
                            onChange={(e) =>
                              patchDraft((prev) => ({ ...prev, returnTime: e.target.value }))
                            }
                          />
                          <FieldError id="err-return-time" message={errors.returnTime} />
                        </div>
                      )}
                    </>
                  )}
                  {/* Self-Drive specific fields */}
                  {draft.category === "selfdrive" && (
                    <>
                      <div className="rb-enq-field">
                        <label htmlFor="enq-sd-pickup">Pickup area in Hyderabad</label>
                        <input
                          id="enq-sd-pickup"
                          type="text"
                          value={draft.selfdrive.pickupArea}
                          placeholder="e.g. Malakpet, Banjara Hills"
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              selfdrive: { ...prev.selfdrive, pickupArea: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="rb-enq-field">
                        <label htmlFor="enq-sd-dest">Destination or route</label>
                        <input
                          id="enq-sd-dest"
                          type="text"
                          value={draft.selfdrive.destination}
                          placeholder="e.g. Hyderabad or outstation"
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              selfdrive: { ...prev.selfdrive, destination: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="rb-enq-field">
                        <label htmlFor="enq-sd-passengers">Passenger count</label>
                        <input
                          id="enq-sd-passengers"
                          type="text"
                          inputMode="numeric"
                          value={draft.selfdrive.passengers}
                          placeholder="e.g. 4"
                          aria-invalid={errors["selfdrive.passengers"] ? true : undefined}
                          aria-describedby={
                            errors["selfdrive.passengers"] ? "err-sd-passengers" : undefined
                          }
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              selfdrive: { ...prev.selfdrive, passengers: e.target.value },
                            }))
                          }
                        />
                        <FieldError
                          id="err-sd-passengers"
                          message={errors["selfdrive.passengers"]}
                        />
                      </div>
                    </>
                  )}

                  {/* Wedding specific fields */}
                  {draft.category === "wedding" && (
                    <>
                      <div className="rb-enq-field">
                        <label htmlFor="enq-wed-venue">Event venue or area</label>
                        <input
                          id="enq-wed-venue"
                          type="text"
                          value={draft.wedding.eventVenue}
                          placeholder="e.g. Venue or Jubilee Hills"
                          aria-invalid={errors["wedding.eventVenue"] ? true : undefined}
                          aria-describedby={
                            errors["wedding.eventVenue"] ? "err-wed-venue" : undefined
                          }
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              wedding: { ...prev.wedding, eventVenue: e.target.value },
                            }))
                          }
                        />
                        <FieldError id="err-wed-venue" message={errors["wedding.eventVenue"]} />
                      </div>
                      <div className="rb-enq-field">
                        <label htmlFor="enq-wed-pickup">Pickup location</label>
                        <input
                          id="enq-wed-pickup"
                          type="text"
                          value={draft.wedding.pickupArea}
                          placeholder="e.g. Residence or hotel"
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              wedding: { ...prev.wedding, pickupArea: e.target.value },
                            }))
                          }
                        />
                      </div>
                      <div className="rb-enq-field rb-enq-field-full">
                        <label htmlFor="enq-wed-duration">Estimated duration</label>
                        <input
                          id="enq-wed-duration"
                          type="text"
                          value={draft.wedding.duration}
                          placeholder="e.g. Evening reception (4 hrs)"
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              wedding: { ...prev.wedding, duration: e.target.value },
                            }))
                          }
                        />
                      </div>
                    </>
                  )}

                  {/* Airport Transfer specific fields */}
                  {draft.category === "airport" && (
                    <>
                      <div className="rb-enq-field">
                        <label htmlFor="enq-air-pickup">Pickup location</label>
                        <input
                          id="enq-air-pickup"
                          type="text"
                          value={draft.airport.pickupLocation}
                          placeholder={
                            draft.airport.direction === "pickup"
                              ? "e.g. Rajiv Gandhi International Airport (RGIA)"
                              : "e.g. Gachibowli / Banjara Hills"
                          }
                          aria-invalid={errors["airport.pickupLocation"] ? true : undefined}
                          aria-describedby={
                            errors["airport.pickupLocation"] ? "err-air-pickup" : undefined
                          }
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              airport: { ...prev.airport, pickupLocation: e.target.value },
                            }))
                          }
                        />
                        <FieldError
                          id="err-air-pickup"
                          message={errors["airport.pickupLocation"]}
                        />
                      </div>

                      <div className="rb-enq-field">
                        <label htmlFor="enq-air-drop">Drop-off destination</label>
                        <input
                          id="enq-air-drop"
                          type="text"
                          value={draft.airport.dropDestination}
                          placeholder={
                            draft.airport.direction === "pickup"
                              ? "e.g. Hitech City / Secunderabad"
                              : "e.g. Rajiv Gandhi International Airport (RGIA)"
                          }
                          aria-invalid={errors["airport.dropDestination"] ? true : undefined}
                          aria-describedby={
                            errors["airport.dropDestination"] ? "err-air-drop" : undefined
                          }
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              airport: { ...prev.airport, dropDestination: e.target.value },
                            }))
                          }
                        />
                        <FieldError id="err-air-drop" message={errors["airport.dropDestination"]} />
                      </div>

                      <div className="rb-enq-field">
                        <label htmlFor="enq-air-flight">Flight number / terminal</label>
                        <input
                          id="enq-air-flight"
                          type="text"
                          value={draft.airport.flightInfo}
                          placeholder="e.g. Flight 6E 204"
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              airport: { ...prev.airport, flightInfo: e.target.value },
                            }))
                          }
                        />
                      </div>

                      <div className="rb-enq-field">
                        <label htmlFor="enq-air-passengers">Passenger count</label>
                        <input
                          id="enq-air-passengers"
                          type="text"
                          inputMode="numeric"
                          value={draft.airport.passengers}
                          placeholder="e.g. 3"
                          aria-invalid={errors["airport.passengers"] ? true : undefined}
                          aria-describedby={
                            errors["airport.passengers"] ? "err-air-passengers" : undefined
                          }
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              airport: { ...prev.airport, passengers: e.target.value },
                            }))
                          }
                        />
                        <FieldError
                          id="err-air-passengers"
                          message={errors["airport.passengers"]}
                        />
                      </div>

                      <div className="rb-enq-field rb-enq-field-full">
                        <label htmlFor="enq-air-luggage">Luggage details</label>
                        <input
                          id="enq-air-luggage"
                          type="text"
                          value={draft.airport.luggage}
                          placeholder="e.g. 3 suitcases, 2 cabin bags"
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              airport: { ...prev.airport, luggage: e.target.value },
                            }))
                          }
                        />
                      </div>
                    </>
                  )}

                  {/* Corporate specific fields */}
                  {draft.category === "corporate" && (
                    <>
                      {draft.corporate.schedule === "recurring" && (
                        <div className="rb-enq-field rb-enq-field-full">
                          <label htmlFor="enq-corp-recurring">Proposed recurring pattern</label>
                          <input
                            id="enq-corp-recurring"
                            type="text"
                            value={draft.corporate.recurringDetails}
                            placeholder="e.g. Mon–Fri office transfers"
                            onChange={(e) =>
                              patchDraft((prev) => ({
                                ...prev,
                                corporate: { ...prev.corporate, recurringDetails: e.target.value },
                              }))
                            }
                          />
                        </div>
                      )}

                      <div className="rb-enq-field">
                        <label htmlFor="enq-corp-purpose">Destination or journey purpose</label>
                        <input
                          id="enq-corp-purpose"
                          type="text"
                          value={draft.corporate.journeyPurpose}
                          placeholder="e.g. Client visit / meetings"
                          aria-invalid={errors["corporate.journeyPurpose"] ? true : undefined}
                          aria-describedby={
                            errors["corporate.journeyPurpose"] ? "err-corp-purpose" : undefined
                          }
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              corporate: { ...prev.corporate, journeyPurpose: e.target.value },
                            }))
                          }
                        />
                        <FieldError
                          id="err-corp-purpose"
                          message={errors["corporate.journeyPurpose"]}
                        />
                      </div>

                      <div className="rb-enq-field">
                        <label htmlFor="enq-corp-pickup">Pickup location</label>
                        <input
                          id="enq-corp-pickup"
                          type="text"
                          value={draft.corporate.pickupLocation}
                          placeholder="e.g. Madhapur office or hotel"
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              corporate: { ...prev.corporate, pickupLocation: e.target.value },
                            }))
                          }
                        />
                      </div>

                      <div className="rb-enq-field">
                        <label htmlFor="enq-corp-passengers">Passenger count</label>
                        <input
                          id="enq-corp-passengers"
                          type="text"
                          inputMode="numeric"
                          value={draft.corporate.passengers}
                          placeholder="e.g. 6"
                          aria-invalid={errors["corporate.passengers"] ? true : undefined}
                          aria-describedby={
                            errors["corporate.passengers"] ? "err-corp-passengers" : undefined
                          }
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              corporate: { ...prev.corporate, passengers: e.target.value },
                            }))
                          }
                        />
                        <FieldError
                          id="err-corp-passengers"
                          message={errors["corporate.passengers"]}
                        />
                      </div>

                      <div className="rb-enq-field">
                        <label htmlFor="enq-corp-company">Company name</label>
                        <input
                          id="enq-corp-company"
                          type="text"
                          value={draft.corporate.companyName}
                          placeholder="Optional organisation name"
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              corporate: { ...prev.corporate, companyName: e.target.value },
                            }))
                          }
                        />
                      </div>
                    </>
                  )}

                  {/* Buses & Coaches specific fields */}
                  {draft.category === "bus" && (
                    <>
                      <div className="rb-enq-field">
                        <label htmlFor="enq-bus-passengers">Estimated passenger count</label>
                        <input
                          id="enq-bus-passengers"
                          type="text"
                          inputMode="numeric"
                          value={draft.bus.passengers}
                          placeholder="e.g. 22"
                          aria-invalid={errors["bus.passengers"] ? true : undefined}
                          aria-describedby={
                            errors["bus.passengers"] ? "err-bus-passengers" : "hint-bus-pax"
                          }
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              bus: { ...prev.bus, passengers: e.target.value },
                            }))
                          }
                        />
                        <span id="hint-bus-pax" className="rb-field-hint">
                          {validSelectedVehicle
                            ? `Selected listing shows ${validSelectedVehicle.seats} recorded seats; the team will confirm vehicle suitability.`
                            : "Our team matches coach capacity after reviewing group size and itinerary."}
                        </span>
                        <FieldError id="err-bus-passengers" message={errors["bus.passengers"]} />
                      </div>

                      <div className="rb-enq-field">
                        <label htmlFor="enq-bus-pickup">Pickup location</label>
                        <input
                          id="enq-bus-pickup"
                          type="text"
                          value={draft.bus.pickupLocation}
                          placeholder="e.g. Mehdipatnam / Secunderabad"
                          aria-invalid={errors["bus.pickupLocation"] ? true : undefined}
                          aria-describedby={
                            errors["bus.pickupLocation"] ? "err-bus-pickup" : undefined
                          }
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              bus: { ...prev.bus, pickupLocation: e.target.value },
                            }))
                          }
                        />
                        <FieldError id="err-bus-pickup" message={errors["bus.pickupLocation"]} />
                      </div>

                      <div className="rb-enq-field">
                        <label htmlFor="enq-bus-destination">Destination</label>
                        <input
                          id="enq-bus-destination"
                          type="text"
                          value={draft.bus.destination}
                          placeholder="e.g. Local venue or Srisailam"
                          aria-invalid={errors["bus.destination"] ? true : undefined}
                          aria-describedby={errors["bus.destination"] ? "err-bus-dest" : undefined}
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              bus: { ...prev.bus, destination: e.target.value },
                            }))
                          }
                        />
                        <FieldError id="err-bus-dest" message={errors["bus.destination"]} />
                      </div>

                      <div className="rb-enq-field">
                        <label htmlFor="enq-bus-luggage">Luggage details</label>
                        <input
                          id="enq-bus-luggage"
                          type="text"
                          value={draft.bus.luggage}
                          placeholder="e.g. Outstation luggage"
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              bus: { ...prev.bus, luggage: e.target.value },
                            }))
                          }
                        />
                      </div>

                      <div className="rb-enq-field rb-enq-field-full">
                        <label htmlFor="enq-bus-itinerary">Itinerary summary</label>
                        <input
                          id="enq-bus-itinerary"
                          type="text"
                          value={draft.bus.itinerary}
                          placeholder="e.g. Multi-stop route details"
                          onChange={(e) =>
                            patchDraft((prev) => ({
                              ...prev,
                              bus: { ...prev.bus, itinerary: e.target.value },
                            }))
                          }
                        />
                      </div>
                    </>
                  )}

                  {/* Motorcycles specific fields */}
                  {draft.category === "bike" && (
                    <div className="rb-enq-field rb-enq-field-full">
                      <label htmlFor="enq-bike-pickup">Preferred pickup area in Hyderabad</label>
                      <input
                        id="enq-bike-pickup"
                        type="text"
                        value={draft.bike.pickupArea}
                        placeholder="e.g. New Malakpet pickup"
                        onChange={(e) =>
                          patchDraft((prev) => ({
                            ...prev,
                            bike: { ...prev.bike, pickupArea: e.target.value },
                          }))
                        }
                      />
                    </div>
                  )}

                  {/* Additional requirements */}
                  <div className="rb-enq-field rb-enq-field-full">
                    <div className="rb-label-row">
                      <label htmlFor="enq-notes">Additional requirements</label>
                      <span className="rb-char-count">
                        {draft.notes.length} / {MAX_NOTES_LENGTH}
                      </span>
                    </div>
                    <textarea
                      id="enq-notes"
                      rows={3}
                      maxLength={MAX_NOTES_LENGTH}
                      value={draft.notes}
                      placeholder="Questions, timings, or special notes."
                      aria-invalid={errors.notes ? true : undefined}
                      aria-describedby={errors.notes ? "err-notes" : undefined}
                      onChange={(e) => patchDraft((prev) => ({ ...prev, notes: e.target.value }))}
                    />
                    <FieldError id="err-notes" message={errors.notes} />
                  </div>
                </div>

                <p className="rb-enq-trust-note">
                  You can leave everything blank and share details on WhatsApp.{" "}
                </p>

                <div className="rb-enq-form-actions">
                  <button type="submit" className="button button-primary">
                    Review enquiry <ArrowRight size={16} aria-hidden="true" />
                  </button>
                  <a href={PHONE_TEL} className="button button-outline">
                    <Phone size={16} aria-hidden="true" />
                    Call {PHONE_DISPLAY}
                  </a>
                </div>
              </form>
            ) : (
              <div className="rb-enq-card rb-enq-review-actions-card rb-enq-stage">
                <div className="rb-enq-card-head">
                  <h2 id="step-2-heading" ref={step2HeadingRef} tabIndex={-1}>
                    Send your enquiry
                  </h2>
                  <span>Step 2 of 2</span>
                </div>
                <p className="rb-enq-review-lead">
                  This is a quote request. It won’t reserve a vehicle.
                </p>{" "}
                <div className="rb-enq-review-cta-stack">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="button campaign-chat"
                  >
                    <WhatsAppIcon /> Continue to WhatsApp{" "}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>

                  <button type="button" className="button button-outline" onClick={handleCopyDraft}>
                    {copyState === "copied" ? (
                      <Check size={16} aria-hidden="true" />
                    ) : (
                      <Copy size={16} aria-hidden="true" />
                    )}
                    {copyState === "copied" ? "Copied enquiry" : "Copy enquiry"}
                  </button>

                  <button
                    type="button"
                    className="button button-outline"
                    onClick={handleReturnToEdit}
                  >
                    <Edit3 size={16} aria-hidden="true" />
                    Edit details
                  </button>
                </div>
                {copyState === "copied" && (
                  <p className="rb-copy-status rb-copy-status-ok" role="status">
                    Enquiry text copied to your clipboard. You can paste it into WhatsApp or email
                    if preferred.
                  </p>
                )}
                {copyState === "failed" && (
                  <p className="rb-copy-status rb-copy-status-warn" role="alert">
                    Copy unavailable in this browser — select and copy the prepared enquiry text
                    from the summary panel manually, or call {PHONE_DISPLAY}.
                  </p>
                )}
                <div className="rb-enq-fallbacks">
                  <p>
                    Prefer to talk directly?{" "}
                    <a href={PHONE_TEL} className="rb-inline-link">
                      Call Ameena Travels ({PHONE_DISPLAY})
                    </a>
                  </p>
                  <p>
                    Popup blocked?{" "}
                    <a href={whatsappHref} className="rb-inline-link">
                      Open WhatsApp in this tab
                    </a>
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Right column (or FIRST on mobile Step 2): Summary & Prepared Message */}
          <aside className="rb-enq-summary-col" aria-label="Enquiry summary">
            <div className="rb-enq-summary-card">
              <div className="rb-enq-summary-head">
                <div>
                  <h2>Your enquiry</h2>
                  <p>Draft only · no availability check</p>
                </div>
                {step === 2 && (
                  <button type="button" className="rb-inline-link" onClick={handleReturnToEdit}>
                    Edit
                  </button>
                )}
              </div>

              {step === 1 &&
                (validSelectedVehicle && selectedAsset ? (
                  <div className="rb-enq-vehicle-preview">
                    <div className="rb-enq-vehicle-thumb">
                      <AssetMedia
                        asset={selectedAsset}
                        className="rb-vehicle-img"
                        fallback={
                          <RoadbookVehicleIllustration
                            bodyType={selectedAsset.bodyType ?? "sedan"}
                            compact
                          />
                        }
                      />
                    </div>
                    <div>
                      <span className="rb-vehicle-meta">
                        {getServiceLabel(validSelectedVehicle.category)} ·{" "}
                        {validSelectedVehicle.type}
                      </span>
                      <strong>{validSelectedVehicle.name}</strong>
                      <p>
                        {validSelectedVehicle.seats} seats · {validSelectedVehicle.fuel} ·{" "}
                        {validSelectedVehicle.transmission === "Auto"
                          ? "Automatic"
                          : validSelectedVehicle.transmission}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="rb-enq-vehicle-preview rb-enq-vehicle-help">
                    <div>
                      <span className="rb-vehicle-meta">
                        {draft.category ? getServiceLabel(draft.category) : "Consultation mode"}
                      </span>
                      <strong>
                        {draft.category ? "Help me choose a suitable vehicle" : "Still deciding?"}
                      </strong>
                      <p>Share your requirements and our team will suggest matching options.</p>
                    </div>
                  </div>
                ))}

              {step === 1 && summaryItems.length > 0 && (
                <dl className="rb-enq-summary-list">
                  {summaryItems.map((item) => (
                    <div key={`${item.label}-${item.value}`}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              {step === 2 && (
                <div className="rb-enq-message-box">
                  <span className="rb-enq-message-label">Prepared WhatsApp message</span>
                  <pre
                    ref={previewPreRef}
                    tabIndex={-1}
                    className="rb-enq-message-preview"
                    aria-label="Prepared WhatsApp enquiry message"
                  >
                    {formattedMessage}
                  </pre>
                </div>
              )}

              <div className="rb-enq-summary-foot">
                <p>
                  Telephone:{" "}
                  <a href={PHONE_TEL} className="rb-inline-link">
                    {PHONE_DISPLAY}
                  </a>
                </p>
                <p className="rb-enq-memory-note">
                  Held in session memory while browsing; refreshing resets unsent inputs.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
