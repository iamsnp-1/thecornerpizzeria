import type { Metadata, Viewport } from "next";
import { Anton, DM_Sans, Oswald } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/data/site";
import { MENU_CATEGORIES, STANDALONE_MENU_FEATURES } from "@/data/menu";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#a93215",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.seo.siteUrl),
  title: SITE_CONFIG.seo.title,
  description: SITE_CONFIG.seo.description,
  keywords: [
    "The Corner Pizzeria",
    "The Corner Pizzeria Dhule",
    "sourdough pizza Dhule",
    "wood fired pizza Dhule",
    "Choriya Nagar cafe",
    "Jain pizza Dhule",
    "best pizza in Dhule",
  ],
  openGraph: {
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    type: "website",
    locale: "en_IN",
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/images/pizza-veggie-pull.webp",
        width: 1200,
        height: 900,
        alt: "Wood-fired sourdough pizza at The Corner Pizzeria, Dhule",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.title,
    description: SITE_CONFIG.seo.description,
    images: ["/images/pizza-veggie-pull.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

function buildRestaurantJsonLd() {
  const menuSections = MENU_CATEGORIES.map((category) => ({
    "@type": "MenuSection",
    name: category.title,
    hasMenuItem: category.items.map((item) => ({
      "@type": "MenuItem",
      name: item.name,
      suitableForDiet: "https://schema.org/VegetarianDiet",
      offers: item.variants.map((variant) => ({
        "@type": "Offer",
        name:
          item.variants.length > 1
            ? `${item.name} (${variant.label})`
            : item.name,
        price: variant.price,
        priceCurrency: "INR",
      })),
    })),
  }));

  if (STANDALONE_MENU_FEATURES.length > 0) {
    menuSections.push({
      "@type": "MenuSection",
      name: "Snacks",
      hasMenuItem: STANDALONE_MENU_FEATURES.map((feat) => ({
        "@type": "MenuItem",
        name: feat.name,
        suitableForDiet: "https://schema.org/VegetarianDiet",
        offers: [
          {
            "@type": "Offer",
            name: feat.name,
            price: feat.price,
            priceCurrency: "INR",
          },
        ],
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: SITE_CONFIG.name,
    servesCuisine: ["Italian", "Sourdough Pizza", "Cafe"],
    priceRange: "₹₹",
    url: SITE_CONFIG.seo.siteUrl,
    image: `${SITE_CONFIG.seo.siteUrl}/images/pizza-veggie-pull.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.street,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      addressCountry: "IN",
    },
    sameAs: [SITE_CONFIG.links.instagram, SITE_CONFIG.links.googleShare],
    hasMenu: {
      "@type": "Menu",
      name: `${SITE_CONFIG.name} Menu`,
      hasMenuSection: menuSections,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildRestaurantJsonLd();

  return (
    <html
      lang="en-IN"
      className={`${anton.variable} ${oswald.variable} ${dmSans.variable}`}
    >
      <body>
        <a
          href="#menu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[#f5e6d3] focus:text-[#a93215] focus:px-4 focus:py-2 focus:font-semibold"
        >
          Skip to menu
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
