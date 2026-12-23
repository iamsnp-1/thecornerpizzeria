interface OrganicDividerProps {
  topColor: string;
  bottomColor: string;
  variant?: "wave-a" | "wave-b" | "scallop";
  className?: string;
}

/**
 * Hand-drawn organic wavy SVG transitions inspired by the curved
 * terracotta/cream edge on menu 1.1.pdf.
 */
export function OrganicDivider({
  topColor,
  bottomColor,
  variant = "wave-a",
  className = "h-12 md:h-20",
}: OrganicDividerProps) {
  const path =
    variant === "wave-a"
      ? "M0,64 C180,10 360,110 560,62 C780,12 960,105 1180,58 C1300,34 1380,44 1440,56 L1440,120 L0,120 Z"
      : variant === "wave-b"
      ? "M0,38 C210,102 420,8 650,58 C880,106 1120,16 1440,68 L1440,120 L0,120 Z"
      : "M0,58 C120,24 240,92 360,54 C480,18 600,90 720,56 C840,22 960,92 1080,54 C1200,18 1320,88 1440,48 L1440,120 L0,120 Z";

  return (
    <div
      className={`relative w-full overflow-hidden leading-none -my-[1px] select-none pointer-events-none ${className}`}
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="relative z-10 block w-full h-full"
      >
        <path d={path} fill={bottomColor} />
      </svg>
    </div>
  );
}
