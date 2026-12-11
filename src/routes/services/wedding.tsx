import { createFileRoute } from "@tanstack/react-router";
import { WeddingServicePage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { getServiceByCategory } from "@/lib/ameena-services";
import { buildSeoHead } from "@/lib/seo";

const service = getServiceByCategory("wedding");

export const Route = createFileRoute("/services/wedding")({
  head: () =>
    buildSeoHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
    }),
  component: WeddingRoute,
});

function WeddingRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <WeddingServicePage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
