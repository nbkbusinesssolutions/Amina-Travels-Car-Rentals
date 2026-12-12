import type { Category } from "@/data/ameena-fleet";

export type AssetBodyType =
  "hatchback" | "sedan" | "suv" | "mpv" | "minibus" | "coach" | "motorcycle";

export type FleetAssetKey =
  | "40-seater-bus"
  | "audi-luxury-mythos-black"
  | "bmw-luxury-alpine-white"
  | "bmw-alpine-white"
  | "harley-davidson"
  | "hyundai-i20-polar-white"
  | "jaguar-xf-santorini-black"
  | "jaguar-xjl-emerald-green"
  | "kawasaki-ninja-zx10r"
  | "kawasaki-z800"
  | "kawasaki-z900"
  | "ktm-rc390"
  | "maruti-baleno-nexa-blue"
  | "maruti-ertiga-splendid-silver"
  | "maruti-fronx-arctic-white"
  | "maruti-swift-fire-red"
  | "maruti-xl6-grandeur-grey"
  | "range-rover-evoque-fuji-white"
  | "renault-triber-metal-mustard"
  | "royal-enfield-bullet-350"
  | "royal-enfield-gt-650"
  | "suzuki-hayabusa"
  | "toyota-fortuner-legender-dual-tone"
  | "toyota-fortuner-white"
  | "toyota-innova-crysta-white"
  | "toyota-innova-white"
  | "traveller"
  | "traveller-12";

export type LocalAssetEntry = {
  /** Local URL served from `public/images/...`. */
  localPath: string;
  /** Flip to `true` once the verified local image file is placed at `localPath`. */
  available: boolean;
  /** Optional verified gallery images (only shown when length > 1). */
  gallery?: { localPath: string; alt: string; width: number; height: number }[];
  /** Original Lovable descriptor path preserved as migration reference. */
  descriptorPath: string;
  originalFilename: string;
  alt: string;
  width: number;
  height: number;
  bodyType?: AssetBodyType;
  fit: "cover" | "contain";
};

/**
 * Centralized local asset registry (Stage A1).
 * To drop in owner-supplied photography later, place the verified file under
 * `public/images/...` at `localPath` and set `available: true` here — page
 * components do not need to be edited.
 */
export const BRAND_ASSETS = {
  logo: {
    localPath: "/images/brand/ameena-logo.webp",
    available: false,
    descriptorPath: "src/assets/ameena/logo.asset.json",
    originalFilename: "ameena-logo.webp",
    alt: "Ameena Travels",
    width: 240,
    height: 240,
    fit: "contain",
  },
  hero: {
    // Owner-supplied studio photograph reused from the verified fleet catalogue.
    // No new photography was generated for this slot.
    localPath: "/images/fleet/range-rover-evoque-fuji-white.webp",
    available: true,
    descriptorPath: "src/assets/ameena/range-rover-evoque-u2014-fuji-white.asset.json",
    originalFilename: "ameena-range-rover-evoque-u2014-fuji-white.webp",
    alt: "White luxury SUV from the Ameena Travels Hyderabad fleet",
    width: 1585,
    height: 992,
    fit: "contain",
  },
  localProof: {
    localPath: "/images/editorial/new-malakpet-proof.webp",
    available: false,
    descriptorPath: "planned/editorial/business-proof",
    originalFilename: "new-malakpet-proof.webp",
    alt: "Ameena Travels office and fleet context in New Malakpet, Hyderabad",
    width: 1200,
    height: 800,
    fit: "contain",
  },
} satisfies Record<string, LocalAssetEntry>;

