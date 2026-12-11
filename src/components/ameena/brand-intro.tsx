import { useEffect, useState } from "react";

const INTRO_KEY = "rb-intro-seen";
/** Total intro length including the fade into the homepage. */
export const INTRO_MS = 640;

function introAlreadySeen() {
  try {
    return window.sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberIntro() {
  try {
    window.sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    // Private mode or blocked storage: the intro simply shows once per load.
  }
}

/**
 * Branded opening for the first homepage visit in a browsing session.
 * Decorative only: it never blocks input, never locks scroll, carries no
 * progress claim, and is removed from the DOM when it ends.
 */
export function BrandIntro() {
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (introAlreadySeen()) {
      setFinished(true);
      return;
    }

    rememberIntro();

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setFinished(true);
      return;
    }

    const timer = window.setTimeout(() => setFinished(true), INTRO_MS);
    return () => window.clearTimeout(timer);
  }, []);

  if (finished) return null;

  return (
    <div className="rb-intro" aria-hidden="true">
      <div className="rb-intro-inner">
        <span className="rb-intro-word">Ameena Travels</span>
        <span className="rb-intro-sub">Hyderabad · Vehicle rentals</span>
        <svg
          className="rb-intro-route"
          viewBox="0 0 260 26"
          width="260"
          height="26"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M2 19 H150 C178 19 186 9 214 9 H258"
            fill="none"
            stroke="#E8B75B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="7 7"
            className="rb-intro-road"
          />
          <circle cx="3" cy="19" r="3" fill="#F6F3EB" />
          <circle cx="214" cy="9" r="3.4" fill="#E8B75B" />
        </svg>
      </div>
    </div>
  );
}
