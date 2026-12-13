import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, MapPin, Phone, ArrowLeft } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { vehicles } from "@/data/ameena-fleet";
import { useInView } from "@/lib/use-in-view";
import { BRAND_ASSETS } from "@/lib/ameena-assets";
import { SERVICES } from "@/lib/ameena-services";
import { MAP_LINK, MAP_EMBED, PHONE_TEL, PHONE_DISPLAY } from "@/lib/ameena";
import { useEnquiry } from "@/lib/enquiry-context";
import { buildWhatsappHrefFromDraft } from "@/lib/enquiry-schema";
import { JourneyDock } from "./journey-dock";
import { AssetMedia } from "./roadbook-graphics";
import { ServiceArtwork, WhatsAppIcon } from "./campaign";
import { VehicleCard } from "@/components/ameena/vehicle-card";

const byId = (id: string) => {
  const vehicle = vehicles.find((item) => item.id === id);
  if (!vehicle) throw new Error(`Missing curated vehicle: ${id}`);
  return vehicle;
};

const curatedFeatured = ["sd-ertiga", "wedding-range-rover", "bike-bullet", "bus-12"].map(byId);
const processSteps = [
  { label: "Choose your ride", copy: "Browse the fleet or ask us to suggest a vehicle." },
  { label: "Share your plans", copy: "Share what you know, or start with a hello on WhatsApp." },
  { label: "Get your quote", copy: "We’ll discuss the details with you before you book." },
];
const faqs = [
  {
    q: "How do I get a quotation?",
    a: "Tap Get a quote and review your message. You can leave every field blank and chat with us on WhatsApp.",
  },
  {
    q: "Does choosing dates reserve a vehicle?",
    a: "No. Dates help the team understand your request. Availability and booking must be confirmed separately.",
  },
  {
    q: "What if I do not know which vehicle I need?",
    a: "Ask the team to help choose and tell them about your journey, passengers, and dates.",
  },
  {
    q: "Where can I ask about deposits and documents?",
    a: "Discuss applicable rental requirements with the team before accepting a quotation.",
  },
];

