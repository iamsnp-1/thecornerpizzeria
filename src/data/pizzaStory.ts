export interface PizzaStorySection {
  id: string;
  headline: string;
  eyebrow: string;
  /** Scroll progress window [fadeInStart, peakStart, peakEnd, fadeOutEnd] */
  range: [number, number, number, number];
  /** Desktop editorial anchor — intentionally kept away from the centered pizza */
  desktopPosition:
  | "top-left"
  | "bottom-left"
  | "top-right"
  | "bottom-center-left";
  /** Mobile vertical anchor — clears the centered pizza completely */
  mobilePosition: "top" | "bottom";
  showScrollCta?: boolean;
  showMenuCta?: boolean;
}

export const PIZZA_FRAMES_COUNT = 93;

export function getPizzaFramePath(index: number): string {
  const clamped = Math.max(0, Math.min(PIZZA_FRAMES_COUNT - 1, index));
  const padded = String(clamped + 1).padStart(3, "0");
  return `/frames/ezgif-frame-${padded}.jpg`;
}

/**
 * Exact copy requested for the scrollytelling sourdough pizza sequence.
 */
export const PIZZA_STORY_COPY = {
  section1: "Our Special Sourdough Pizza.",
  section2: "Fresh bread, every day.",
  section3: "All new: 5 Cheese.",
  section4: "We serve Jain options as well.",
} as const;

export const PIZZA_STORY_SECTIONS: PizzaStorySection[] = [
  {
    id: "story-1",
    eyebrow: "The Corner Pizzeria • Dhule",
    headline: PIZZA_STORY_COPY.section1,
    range: [0.0, 0.04, 0.14, 0.22],
    desktopPosition: "top-left",
    mobilePosition: "top",
    showScrollCta: true,
  },
  {
    id: "story-2",
    eyebrow: "Hand-Stretched Daily",
    headline: PIZZA_STORY_COPY.section2,
    range: [0.23, 0.3, 0.4, 0.47],
    desktopPosition: "bottom-left",
    mobilePosition: "bottom",
  },
  {
    id: "story-3",
    eyebrow: "8″ & 12″ Wood-Fired",
    headline: PIZZA_STORY_COPY.section3,
    range: [0.48, 0.55, 0.65, 0.72],
    desktopPosition: "top-right",
    mobilePosition: "top",
  },
  {
    id: "story-4",
    eyebrow: "100% Vegetarian",
    headline: PIZZA_STORY_COPY.section4,
    range: [0.73, 0.8, 0.9, 0.99],
    desktopPosition: "bottom-center-left",
    mobilePosition: "bottom",
    showMenuCta: true,
  },
];
