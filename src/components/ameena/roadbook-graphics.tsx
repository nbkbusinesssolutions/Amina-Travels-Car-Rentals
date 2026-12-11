import { useState, type ReactNode } from "react";
import type { AssetBodyType, LocalAssetEntry } from "@/lib/ameena-assets";

export function RoadbookBrandEmblem() {
  return (
    <svg
      className="rb-brand-emblem"
      viewBox="0 0 36 36"
      width="36"
      height="36"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="1.5"
        y="1.5"
        width="33"
        height="33"
        rx="3"
        fill="#103C32"
        stroke="#142B25"
        strokeWidth="1.5"
      />
      <path
        d="M7 25.5 C 12 25.5, 13.5 11.5, 19.5 11.5 C 24 11.5, 25 18.5, 29 18.5"
        fill="none"
        stroke="#E8B75B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="3.5 3.5"
      />
      <circle cx="8" cy="25.5" r="2.2" fill="#F6F3EB" />
      <circle cx="19.5" cy="11.5" r="2.6" fill="#E8B75B" />
      <path
        d="M12.5 24 L18 10.5 L23.5 24 M14.8 19.5 H21.2"
        fill="none"
        stroke="#F6F3EB"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type VehicleBodyGeometry = {
  body: string;
  cabin: string;
  trim: string;
  wheels: [number, number, number];
};

const VEHICLE_GEOMETRY: Record<Exclude<AssetBodyType, "motorcycle">, VehicleBodyGeometry> = {
  hatchback: {
    body: "M96 218 L112 162 L182 112 L348 110 L432 154 L532 164 L544 218 Z",
    cabin: "M192 120 L340 118 L414 156 L176 156 Z",
    trim: "M112 178 Q318 164 532 178 M290 120 V212",
    wheels: [182, 458, 40],
  },
  sedan: {
    body: "M64 218 L86 164 L174 152 L238 108 L406 108 L478 152 L566 164 L574 218 Z",
    cabin: "M244 116 L396 116 L458 152 L192 152 Z",
    trim: "M88 176 Q320 162 564 176 M318 116 V210",
    wheels: [164, 482, 40],
  },
  suv: {
    body: "M74 218 L84 158 L166 144 L212 96 L456 96 L512 146 L562 158 L566 218 Z",
    cabin: "M218 106 L448 106 L496 146 L180 146 Z",
    trim: "M88 174 Q320 164 558 174 M332 106 V210",
    wheels: [166, 478, 43],
  },
  mpv: {
    body: "M72 218 L88 152 L176 98 L468 98 L536 148 L564 166 L566 218 Z",
    cabin: "M188 108 L458 108 L518 148 L150 148 Z",
    trim: "M92 174 Q324 164 556 174 M302 108 V210 M410 108 V210",
    wheels: [168, 474, 41],
  },
  minibus: {
    body: "M58 218 L66 148 L112 86 L540 86 L570 122 L578 218 Z",
    cabin: "M122 98 H528 L552 138 H90 Z",
    trim: "M72 170 H572 M224 98 V168 M332 98 V168 M440 98 V168",
    wheels: [158, 474, 41],
  },
  coach: {
    body: "M42 218 L48 84 L574 84 L594 128 L594 218 Z",
    cabin: "M64 96 H560 L578 146 H62 Z",
    trim: "M52 170 H592 M176 96 V146 M282 96 V146 M388 96 V146 M494 96 V146",
    wheels: [148, 488, 41],
  },
};

export function RoadbookVehicleIllustration({
  bodyType,
  onDark = false,
  compact = false,
}: {
  bodyType: AssetBodyType;
  onDark?: boolean;
  compact?: boolean;
}) {
  const fill = onDark ? "#F6F3EB" : "#6F857A";
  const cabinFill = onDark ? "#103C32" : "#DCE5DB";
  const stroke = onDark ? "#DCE5DB" : "#142B25";
  const accent = "#E8B75B";

  if (bodyType === "motorcycle") {
    return (
      <svg viewBox="0 0 640 320" className="rb-svg-vehicle" aria-hidden="true" focusable="false">
        {!compact && (
          <path
            d="M40 272 H600 M26 286 C195 286 355 256 612 256"
            fill="none"
            stroke={onDark ? "#DCE5DB" : "#B8C4B8"}
            strokeWidth="1.5"
            strokeDasharray="6 6"
            opacity="0.7"
          />
        )}
        <ellipse
          cx="320"
          cy="264"
          rx="220"
          ry="11"
          fill="#142B25"
          opacity={onDark ? "0.28" : "0.1"}
        />
        <g stroke={stroke} strokeWidth="7" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="176" cy="212" r="48" fill={onDark ? "#092A22" : "#F6F3EB"} />
          <circle cx="464" cy="212" r="48" fill={onDark ? "#092A22" : "#F6F3EB"} />
          <circle cx="176" cy="212" r="24" strokeWidth="3" />
          <circle cx="464" cy="212" r="24" strokeWidth="3" />
          <path d="M176 212 L258 134 L362 134 L464 212" />
          <path d="M258 134 L224 114 H196 M362 134 L416 102 L446 104" />
        </g>
        <path
          d="M236 130 L346 126 C378 126 402 142 406 168 L286 176 L236 148 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="2.5"
        />
        <circle cx="456" cy="128" r="9" fill={accent} />
        <circle cx="152" cy="144" r="6" fill={accent} />
      </svg>
    );
  }

  const geo = VEHICLE_GEOMETRY[bodyType];
  const [wx1, wx2, wr] = geo.wheels;

  return (
    <svg viewBox="0 0 640 320" className="rb-svg-vehicle" aria-hidden="true" focusable="false">
      {!compact && (
        <path
          d="M36 270 H604 M24 288 C195 288 355 256 616 256"
          fill="none"
          stroke={onDark ? "#DCE5DB" : "#B8C4B8"}
          strokeWidth="1.5"
          strokeDasharray="6 6"
          opacity="0.7"
        />
      )}
      <ellipse
        cx="320"
        cy="256"
        rx="244"
        ry="12"
        fill="#142B25"
        opacity={onDark ? "0.28" : "0.12"}
      />
      <path d={geo.body} fill={fill} stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
      <path d={geo.cabin} fill={cabinFill} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
      <path d={geo.trim} fill="none" stroke={stroke} strokeWidth="1.75" opacity="0.65" />
      <rect x="524" y="166" width="28" height="10" rx="2" fill={accent} />
      <rect x="74" y="168" width="22" height="9" rx="2" fill={accent} opacity="0.9" />
      {[wx1, wx2].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="222" r={wr} fill="#142B25" stroke={stroke} strokeWidth="3" />
          <circle
            cx={cx}
            cy="222"
            r={Math.round(wr * 0.56)}
            fill={onDark ? "#DCE5DB" : "#F6F3EB"}
            stroke="#142B25"
            strokeWidth="2.5"
          />
          <circle cx={cx} cy="222" r="6" fill="#142B25" />
        </g>
      ))}
    </svg>
  );
}