export const SERVICE_ASSETS: Record<Exclude<Category, "all">, LocalAssetEntry> = {
  selfdrive: {
    localPath: "/images/fleet/maruti-swift-fire-red.webp",
    available: true,
    descriptorPath: "src/assets/ameena/self-drive-car.asset.json",
    originalFilename: "ameena-self-drive-car.jpg",
    alt: "Self-drive cars for personal plans in Hyderabad",
    width: 1920,
    height: 1200,
    bodyType: "hatchback",
    fit: "contain",
  },
  wedding: {
    // Repointed from a byte-identical duplicate of the airport BMW to a
    // verified wedding-category fleet photograph (Jaguar XF).
    localPath: "/images/fleet/jaguar-xf-santorini-black.webp",
    available: true,
    descriptorPath: "src/assets/ameena/jaguar-xf-u2014-santorini-black.asset.json",
    originalFilename: "ameena-wedding-car.jpg",
    alt: "Wedding and event vehicles with chauffeur service",
    width: 1920,
    height: 1200,
    bodyType: "sedan",
    fit: "contain",
  },
  airport: {
    localPath: "/images/fleet/bmw-luxury-alpine-white.webp",
    available: true,
    descriptorPath: "src/assets/ameena/bmw-luxury-u2014-alpine-white.asset.json",
    originalFilename: "ameena-bmw-luxury-u2014-alpine-white.webp",
    alt: "Airport transfer pickups and drops in Hyderabad",
    width: 1920,
    height: 1200,
    bodyType: "suv",
    fit: "contain",
  },
  corporate: {
    localPath: "/images/fleet/audi-luxury-mythos-black.webp",
    available: true,
    descriptorPath: "src/assets/ameena/audi-luxury-u2014-mythos-black.asset.json",
    originalFilename: "ameena-audi-luxury-u2014-mythos-black.webp",
    alt: "Executive vehicles for corporate travel requirements",
    width: 1920,
    height: 1200,
    bodyType: "sedan",
    fit: "contain",
  },
  bus: {
    localPath: "/images/fleet/traveller.webp",
    available: true,
    descriptorPath: "src/assets/ameena/coach-bus.asset.json",
    originalFilename: "ameena-coach-bus.jpg",
    alt: "Mini buses and coaches for group travel",
    width: 1920,
    height: 1080,
    bodyType: "minibus",
    fit: "contain",
  },
  bike: {
    localPath: "/images/fleet/harley-davidson.webp",
    available: true,
    descriptorPath: "src/assets/ameena/harleydavidson.asset.json",
    originalFilename: "ameena-harleydavidson.webp",
    alt: "Motorcycles available for rental in Hyderabad",
    width: 1600,
    height: 1200,
    bodyType: "motorcycle",
    fit: "contain",
  },
};

