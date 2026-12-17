import { BrandIdentity } from "./campaign";

function Skyline() {
  return (
    <g className="rb-skyline">
      <circle cx="280" cy="119" r="82" fill="url(#sunset)" />
      <g fill="none" stroke="#ffd979" strokeWidth="1.5" strokeLinecap="round">
        <path opacity=".46" d="M108 95h68m-36-9h55m175 19h62m-35-8h49M155 125h61m135-52h32" />
        <path d="M164 64q6-2 10 3 1-7 9-9m-2 17q4-1 7 2 1-5 6-6m179 14q6-1 10 3 2-6 9-8" />
      </g>
      <path
        fill="#488261"
        d="M18 190v-31h20v-15h23v24h14v-35h8v-11h19v30h18v-14h23v21h13v-22h25v-12h15v27h13v-38h23v75h92v-78h15v30h17v-21h33v42h15v-29h25v-14h12v40h15v-44h18v-9h10v59h13v-25h28v24h18v26Z"
      />
      <g fill="#174c3e" stroke="#e8bb62" strokeWidth="1.3" strokeLinejoin="round">
        <use href="#deccan-dome" x="127" y="116" />
        <use href="#deccan-dome" x="410" y="107" />
        <use href="#deccan-dome" transform="translate(358 134) scale(.7)" />
        <use href="#deccan-dome" transform="translate(184 129) scale(.75)" />
        {/* Charminar's pointed central arch and two tiers of arcades. */}
        <path fillRule="evenodd" d="M230 188V86h100v102Zm23 0v-28q0-21 27-32 27 11 27 32v28Z" />
        <path d="M232 91h96m-96 15h96m-96 15h96" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            transform={`translate(${241 + i * 11.5} 0)`}
            fill="#ffc855"
            stroke="none"
            d="M0 103v-6l4-3 4 3v6Zm0 15v-6l4-3 4 3v6Z"
          />
        ))}
        <use href="#minaret" x="232" y="26" />
        <use href="#minaret" x="328" y="26" />
      </g>
      <path
        fill="#0b352f"
        d="M0 201v-32h51v-18h26v22h22v-10h46v21h21v-18h32v11h32v11h98v-21h44v14h26v-14h30v-15h28v15h22v-10h36v10h46v34Z"
      />
      <path
        stroke="#ebbd57"
        strokeDasharray="3 9"
        strokeWidth="5"
        d="M60 160h12m35 13h30m39 2h20m184 13h25m32-24h16m31 5h27"
      />
    </g>
  );
}

function RoadTrip() {
  return (
    <svg className="rb-intro-scene" viewBox="0 0 560 240" focusable="false">
      <defs>
        <linearGradient id="sunset" x2="0" y2="1">
          <stop stopColor="#ffe595" />
          <stop offset="1" stopColor="#f78a26" />
        </linearGradient>
        <linearGradient id="bodywork" x2="0" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".65" stopColor="#fff9eb" />
          <stop offset="1" stopColor="#b1c5bd" />
        </linearGradient>
        <g id="minaret">
          <path d="M-8 156V48l3-6V23h10v19l3 6v108M-10 50h20v4h-20zm0 23h20v4h-20zm0 25h20v4h-20zM-8 20H8v4H-8ZM0 1v7" />
          <path fill="#ffcf65" d="M-7 20Q-9 13 0 8Q9 13 7 20Z" />
          <path d="M0 30v10m0 19v9m0 14v11m0 15v28" />
        </g>
        <g id="deccan-dome">
          <path d="M-26 67V27h52v40M-24 26Q-26 11 0 2Q26 11 24 26ZM0 3V-6m-29 37h58" />
          <path strokeWidth="5" d="M-15 44v10M0 44v10m15-10v10" />
        </g>
        <g id="alloy">
          <circle r="14" fill="#071f22" stroke="#092c26" strokeWidth="2" />
          <circle r="9" fill="#68817f" stroke="#f7f4df" strokeWidth="2" />
          <path stroke="#e9efe5" strokeWidth="2.5" d="M0-9V9M-8-4.5 8 4.5M-8 4.5 8-4.5" />
          <circle r="3" fill="#122d2a" />
        </g>
      </defs>
      <Skyline />
      <path stroke="#87ae85" d="M0 214h560" />
      <path
        className="rb-lane"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="28 20"
        d="M0 226h560"
      />
      <g className="rb-drive">
        <ellipse cx="280" cy="214" rx="89" ry="4" fill="#001e1a" opacity=".8" />
        <path
          stroke="#ffd775"
          strokeWidth="2"
          strokeLinecap="round"
          d="M166 186h27m-49 7h36m5 0h11m-26 7h24"
        />
        <path fill="#09232a" d="M202 179h150v26H202Z" />
        <path
          fill="url(#bodywork)"
          d="M201 201v-25l8-20-6-4 18-2h64q12 0 21 7l20 15 26 5q8 2 9 9l2 14-13 3h-1a17 17 0 0 0-34 0h-67a17 17 0 0 0-34 0Z"
        />
        <path
          fill="#123637"
          d="M211 169l5-14h31l3 16Zm41-14h26v17h-23Zm31 0q10 0 17 5l16 12h-33Z"
        />
        <path fill="#38635d" d="m220 156-5 12 15 1 13-13zm36 1 2 12 17-12zm30 0v12l11-9z" />
        <path fill="none" stroke="#91aaa1" d="M252 172v25m29-25v25m33-24v15m-65 7h64" />
        <path
          stroke="#142f32"
          strokeWidth="2.5"
          strokeLinecap="round"
          d="M221 149h65m-29 30h7m23 0h7m17-6 6-4m-67 34h62"
        />
        <path fill="#e74735" d="M201 175h15l-5 6h-10Z" />
        <path fill="#ffbe20" d="M343 180l16 2 1 5h-11Z" />
        <path fill="#fff4bc" opacity=".45" d="M359 182l60 13-59-8Z" />
        <g transform="translate(231 200)">
          <use className="rb-wheel" href="#alloy" />
        </g>
        <g transform="translate(332 200)">
          <use className="rb-wheel" href="#alloy" />
        </g>
      </g>
    </svg>
  );
}

// The root shell mounts once. The CSS exit still runs if hydration stalls.
export function BrandIntro() {
  return (
    <div className="rb-intro" aria-hidden="true">
      <div className="rb-intro-inner">
        <BrandIdentity />
        <RoadTrip />
      </div>
    </div>
  );
}
