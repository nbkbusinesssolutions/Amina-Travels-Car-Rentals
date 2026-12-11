import { describe, expect, it } from "vitest";
import { EMAIL, PHONE_DISPLAY } from "@/lib/ameena";
import { SERVICES } from "@/lib/ameena-services";
import { buildAutoRentalJsonLd, buildSeoHead, buildSitemapXml, getIndexablePaths } from "@/lib/seo";

const PRICE_PATTERN = /(?:\bINR\b|\bRs\.?\b|₹|\bper\s+day\b|\bper\s+km\b|\btariff\b)/i;

describe("SEO head & verified structured data", () => {
  it("builds unique OG and Twitter metadata without unverified canonical hostnames by default", () => {
    const head = buildSeoHead({
      title: "Ameena Travels — Car, Bus & Bike Rentals in Hyderabad",
      description: "Browse 6 vehicle rental services in Hyderabad and send an enquiry.",
      path: "/",
      jsonLd: buildAutoRentalJsonLd(),
    });

    expect(head.meta).toContainEqual({
      title: "Ameena Travels — Car, Bus & Bike Rentals in Hyderabad",
    });
    expect(head.meta).toContainEqual({ property: "og:site_name", content: "Ameena Travels" });
    expect(head.meta).toContainEqual({ name: "twitter:card", content: "summary" });
    expect(head.links).toBeUndefined();
    expect(head.scripts).toHaveLength(1);
    expect(head.scripts?.[0]?.type).toBe("application/ld+json");
  });

  it("emits noindex, nofollow for transactional or unknown routes", () => {
    const head = buildSeoHead({
      title: "Rental Enquiry | Ameena Travels",
      description: "Prepare a tailored WhatsApp or telephone rental enquiry.",
      path: "/enquiry",
      noindex: true,
    });

    expect(head.meta).toContainEqual({ name: "robots", content: "noindex, nofollow" });
  });

  it("emits strictly verified AutoRental JSON-LD with zero prices, ratings, or opening hours", () => {
    const jsonLd = buildAutoRentalJsonLd();
    const serialized = JSON.stringify(jsonLd);

    expect(jsonLd["@type"]).toBe("AutoRental");
    expect(jsonLd["telephone"]).toBe(PHONE_DISPLAY);
    expect(jsonLd["email"]).toBe(EMAIL);
    expect(serialized).toContain("#16-2-492, Palton, New Malakpet");
    expect(serialized).not.toMatch(
      /priceRange|offers|aggregateRating|review|openingHours|openingHoursSpecification/i,
    );
    expect(serialized).not.toMatch(PRICE_PATTERN);
  });

  it("keeps all six service SEO titles and descriptions unique and rate-free", () => {
    const titles = new Set(SERVICES.map((service) => service.metaTitle));
    const descriptions = new Set(SERVICES.map((service) => service.metaDescription));

    expect(SERVICES).toHaveLength(6);
    expect(titles.size).toBe(6);
    expect(descriptions.size).toBe(6);

    for (const service of SERVICES) {
      expect(service.metaTitle).not.toMatch(PRICE_PATTERN);
      expect(service.metaDescription).not.toMatch(PRICE_PATTERN);
    }
  });

  it("builds a valid 44-URL sitemap excluding /enquiry and pricing text", () => {
    const paths = getIndexablePaths();
    expect(paths).toHaveLength(44);
    expect(paths).not.toContain("/enquiry");

    const xml = buildSitemapXml("https://example.invalid");
    expect(xml).toContain('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"');
    expect(xml).toContain("<loc>https://example.invalid/</loc>");
    expect(xml).toContain("<loc>https://example.invalid/fleet/sd-swift</loc>");
    expect(xml).toContain("<loc>https://example.invalid/services/motorcycles</loc>");
    expect(xml).not.toContain("/enquiry");
    expect(xml).not.toMatch(PRICE_PATTERN);
  });
});
