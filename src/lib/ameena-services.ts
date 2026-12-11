import type { Category } from "@/data/ameena-fleet";
import type { AssetBodyType } from "@/lib/ameena-assets";

export type ServiceCategory = Exclude<Category, "all">;

export type ServiceSlug =
  "self-drive" | "wedding" | "airport-transfers" | "corporate" | "group-travel" | "motorcycles";

export type ServiceDefinition = {
  category: ServiceCategory;
  slug: ServiceSlug;
  path: `/services/${ServiceSlug}`;
  ordinal: string;
  name: string;
  shortTitle: string;
  eyebrow: string;
  h1: string;
  lead: string;
  summary: string;
  decisionTitle: string;
  decisionPoints: { label: string; detail: string }[];
  enquiryIntro: string;
  faqs: { q: string; a: string }[];
  relatedSlugs: ServiceSlug[];
  metaTitle: string;
  metaDescription: string;
  bodyType: AssetBodyType;
};

export const SERVICES: ServiceDefinition[] = [
  {
    category: "selfdrive",
    slug: "self-drive",
    path: "/services/self-drive",
    ordinal: "01",
    name: "Self-Drive",
    shortTitle: "Self-drive cars",
    eyebrow: "01 / Self-drive rentals · Hyderabad",
    h1: "Choose a car for your own plans.",
    lead: "Browse hatchbacks, crossovers, MPVs, and SUVs in the self-drive catalogue. Share your pickup and return dates and trip details for a personalised quotation.",
    summary: "Independent driving across city plans and family trips.",
    decisionTitle: "What helps us quote your self-drive request",
    decisionPoints: [
      {
        label: "Preferred car or size",
        detail:
          "Pick a listing from the 10-car self-drive range or ask the team to suggest one for your passenger count.",
      },
      {
        label: "Pickup and return dates",
        detail:
          "Share both dates (and timing for same-day plans) so the team can verify availability.",
      },
      {
        label: "Pickup area and route",
        detail:
          "Mention your preferred Hyderabad pickup area and whether your trip stays in the city or travels outstation.",
      },
      {
        label: "Requirements confirmed upfront",
        detail:
          "Ask the team directly about deposits, documents, and applicable rental terms before confirming.",
      },
    ],
    enquiryIntro:
      "Share your dates and preferred model (or ask us to help choose) to receive an itemised quotation from the team.",
    faqs: [
      {
        q: "Does selecting dates reserve a self-drive car?",
        a: "No. Dates help prepare your enquiry. Actual vehicle availability and arrangements are confirmed separately by the team.",
      },
      {
        q: "Can I ask about both city and outstation plans?",
        a: "Yes. Include your destination or general travel plan in your enquiry so the team can quote accordingly.",
      },
      {
        q: "Where are documents and deposit terms shared?",
        a: "The team confirms applicable document requirements and deposit terms along with your quotation before you commit.",
      },
    ],
    relatedSlugs: ["airport-transfers", "wedding", "motorcycles"],
    metaTitle: "Self-Drive Cars in Hyderabad | Ameena Travels",
    metaDescription:
      "Browse self-drive hatchbacks, MPVs, and SUVs in Hyderabad. Share your pickup and return dates for a personalised rental quotation.",
    bodyType: "hatchback",
  },
  {
    category: "wedding",
    slug: "wedding",
    path: "/services/wedding",
    ordinal: "02",
    name: "Wedding & Events",
    shortTitle: "Wedding & events",
    eyebrow: "02 / Wedding & event transport · Hyderabad",
    h1: "Thoughtful arrivals for your occasion.",
    lead: "Explore chauffeur-driven luxury sedans and SUVs for weddings, receptions, and family celebrations. Tell the team your event date, venue, and preferred vehicle.",
    summary: "Flagship sedans and spacious SUVs for celebratory arrivals and guest movements.",
    decisionTitle: "Planning event transport with the team",
    decisionPoints: [
      {
        label: "Event date and reporting time",
        detail:
          "Event enquiries focus on the celebration date and schedule rather than a multi-day self-drive range.",
      },
      {
        label: "Venue or Hyderabad area",
        detail:
          "Share the function hall, hotel, or neighbourhood so timing and routing can be planned.",
      },
      {
        label: "Sedan or SUV preference",
        detail:
          "Compare 4–5 seat luxury sedans for main arrivals with 7-seat SUVs for bridal party and family travel.",
      },
      {
        label: "Additional arrangements",
        detail:
          "Any optional decor or specific chauffeur requirements recorded on listings should be confirmed with the team.",
      },
    ],
    enquiryIntro:
      "Tell us your event date, venue area, and preferred vehicle—or ask us to recommend an option for your celebration.",
    faqs: [
      {
        q: "Are floral decorations or packages included automatically?",
        a: "No assumptions are made online. Discuss any decoration or package preferences listed on a vehicle directly with the team.",
      },
      {
        q: "Can we arrange both a primary car and family transport?",
        a: "Yes. You can mention multiple vehicle needs or combine wedding cars with a mini bus or coach in your enquiry.",
      },
      {
        q: "How far in advance should we enquire?",
        a: "Share your event date as early as possible so the team can check availability and confirm arrangements.",
      },
    ],
    relatedSlugs: ["group-travel", "corporate", "airport-transfers"],
    metaTitle: "Wedding & Event Vehicles in Hyderabad | Ameena Travels",
    metaDescription:
      "Explore luxury sedans and SUVs for weddings and special events in Hyderabad. Share your event date and venue for a tailored quotation.",
    bodyType: "sedan",
  },
  {
    category: "airport",
    slug: "airport-transfers",
    path: "/services/airport-transfers",
    ordinal: "03",
    name: "Airport Transfers",
    shortTitle: "Airport transfers",
    eyebrow: "03 / Airport transfers · Hyderabad",
    h1: "Clear pickup and drop coordination.",
    lead: "Share your airport pickup or drop direction, travel date, location, and passenger needs. Browse the airport catalogue or ask the team to help select a suitable vehicle.",
    summary: "Sedans, SUVs, and MPVs sized for individual travellers and families with luggage.",
    decisionTitle: "Information that speeds up an airport quotation",
    decisionPoints: [
      {
        label: "Pickup or drop direction",
        detail:
          "Specify whether you need pickup from the airport to the city or a drop from Hyderabad to the airport.",
      },
      {
        label: "Travel date and timing",
        detail:
          "Share your travel date and flight timing (or note if timing is still to be confirmed).",
      },
      {
        label: "Pickup and drop locations",
        detail: "Include your Hyderabad neighbourhood or hotel so route distance is clear.",
      },
      {
        label: "Passengers and luggage",
        detail:
          "Choose between a 4-seat sedan and 7-seat MPV/SUV options depending on passengers and bags.",
      },
    ],
    enquiryIntro:
      "Pick a transfer direction and vehicle below, or ask the team to match a car to your passenger and luggage count.",
    faqs: [
      {
        q: "What if my flight time is not final yet?",
        a: "You can still share your travel date, direction, and locations now and confirm exact flight timing with the team.",
      },
      {
        q: "Which vehicle suits extra family luggage?",
        a: "Compare the Airport Sedan (4 seats) with the Airport Innova or Airport SUV (7 seats) and tell us your bag count.",
      },
      {
        q: "Does submitting an enquiry guarantee a pickup slot?",
        a: "No. Every transfer is confirmed only after the team reviews your timing and replies with confirmation.",
      },
    ],
    relatedSlugs: ["corporate", "self-drive", "group-travel"],
    metaTitle: "Airport Transfers in Hyderabad | Ameena Travels",
    metaDescription:
      "Arrange airport pickup or drop vehicle rentals in Hyderabad across sedans, MPVs, and SUVs. Share your flight date and locations for a quote.",
    bodyType: "suv",
  },
  {
    category: "corporate",
    slug: "corporate",
    path: "/services/corporate",
    ordinal: "04",
    name: "Corporate Travel",
    shortTitle: "Corporate travel",
    eyebrow: "04 / Corporate travel · Hyderabad",
    h1: "Structured transport for business requirements.",
    lead: "Discuss executive sedans, SUVs, and team coaches for client visits, meetings, and team travel—whether for a one-time schedule or recurring requirements.",
    summary: "Executive vehicles and team coaches for single engagements or ongoing schedules.",
    decisionTitle: "Sharing your business travel requirement",
    decisionPoints: [
      {
        label: "One-time or recurring need",
        detail:
          "Clarify whether you need transport for a single meeting day, guest visit, or recurring team schedule.",
      },
      {
        label: "Purpose and destination",
        detail: "Share the pickup area, business districts, or event venues involved.",
      },
      {
        label: "Vehicle scale",
        detail:
          "Select from an Executive Sedan, Executive SUV, or 22-seat Corporate Coach based on group size.",
      },
      {
        label: "Direct team coordination",
        detail:
          "Quotation terms, billing, and exact vehicle specs (including Executive SUV seating) are confirmed directly by the team.",
      },
    ],
    enquiryIntro:
      "Select whether your requirement is one-time or recurring, then request a quotation for a specific executive vehicle or team option.",
    faqs: [
      {
        q: "Can we enquire about recurring office or guest transport?",
        a: "Yes. Note whether your requirement is one-time or recurring and share your preferred schedule with the team.",
      },
      {
        q: "How do I verify Executive SUV seating and model details?",
        a: "Our catalogue preserves source specs; please confirm exact seating capacity and vehicle model with the team before confirming.",
      },
      {
        q: "Are corporate contracts published online?",
        a: "No. Arrangements and quotations are tailored per requirement directly with the team.",
      },
    ],
    relatedSlugs: ["airport-transfers", "group-travel", "wedding"],
    metaTitle: "Corporate Travel Rentals in Hyderabad | Ameena Travels",
    metaDescription:
      "Discuss executive sedans, SUVs, and corporate coaches in Hyderabad for one-time or recurring business travel.",
    bodyType: "sedan",
  },
  {
    category: "bus",
    slug: "group-travel",
    path: "/services/group-travel",
    ordinal: "05",
    name: "Buses & Coaches",
    shortTitle: "Buses & coaches",
    eyebrow: "05 / Group transport · Hyderabad",
    h1: "Coaches sized for your group.",
    lead: "Plan group outings, family functions, and tours across 12-seater, 22-seater, and 40-seater options. Share your passenger count, date, and itinerary for a quotation.",
    summary: "Mini buses and coaches for weddings, tours, and team travel.",
    decisionTitle: "How to choose the right coach capacity",
    decisionPoints: [
      {
        label: "Total passenger headcount",
        detail:
          "Start with your group size so the team can match you to a 12-seater, 22-seater, or 40-seater option.",
      },
      {
        label: "Pickup and destination points",
        detail: "Share your starting area in Hyderabad and destination or venue.",
      },
      {
        label: "Travel date and itinerary",
        detail: "Let the team know whether it is a local full-day movement or a multi-stop tour.",
      },
      {
        label: "Confirm features and layout",
        detail:
          "Recorded amenities like AC, reclining seats, luggage space, or WiFi remain subject to team confirmation on the assigned vehicle.",
      },
    ],
    enquiryIntro:
      "Compare recorded seating capacities below and send your group size, date, and route for a group quotation.",
    faqs: [
      {
        q: "Are the 12-seater and 22-seater coaches the same vehicle?",
        a: "They are distinct capacity listings in our catalogue. Exact assigned vehicle photos and seating configuration are confirmed by the team.",
      },
      {
        q: "What should we mention for outstation or wedding group trips?",
        a: "Include total passengers, luggage expectations, pickup area, destination, and return schedule.",
      },
      {
        q: "Can we book multiple coaches together?",
        a: "Yes. Mention the total group size in your enquiry and the team will advise suitable combinations.",
      },
    ],
    relatedSlugs: ["wedding", "corporate", "airport-transfers"],
    metaTitle: "Bus & Coach Rentals in Hyderabad | Ameena Travels",
    metaDescription:
      "Explore 12-seater, 22-seater, and 40-seater buses and coaches in Hyderabad for family functions, tours, and group transport.",
    bodyType: "coach",
  },
  {
    category: "bike",
    slug: "motorcycles",
    path: "/services/motorcycles",
    ordinal: "06",
    name: "Motorcycles",
    shortTitle: "Motorcycles",
    eyebrow: "06 / Two-wheel rentals · Hyderabad",
    h1: "Explore motorcycles by riding style.",
    lead: "Browse 8 motorcycles spanning classic cruisers, retro cafe racers, naked street bikes, and superbikes. Share your preferred model and rental dates for a quotation.",
    summary: "Cruisers, classics, naked sports, and superbikes for spirited rides.",
    decisionTitle: "Preparing a motorcycle rental enquiry",
    decisionPoints: [
      {
        label: "Choose a riding category",
        detail:
          "Filter between Cruiser & Classic models and Sport & Hypersport machines in the collection below.",
      },
      {
        label: "Share pickup and return dates",
        detail: "Include your start and end dates (and times for same-day rides).",
      },
      {
        label: "Confirm rider requirements",
        detail:
          "Discuss licensing, helmet/gear, and deposit terms directly with the team before accepting a quotation.",
      },
    ],
    enquiryIntro:
      "Pick a model from the motorcycle collection below and share your rental dates and riding requirements.",
    faqs: [
      {
        q: "What documents or deposit terms apply to motorcycles?",
        a: "Applicable riding documents, safety requirements, and deposit terms are confirmed directly by the team with your quotation.",
      },
      {
        q: "Can I ask about availability for a weekend or single day?",
        a: "Yes. Share your pickup and return dates (plus pickup/return times if same-day) in your enquiry.",
      },
      {
        q: "Do all 8 motorcycles require manual transmission?",
        a: "Yes, all 8 listings in our motorcycle catalogue are 2-seat Petrol Manual models.",
      },
    ],
    relatedSlugs: ["self-drive", "wedding", "airport-transfers"],
    metaTitle: "Motorcycle Rentals in Hyderabad | Ameena Travels",
    metaDescription:
      "Browse cruisers, classics, naked sport bikes, and superbikes for rental in Hyderabad. Share your preferred model and dates for a quote.",
    bodyType: "motorcycle",
  },
];

const BY_CATEGORY = new Map<ServiceCategory, ServiceDefinition>(
  SERVICES.map((service) => [service.category, service]),
);

const BY_SLUG = new Map<ServiceSlug, ServiceDefinition>(
  SERVICES.map((service) => [service.slug, service]),
);

export function getServiceByCategory(category: ServiceCategory): ServiceDefinition {
  const found = BY_CATEGORY.get(category);
  if (!found) throw new Error(`Unknown service category: ${category}`);
  return found;
}

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return BY_SLUG.get(slug as ServiceSlug);
}

export function getServicePath(category: ServiceCategory): `/services/${ServiceSlug}` {
  return getServiceByCategory(category).path;
}
