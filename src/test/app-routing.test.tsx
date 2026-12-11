import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("matches the fleet journey", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/fleet");

    expect(matches.at(-1)?.routeId).toBe("/fleet/");
  });

  it("matches individual vehicle detail routes (/fleet/$vehicleId)", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/fleet/sd-swift");
    expect(matches.at(-1)?.routeId).toBe("/fleet/$vehicleId");

    const built = router.buildLocation({
      to: "/fleet/$vehicleId",
      params: { vehicleId: "wedding-jaguar-xjl" },
    });
    expect(built.href).toBe("/fleet/wedding-jaguar-xjl");
  });

  it("matches the /services index and all six dedicated service routes", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/services").at(-1)?.routeId).toBe("/services/");

    const servicePaths = [
      "/services/self-drive",
      "/services/wedding",
      "/services/airport-transfers",
      "/services/corporate",
      "/services/group-travel",
      "/services/motorcycles",
    ] as const;

    for (const path of servicePaths) {
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe(path);
    }
  });

  it("keeps the fleet category query compatible (e.g. ?category=wedding)", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const location = router.buildLocation({ to: "/fleet", search: { category: "wedding" } });

    expect(location.href).toBe("/fleet?category=wedding");
  });

  it("opens an existing fleet listing through the optional vehicle search parameter", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const location = router.buildLocation({
      to: "/fleet",
      search: { category: "selfdrive", vehicle: "sd-swift" },
    });

    expect(location.href).toBe("/fleet?category=selfdrive&vehicle=sd-swift");
  });

  it("drops the category param cleanly when browsing the full fleet", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const location = router.buildLocation({ to: "/fleet", search: {} });

    expect(location.href).toBe("/fleet");
  });

  it("matches the /enquiry route and builds entry mode URLs without PII", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    expect(router.matchRoutes("/enquiry").at(-1)?.routeId).toBe("/enquiry");

    expect(router.buildLocation({ to: "/enquiry", search: { vehicle: "sd-swift" } }).href).toBe(
      "/enquiry?vehicle=sd-swift",
    );
    expect(router.buildLocation({ to: "/enquiry", search: { service: "wedding" } }).href).toBe(
      "/enquiry?service=wedding",
    );
    expect(router.buildLocation({ to: "/enquiry", search: { intent: "help" } }).href).toBe(
      "/enquiry?intent=help",
    );
  });

  it("falls back to the root 404 boundary for an unknown path", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/this-page-does-not-exist");

    expect(matches.at(-1)?.routeId).toBe(rootRouteId);
  });
});
