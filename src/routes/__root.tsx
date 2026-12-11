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
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..700&display=swap",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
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
        {/* Runs before paint: arms motion and hides a repeated intro for this session. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{var d=document.documentElement;if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;d.classList.add("rb-motion");if(sessionStorage.getItem("rb-intro-seen")==="1")d.classList.add("rb-intro-seen");setTimeout(function(){if(!d.hasAttribute("data-rb-hydrated"))d.classList.add("rb-motion-settled");},4000);}catch(e){}})();',
          }}
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <EnquiryProvider>
        <Outlet />
      </EnquiryProvider>
    </QueryClientProvider>
  );
}
