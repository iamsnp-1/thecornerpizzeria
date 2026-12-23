interface NewBurstBadgeProps {
  label?: string;
  tone?: "red" | "cream";
  size?: "sm" | "md";
}

/**
 * Hand-stamped starburst "NEW" mark echoing the badges on menu 1.1.pdf.
 */
export function NewBurstBadge({
  label = "NEW",
  tone = "red",
  size = "sm",
}: NewBurstBadgeProps) {
  const fill = tone === "red" ? "#c22719" : "#f5e6d3";
  const textColor = tone === "red" ? "#fff6eb" : "#a93215";
  const dims = size === "sm" ? "w-9 h-9" : "w-11 h-11";
  const textSize = size === "sm" ? "text-[9px]" : "text-[10.5px]";

  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 align-middle -rotate-6 ${dims}`}
      title={label}
    >
      <svg
        viewBox="0 0 48 48"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <path
          fill={fill}
          d="M24 1.5l4.4 5.2 6.7-1.6 1.7 6.6 6.6 1.9-1.5 6.7 5.1 4.5-5.1 4.5 1.5 6.7-6.6 1.9-1.7 6.6-6.7-1.6-4.4 5.2-4.4-5.2-6.7 1.6-1.7-6.6-6.6-1.9 1.5-6.7L1 24.8l5.1-4.5-1.5-6.7 6.6-1.9 1.7-6.6 6.7 1.6z"
        />
      </svg>
      <span
        className={`relative z-10 font-subdisplay font-bold tracking-[0.06em] uppercase leading-none ${textSize}`}
        style={{ color: textColor }}
      >
        {label}
      </span>
    </span>
  );
}
