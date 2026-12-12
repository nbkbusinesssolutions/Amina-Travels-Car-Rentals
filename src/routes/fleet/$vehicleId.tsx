import { createFileRoute, notFound } from "@tanstack/react-router";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { InvalidVehicleState, VehicleDetailView } from "@/components/ameena/vehicle-detail";
import { vehicles } from "@/data/ameena-fleet";
import { getServiceByCategory } from "@/lib/ameena-services";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/fleet/$vehicleId")({
  loader: ({ params }) => {
    if (!vehicles.some((vehicle) => vehicle.id === params.vehicleId)) throw notFound();
  },
  notFoundComponent: VehicleDetailRoute,
  head: ({ params }) => {
    const vehicle = vehicles.find((v) => v.id === params.vehicleId);
    if (!vehicle) {
      return buildSeoHead({
        title: "Vehicle Not Found | Ameena Travels Hyderabad",
        description:
          "This vehicle listing does not match our current 35-vehicle catalogue in Hyderabad.",
        path: `/fleet/${params.vehicleId}`,
        noindex: true,
      });
    }
    const service = getServiceByCategory(vehicle.category);
    return buildSeoHead({
      title: `${vehicle.name} – ${service.name} | Ameena Travels Hyderabad`,
      description: `Explore the ${vehicle.name} (${vehicle.type}, ${vehicle.seats} seats, ${vehicle.fuel}) listing for ${service.name} in Hyderabad and share your rental requirements for a quotation.`,
      path: `/fleet/${vehicle.id}`,
    });
  },
  component: VehicleDetailRoute,
});

function VehicleDetailRoute() {
  const { vehicleId } = Route.useParams();
  const vehicle = vehicles.find((v) => v.id === vehicleId);

  return (
    <div className="ameena-app">
      <SiteHeader />
      {vehicle ? (
        <VehicleDetailView vehicle={vehicle} />
      ) : (
        <InvalidVehicleState requestedId={vehicleId} />
      )}
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
