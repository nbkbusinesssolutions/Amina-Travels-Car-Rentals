import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Fuel,
  MessageCircle,
  Settings2,
  UsersRound,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Vehicle } from "@/data/ameena-fleet";
import { resolveFleetAsset } from "@/lib/ameena-assets";
import { getServiceByCategory } from "@/lib/ameena-services";
import { useEnquiry } from "@/lib/enquiry-context";
import { getRelatedVehicles, type FleetSearch } from "@/lib/fleet-filters";
import { AssetMedia, RoadbookVehicleIllustration } from "@/components/ameena/roadbook-graphics";
import { formatTransmission, VehicleCard } from "@/components/ameena/vehicle-card";

export function InvalidVehicleState({ requestedId }: { requestedId: string }) {
  const { selectHelpContext } = useEnquiry();

  return (
    <main id="main-content" className="rb-status-shell rb-status-inline">
      <div className="rb-status-card">
        <p className="rb-eyebrow">
          <span className="rb-eyebrow-mark" aria-hidden="true" />
          Listing unavailable
        </p>
        <h1>This vehicle listing could not be found.</h1>
        <p>
          The vehicle ID <code>{requestedId}</code> does not match our current 35-vehicle catalogue.
          Browse the fleet or contact the team for assistance.
        </p>
        <div className="rb-status-actions">
          <Link to="/fleet" search={{}} className="button button-primary">
            Explore all 35 vehicles
          </Link>
          <Link
            to="/enquiry"
            search={{ intent: "help" }}
            onClick={() => selectHelpContext("")}
            className="button button-outline"
          >
            Help me choose
          </Link>
        </div>
      </div>
    </main>
  );
}