export function HomeSections() {
  const { enquiry, selectServiceContext, draft, setStep } = useEnquiry();
  const heroActionsRef = useRef<HTMLDivElement>(null);
  const servicesHead = useInView<HTMLDivElement>();
  const servicesGrid = useInView<HTMLDivElement>();
  const featuredHead = useInView<HTMLDivElement>();
  const featuredGrid = useInView<HTMLDivElement>();
  const localGrid = useInView<HTMLDivElement>();
  const process = useInView<HTMLElement>();
  const faqGrid = useInView<HTMLDivElement>();
  const [slide, setSlide] = useState(0);
  function moveSlide(by: number) {
    const el = featuredGrid.ref.current;
    if (el)
      el.scrollBy({
        left: by * (el.clientWidth + 12),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
  }
  // Hides the mobile call/quote bar while the hero's own actions are on
  // screen, so the two never compete for attention.
  useEffect(() => {
    const node = heroActionsRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          document.body.classList.toggle("rb-hero-actions-visible", entry.isIntersecting);
        }
      },
      { rootMargin: "0px 0px -64px 0px" },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      document.body.classList.remove("rb-hero-actions-visible");
    };
  }, []);

  const enquirySearch = enquiry.category ? { service: enquiry.category } : {};

  return (
    <main id="main-content">
      <section className="rb-hero" aria-labelledby="hero-title">
        <div className="rb-container campaign-stage">
          <div className="campaign-copy">
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" />
              Your local rental partner
            </p>
            <h1 id="hero-title">
              <span className="rb-line-mask">
                <span className="rb-line">Your plans.</span>
              </span>{" "}
              <span className="rb-line-mask">
                <span className="rb-line">
                  Your ride.
                  <svg viewBox="0 0 320 16" aria-hidden="true">
                    <path
                      pathLength="1"
                      strokeDasharray="1"
                      d="M4 13Q138 -4 316 9"
                      stroke="currentColor"
                      fill="none"
                      strokeWidth="7"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>
            <h2>Car &amp; bike rentals in Hyderabad</h2>
            <p className="rb-hero-body">
              Choose a self-drive car, plan a wedding ride or arrange an airport pickup or group
              trip.
            </p>
            <div className="rb-hero-actions" ref={heroActionsRef}>
              <Link
                className="button campaign-gold"
                to="/enquiry"
                search={enquirySearch}
                onClick={() => setStep(1)}
              >
                Get a quote <ArrowRight size={17} />
              </Link>
              <Link className="button button-outline" to="/fleet" search={{}}>
                Explore vehicles <ArrowUpRight size={16} />
              </Link>
            </div>
            <a className="campaign-pin" href="#contact">
              <MapPin size={16} />
              New Malakpet, Hyderabad
            </a>
          </div>
          <div className="campaign-photo">
            <AssetMedia
              asset={BRAND_ASSETS.hero}
              priority
              sizes="(min-width: 960px) 63vw, 100vw"
              fallback={null}
            />
            <svg viewBox="0 0 100 500" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 0 H95 Q10 165 0 500Z" fill="var(--rb-paper)" />
              <path d="M95 0 Q10 165 0 500" stroke="var(--gold)" strokeWidth="6" fill="none" />
            </svg>
          </div>
        </div>
      </section>
      <JourneyDock />

      <section id="collections" className="rb-services" aria-labelledby="services-title">
        <div className="rb-container">
          <div
            ref={servicesHead.ref}
            className={`rb-section-head rb-reveal ${servicesHead.inView ? "rb-in" : ""}`}
          >
            <div>
              <p className="rb-eyebrow">
                <span className="rb-eyebrow-mark" aria-hidden="true" />
                Our services
              </p>
              <h2 id="services-title">What’s your next plan?</h2>
            </div>
          </div>
          <div
            ref={servicesGrid.ref}
            className={`campaign-grid rb-stagger ${servicesGrid.inView ? "rb-in" : ""}`}
          >
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={service.path}
                className={`rb-service-tile tile-${service.category}`}
                onClick={() => selectServiceContext(service.category)}
              >
                <ServiceArtwork service={service} />
                <span>
                  {service.shortTitle}
                  <ArrowUpRight aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="rb-featured">
        <div className="rb-container">
          <div
            ref={featuredHead.ref}
            className={`rb-section-head rb-reveal ${featuredHead.inView ? "rb-in" : ""}`}
          >
            <div>
              <p className="rb-eyebrow">
                <span className="rb-eyebrow-mark" />
                Featured vehicles
              </p>
              <h2>Meet the fleet</h2>
            </div>
          </div>
          <div
            ref={featuredGrid.ref}
            onScroll={({ currentTarget: el }) =>
              setSlide(Math.round(el.scrollLeft / (el.clientWidth + 12)))
            }
            className={`rb-featured-grid rb-stagger ${featuredGrid.inView ? "rb-in" : ""}`}
          >
            {curatedFeatured.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                headingLevel="h3"
                variant="featured"
              />
            ))}
          </div>
          <div className="campaign-controls">
            <button
              type="button"
              aria-label="Previous vehicle"
              disabled={!slide}
              onClick={() => moveSlide(-1)}
            >
              <ArrowLeft />
            </button>
            <span aria-live="polite">
              {slide + 1} / {curatedFeatured.length}
            </span>
            <button
              type="button"
              aria-label="Next vehicle"
              disabled={slide >= curatedFeatured.length - 1}
              onClick={() => moveSlide(1)}
            >
              <ArrowRight />
            </button>
          </div>
          <div className="rb-featured-cta">
            <Link className="button button-outline" to="/fleet" search={{}}>
              View all {vehicles.length} vehicles <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        ref={process.ref}
        className={`rb-process ${process.inView ? "rb-process-visible" : ""}`}
        aria-labelledby="process-title"
      >
        <div className="rb-container">
          <div className="rb-section-head">
            <div>
              <p className="rb-eyebrow rb-eyebrow-dark">
                <span className="rb-eyebrow-mark" aria-hidden="true" />
                How it works
              </p>
              <h2 id="process-title">Three steps to your quote</h2>
            </div>
            <p className="rb-section-sub">Know what happens next before you commit.</p>
          </div>
          <ol className="rb-process-rail">
            {processSteps.map((step, index) => (
              <li
                key={step.label}
                className="rb-process-step"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <span className="rb-process-num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.label}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
          <Link
            className="button campaign-gold"
            to="/enquiry"
            search={enquirySearch}
            onClick={() => setStep(1)}
          >
            Get a quote <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="rb-faq" aria-labelledby="faq-title">
        <div
          ref={faqGrid.ref}
          className={`rb-container rb-faq-grid rb-reveal ${faqGrid.inView ? "rb-in" : ""}`}
        >
          <div className="rb-faq-head">
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" aria-hidden="true" />
              Rental questions
            </p>
            <h2 id="faq-title">Before you enquire.</h2>
            <p>Helpful answers before you contact the team.</p>
          </div>
          <div className="rb-faq-list">
            {faqs.map((faq) => (
              <details key={faq.q} className="rb-faq-item">
                <summary>
                  <span>{faq.q}</span>
                  <span className="rb-faq-marker" aria-hidden="true" />
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact">
        <div
          ref={localGrid.ref}
          className={`rb-container campaign-local rb-reveal ${localGrid.inView ? "rb-in" : ""}`}
        >
          <div>
            <p className="rb-eyebrow">
              <span className="rb-eyebrow-mark" />
              Find us
            </p>
            <h2>Visit us in New Malakpet</h2>
            <address>#16-2-492, Palton, New Malakpet, Hyderabad – 500036 (TS)</address>
            <a
              className="button campaign-gold campaign-directions"
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin size={20} />
              Get directions <ArrowUpRight size={16} />
            </a>
            <div className="rb-hero-actions">
              <a className="button button-outline" href={PHONE_TEL}>
                <Phone size={16} />
                {PHONE_DISPLAY}
              </a>
              <a
                className="button campaign-chat"
                href={buildWhatsappHrefFromDraft(draft)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                WhatsApp
              </a>
            </div>
          </div>
          <iframe
            title="Ameena Travels in New Malakpet, Hyderabad"
            src={MAP_EMBED}
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>
    </main>
  );
}
