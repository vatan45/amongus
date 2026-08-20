import React from "react";

export type CrewmateColor =
  | "red"
  | "blue"
  | "green"
  | "yellow"
  | "orange"
  | "pink"
  | "purple"
  | "cyan"
  | "white"
  | "black";

const COLOR_MAP: Record<CrewmateColor, { body: string; visor: string; shadow: string }> = {
  red:    { body: "#C51111", visor: "#1A2E57", shadow: "#8B0A0A" },
  blue:   { body: "#132ED1", visor: "#9DCFEF", shadow: "#0D1F8E" },
  green:  { body: "#117F2D", visor: "#1A2E57", shadow: "#0C5A1F" },
  yellow: { body: "#F5F557", visor: "#1A2E57", shadow: "#C7C745" },
  orange: { body: "#ED5F21", visor: "#1A2E57", shadow: "#B84818" },
  pink:   { body: "#ED53B9", visor: "#1A2E57", shadow: "#C23E96" },
  purple: { body: "#6B2FBB", visor: "#9DCFEF", shadow: "#4E2289" },
  cyan:   { body: "#39FEDC", visor: "#1A2E57", shadow: "#2BCBB0" },
  white:  { body: "#D6E0F0", visor: "#1A2E57", shadow: "#A8B5C8" },
  black:  { body: "#3F474E", visor: "#9DCFEF", shadow: "#2C3237" },
};

interface CrewmateProps {
  color?: CrewmateColor;
  size?: number;
  className?: string;
}

/**
 * A flat SVG bean-shaped Among Us crewmate silhouette.
 * Takes a color prop from the crewmate palette and an optional size.
 */
export default function Crewmate({
  color = "red",
  size = 120,
  className = "",
}: CrewmateProps) {
  const palette = COLOR_MAP[color];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={`${color} crewmate`}
      role="img"
    >
      {/* Backpack */}
      <rect
        x="18"
        y="80"
        width="32"
        height="70"
        rx="14"
        fill={palette.shadow}
      />

      {/* Body – bean shape */}
      <path
        d="M60 30
           C60 12, 150 12, 150 30
           L155 150
           C155 180, 140 200, 125 200
           L120 200
           L120 230
           C120 238, 108 238, 108 230
           L108 200
           L92 200
           L92 230
           C92 238, 80 238, 80 230
           L80 200
           L75 200
           C60 200, 45 180, 45 150
           Z"
        fill={palette.body}
      />

      {/* Body shadow (bottom half) for depth */}
      <path
        d="M45 150
           C45 180, 60 200, 75 200
           L80 200 L80 230 C80 238, 92 238, 92 230
           L92 200 L108 200
           L108 230 C108 238, 120 238, 120 230
           L120 200 L125 200
           C140 200, 155 180, 155 150
           L155 160
           C155 185, 140 210, 125 210
           L120 210 L120 230 C120 238, 108 238, 108 230
           L108 210 L92 210
           L92 230 C92 238, 80 238, 80 230
           L80 210 L75 210
           C60 210, 45 185, 45 160
           Z"
        fill={palette.shadow}
        opacity="0.35"
      />

      {/* Visor */}
      <path
        d="M88 52
           C88 40, 158 40, 158 58
           L156 92
           C156 108, 88 108, 88 92
           Z"
        fill={palette.visor}
      />

      {/* Visor shine */}
      <ellipse
        cx="138"
        cy="62"
        rx="10"
        ry="8"
        fill="rgba(255,255,255,0.25)"
      />
    </svg>
  );
}
