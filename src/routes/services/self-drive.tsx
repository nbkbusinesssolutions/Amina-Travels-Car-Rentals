import { createFileRoute } from "@tanstack/react-router";
import { SelfDriveServicePage } from "@/components/ameena/service-experiences";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { getServiceByCategory } from "@/lib/ameena-services";
import { buildSeoHead } from "@/lib/seo";

const service = getServiceByCategory("selfdrive");

export const Route = createFileRoute("/services/self-drive")({
  head: () =>
    buildSeoHead({
      title: service.metaTitle,
      description: service.metaDescription,
      path: service.path,
    }),
  component: SelfDriveRoute,
});

function SelfDriveRoute() {
  return (
    <div className="ameena-app">
      <SiteHeader />
      <SelfDriveServicePage />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