export const FLEET_ASSETS: Record<FleetAssetKey, LocalAssetEntry> = {
  "40-seater-bus": {
    localPath: "/images/fleet/40-seater-bus.webp",
    available: true,
    descriptorPath: "src/assets/ameena/40-seater-bus.asset.json",
    originalFilename: "ameena-40-seater-bus.webp",
    alt: "40 Seater Luxury Coach",
    width: 1920,
    height: 1080,
    bodyType: "coach",
    fit: "contain",
  },
  "audi-luxury-mythos-black": {
    localPath: "/images/fleet/audi-luxury-mythos-black.webp",
    available: true,
    descriptorPath: "src/assets/ameena/audi-luxury-u2014-mythos-black.asset.json",
    originalFilename: "ameena-audi-luxury-u2014-mythos-black.webp",
    alt: "Audi",
    width: 1920,
    height: 1200,
    bodyType: "sedan",
    fit: "contain",
  },
  "bmw-luxury-alpine-white": {
    localPath: "/images/fleet/bmw-luxury-alpine-white.webp",
    available: true,
    descriptorPath: "src/assets/ameena/bmw-luxury-u2014-alpine-white.asset.json",
    originalFilename: "ameena-bmw-luxury-u2014-alpine-white.webp",
    alt: "Airport Sedan",
    width: 1920,
    height: 1200,
    bodyType: "sedan",
    fit: "contain",
  },
  "bmw-alpine-white": {
    // Same owner-supplied master as the airport sedan; kept as its own listing
    // id but pointed at one physical file instead of a byte-identical copy.
    localPath: "/images/fleet/bmw-luxury-alpine-white.webp",
    available: true,
    descriptorPath: "src/assets/ameena/bmw-u2014-alpine-white.asset.json",
    originalFilename: "ameena-bmw-u2014-alpine-white.webp",
    alt: "BMW",
    width: 1920,
    height: 1200,
    bodyType: "sedan",
    fit: "contain",
  },
  "harley-davidson": {
    localPath: "/images/fleet/harley-davidson.webp",
    available: true,
    descriptorPath: "src/assets/ameena/harleydavidson.asset.json",
    originalFilename: "ameena-harleydavidson.webp",
    alt: "Harley Davidson",
    width: 1600,
    height: 1200,
    bodyType: "motorcycle",
    fit: "contain",
  },
  "hyundai-i20-polar-white": {
    localPath: "/images/fleet/hyundai-i20-polar-white.webp",
    available: true,
    descriptorPath: "src/assets/ameena/hyundai-i20-u2014-polar-white.asset.json",
    originalFilename: "ameena-hyundai-i20-u2014-polar-white.webp",
    alt: "Hyundai i20",
    width: 1920,
    height: 1200,
    bodyType: "hatchback",
    fit: "contain",
  },
  "jaguar-xf-santorini-black": {
    localPath: "/images/fleet/jaguar-xf-santorini-black.webp",
    available: true,
    descriptorPath: "src/assets/ameena/jaguar-xf-u2014-santorini-black.asset.json",
    originalFilename: "ameena-jaguar-xf-u2014-santorini-black.webp",
    alt: "Jaguar XF",
    width: 1920,
    height: 1200,
    bodyType: "sedan",
    fit: "contain",
  },
  "jaguar-xjl-emerald-green": {
    localPath: "/images/fleet/jaguar-xjl-emerald-green.webp",
    available: true,
    descriptorPath: "src/assets/ameena/jaguar-xjl-u2014-metallic-emerald-green.asset.json",
    originalFilename: "ameena-jaguar-xjl-u2014-metallic-emerald-green.webp",
    alt: "Jaguar XJL",
    width: 1920,
    height: 1200,
    bodyType: "sedan",
    fit: "contain",
  },
  "kawasaki-ninja-zx10r": {
    localPath: "/images/fleet/kawasaki-ninja-zx10r.webp",
    available: true,
    descriptorPath: "src/assets/ameena/kawasakininjazx-10r.asset.json",
    originalFilename: "ameena-kawasakininjazx-10r.webp",
    alt: "Kawasaki Ninja ZX-10R",
    width: 1448,
    height: 1086,
    bodyType: "motorcycle",
    fit: "contain",
  },
  "kawasaki-z800": {
    localPath: "/images/fleet/kawasaki-z800.webp",
    available: true,
    descriptorPath: "src/assets/ameena/kawasakiz800.asset.json",
    originalFilename: "ameena-kawasakiz800.webp",
    alt: "Kawasaki Z800",
    width: 1448,
    height: 1086,
    bodyType: "motorcycle",
    fit: "contain",
  },
  "kawasaki-z900": {
    localPath: "/images/fleet/kawasaki-z900.webp",
    available: true,
    descriptorPath: "src/assets/ameena/kawasakiz900.asset.json",
    originalFilename: "ameena-kawasakiz900.webp",
    alt: "Kawasaki Z900",
    width: 1448,
    height: 1086,
    bodyType: "motorcycle",
    fit: "contain",
  },
  "ktm-rc390": {
    localPath: "/images/fleet/ktm-rc390.webp",
    available: true,
    descriptorPath: "src/assets/ameena/ktmrc390.asset.json",
    originalFilename: "ameena-ktmrc390.webp",
    alt: "KTM RC 390",
    width: 1448,
    height: 1086,
    bodyType: "motorcycle",
    fit: "contain",
  },
  "maruti-baleno-nexa-blue": {
    localPath: "/images/fleet/maruti-baleno-nexa-blue.webp",
    available: true,
    descriptorPath: "src/assets/ameena/maruti-suzuki-baleno-u2014-nexa-blue.asset.json",
    originalFilename: "ameena-maruti-suzuki-baleno-u2014-nexa-blue.webp",
    alt: "Maruti Baleno",
    width: 1920,
    height: 1200,
    bodyType: "hatchback",
    fit: "contain",
  },
  "maruti-ertiga-splendid-silver": {
    localPath: "/images/fleet/maruti-ertiga-splendid-silver.webp",
    available: true,
    descriptorPath: "src/assets/ameena/maruti-suzuki-ertiga-u2014-splendid-silver.asset.json",
    originalFilename: "ameena-maruti-suzuki-ertiga-u2014-splendid-silver.webp",
    alt: "Maruti Ertiga",
    width: 1920,
    height: 1200,
    bodyType: "mpv",
    fit: "contain",
  },
  "maruti-fronx-arctic-white": {
    localPath: "/images/fleet/maruti-fronx-arctic-white.webp",
    available: true,
    descriptorPath: "src/assets/ameena/maruti-suzuki-fronx-u2014-arctic-white.asset.json",
    originalFilename: "ameena-maruti-suzuki-fronx-u2014-arctic-white.webp",
    alt: "Maruti Fronx",
    width: 1920,
    height: 1200,
    bodyType: "suv",
    fit: "contain",
  },
  "maruti-swift-fire-red": {
    localPath: "/images/fleet/maruti-swift-fire-red.webp",
    available: true,
    descriptorPath: "src/assets/ameena/maruti-suzuki-swift-u2014-fire-red.asset.json",
    originalFilename: "ameena-maruti-suzuki-swift-u2014-fire-red.webp",
    alt: "Maruti Swift",
    width: 1920,
    height: 1200,
    bodyType: "hatchback",
    fit: "contain",
  },
  "maruti-xl6-grandeur-grey": {
    localPath: "/images/fleet/maruti-xl6-grandeur-grey.webp",
    available: true,
    descriptorPath: "src/assets/ameena/maruti-suzuki-xl6-u2014-grandeur-grey.asset.json",
    originalFilename: "ameena-maruti-suzuki-xl6-u2014-grandeur-grey.webp",
    alt: "Maruti XL6",
    width: 1920,
    height: 1200,
    bodyType: "mpv",
    fit: "contain",
  },
  "range-rover-evoque-fuji-white": {
    localPath: "/images/fleet/range-rover-evoque-fuji-white.webp",
    available: true,
    descriptorPath: "src/assets/ameena/range-rover-evoque-u2014-fuji-white.asset.json",
    originalFilename: "ameena-range-rover-evoque-u2014-fuji-white.webp",
    alt: "Range Rover Evoque",
    width: 1585,
    height: 992,
    bodyType: "suv",
    fit: "contain",
  },
  "renault-triber-metal-mustard": {
    localPath: "/images/fleet/renault-triber-metal-mustard.webp",
    available: true,
    descriptorPath: "src/assets/ameena/renault-triber-u2014-metal-mustard.asset.json",
    originalFilename: "ameena-renault-triber-u2014-metal-mustard.webp",
    alt: "Renault Triber",
    width: 1920,
    height: 1200,
    bodyType: "mpv",
    fit: "contain",
  },
  "royal-enfield-bullet-350": {
    localPath: "/images/fleet/royal-enfield-bullet-350.webp",
    available: true,
    descriptorPath: "src/assets/ameena/royalenfieldbullet350.asset.json",
    originalFilename: "ameena-royalenfieldbullet350.webp",
    alt: "Royal Enfield Bullet 350",
    width: 1600,
    height: 1200,
    bodyType: "motorcycle",
    fit: "contain",
  },
  "royal-enfield-gt-650": {
    localPath: "/images/fleet/royal-enfield-gt-650.webp",
    available: true,
    descriptorPath: "src/assets/ameena/royalenfieldgt650.asset.json",
    originalFilename: "ameena-royalenfieldgt650.webp",
    alt: "Royal Enfield GT 650",
    width: 1600,
    height: 1200,
    bodyType: "motorcycle",
    fit: "contain",
  },
  "suzuki-hayabusa": {
    localPath: "/images/fleet/suzuki-hayabusa.webp",
    available: true,
    descriptorPath: "src/assets/ameena/suzukigsx1300rhayabusa.asset.json",
    originalFilename: "ameena-suzukigsx1300rhayabusa.webp",
    alt: "Suzuki Hayabusa",
    width: 1600,
    height: 1200,
    bodyType: "motorcycle",
    fit: "contain",
  },
  "toyota-fortuner-legender-dual-tone": {
    localPath: "/images/fleet/toyota-fortuner-legender-dual-tone.webp",
    available: true,
    descriptorPath:
      "src/assets/ameena/toyota-fortuner-legender-u2014-dual-tone-white--black.asset.json",
    originalFilename: "ameena-toyota-fortuner-legender-u2014-dual-tone-white--black.webp",
    alt: "Toyota Fortuner Legender",
    width: 1586,
    height: 992,
    bodyType: "suv",
    fit: "contain",
  },
  "toyota-fortuner-white": {
    localPath: "/images/fleet/toyota-fortuner-white.webp",
    available: true,
    descriptorPath: "src/assets/ameena/toyota-fortuner-u2014-white.asset.json",
    originalFilename: "ameena-toyota-fortuner-u2014-white.webp",
    alt: "Toyota Fortuner",
    width: 1920,
    height: 1200,
    bodyType: "suv",
    fit: "contain",
  },
  "toyota-innova-crysta-white": {
    localPath: "/images/fleet/toyota-innova-crysta-white.webp",
    available: true,
    descriptorPath:
      "src/assets/ameena/toyota-innova-crysta-u2014-white-pearl-crystal-shin.asset.json",
    originalFilename: "ameena-toyota-innova-crysta-u2014-white-pearl-crystal-shin.webp",
    alt: "Toyota Innova Crysta",
    width: 1920,
    height: 1200,
    bodyType: "mpv",
    fit: "contain",
  },
  "toyota-innova-white": {
    localPath: "/images/fleet/toyota-innova-white.webp",
    available: true,
    descriptorPath: "src/assets/ameena/toyota-innova-u2014-white.asset.json",
    originalFilename: "ameena-toyota-innova-u2014-white.webp",
    alt: "Toyota Innova",
    width: 1920,
    height: 1200,
    bodyType: "mpv",
    fit: "contain",
  },
  traveller: {
    localPath: "/images/fleet/traveller.webp",
    available: true,
    descriptorPath: "src/assets/ameena/traveller.asset.json",
    originalFilename: "ameena-traveller.webp",
    alt: "22 Seater Coach",
    width: 1920,
    height: 1080,
    bodyType: "minibus",
    fit: "contain",
  },
  "traveller-12": {
    localPath: "/images/fleet/traveller-12.webp",
    available: true,
    descriptorPath: "src/assets/ameena/traveller.asset.json",
    originalFilename: "ameena-traveller.webp",
    alt: "12 Seater Mini Bus",
    width: 1920,
    height: 1080,
    bodyType: "minibus",
    fit: "contain",
  },
};

