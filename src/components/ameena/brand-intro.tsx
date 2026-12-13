import { BrandIdentity } from "./campaign";

// The root stays mounted across route changes. CSS dismisses the intro even
// if hydration is slow, without delaying page rendering or trapping input.
export function BrandIntro() {
  return (
    <div className="rb-intro" aria-hidden="true">
      <div className="rb-intro-inner">
        <BrandIdentity />
        <svg
          className="rb-intro-route"
          viewBox="0 0 260 32"
          width="260"
          height="32"
          focusable="false"
        >
          <defs>
            <path id="opening-road" pathLength="1" d="M5 23 H104 C138 23 128 9 164 9 H255" />
          </defs>
          <g fill="none" strokeLinecap="round" strokeWidth="3">
            <use href="#opening-road" stroke="#ffffff38" />
            <use
              href="#opening-road"
              className="rb-intro-road"
              stroke="currentColor"
              strokeDasharray="1"
            />
          </g>
          <circle cx="5" cy="23" r="4" fill="currentColor" />
          <circle
            cx="255"
            cy="9"
            r="5"
            fill="var(--rb-brand)"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle r="4" fill="white">
            <animateMotion begin="0.18s" dur="0.72s" fill="freeze">
              <mpath href="#opening-road" />
            </animateMotion>
          </circle>
        </svg>
      </div>
    </div>
  );
}
