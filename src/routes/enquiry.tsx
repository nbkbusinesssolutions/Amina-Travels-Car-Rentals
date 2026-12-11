import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { EnquiryExperience } from "@/components/ameena/enquiry-experience";
import { SiteFooter, SiteHeader } from "@/components/ameena/site-chrome";
import { categories, type Category } from "@/data/ameena-fleet";
import { useEnquiry } from "@/lib/enquiry-context";
import { getVehicleById } from "@/lib/enquiry-schema";
import { buildSeoHead } from "@/lib/seo";

type ServiceParam = Exclude<Category, "all">;

type EnquiryRouteSearch = {
  vehicle?: string;
  service?: ServiceParam;
  intent?: "vehicle" | "service" | "help";
};

const VALID_SERVICES = new Set<string>(categories.filter((c) => c.id !== "all").map((c) => c.id));

function sanitizeEnquirySearch(search: Record<string, unknown>): EnquiryRouteSearch {
  const vehicleRaw = typeof search["vehicle"] === "string" ? search["vehicle"].trim() : "";
  const serviceRaw = typeof search["service"] === "string" ? search["service"].trim() : "";
  const intentRaw = typeof search["intent"] === "string" ? search["intent"].trim() : "";

  const vehicle = vehicleRaw || undefined;
  const service = VALID_SERVICES.has(serviceRaw) ? (serviceRaw as ServiceParam) : undefined;
  const intent =
    intentRaw === "vehicle" || intentRaw === "service" || intentRaw === "help"
      ? intentRaw
      : undefined;

  return {
    ...(vehicle ? { vehicle } : {}),
    ...(service ? { service } : {}),
    ...(intent ? { intent } : {}),
  };
}

export const Route = createFileRoute("/enquiry")({
  validateSearch: sanitizeEnquirySearch,
  head: () =>
    buildSeoHead({
      title: "Request a Rental Quotation | Ameena Travels",
      description:
        "Share your vehicle rental requirements in Hyderabad, review your prepared enquiry, and contact the Ameena Travels team for a quotation.",
      path: "/enquiry",
      noindex: true,
    }),
  component: EnquiryRoutePage,
});

function EnquiryRoutePage() {
  const search = Route.useSearch();
  const { applyRouteEntryParams } = useEnquiry();
  const appliedSignatureRef = useRef<string>("");

  const invalidVehicleId =
    search.vehicle && !getVehicleById(search.vehicle) ? search.vehicle : undefined;

  const signature = `${search.vehicle ?? ""}|${search.service ?? ""}|${search.intent ?? ""}`;

  useEffect(() => {
    if (appliedSignatureRef.current === signature) return;
    appliedSignatureRef.current = signature;
    if (search.vehicle || search.service || search.intent) {
      applyRouteEntryParams(search);
    }
  }, [signature, search, applyRouteEntryParams]);

  return (
    <div className="ameena-app">
      <SiteHeader />
      <EnquiryExperience {...(invalidVehicleId ? { invalidVehicleId } : {})} />
      <SiteFooter />
    </div>
  );
}
