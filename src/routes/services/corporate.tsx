import { createFileRoute } from "@tanstack/react-router";
import { CorporateServicePage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { getServiceByCategory } from "@/lib/ameena-services";
import { buildSeoHead } from "@/lib/seo";

const service = getServiceByCategory("corporate");

export const Route = createFileRoute("/services/corporate")({
  head: () =>
    buildSeoHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
    }),
  component: CorporateRoute,
});

function CorporateRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <CorporateServicePage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
