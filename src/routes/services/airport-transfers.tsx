import { createFileRoute } from "@tanstack/react-router";
import { AirportTransfersServicePage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { getServiceByCategory } from "@/lib/ameena-services";
import { buildSeoHead } from "@/lib/seo";

const service = getServiceByCategory("airport");

export const Route = createFileRoute("/services/airport-transfers")({
  head: () =>
    buildSeoHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
    }),
  component: AirportRoute,
});

function AirportRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <AirportTransfersServicePage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