/**
 * Stage colour sampled from the edges of each owner-supplied studio photograph.
 * Image stages use it so a contained vehicle never sits inside a visible
 * letterbox frame that contradicts the photograph's own background.
 */
export const PHOTO_WELLS: Record<string, string> = {
  "/images/fleet/40-seater-bus.webp": "#d7d5cf",
  "/images/fleet/audi-luxury-mythos-black.webp": "#d0cec8",
  "/images/fleet/bmw-alpine-white.webp": "#c7c7c0",
  "/images/fleet/bmw-luxury-alpine-white.webp": "#c7c7c0",
  "/images/fleet/harley-davidson.webp": "#d5cfc7",
  "/images/fleet/hyundai-i20-polar-white.webp": "#cecfc8",
  "/images/fleet/jaguar-xf-santorini-black.webp": "#cbcbc2",
  "/images/fleet/jaguar-xjl-emerald-green.webp": "#cecdc7",
  "/images/fleet/kawasaki-ninja-zx10r.webp": "#e2ded8",
  "/images/fleet/kawasaki-z800.webp": "#cec5bd",
  "/images/fleet/kawasaki-z900.webp": "#d5d4ce",
  "/images/fleet/ktm-rc390.webp": "#c8c3b9",
  "/images/fleet/maruti-baleno-nexa-blue.webp": "#d6d4ce",
  "/images/fleet/maruti-ertiga-splendid-silver.webp": "#d6d7cf",
  "/images/fleet/maruti-fronx-arctic-white.webp": "#c0c0bb",
  "/images/fleet/maruti-swift-fire-red.webp": "#d6d5cf",
  "/images/fleet/maruti-xl6-grandeur-grey.webp": "#cac9c1",
  "/images/fleet/range-rover-evoque-fuji-white.webp": "#cacbc4",
  "/images/fleet/renault-triber-metal-mustard.webp": "#d1d2cc",
  "/images/fleet/royal-enfield-bullet-350.webp": "#cfcac2",
  "/images/fleet/royal-enfield-gt-650.webp": "#d0ccc4",
  "/images/fleet/suzuki-hayabusa.webp": "#d6cfc4",
  "/images/fleet/toyota-fortuner-legender-dual-tone.webp": "#c7c6bf",
  "/images/fleet/toyota-fortuner-white.webp": "#bdbcb6",
  "/images/fleet/toyota-innova-crysta-white.webp": "#d4d3cd",
  "/images/fleet/toyota-innova-white.webp": "#d0cfc9",
  "/images/fleet/traveller-12.webp": "#dbd7d0",
  "/images/fleet/traveller.webp": "#cbc7bd",
};

