interface CornerLogoProps {
  variant?: "cream" | "terracotta" | "badge";
  className?: string;
}

/**
 * Hand-crafted vector mark echoing the circular retro "THE CORNER"
 * badge from menu 1.1.pdf and the illuminated storefront sign.
 */
export function CornerLogo({
  variant = "badge",
  className = "w-12 h-12",
}: CornerLogoProps) {
  const fillBg =
    variant === "badge"
      ? "#f5e6d3"
      : variant === "cream"
      ? "transparent"
      : "transparent";
  const fg =
    variant === "cream"
      ? "#f5e6d3"
      : variant === "terracotta"
      ? "#a93215"
      : "#a93215";
  const ring =
    variant === "badge"
      ? "#a93215"
      : variant === "cream"
      ? "rgba(245,230,211,0.55)"
      : "rgba(169,50,21,0.4)";

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      role="img"
      aria-label="The Corner Sourdough Pizzeria logo"
    >
      <circle cx="60" cy="60" r="57" fill={fillBg} stroke={ring} strokeWidth="2.5" />
      <circle
        cx="60"
        cy="60"
        r="50"
        fill="none"
        stroke={ring}
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <defs>
        <path
          id="corner-top-arc"
          d="M 22,56 A 38,38 0 0,1 98,56"
        />
        <path
          id="corner-bot-arc"
          d="M 18,64 A 42,42 0 0,0 102,64"
        />
      </defs>
      {/* Bold stacked retro display lettering inspired by the storefront sign */}
      <text
        x="60"
        y="46"
        textAnchor="middle"
        fill={fg}
        style={{
          fontFamily: "var(--font-display), Impact, sans-serif",
          fontSize: "27px",
          letterSpacing: "0.03em",
        }}
      >
        THE
      </text>
      <text
        x="60"
        y="76"
        textAnchor="middle"
        fill={fg}
        transform="scale(0.84 1.15) translate(11.4 -9)"
        style={{
          fontFamily: "var(--font-display), Impact, sans-serif",
          fontSize: "30px",
          letterSpacing: "0.01em",
        }}
      >
        CORNER
      </text>
      <text
        x="60"
        y="99"
        textAnchor="middle"
        fill={fg}
        opacity="0.88"
        style={{
          fontFamily: "var(--font-subdisplay), sans-serif",
          fontSize: "8.2px",
          fontWeight: 700,
          letterSpacing: "0.18em",
        }}
      >
        SOURDOUGH
      </text>
    </svg>
  );
}
