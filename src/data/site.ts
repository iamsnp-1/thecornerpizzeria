export const SITE_CONFIG = {
  name: "The Corner Pizzeria",
  shortName: "The Corner",
  badgeSubtitle: "Sourdough Pizzeria",
  tagline: "Hand-stretched sourdough pizzas, baked fresh in a wood-fired oven.",
  eyebrow: "Wood-Fired Sourdough • Dhule",
  currencySymbol: "₹",
  address: {
    street: "Plot 16, Choriya Nagar",
    city: "Dhule",
    state: "Maharashtra",
    country: "India",
    // Set when confirmed by the owner
    postalCode: "",
    landmark: "",
    fullDisplay: "Plot 16, Choriya Nagar, Dhule, Maharashtra",
  },
  contact: {
    // Keep empty until verified by the owner so we never publish a fake number
    phoneDisplay: "",
    phoneHref: "",
    whatsappNumber: "",
    email: "",
  },
  hours: {
    // Keep empty until verified by the owner
    summary: "",
    note: "Call or check Google Maps for today's opening hours.",
  },
  links: {
    instagram: "https://www.instagram.com/thecornerpizzeria/",
    instagramHandle: "@thecornerpizzeria",
    googleShare: "https://share.google/QKmX0XkppzUp9QobT",
    googleMapsEmbed:
      "https://maps.google.com/maps?q=The%20Corner%20Pizzeria%2C%20Plot%2016%2C%20Choriya%20Nagar%2C%20Dhule&t=&z=16&ie=UTF8&iwloc=&output=embed",
    menuPdf: "/menu.pdf",
  },
  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://thecornerpizzeria.in",
    title: "The Corner Pizzeria, Dhule — Wood-Fired Sourdough Pizza & Full Menu",
    description:
      "Explore the full menu of The Corner Pizzeria in Choriya Nagar, Dhule: wood-fired 8\" and 12\" sourdough pizzas (Jain options available), burgers, garlic bread, sandwiches, Maggi, fries, mocktails, and desserts.",
  },
} as const;
