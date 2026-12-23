export type MenuCategoryId =
  | "sourdough-pizza"
  | "burgers"
  | "garlic-bread"
  | "sandwiches"
  | "maggi"
  | "french-fries"
  | "beverages"
  | "desserts"
  | "mocktails";

export interface MenuPriceVariant {
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  variants: MenuPriceVariant[];
  isNew?: boolean;
  isJain?: boolean;
  isJainOption?: boolean;
  isVegetarian: true;
  note?: string;
}

export interface MenuCategory {
  id: MenuCategoryId;
  title: string;
  shortLabel: string;
  displayEyebrow?: string;
  subtitle?: string;
  dualSizeColumns?: [string, string];
  image?: {
    src: string;
    alt: string;
    caption: string;
    isGenerated?: boolean;
  };
  secondaryImage?: {
    src: string;
    alt: string;
  };
  footerCallout?: {
    label: string;
    href?: MenuCategoryId;
    badge?: string;
  };
  items: MenuItem[];
}

export interface StandaloneMenuFeature {
  id: string;
  name: string;
  price: number;
  categoryLabel: string;
}

/**
 * Authoritative menu data transcribed verbatim from `menu 1.1.pdf`.
 * Zero invented descriptions, items, or prices.
 */
export const STANDALONE_MENU_FEATURES: StandaloneMenuFeature[] = [
  {
    id: "paneer-popcorns",
    name: "Paneer Popcorns",
    price: 220,
    categoryLabel: "Snack",
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "sourdough-pizza",
    title: "Sourdough Pizza",
    shortLabel: "Pizza",
    displayEyebrow: "Our Special",
    subtitle: "We serve in Jain options as well",
    dualSizeColumns: ['8"', '12"'],
    image: {
      src: "/images/pizza-veggie-pull.webp",
      alt: "Wood-fired sourdough Veggie Paradise pizza with melted cheese pull at The Corner Pizzeria",
      caption: "Baked fresh to order",
    },
    secondaryImage: {
      src: "/images/pizza-paneer-real.webp",
      alt: "Freshly baked paneer sourdough pizza with peppers on a wooden board",
    },
    items: [
      {
        id: "pizza-margherita",
        name: "Margherita",
        variants: [
          { label: '8"', price: 220 },
          { label: '12"', price: 320 },
        ],
        isJainOption: true,
        isVegetarian: true,
      },
      {
        id: "pizza-veggie-paradise",
        name: "Veggie Paradise",
        variants: [
          { label: '8"', price: 280 },
          { label: '12"', price: 380 },
        ],
        isJainOption: true,
        isVegetarian: true,
      },
      {
        id: "pizza-paneer-tandoori",
        name: "Paneer Tandoori",
        variants: [
          { label: '8"', price: 280 },
          { label: '12"', price: 380 },
        ],
        isJainOption: true,
        isVegetarian: true,
      },
      {
        id: "pizza-pepe-paneer",
        name: "Pepe Paneer",
        variants: [
          { label: '8"', price: 280 },
          { label: '12"', price: 380 },
        ],
        isJainOption: true,
        isVegetarian: true,
      },
      {
        id: "pizza-onion-capsicum",
        name: "Onion Capsicum",
        variants: [
          { label: '8"', price: 260 },
          { label: '12"', price: 360 },
        ],
        isJainOption: true,
        isVegetarian: true,
      },
      {
        id: "pizza-cheese-corn",
        name: "Cheese Corn",
        variants: [
          { label: '8"', price: 260 },
          { label: '12"', price: 360 },
        ],
        isJainOption: true,
        isVegetarian: true,
      },
      {
        id: "pizza-mushroom-cheese",
        name: "Mushroom Cheese",
        variants: [
          { label: '8"', price: 270 },
          { label: '12"', price: 370 },
        ],
        isJainOption: true,
        isVegetarian: true,
      },
      {
        id: "pizza-pesto-delight",
        name: "Pesto Delight",
        variants: [
          { label: '8"', price: 340 },
          { label: '12"', price: 430 },
        ],
        isNew: true,
        isJainOption: true,
        isVegetarian: true,
      },
      {
        id: "pizza-5-cheese",
        name: "5 Cheese",
        variants: [
          { label: '8"', price: 300 },
          { label: '12"', price: 430 },
        ],
        isNew: true,
        isJainOption: true,
        isVegetarian: true,
      },
    ],
  },
  {
    id: "burgers",
    title: "Burgers",
    shortLabel: "Burgers",
    displayEyebrow: "All New",
    image: {
      src: "/images/burger-editorial.jpg",
      alt: "Editorial photograph of a crispy vegetarian paneer burger on a sesame bun",
      caption: "All new on the menu",
      isGenerated: true,
    },
    items: [
      {
        id: "burger-aloo-pattie",
        name: "Aloo Pattie",
        variants: [{ label: "Regular", price: 140 }],
        isNew: true,
        isVegetarian: true,
      },
      {
        id: "burger-vegetable",
        name: "Vegetable Burger",
        variants: [{ label: "Regular", price: 140 }],
        isNew: true,
        isVegetarian: true,
      },
      {
        id: "burger-paneer-cottage",
        name: "Paneer Cottage",
        variants: [{ label: "Regular", price: 160 }],
        isNew: true,
        isVegetarian: true,
      },
    ],
  },
  {
    id: "garlic-bread",
    title: "Garlic Bread",
    shortLabel: "Garlic Bread",
    image: {
      src: "/images/garlic-bread-cheese.webp",
      alt: "Warm golden cheese garlic bread topped with herbs on a ceramic platter",
      caption: "Warm from the oven",
    },
    secondaryImage: {
      src: "/images/garlic-bread-rustic.webp",
      alt: "Rustic herb and cheese garlic bread strips with dip",
    },
    items: [
      {
        id: "gb-plain",
        name: "Plain Garlic Bread",
        variants: [{ label: "Regular", price: 140 }],
        isVegetarian: true,
      },
      {
        id: "gb-stuffed",
        name: "Stuffed Garlic Bread",
        variants: [{ label: "Regular", price: 180 }],
        isVegetarian: true,
      },
      {
        id: "gb-cheese",
        name: "Cheese Garlic Bread",
        variants: [{ label: "Regular", price: 150 }],
        isVegetarian: true,
      },
      {
        id: "gb-rustic",
        name: "Rustic Garlic Bread",
        variants: [{ label: "Regular", price: 180 }],
        isNew: true,
        isVegetarian: true,
      },
      {
        id: "gb-mushroom-cheese",
        name: "Mushroom Cheese Garlic Bread",
        variants: [{ label: "Regular", price: 180 }],
        isNew: true,
        isVegetarian: true,
      },
      {
        id: "gb-corn-cheese",
        name: "Corn Cheese Garlic Bread",
        variants: [{ label: "Regular", price: 180 }],
        isNew: true,
        isVegetarian: true,
      },
    ],
  },
  {
    id: "sandwiches",
    title: "Sandwiches",
    shortLabel: "Sandwiches",
    subtitle: "We use fresh bread everyday",
    image: {
      src: "/images/sandwich-grilled.webp",
      alt: "Grilled vegetarian sandwich served with crisp chips and green chutney",
      caption: "Fresh bread everyday",
    },
    items: [
      {
        id: "sw-veg-grill",
        name: "Veg Grill",
        variants: [{ label: "Regular", price: 120 }],
        isVegetarian: true,
      },
      {
        id: "sw-veg-cheese-grill",
        name: "Veg Cheese Grill",
        variants: [{ label: "Regular", price: 150 }],
        isVegetarian: true,
      },
      {
        id: "sw-tandoori-paneer",
        name: "Tandoori Paneer",
        variants: [{ label: "Regular", price: 160 }],
        isVegetarian: true,
      },
      {
        id: "sw-cheese-chilli",
        name: "Cheese Chilli",
        variants: [{ label: "Regular", price: 150 }],
        isVegetarian: true,
      },
      {
        id: "sw-mushroom-cheese",
        name: "Mushroom & Cheese",
        variants: [{ label: "Regular", price: 160 }],
        isVegetarian: true,
      },
      {
        id: "sw-bombay",
        name: "Bombay Sandwich",
        variants: [{ label: "Regular", price: 160 }],
        isVegetarian: true,
      },
      {
        id: "sw-saute-mushroom-pesto",
        name: "Sauté Mushroom & Pesto",
        variants: [{ label: "Regular", price: 160 }],
        isNew: true,
        isVegetarian: true,
      },
    ],
  },
  {
    id: "maggi",
    title: "Maggi",
    shortLabel: "Maggi",
    subtitle: "A true delicious taste",
    image: {
      src: "/images/maggi-garlic-tadka.webp",
      alt: "Garlic tadka Maggi noodles garnished with roasted garlic and herbs",
      caption: "A true delicious taste",
    },
    secondaryImage: {
      src: "/images/maggi-corn-cheese.webp",
      alt: "Corn cheese Maggi noodles served in a ceramic bowl",
    },
    items: [
      {
        id: "maggi-veg",
        name: "Vegetable Maggi",
        variants: [{ label: "Regular", price: 90 }],
        isVegetarian: true,
      },
      {
        id: "maggi-veg-cheese",
        name: "Vegetable Cheese Maggi",
        variants: [{ label: "Regular", price: 120 }],
        isVegetarian: true,
      },
      {
        id: "maggi-corn-cheese",
        name: "Corn Cheese Maggi",
        variants: [{ label: "Regular", price: 130 }],
        isVegetarian: true,
      },
      {
        id: "maggi-garlic-tadka",
        name: "Garlic Tadka Maggi",
        variants: [{ label: "Regular", price: 120 }],
        isVegetarian: true,
      },
      {
        id: "maggi-plain",
        name: "Plain Maggi",
        variants: [{ label: "Regular", price: 70 }],
        isVegetarian: true,
      },
      {
        id: "maggi-plain-cheese",
        name: "Plain Cheese Maggi",
        variants: [{ label: "Regular", price: 90 }],
        isNew: true,
        isVegetarian: true,
      },
      {
        id: "maggi-jain",
        name: "Jain Maggi",
        variants: [{ label: "Regular", price: 90 }],
        isNew: true,
        isJain: true,
        isVegetarian: true,
      },
    ],
  },
  {
    id: "french-fries",
    title: "French Fries",
    shortLabel: "Fries",
    image: {
      src: "/images/fries-peri-peri.webp",
      alt: "Crispy peri peri French fries with ketchup and dip",
      caption: "Hot & crisp",
    },
    items: [
      {
        id: "fries-plain",
        name: "Plain Fries",
        variants: [{ label: "Regular", price: 80 }],
        isVegetarian: true,
      },
      {
        id: "fries-cheesy",
        name: "Cheesy Fries",
        variants: [{ label: "Regular", price: 120 }],
        isVegetarian: true,
      },
      {
        id: "fries-periperi-cheesy",
        name: "PeriPeri Cheesy Fries",
        variants: [{ label: "Regular", price: 150 }],
        isVegetarian: true,
      },
      {
        id: "fries-periperi",
        name: "PeriPeri Fries",
        variants: [{ label: "Regular", price: 120 }],
        isVegetarian: true,
      },
    ],
  },
  {
    id: "beverages",
    title: "Beverages",
    shortLabel: "Beverages",
    image: {
      src: "/images/cold-coffee.webp",
      alt: "Chilled mocha cold coffee with thick foam in a tall glass",
      caption: "Chilled pours",
    },
    secondaryImage: {
      src: "/images/iced-tea.webp",
      alt: "Refreshing iced tea with lemon slices and fresh mint leaves",
    },
    footerCallout: {
      label: "Check out our new mocktails option",
      href: "mocktails",
      badge: "NEW",
    },
    items: [
      {
        id: "bev-diet-coke",
        name: "Diet Coke (Can)",
        variants: [{ label: "Can", price: 60 }],
        isVegetarian: true,
      },
      {
        id: "bev-coke",
        name: "Regular Coke (Can)",
        variants: [{ label: "Can", price: 60 }],
        isVegetarian: true,
      },
      {
        id: "bev-thums-up",
        name: "Thums Up (Can)",
        variants: [{ label: "Can", price: 60 }],
        isVegetarian: true,
      },
      {
        id: "bev-red-bull",
        name: "Red Bull (Can)",
        variants: [{ label: "Can", price: 130 }],
        isVegetarian: true,
      },
      {
        id: "bev-cold-coffee",
        name: "Cold Coffee",
        variants: [{ label: "Glass", price: 130 }],
        isVegetarian: true,
      },
      {
        id: "bev-iced-tea",
        name: "Iced Tea",
        variants: [{ label: "Glass", price: 90 }],
        isVegetarian: true,
      },
      {
        id: "bev-peach-ice-tea",
        name: "Peach Ice Tea",
        variants: [{ label: "Glass", price: 110 }],
        isVegetarian: true,
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    shortLabel: "Desserts",
    image: {
      src: "/images/biscoff-brownie-studio.webp",
      alt: "Biscoff brownie topped with caramelised biscuit and spread on a speckled plate",
      caption: "Sweet finish",
    },
    secondaryImage: {
      src: "/images/brownie-icecream-real.webp",
      alt: "Warm chocolate brownie with vanilla ice cream scoop and chocolate drizzle",
    },
    items: [
      {
        id: "des-biscoff-brownie",
        name: "Biscoff Brownie",
        variants: [{ label: "Serving", price: 130 }],
        isVegetarian: true,
      },
      {
        id: "des-brownie-ice-cream",
        name: "Brownie with Ice Cream",
        variants: [{ label: "Serving", price: 160 }],
        isNew: true,
        isVegetarian: true,
      },
      {
        id: "des-tiramisu",
        name: "Tiramisu",
        variants: [{ label: "Serving", price: 140 }],
        isVegetarian: true,
      },
      {
        id: "des-cheese-cake",
        name: "Cheese Cake",
        variants: [{ label: "Serving", price: 150 }],
        isVegetarian: true,
      },
      {
        id: "des-nutella-cheese-cake",
        name: "Nutella Cheese Cake",
        variants: [{ label: "Serving", price: 180 }],
        isNew: true,
        isVegetarian: true,
      },
    ],
  },
  {
    id: "mocktails",
    title: "Mocktails",
    shortLabel: "Mocktails",
    displayEyebrow: "House Pours",
    image: {
      src: "/images/mocktail-editorial.jpg",
      alt: "Vibrant Jamun Kalakhatta and Rose Lychee craft mocktails on a sunlit stone table",
      caption: "All mocktails ₹130",
      isGenerated: true,
    },
    items: [
      {
        id: "mk-jamun-kalakhatta",
        name: "Jamun Kalakhatta",
        variants: [{ label: "Glass", price: 130 }],
        isVegetarian: true,
      },
      {
        id: "mk-rose-lychee",
        name: "Rose Lychee",
        variants: [{ label: "Glass", price: 130 }],
        isVegetarian: true,
      },
      {
        id: "mk-guava-chilli",
        name: "Guava Chilli",
        variants: [{ label: "Glass", price: 130 }],
        isVegetarian: true,
      },
      {
        id: "mk-watermelon-zen",
        name: "Watermelon Zen",
        variants: [{ label: "Glass", price: 130 }],
        isVegetarian: true,
      },
      {
        id: "mk-tropical-rush",
        name: "Tropical Rush",
        variants: [{ label: "Glass", price: 130 }],
        isVegetarian: true,
      },
      {
        id: "mk-blueberry-magic",
        name: "Blueberry Magic",
        variants: [{ label: "Glass", price: 130 }],
        isVegetarian: true,
      },
    ],
  },
];

export const TOTAL_MENU_ITEMS =
  MENU_CATEGORIES.reduce((acc, cat) => acc + cat.items.length, 0) +
  STANDALONE_MENU_FEATURES.length;