export function VehicleDetailView({ vehicle }: { vehicle: Vehicle }) {
  const { enquiry, selectVehicleContext, selectHelpContext } = useEnquiry();
  const actionsRef = useRef<HTMLDivElement>(null);
  const locationState = useRouterState({
    select: (s) => s.location.state as { fleetSearch?: FleetSearch } | undefined,
  });

  const service = getServiceByCategory(vehicle.category);
  const asset = resolveFleetAsset(vehicle.image, vehicle.type, vehicle.category);
  const galleryItems =
    asset.available && asset.gallery && asset.gallery.length > 1 ? asset.gallery : [];
  const [activeSlide, setActiveSlide] = useState(0);

  const backSearch: FleetSearch = locationState?.fleetSearch ?? { category: vehicle.category };
  const related = getRelatedVehicles(vehicle, 3);

  // Hide mobile sticky contact bar while the detail CTA row is on screen.
  useEffect(() => {
    const node = actionsRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          document.body.classList.toggle("rb-hero-actions-visible", entry.isIntersecting);
        }
      },
      { rootMargin: "0px 0px -64px 0px" },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      document.body.classList.remove("rb-hero-actions-visible");
    };
  }, []);

  useEffect(() => {
    setActiveSlide(0);
  }, [vehicle.id]);

  const activeAsset =
    galleryItems[activeSlide] !== undefined
      ? {
          ...asset,
          localPath: galleryItems[activeSlide].localPath,
          alt: galleryItems[activeSlide].alt,
          width: galleryItems[activeSlide].width,
          height: galleryItems[activeSlide].height,
        }
      : asset;

  const isMotorcycle = vehicle.category === "bike";
  const isCoach = vehicle.category === "bus" || vehicle.id === "corp-coach";

  return (
    <main id="main-content" className="rb-detail-page">
      <div className="rb-container">
        <div className="rb-detail-crumbs">
          <Link to="/fleet" search={backSearch} className="rb-crumb-link">
            <ArrowLeft size={16} aria-hidden="true" />
            Back to fleet
          </Link>
          <Link to={service.path} className="rb-text-link">
            Explore {service.name} <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>

        <section className="rb-detail-grid" aria-labelledby="vehicle-detail-title">
          <div className="rb-detail-media-col">
            <div
              className={`rb-detail-photo ${isMotorcycle ? "rb-detail-photo-bike" : ""} ${
                isCoach ? "rb-detail-photo-coach" : ""
              }`}
            >
              <span className="rb-photo-caption">
                {activeAsset.available
                  ? `${vehicle.name} · ${vehicle.type}`
                  : "Type illustration — not an actual vehicle photo"}
              </span>
              <AssetMedia
                asset={activeAsset}
                priority
                className="rb-detail-img"
                fallback={<RoadbookVehicleIllustration bodyType={asset.bodyType ?? "sedan"} />}
              />
            </div>
            {galleryItems.length > 1 && (
              <div className="rb-detail-thumbs" role="group" aria-label="Vehicle gallery views">
                {galleryItems.map((item, idx) => (
                  <button
                    key={item.localPath}
                    type="button"
                    className={`rb-detail-thumb ${idx === activeSlide ? "rb-detail-thumb-active" : ""}`}
                    onClick={() => setActiveSlide(idx)}
                    aria-pressed={idx === activeSlide}
                  >
                    <img
                      src={item.localPath}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="rb-detail-info">
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              {service.name} / Vehicle listing
            </p>
            <h1 id="vehicle-detail-title">{vehicle.name}</h1>
            <p className="rb-detail-type">{vehicle.type}</p>

            <dl className="rb-detail-specs">
              <div>
                <dt>
                  <UsersRound size={14} aria-hidden="true" />
                  Recorded seats
                </dt>
                <dd>{vehicle.seats} seats</dd>
              </div>
              <div>
                <dt>
                  <Fuel size={14} aria-hidden="true" />
                  Fuel
                </dt>
                <dd>{vehicle.fuel}</dd>
              </div>
              <div>
                <dt>
                  <Settings2 size={14} aria-hidden="true" />
                  Transmission
                </dt>
                <dd>{formatTransmission(vehicle.transmission)}</dd>
              </div>
            </dl>

            <p className="rb-detail-desc">{vehicle.description}</p>

            {vehicle.features && vehicle.features.length > 0 && (
              <div className="rb-detail-features">
                <p className="rb-detail-features-label">
                  Recorded listing highlights (confirm with team)
                </p>
                <ul>
                  {vehicle.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            {vehicle.id === "corp-suv" && (
              <p className="rb-detail-caveat">
                Note: Please confirm exact model variant and seating configuration with the team
                when requesting a quotation.
              </p>
            )}

            {enquiry.travelDate && (
              <p className="rb-detail-context">
                <Calendar size={15} aria-hidden="true" />
                <span>
                  Enquiry dates carried forward: <strong>{enquiry.travelDate}</strong>
                  {enquiry.returnDate &&
                  (vehicle.category === "selfdrive" || vehicle.category === "bike")
                    ? ` to ${enquiry.returnDate}`
                    : ""}
                </span>
              </p>
            )}

            <p className="rb-detail-note">
              Tell the team your travel dates and requirements to discuss this vehicle. Actual
              vehicle assignment, specifications, and rental terms are confirmed separately by the
              team.
            </p>

            <div className="rb-detail-actions" ref={actionsRef}>
              <Link
                className="button button-primary"
                to="/enquiry"
                search={{ vehicle: vehicle.id }}
                onClick={() => selectVehicleContext(vehicle)}
              >
                <MessageCircle size={17} aria-hidden="true" />
                Request quote
              </Link>
              <Link
                className="button button-outline"
                to="/enquiry"
                search={{ service: vehicle.category, intent: "help" }}
                onClick={() => selectHelpContext(vehicle.category)}
              >
                Help me choose
              </Link>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="rb-related" aria-labelledby="related-title">
            <div className="rb-section-head">
              <div>
                <p className="rb-eyebrow">
                  <span className="rb-eyebrow-mark" aria-hidden="true" />
                  Same service
                </p>
                <h2 id="related-title">Other vehicles in this service.</h2>
              </div>
              <Link to="/fleet" search={{ category: vehicle.category }} className="rb-text-link">
                View all in {service.name} <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="rb-catalogue-grid">
              {related.map((item) => (
                <VehicleCard
                  key={item.id}
                  vehicle={item}
                  headingLevel="h3"
                  fleetSearch={backSearch}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
