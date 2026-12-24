"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { ArrowDown } from "lucide-react";
import {
  PIZZA_STORY_SECTIONS,
  type PizzaStorySection,
} from "@/data/pizzaStory";

interface PizzaTextOverlaysProps {
  progress: MotionValue<number>;
}

const DESKTOP_POSITION_CLASSES: Record<
  PizzaStorySection["desktopPosition"],
  string
> = {
  "top-left":
    "md:top-[15%] md:bottom-auto md:left-10 lg:left-14 md:right-auto md:items-start md:text-left",
  "bottom-left":
    "md:top-auto md:bottom-[11%] md:left-10 lg:left-14 md:right-auto md:items-start md:text-left",
  "top-right":
    "md:top-[15%] md:bottom-auto md:left-auto md:right-10 lg:right-14 md:items-end md:text-right",
  "bottom-center-left":
    "md:top-auto md:bottom-[13%] md:left-10 lg:left-14 md:right-auto md:items-start md:text-left md:max-w-[20rem] lg:max-w-[24rem]",
};

const MOBILE_POSITION_CLASSES: Record<
  PizzaStorySection["mobilePosition"],
  string
> = {
  top: "top-[12.5%] bottom-auto inset-x-5 items-center text-center",
  bottom: "bottom-[11%] top-auto inset-x-5 items-center text-center",
};

interface StoryBeatProps {
  section: PizzaStorySection;
  progress: MotionValue<number>;
  isFirst: boolean;
  isLast: boolean;
}

function StoryBeat({ section, progress, isFirst, isLast }: StoryBeatProps) {
  const [start, peakIn, peakOut, end] = section.range;

  const opacity = useTransform(
    progress,
    isFirst
      ? [start, peakIn, peakOut, end]
      : isLast
      ? [start, peakIn, peakOut, 1]
      : [start, peakIn, peakOut, end],
    isFirst ? [1, 1, 1, 0] : isLast ? [0, 1, 1, 1] : [0, 1, 1, 0]
  );

  const y = useTransform(
    progress,
    isFirst ? [start, peakOut, end] : [start, peakIn, peakOut, end],
    isFirst ? [0, 0, -28] : [30, 0, 0, -24]
  );

  const pointerEvents = useTransform(progress, (v) =>
    v >= start && v <= (isLast ? 1 : end) ? "auto" : "none"
  );

  const alignClass = `${MOBILE_POSITION_CLASSES[section.mobilePosition]} ${
    DESKTOP_POSITION_CLASSES[section.desktopPosition]
  }`;

  return (
    <motion.div
      style={{ opacity, y, pointerEvents }}
      className={`absolute z-20 flex flex-col ${
        isLast ? "mx-auto md:mx-0 max-w-[19rem] sm:max-w-md" : "mx-auto md:mx-0 max-w-md lg:max-w-lg"
      } ${alignClass}`}
    >
      <span className="inline-flex items-center gap-2 font-subdisplay text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#f7d5b0] font-semibold mb-2.5 drop-shadow-[0_2px_10px_rgba(36,20,14,0.65)]">
        <span
          className="w-1.5 h-1.5 rounded-full bg-[#f7d5b0]"
          aria-hidden="true"
        />
        {section.eyebrow}
      </span>

      <h2
        className={`font-display uppercase leading-[0.94] tracking-[0.015em] text-[#f5e6d3] drop-shadow-[0_6px_26px_rgba(36,20,14,0.62)] ${
          isFirst
            ? "text-[clamp(2.35rem,7.2vw,4.9rem)]"
            : isLast
            ? "text-[clamp(2.1rem,5.4vw,3.75rem)]"
            : "text-[clamp(2.2rem,6.6vw,4.5rem)]"
        }`}
      >
        {section.headline}
      </h2>

      {section.showScrollCta && (
        <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-3">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 bg-[#f5e6d3] text-[#a93215] px-5 py-2.5 font-subdisplay text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#faf2e8] transition-colors shadow-[0_10px_28px_rgba(36,20,14,0.3)]"
          >
            <span>Explore Full Menu</span>
            <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}

      {section.showMenuCta && (
        <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-3">
          <a
            href="#menu"
            className="inline-flex items-center gap-2 bg-[#f5e6d3] text-[#a93215] px-6 py-3 font-subdisplay text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#faf2e8] transition-colors shadow-[0_10px_28px_rgba(36,20,14,0.32)]"
          >
            <span>Browse Full Menu</span>
            <ArrowDown className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </motion.div>
  );
}

export function PizzaTextOverlays({ progress }: PizzaTextOverlaysProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-20"
      aria-label="Sourdough pizza story highlights"
    >
      {PIZZA_STORY_SECTIONS.map((section, idx) => (
        <StoryBeat
          key={section.id}
          section={section}
          progress={progress}
          isFirst={idx === 0}
          isLast={idx === PIZZA_STORY_SECTIONS.length - 1}
        />
      ))}
    </div>
  );
}
