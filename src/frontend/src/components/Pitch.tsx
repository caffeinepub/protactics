import React from "react";

interface PitchProps {
  children?: React.ReactNode;
  className?: string;
}

export const Pitch = React.forwardRef<HTMLDivElement, PitchProps>(
  ({ children, className = "" }, ref) => {
    // Viewbox: 680 x 1050 (scaled 68:105, portrait)
    const vw = 680;
    const vh = 1050;

    return (
      <div
        ref={ref}
        className={`relative w-full select-none ${className}`}
        style={{ aspectRatio: `${vw} / ${vh}` }}
      >
        {/* SVG Pitch Markings */}
        <svg
          viewBox={`0 0 ${vw} ${vh}`}
          xmlns="http://www.w3.org/2000/svg"
          className="absolute inset-0 w-full h-full"
          style={{ display: "block" }}
          role="img"
          aria-label="Football pitch"
        >
          {/* Pitch Background - alternating grass stripes */}
          <defs>
            <pattern
              id="grass-stripe"
              x="0"
              y="0"
              width="680"
              height="75"
              patternUnits="userSpaceOnUse"
            >
              <rect width="680" height="75" fill="oklch(0.38 0.13 148)" />
              <rect
                y="37.5"
                width="680"
                height="37.5"
                fill="oklch(0.35 0.12 148)"
              />
            </pattern>
            <filter id="pitch-shadow">
              <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.3" />
            </filter>
          </defs>

          {/* Grass base */}
          <rect width={vw} height={vh} fill="url(#grass-stripe)" rx="4" />

          {/* Outer border */}
          <rect
            x="30"
            y="30"
            width={vw - 60}
            height={vh - 60}
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="3"
          />

          {/* Halfway line */}
          <line
            x1="30"
            y1={vh / 2}
            x2={vw - 30}
            y2={vh / 2}
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
          />

          {/* Center circle */}
          <circle
            cx={vw / 2}
            cy={vh / 2}
            r="91"
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
          />

          {/* Center spot */}
          <circle cx={vw / 2} cy={vh / 2} r="5" fill="rgba(255,255,255,0.9)" />

          {/* Top penalty box (opponent's) — spans ~60% width, ~14% height from top */}
          <rect
            x="170"
            y="30"
            width="340"
            height="148"
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
          />

          {/* Bottom penalty box (our side) */}
          <rect
            x="170"
            y={vh - 178}
            width="340"
            height="148"
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
          />

          {/* Top goal area (6-yard box) */}
          <rect
            x="255"
            y="30"
            width="170"
            height="60"
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
          />

          {/* Bottom goal area */}
          <rect
            x="255"
            y={vh - 90}
            width="170"
            height="60"
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
          />

          {/* Top penalty spot */}
          <circle cx={vw / 2} cy="140" r="5" fill="rgba(255,255,255,0.9)" />

          {/* Bottom penalty spot */}
          <circle
            cx={vw / 2}
            cy={vh - 140}
            r="5"
            fill="rgba(255,255,255,0.9)"
          />

          {/* Top penalty arc */}
          <path
            d={`M ${vw / 2 - 75} 178 A 91 91 0 0 0 ${vw / 2 + 75} 178`}
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
          />

          {/* Bottom penalty arc */}
          <path
            d={`M ${vw / 2 - 75} ${vh - 178} A 91 91 0 0 1 ${vw / 2 + 75} ${vh - 178}`}
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
          />

          {/* Top goal */}
          <rect
            x="280"
            y="14"
            width="120"
            height="18"
            fill="none"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="2.5"
            rx="1"
          />

          {/* Bottom goal */}
          <rect
            x="280"
            y={vh - 32}
            width="120"
            height="18"
            fill="none"
            stroke="rgba(255,255,255,0.9)"
            strokeWidth="2.5"
            rx="1"
          />

          {/* Corner arcs */}
          {/* Top-left */}
          <path
            d="M 30 50 A 20 20 0 0 1 50 30"
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
          />
          {/* Top-right */}
          <path
            d={`M ${vw - 50} 30 A 20 20 0 0 1 ${vw - 30} 50`}
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
          />
          {/* Bottom-left */}
          <path
            d={`M 30 ${vh - 50} A 20 20 0 0 0 50 ${vh - 30}`}
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
          />
          {/* Bottom-right */}
          <path
            d={`M ${vw - 50} ${vh - 30} A 20 20 0 0 0 ${vw - 30} ${vh - 50}`}
            fill="none"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="2.5"
          />
        </svg>

        {/* Player nodes overlaid */}
        <div className="absolute inset-0">{children}</div>
      </div>
    );
  },
);

Pitch.displayName = "Pitch";
