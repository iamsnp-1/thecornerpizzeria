# The Corner Pizzeria — Website

Editorial, menu-focused website for **The Corner Pizzeria** (Plot 16, Choriya Nagar, Dhule), built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**.

## Key Features
- **Full authoritative menu (`src/data/menu.ts`):** All 9 categories + Paneer Popcorns (`₹220`), transcribed directly from `menu 1.1.pdf` with exact `8"` / `12"` pizza pricing, `NEW` badges, Jain options, and zero invented descriptions.
- **Sticky category navigation & instant search:** Scroll-spy tabs, `All / New Picks / Jain Friendly` filters, `8" / 12"` quick-highlight toggle, and downloadable PDF menu (`/menu.pdf`).
- **Table Order List drawer:** Lets diners shortlist items and copy the list as a reference to tell their waiter (no online checkout or fake ordering).
- **Editorial showcases & real photo gallery:** Combines authentic wood-fired oven and patio photography from the café with cohesive studio shots, complete with a keyboard-accessible lightbox.
- **Compliant Google Reviews (`src/app/api/reviews/route.ts`):** Never fabricates ratings or reviews. Links directly to Google Reviews and automatically upgrades to live reviews when `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` are configured in `.env.local`.

## Local Development
```bash
npm install
npm run dev
```

## Updating Restaurant Info
Edit `src/data/site.ts` to fill in the owner's verified phone number, WhatsApp number, email, landmark, PIN code, and opening hours.
