export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  group: "space" | "food";
  aspect: "wide" | "tall" | "square";
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-oven",
    src: "/images/wood-fired-oven.webp",
    alt: "Brick dome wood-fired pizza oven glowing inside The Corner Pizzeria open kitchen",
    caption: "The brick dome oven — live wood fire every evening",
    group: "space",
    aspect: "square",
    objectPosition: "center center",
  },
  {
    id: "gal-patio-evening",
    src: "/images/patio-evening.webp",
    alt: "Evening view of The Corner Pizzeria outdoor bamboo patio lit by warm string lights",
    caption: "Open-air garden seating under warm bulbs",
    group: "space",
    aspect: "tall",
    objectPosition: "center center",
  },
  {
    id: "gal-sign",
    src: "/images/corner-sign.webp",
    alt: "Illuminated circular sign reading The Corner Sourdough Pizzeria at dusk",
    caption: "Look for the glowing corner sign",
    group: "space",
    aspect: "tall",
    objectPosition: "center center",
  },
  {
    id: "gal-table-spread",
    src: "/images/table-spread-real.webp",
    alt: "Friends sharing two sourdough pizzas and cheesy garlic bread at The Corner Pizzeria",
    caption: "Two pies, garlic bread, and good company",
    group: "food",
    aspect: "square",
    objectPosition: "center center",
  },
  {
    id: "gal-pizzas-duo",
    src: "/images/pizzas-duo-real.webp",
    alt: "Two blistered sourdough pizzas on wooden boards next to iced cola",
    caption: "Blistered crust straight from the fire",
    group: "food",
    aspect: "wide",
    objectPosition: "center center",
  },
  {
    id: "gal-margherita",
    src: "/images/pizza-margherita-real.webp",
    alt: "Freshly baked sourdough Margherita pizza on a wooden board",
    caption: "Classic sourdough Margherita",
    group: "food",
    aspect: "square",
    objectPosition: "center center",
  },
  {
    id: "gal-patio-diners",
    src: "/images/patio-diners.webp",
    alt: "Guests enjoying dinner under string lights and palm trees at The Corner Pizzeria",
    caption: "Weekend evenings on the patio",
    group: "space",
    aspect: "tall",
    objectPosition: "center 40%",
  },
  {
    id: "gal-brownie-real",
    src: "/images/biscoff-brownie-real.webp",
    alt: "Plated Biscoff brownie drizzled with chocolate sauce",
    caption: "Biscoff brownie straight from our kitchen",
    group: "food",
    aspect: "square",
    objectPosition: "center center",
  },
  {
    id: "gal-woven-lamps",
    src: "/images/woven-lamps.webp",
    alt: "Woven bamboo pendant lamps hanging under the thatched roof at night",
    caption: "Woven lanterns & night breeze",
    group: "space",
    aspect: "tall",
    objectPosition: "center center",
  },
  {
    id: "gal-paneer-board",
    src: "/images/pizza-paneer-board.webp",
    alt: "Paneer and capsicum sourdough pizza resting on a dark wooden peel",
    caption: "Golden edges on the wooden peel",
    group: "food",
    aspect: "square",
    objectPosition: "center center",
  },
  {
    id: "gal-garden-table",
    src: "/images/garden-table.webp",
    alt: "Outdoor marble table seating beside lush palm foliage and warm light arch",
    caption: "Quiet corner table beside the greens",
    group: "space",
    aspect: "square",
    objectPosition: "center center",
  },
  {
    id: "gal-palms-night",
    src: "/images/patio-palms-night.webp",
    alt: "Fairy lights draped across palm trees next to the bamboo roof",
    caption: "Dhule nights at The Corner",
    group: "space",
    aspect: "tall",
    objectPosition: "center center",
  },
];
