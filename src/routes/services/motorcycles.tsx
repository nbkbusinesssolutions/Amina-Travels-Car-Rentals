import { createFileRoute } from "@tanstack/react-router";
import { MotorcyclesServicePage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { getServiceByCategory } from "@/lib/ameena-services";
import { buildSeoHead } from "@/lib/seo";

const service = getServiceByCategory("bike");

export const Route = createFileRoute("/services/motorcycles")({
  head: () =>
    buildSeoHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
    }),
  component: MotorcyclesRoute,
});

function MotorcyclesRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <MotorcyclesServicePage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
