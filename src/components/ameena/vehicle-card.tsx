import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Fuel, Settings2, UsersRound } from "lucide-react";
import { categories, type Vehicle } from "@/data/ameena-fleet";
import { assetWell, resolveFleetAsset } from "@/lib/ameena-assets";
import { useEnquiry } from "@/lib/enquiry-context";
import type { FleetSearch } from "@/lib/fleet-filters";
import { AssetMedia, RoadbookVehicleIllustration } from "@/components/ameena/roadbook-graphics";

const categoryNameMap = new Map(categories.map((cat) => [cat.id, cat.name]));

export function formatTransmission(value: string): string {
  return value === "Auto" ? "Automatic" : value;
}

export function VehicleCard({
  vehicle,
  headingLevel = "h2",
  fleetSearch,
  variant = "default",
}: {
  vehicle: Vehicle;
  headingLevel?: "h2" | "h3";
  fleetSearch?: FleetSearch;
  variant?: "default" | "featured" | "wide";
}) {
  const { selectVehicleContext } = useEnquiry();
  const asset = resolveFleetAsset(vehicle.image, vehicle.type, vehicle.category);
  const serviceName = categoryNameMap.get(vehicle.category) ?? vehicle.category;

  const Heading = headingLevel;

  return (
    <article
      className={`rb-vehicle-card ${
        variant === "featured" ? "rb-featured-card" : ""
      } ${variant === "wide" ? "rb-vehicle-card-wide" : ""}`}
    >
      <div className="rb-vehicle-photo" style={{ background: assetWell(asset) }}>
        <span className="rb-photo-caption">
          {asset.available ? vehicle.type : "Type illustration · photo pending"}
        </span>
        <AssetMedia
          asset={asset}
          className="rb-vehicle-img"
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw"
          fallback={<RoadbookVehicleIllustration bodyType={asset.bodyType ?? "sedan"} compact />}
        />
      </div>
      <div className="rb-vehicle-body">
        <span className="rb-vehicle-meta">
          {serviceName} · {vehicle.type}
        </span>
        <Heading>{vehicle.name}</Heading>
        <p className="rb-vehicle-specs">
          <span>
            <UsersRound size={14} aria-hidden="true" />
            {vehicle.seats} seats
          </span>
          <span>
            <Fuel size={14} aria-hidden="true" />
            {vehicle.fuel}
          </span>
          <span>
            <Settings2 size={14} aria-hidden="true" />
            {formatTransmission(vehicle.transmission)}
          </span>
        </p>
        <div className="rb-vehicle-actions">
          <Link
            className="button button-primary rb-vehicle-quote"
            to="/enquiry"
            search={{ vehicle: vehicle.id }}
            onClick={() => selectVehicleContext(vehicle)}
          >
            Request quote <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <Link
            className="rb-vehicle-details-link"
            to="/fleet/$vehicleId"
            params={{ vehicleId: vehicle.id }}
            {...(fleetSearch ? { state: { fleetSearch } as Record<string, unknown> } : {})}
            onClick={() => selectVehicleContext(vehicle)}
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
