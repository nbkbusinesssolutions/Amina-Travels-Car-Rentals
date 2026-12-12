import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { StrictMode, useEffect, useRef } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EnquiryExperience } from "@/components/ameena/enquiry-experience";
import { EnquiryProvider, useEnquiry } from "@/lib/enquiry-context";
import { getVehicleById } from "@/lib/enquiry-schema";

function TestEnquiryPage({
  search,
}: {
  search: { vehicle?: string; service?: string; intent?: string };
}) {
  const { applyRouteEntryParams } = useEnquiry();
  const appliedRef = useRef("");
  const invalidVehicleId =
    search.vehicle && !getVehicleById(search.vehicle) ? search.vehicle : undefined;
  const sig = `${search.vehicle ?? ""}|${search.service ?? ""}|${search.intent ?? ""}`;

  useEffect(() => {
    if (appliedRef.current === sig) return;
    appliedRef.current = sig;
    if (search.vehicle || search.service || search.intent) {
      applyRouteEntryParams(search);
    }
  }, [sig, search, applyRouteEntryParams]);

  return <EnquiryExperience {...(invalidVehicleId ? { invalidVehicleId } : {})} />;
}

function renderEnquiryRoute(initialEntry: string) {
  const rootRoute = createRootRoute({
    component: () => (
      <EnquiryProvider>
        <Outlet />
      </EnquiryProvider>
    ),
  });

  const enquiryRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/enquiry",
    validateSearch: (raw: Record<string, unknown>) => ({
      ...(typeof raw["vehicle"] === "string" ? { vehicle: raw["vehicle"] } : {}),
      ...(typeof raw["service"] === "string" ? { service: raw["service"] } : {}),
      ...(typeof raw["intent"] === "string" ? { intent: raw["intent"] } : {}),
    }),
    component: () => {
      const search = enquiryRoute.useSearch();
      return <TestEnquiryPage search={search} />;
    },
  });

  const fleetDetailRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/fleet/$vehicleId",
    component: () => <div>Detail</div>,
  });

  const fleetRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/fleet",
    component: () => <div>Fleet</div>,
  });

  const router = createRouter({
    routeTree: rootRoute.addChildren([enquiryRoute, fleetDetailRoute, fleetRoute]),
    history: createMemoryHistory({ initialEntries: [initialEntry] }),
  });

  return render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}

describe("Stage A3 /enquiry StrictMode integration & console hygiene", () => {
  let errorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    errorSpy.mockRestore();
  });

  it("reviews a blank general enquiry and permits vehicle-first selection", async () => {
    renderEnquiryRoute("/enquiry");
    fireEvent.click(await screen.findByRole("button", { name: /Review enquiry/i }));
    const link = await screen.findByRole("link", { name: /Continue to WhatsApp/i });
    const text = new URL(link.getAttribute("href")!).searchParams.get("text");
    expect(text).toMatch(/help me choose/i);
    expect(text).not.toMatch(/Service:|Vehicle:|date:/i);
    fireEvent.click(screen.getByRole("button", { name: /Edit details/i }));
    fireEvent.change(await screen.findByLabelText(/Preferred vehicle/i), {
      target: { value: "sd-swift" },
    });
    expect(screen.getByLabelText(/^Service$/i)).toHaveValue("selfdrive");
    fireEvent.click(screen.getByRole("button", { name: /Review enquiry/i }));
    expect(await screen.findByLabelText(/Prepared WhatsApp enquiry message/i)).toHaveTextContent(
      /Swift/,
    );
  });
  it("hydrates ?vehicle=sd-swift inside StrictMode without setState-in-render warnings", async () => {
    renderEnquiryRoute("/enquiry?vehicle=sd-swift");

    const heading = await screen.findByRole("heading", { name: /Tell us about your trip/i });
    expect(heading).toBeInTheDocument();

    await waitFor(() => {
      const serviceSelect = screen.getByLabelText(/^Service$/i) as HTMLSelectElement;
      const vehicleSelect = screen.getByLabelText(/Preferred vehicle/i) as HTMLSelectElement;
      expect(serviceSelect.value).toBe("selfdrive");
      expect(vehicleSelect.value).toBe("sd-swift");
    });

    expect(errorSpy).not.toHaveBeenCalled();
  });

  it("handles unknown ?vehicle=invalid-id-999 safely with recovery banner and zero console errors", async () => {
    renderEnquiryRoute("/enquiry?vehicle=invalid-id-999");

    const notice = await screen.findByText(/was not found in our 35-vehicle catalogue/i);
    expect(notice).toBeInTheDocument();

    const vehicleSelect = screen.getByLabelText(/Preferred vehicle/i) as HTMLSelectElement;
    expect(vehicleSelect.value).toBe("help");
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it("validates dates, reconciles service switch, and preserves inputs through Step 2 review & edit", async () => {
    renderEnquiryRoute("/enquiry?service=selfdrive");

    const pickupInput = (await screen.findByLabelText(/Pickup date/i)) as HTMLInputElement;
    const returnInput = screen.getByLabelText(/Return date/i) as HTMLInputElement;
    const pickupAreaInput = screen.getByLabelText(/Pickup area in Hyderabad/i) as HTMLInputElement;

    await act(async () => {
      fireEvent.change(pickupInput, { target: { value: "2027-02-15" } });
      fireEvent.change(returnInput, { target: { value: "2027-02-17" } });
      fireEvent.change(pickupAreaInput, { target: { value: "New Malakpet" } });
    });

    const reviewBtn = screen.getByRole("button", { name: /Review enquiry/i });
    await act(async () => {
      fireEvent.click(reviewBtn);
    });

    const step2Heading = await screen.findByRole("heading", { name: /Send your enquiry/i });
    expect(step2Heading).toBeInTheDocument();
    expect(screen.getByLabelText(/Prepared WhatsApp enquiry message/i)).toHaveTextContent(
      "Pickup area: New Malakpet",
    );

    const editBtn = screen.getByRole("button", { name: /Edit details/i });
    await act(async () => {
      fireEvent.click(editBtn);
    });

    await screen.findByRole("heading", { name: /^Your trip$/i });
    expect((screen.getByLabelText(/Pickup area in Hyderabad/i) as HTMLInputElement).value).toBe(
      "New Malakpet",
    );

    // Reconcile category switch cleanly
    const serviceSelect = screen.getByLabelText(/^Service$/i) as HTMLSelectElement;
    await act(async () => {
      fireEvent.change(serviceSelect, { target: { value: "wedding" } });
    });
    expect(screen.getByText(/Switched from Self-Drive to Wedding & Events/i)).toBeInTheDocument();
    expect(errorSpy).not.toHaveBeenCalled();
  });
});
