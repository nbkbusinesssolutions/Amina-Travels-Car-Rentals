import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AssetMedia, RoadbookBrandEmblem } from "@/components/ameena/roadbook-graphics";
import { BRAND_ASSETS } from "@/lib/ameena-assets";
import { getServiceBySlug, SERVICES, type ServiceCategory } from "@/lib/ameena-services";
import { EMAIL, EMAIL_HREF, MAP_LINK, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from "@/lib/ameena";
import { enquiryDateLines, useEnquiry, type Enquiry } from "@/lib/enquiry-context";
import { getVehicleById } from "@/lib/enquiry-schema";

const baseRequestMessage =
  "Hello Ameena Travels, I would like a rental quotation. Please share the next steps.";

const homeAnchors = [
  { label: "How it works", anchor: "how-it-works" },
  { label: "Contact", anchor: "contact" },
];

type ChromeEnquirySearch = {
  vehicle?: string;
  service?: ServiceCategory;
};

function resolveChromeEnquirySearch(pathname: string, enquiry: Enquiry): ChromeEnquirySearch {
  if (pathname.startsWith("/services/")) {
    const slug = pathname.slice("/services/".length).split("/")[0] ?? "";
    const matchedService = getServiceBySlug(slug);
    if (matchedService) return { service: matchedService.category };
  }
  if (pathname.startsWith("/fleet/")) {
    const id = pathname.slice("/fleet/".length).split("/")[0] ?? "";
    const matchedVehicle = getVehicleById(id);
    if (matchedVehicle) return { vehicle: matchedVehicle.id };
  }
  if (enquiry.vehicleId) return { vehicle: enquiry.vehicleId };
  if (enquiry.category) return { service: enquiry.category };
  return {};
}

function BrandIdentity({ onDark = false }: { onDark?: boolean }) {
  return (
    <>
      <AssetMedia
        asset={BRAND_ASSETS.logo}
        priority
        className="rb-brand-logo-img"
        fallback={<RoadbookBrandEmblem />}
      />
      <span className={`brand-copy ${onDark ? "brand-copy-dark" : ""}`}>
        <strong>Ameena Travels</strong>
        <em>Hyderabad</em>
      </span>
    </>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { enquiry, setStep } = useEnquiry();
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const enquirySearch = resolveChromeEnquirySearch(location.pathname, enquiry);

  useEffect(() => {
    const listener = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", listener, { passive: true });
    listener();
    return () => window.removeEventListener("scroll", listener);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (open) menuRef.current?.querySelector<HTMLElement>("a, button")?.focus();
  }, [open]);

  const scrollBehavior = (): ScrollBehavior =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

  const goToSection = async (anchor: string) => {
    setOpen(false);
    if (location.pathname === "/") {
      document.getElementById(anchor)?.scrollIntoView({ behavior: scrollBehavior() });
      return;
    }
    await navigate({ to: "/", hash: anchor });
    requestAnimationFrame(() => {
      document.getElementById(anchor)?.scrollIntoView({ behavior: scrollBehavior() });
    });
  };

  const closeMenu = () => {
    setOpen(false);
    menuButtonRef.current?.focus();
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu();
      return;
    }
    if (event.key !== "Tab") return;
    const menu = menuRef.current;
    if (!menu) return;
    const focusable = [...menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")];
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const isFleetActive = location.pathname.startsWith("/fleet");
  const isServicesActive = location.pathname.startsWith("/services");
  const isEnquiryActive = location.pathname.startsWith("/enquiry");

  return (
    <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="rb-container header-inner">
        <Link to="/" className="brand" aria-label="Ameena Travels home">
          <BrandIdentity />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          <Link
            to="/fleet"
            search={{}}
            aria-current={isFleetActive ? "page" : undefined}
            className={isFleetActive ? "nav-active" : undefined}
          >
            Fleet
          </Link>
          <Link
            to="/services"
            aria-current={isServicesActive ? "page" : undefined}
            className={isServicesActive ? "nav-active" : undefined}
          >
            Services
          </Link>
          {homeAnchors.map((item) => (
            <button key={item.anchor} type="button" onClick={() => void goToSection(item.anchor)}>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <a className="call-link" href={PHONE_TEL}>
            <Phone size={15} aria-hidden="true" />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <Link
            className="button button-primary header-quote-btn"
            to="/enquiry"
            search={enquirySearch}
            aria-current={isEnquiryActive ? "page" : undefined}
            onClick={() => setStep(1)}
          >
            Request a quote <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <button
            ref={menuButtonRef}
            className="menu-toggle"
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <div
          ref={menuRef}
          id="mobile-navigation"
          className="mobile-menu"
          role="dialog"
          aria-label="Site navigation"
          onKeyDown={handleMenuKeyDown}
        >
          <Link to="/fleet" search={{}}>
            View the fleet
          </Link>
          <Link to="/services">All services</Link>
          {homeAnchors.map((item) => (
            <button key={item.anchor} type="button" onClick={() => void goToSection(item.anchor)}>
              {item.label}
            </button>
          ))}
          <Link
            className="button button-primary"
            to="/enquiry"
            search={enquirySearch}
            onClick={() => {
              setOpen(false);
              setStep(1);
            }}
          >
            <MessageCircle size={18} aria-hidden="true" />
            Request a quote
          </Link>
          <a className="mobile-call" href={PHONE_TEL}>
            <Phone size={17} aria-hidden="true" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const location = useLocation();
  const { enquiry, setStep } = useEnquiry();
  const dates = enquiryDateLines(enquiry);
  const directWhatsappHref = whatsappLink(`${baseRequestMessage}${dates ? `\n${dates}` : ""}`);
  const enquirySearch = resolveChromeEnquirySearch(location.pathname, enquiry);

  return (
    <footer className="site-footer">
      <div className="rb-container footer-grid">
        <div className="footer-brand-col">
          <Link to="/" className="brand" aria-label="Ameena Travels home">
            <BrandIdentity onDark />
          </Link>
          <p>
            Vehicle rental enquiries for weddings, self-drive plans, group travel, airport journeys,
            corporate travel, and motorcycles in Hyderabad.
          </p>
          <div className="footer-direct-links">
            <a href={directWhatsappHref} target="_blank" rel="noreferrer">
              WhatsApp: {PHONE_DISPLAY}
            </a>
            <a href={PHONE_TEL}>Call: {PHONE_DISPLAY}</a>
          </div>
        </div>
        <div>
          <h2>Explore services</h2>
          <div className="footer-links">
            {SERVICES.map((service) => (
              <Link key={service.slug} to={service.path}>
                {service.shortTitle}
              </Link>
            ))}
            <Link to="/fleet" search={{}}>
              Browse all vehicles
            </Link>
          </div>
        </div>
        <div>
          <h2>Contact the team</h2>
          <p className="footer-address">
            # 16-2-492, Palton,
            <br />
            New Malakpet,
            <br />
            Hyderabad – 500036 (TS)
          </p>
          <div className="footer-links">
            <a href={EMAIL_HREF}>{EMAIL}</a>
            <a href={MAP_LINK} target="_blank" rel="noreferrer">
              Get directions on Google Maps <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <Link to="/enquiry" search={enquirySearch} onClick={() => setStep(1)}>
              Prepare a rental enquiry <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
      <div className="rb-container footer-bottom">
        <span>© 2026 Ameena Travels · Hyderabad (ameenatravels.online)</span>
        <span>Availability and quotations confirmed separately by the team.</span>
      </div>
    </footer>
  );
}

export function MobileContactBar() {
  const location = useLocation();
  const { enquiry, setStep } = useEnquiry();

  if (location.pathname.startsWith("/enquiry")) {
    return null;
  }

  const enquirySearch = resolveChromeEnquirySearch(location.pathname, enquiry);

  return (
    <nav className="rb-contact-bar" aria-label="Quick contact">
      <a className="rb-contact-bar-action" href={PHONE_TEL}>
        <Phone size={17} aria-hidden="true" />
        <span>Call</span>
      </a>
      <Link
        className="rb-contact-bar-action rb-contact-bar-action-primary"
        to="/enquiry"
        search={enquirySearch}
        onClick={() => setStep(1)}
      >
        <MessageCircle size={17} aria-hidden="true" />
        <span>Request a quote</span>
      </Link>
    </nav>
  );
}