/** Stage background for an asset, falling back to the shared photo-well token. */
export function assetWell(asset: LocalAssetEntry): string {
  return PHOTO_WELLS[asset.localPath] ?? "var(--rb-photo-well)";
}

const ASSET_BY_PATH = new Map<string, LocalAssetEntry>(
  Object.values(FLEET_ASSETS).map((entry) => [entry.localPath, entry]),
);

export function resolveFleetAsset(
  imagePath: string,
  fallbackType: string,
  category: Exclude<Category, "all">,
): LocalAssetEntry {
  const matched = ASSET_BY_PATH.get(imagePath);
  if (matched) return matched;
  return {
    localPath: imagePath,
    available: false,
    descriptorPath: "",
    originalFilename: "",
    alt: fallbackType,
    width: 1600,
    height: 1000,
    bodyType: inferBodyType(fallbackType, category),
    fit: "contain",
  };
}

export function inferBodyType(
  vehicleType: string,
  category: Exclude<Category, "all">,
): AssetBodyType {
  if (category === "bike") return "motorcycle";
  const t = vehicleType.toLowerCase();
  if (t.includes("luxury coach") || t.includes("40")) return "coach";
  if (t.includes("bus") || t.includes("coach")) return "minibus";
  if (t.includes("mpv")) return "mpv";
  if (t.includes("suv")) return "suv";
  if (t.includes("hatch")) return "hatchback";
  return "sedan";
}
