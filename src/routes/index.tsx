import { createFileRoute } from "@tanstack/react-router";
import { MobileContactBar, SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { HomeSections } from "@/components/ameena/home-sections";
import { BrandIntro } from "@/components/ameena/brand-intro";
import { buildAutoRentalJsonLd, buildSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    buildSeoHead({
      title: "Vehicle Rentals in Hyderabad | Ameena Travels",
      description:
        "Explore self-drive cars, wedding vehicles, airport transfers, corporate travel, coaches and motorcycles in Hyderabad. Share your requirements for a quotation.",
      path: "/",
      jsonLd: buildAutoRentalJsonLd(),
    }),
  component: Home,
});

function Home() {
  return (
    <div className="ameena-app">
      <BrandIntro />
      <SiteHeader />
      <HomeSections />
      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