/** Optimised derivative widths generated from the original masters. */
const DERIVATIVE_WIDTHS = [640, 960, 1280];

/**
 * Builds a `srcset` from the generated derivatives plus the master file, so a
 * small card never downloads the 1920px original.
 */
export function buildAssetSrcSet(asset: LocalAssetEntry): string {
  const base = asset.localPath.replace(/\.(webp|png)$/i, "");
  const candidates = DERIVATIVE_WIDTHS.filter((width) => width < asset.width).map((width) => ({
    url: `${base}-${width}.webp`,
    width,
  }));
  candidates.push({ url: asset.localPath, width: asset.width });
  return candidates.map(({ url, width }) => `${url} ${width}w`).join(", ");
}

export function AssetMedia({
  asset,
  fallback,
  className,
  priority = false,
  sizes = "100vw",
}: {
  asset: LocalAssetEntry;
  fallback: ReactNode;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [errored, setErrored] = useState(false);

  if (!asset.available || errored) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={asset.localPath}
      srcSet={buildAssetSrcSet(asset)}
      sizes={sizes}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      fetchPriority={priority ? "high" : "auto"}
      className={className}
      style={{ objectFit: asset.fit }}
      onError={() => setErrored(true)}
    />
  );
}

export function RoadbookHeroStage({ asset }: { asset: LocalAssetEntry }) {
  return (
    <figure className="rb-hero-photo">
      <AssetMedia
        asset={asset}
        priority
        className="rb-hero-img"
        sizes="(min-width: 1024px) 58vw, (min-width: 768px) 48vw, 100vw"
        fallback={
          <div
            className="rb-hero-stage"
            role="img"
            aria-label="Temporary Roadbook vehicle stage awaiting owner-supplied hero photography"
          >
            <svg
              viewBox="0 0 720 480"
              className="rb-hero-stage-svg"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <pattern id="rb-hero-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path
                    d="M 60 0 L 0 0 0 60"
                    fill="none"
                    stroke="#DCE5DB"
                    strokeWidth="0.6"
                    opacity="0.14"
                  />
                </pattern>
              </defs>
              <rect width="720" height="480" fill="#103C32" />
              <rect width="720" height="480" fill="url(#rb-hero-grid)" />
              <path
                d="M-20 364 C 175 364, 290 292, 495 292 C 588 292, 665 268, 742 238"
                fill="none"
                stroke="#E8B75B"
                strokeWidth="2.5"
                strokeDasharray="8 8"
                opacity="0.85"
              />
              <path d="M36 364 H684" stroke="#DCE5DB" strokeWidth="1" opacity="0.28" />
              {/* Background compact city car (self-drive) */}
              <g transform="translate(48 96) scale(0.56)" opacity="0.9">
                <ellipse cx="320" cy="256" rx="236" ry="11" fill="#092A22" opacity="0.45" />
                <path
                  d="M96 218 L112 162 L182 112 L348 110 L432 154 L532 164 L544 218 Z"
                  fill="#1C4D41"
                  stroke="#DCE5DB"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M192 120 L340 118 L414 156 L176 156 Z"
                  fill="#092A22"
                  stroke="#DCE5DB"
                  strokeWidth="2.5"
                />
                <rect x="518" y="166" width="24" height="9" rx="2" fill="#E8B75B" />
                <circle cx="182" cy="222" r="39" fill="#142B25" stroke="#DCE5DB" strokeWidth="3" />
                <circle cx="458" cy="222" r="39" fill="#142B25" stroke="#DCE5DB" strokeWidth="3" />
                <circle cx="182" cy="222" r="20" fill="#DCE5DB" />
                <circle cx="458" cy="222" r="20" fill="#DCE5DB" />
              </g>
              {/* Foreground versatile MPV / SUV (family, airport & executive travel) */}
              <g transform="translate(154 122) scale(0.86)">
                <ellipse cx="320" cy="256" rx="244" ry="13" fill="#092A22" opacity="0.55" />
                <path
                  d="M72 218 L88 152 L176 98 L468 98 L536 148 L564 166 L566 218 Z"
                  fill="#F6F3EB"
                  stroke="#142B25"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M188 108 L458 108 L518 148 L150 148 Z"
                  fill="#103C32"
                  stroke="#142B25"
                  strokeWidth="2"
                />
                <path
                  d="M92 174 Q324 164 556 174 M302 108 V210 M410 108 V210"
                  fill="none"
                  stroke="#142B25"
                  strokeWidth="1.75"
                  opacity="0.55"
                />
                <rect x="528" y="166" width="28" height="10" rx="2" fill="#E8B75B" />
                <rect x="74" y="168" width="22" height="9" rx="2" fill="#E8B75B" opacity="0.9" />
                <circle cx="168" cy="222" r="41" fill="#142B25" stroke="#DCE5DB" strokeWidth="3" />
                <circle cx="474" cy="222" r="41" fill="#142B25" stroke="#DCE5DB" strokeWidth="3" />
                <circle
                  cx="168"
                  cy="222"
                  r="22"
                  fill="#DCE5DB"
                  stroke="#142B25"
                  strokeWidth="2.5"
                />
                <circle
                  cx="474"
                  cy="222"
                  r="22"
                  fill="#DCE5DB"
                  stroke="#142B25"
                  strokeWidth="2.5"
                />
                <circle cx="168" cy="222" r="6" fill="#142B25" />
                <circle cx="474" cy="222" r="6" fill="#142B25" />
              </g>
            </svg>
          </div>
        }
      />
      <span className="rb-hero-photo-index">THE JOURNEY EDITION / 01</span>
      <figcaption className="rb-hero-photo-tag">
        {asset.available
          ? "Hyderabad fleet · representative vehicle"
          : "Editorial stage · vehicle photograph pending"}
      </figcaption>
    </figure>
  );
}

