import { createFileRoute } from "@tanstack/react-router";
import { ServiceIndexPage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/services/")({
  head: () =>
    buildSeoHead({
      title: "Rental Services in Hyderabad | Ameena Travels",
      description:
        "Explore Ameena Travels' six vehicle rental services in Hyderabad: self-drive cars, wedding vehicles, airport transfers, corporate travel, buses & coaches, and motorcycles.",
      path: "/services",
    }),
  component: ServicesRoute,
});

function ServicesRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <ServiceIndexPage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
