import { BrandIntro } from "@/components/ameena/brand-intro";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { EnquiryProvider } from "../lib/enquiry-context";
import { PHONE_DISPLAY, PHONE_TEL } from "../lib/ameena";

function NotFoundComponent() {
  return (
    <main className="rb-status-shell">
      <div className="rb-status-card">
        <p className="rb-eyebrow">
          <span className="rb-eyebrow-mark" aria-hidden="true" />
          404 · Page not found
        </p>
        <h1>This page could not be found.</h1>
        <p>
          The page you’re looking for doesn’t exist or may have moved. Browse the fleet or return to
          the homepage.
        </p>
        <div className="rb-status-actions">
          <Link to="/" className="button button-primary">
            Go home
          </Link>
          <Link to="/fleet" search={{}} className="button button-outline">
            Explore vehicles
          </Link>
        </div>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();
  useEffect(() => {
    console.error("[ameena] route boundary error:", error);
  }, [error]);
  return (
    <main className="rb-status-shell">
      <div className="rb-status-card">
        <p className="rb-eyebrow">
          <span className="rb-eyebrow-mark" aria-hidden="true" />
          Unable to load page
        </p>
        <h1>This page didn’t load.</h1>
        <p>
          Something went wrong on our end. You can try again, head back home, or call{" "}
          <a href={PHONE_TEL} className="rb-inline-link">
            {PHONE_DISPLAY}
          </a>
          .
        </p>
        <div className="rb-status-actions">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="button button-primary"
          >
            Try again
          </button>
          <Link to="/" className="button button-outline">
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "author", content: "Ameena Travels" },
      { name: "theme-color", content: "#103C32" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      {
        rel: "preload",
        as: "image",
        href: "/images/brand/ameena-mark.webp",
        fetchPriority: "high",
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
        href: "/fonts/inter-latin-wght-normal.woff2",
      },
      { rel: "icon", href: "/images/brand/ameena-mark.webp", type: "image/webp" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        {/* Runs before paint: enable motion only when the user allows it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function () {
              const root = document.documentElement;
              if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
              root.classList.add("rb-motion");
              setTimeout(() => {
                if (!root.hasAttribute("data-rb-hydrated")) root.classList.add("rb-motion-settled");
              }, 4000);

              // Choose timing once so rotating a phone cannot restart the intro.
              if (!matchMedia("(max-width: 767px), (pointer: coarse)").matches) return;
              root.classList.add("rb-mobile-opening", "rb-logo-pending");
              const start = () => root.classList.remove("rb-logo-pending");
              setTimeout(start, 1400);
              const logo = new Image();
              logo.src = "/images/brand/ameena-mark.webp";
              logo.decode().then(start, start);
            })();`,
          }}
        />
      </head>
      <body>
        <BrandIntro />
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const router = useRouter();
  useEffect(() => {
    const root = document.documentElement;
    root.dataset["rbHydrated"] = "true";
    return router.subscribe("onBeforeNavigate", () => root.classList.add("rb-navigated"));
  }, [router]);
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <EnquiryProvider>
        <Outlet />
      </EnquiryProvider>
    </QueryClientProvider>
  );
}
