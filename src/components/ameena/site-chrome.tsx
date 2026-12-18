import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BrandIdentity, WhatsAppIcon } from "./campaign";
import { getServiceBySlug, SERVICES, type ServiceCategory } from "@/lib/ameena-services";
import { EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_TEL } from "@/lib/ameena";
import { useEnquiry, type Enquiry } from "@/lib/enquiry-context";
import { getVehicleById, buildWhatsappHrefFromDraft } from "@/lib/enquiry-schema";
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

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { draft, enquiry, setStep } = useEnquiry();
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
            Vehicles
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
          <a className="call-link" aria-label={"Call " + PHONE_DISPLAY} href={PHONE_TEL}>
            <Phone size={15} aria-hidden="true" />
            <span>{PHONE_DISPLAY}</span>
          </a>
          {location.pathname === "/" ? (
            <a
              className="button campaign-chat header-quote-btn"
              href={buildWhatsappHrefFromDraft(draft)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              WhatsApp
            </a>
          ) : (
            <Link
              className="button button-primary header-quote-btn"
              to="/enquiry"
              search={enquirySearch}
              aria-current={isEnquiryActive ? "page" : undefined}
              onClick={() => setStep(1)}
            >
              Request a quote <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          )}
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
  const { draft, setStep } = useEnquiry();
  return (
    <footer className="campaign-footer">
      <div className="rb-container">
        <div className="campaign-columns">
          <div>
            <Link to="/">
              <BrandIdentity />
            </Link>
            <p>Local car, bike and bus rentals in Hyderabad.</p>
            <Link to="/fleet" search={{}}>
              All vehicles
            </Link>{" "}
            ·{" "}
            <Link to="/enquiry" search={{}} onClick={() => setStep(1)}>
              Get a quote
            </Link>
          </div>
          <div>
            <h3>Our services</h3>
            <nav aria-label="Footer services">
              {SERVICES.map((v) => (
                <Link key={v.slug} to={v.path}>
                  {v.shortTitle}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h3>Get in touch</h3>
            <a href={PHONE_TEL}>
              <Phone size={16} />
              {PHONE_DISPLAY}
            </a>
            <a href={buildWhatsappHrefFromDraft(draft)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={17} />
              WhatsApp
            </a>
            <a href={EMAIL_HREF}>{EMAIL}</a>
            <p>New Malakpet, Hyderabad</p>
          </div>
        </div>
        <div className="campaign-legal">
          <p>© Ameena Travels · An enquiry does not reserve a vehicle.</p>
          <div className="site-credit">
            <span>Designed &amp; developed by</span>
            <a
              href="https://wa.me/916281653728"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with NBK Business Solutions on WhatsApp about website design"
            >
              <WhatsAppIcon size={17} /> NBK Business Solutions{" "}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <span>Websites that turn visits into conversations.</span>
          </div>
        </div>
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
