import { createFileRoute } from "@tanstack/react-router";
import { GroupTravelServicePage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { getServiceByCategory } from "@/lib/ameena-services";
import { buildSeoHead } from "@/lib/seo";

const service = getServiceByCategory("bus");

export const Route = createFileRoute("/services/group-travel")({
  head: () =>
    buildSeoHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
    }),
  component: GroupTravelRoute,
});

function GroupTravelRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <GroupTravelServicePage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