export function RoadbookLocalGraphic({ asset }: { asset: LocalAssetEntry }) {
  return (
    <div className="rb-local-graphic">
      <AssetMedia
        asset={asset}
        className="rb-local-photo"
        fallback={
          <>
            <div className="rb-local-meta">AMEENA TRAVELS / HYDERABAD</div>
            <svg
              className="rb-local-route"
              viewBox="0 0 260 230"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M10 170 H250 M70 0 V230 M185 0 V230"
                stroke="#9AAB9D"
                strokeWidth="1"
                fill="none"
              />
              <path
                d="M-20 210 C 78 210, 53 75, 130 75 S 186 165, 277 18"
                fill="none"
                stroke="#103C32"
                strokeWidth="2"
                strokeDasharray="6 7"
              />
              <circle cx="130" cy="75" r="23" fill="none" stroke="#103C32" strokeWidth="1.75" />
              <circle cx="130" cy="75" r="6" fill="#103C32" />
              <circle cx="236" cy="46" r="4" fill="#E8B75B" stroke="#103C32" strokeWidth="1.5" />
            </svg>
            <p className="rb-local-title">
              New
              <br />
              Malakpet.
            </p>
            <p className="rb-local-sub">LOCAL BUSINESS · LOCATION GRAPHIC</p>
          </>
        }
      />
    </div>
  );
}
