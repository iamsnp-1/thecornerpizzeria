# Above The Corner Pizzeria – Website PRD

## Executive Summary  
Above The Corner Pizzeria (a sourdough pizza café) needs a modern, mobile-friendly website to showcase its menu and customer reviews, strengthen local SEO, and convey its warm, artisanal brand. The site will feature the full menu (sourdough pizzas, burgers, sandwiches, etc.), customer review aggregation, contact info, and compelling imagery. The goal is to create an intuitive site with a cohesive design system (warm terracotta/cream palette, bold retro typography, organic shapes) that matches the uploaded menu’s style. The site will use official embeds/APIs for reviews and social media (per policy) and will be optimized for performance, accessibility, and local search.  

## Goals and Non-Goals  
- **Goals:** Provide a complete digital menu and ordering platform for Above The Corner Pizzeria; highlight customer reviews and ratings (via Google Maps); reinforce brand identity (fresh sourdough pizzas, fresh ingredients, welcoming atmosphere); ensure mobile responsiveness and accessibility; optimize for local SEO (including Google Maps and Business Profile integration); integrate social media (Instagram) content legally (embeds or owner-provided).  
- **Non-Goals:** This phase is *not* an e-commerce site for payments or third-party ordering (no direct checkout); not a full customer database or loyalty system; not a marketing blog or promotional site beyond menu/reviews; not a replica of any competitor. (Instead, focus on core menu-display and review features.)

## Audiences & Personas  
- **Local Young Professionals:** e.g. “Ajay, 28, software developer in Pimpri.” Enjoys quick casual dining and authentic flavors. Values online convenience (mobile menu, online ordering links), and checks reviews before visiting.  
- **Families/Groups:** e.g. “Priya, 35, mother of two.” Looks for kid-friendly environment and variety (vegetarian/jain options). Uses Google/Instagram to find new eateries, and reads menus and reviews.  
- **Students/Office Staff:** e.g. “Rohit, 22, college student.” Seeks affordable comfort food (pizzas, burgers), values promotions, and likely to search online for hours and reviews.  

All personas expect a clear menu, easy navigation, maps/directions, and proof of quality via ratings/reviews. Citations show **two-thirds of customers focus on high ratings and number of reviews when choosing** a business, so highlighting the store’s Google rating and review count is critical.

## Research & Audit of Sources  
- **Menu PDF (authoritative):** The one-page menu provides item categories and prices (see **Menu Data Model** below). Notable points: all pizzas are sourdough and offered in 8″/12″ sizes (e.g. Margherita ₹220/₹320; Veggie Paradise ₹280/₹380; Jain versions available). Garlic breads, sandwiches, burgers, snacks (Paneer Popcorns ₹220), maggie, fries, beverages, desserts, and mocktails are listed. The design uses a **warm terracotta/rust-red and cream color palette**, bold condensed fonts, oversized headings, and wavy organic shapes, with food photography. We will carry this visual theme into the digital design. Any OCR ambiguities (e.g. missing price for “5 Cheese” burger) will be marked as “TBD” and verified with the owner.  
- **Instagram Profile:** The Corner Pizzeria’s Instagram (Dhule location) emphasizes *sourdough pizza* and *mocktails*, with hashtags like #thecornerpizzeria. Images show pizza close-ups and happy diners, suggesting a lively, family-friendly vibe. We cannot copy images directly, but we will use Instagram posts via official embeds or owner-supplied photos for social proof. (By policy, embedded Instagram content will carry credit and links.) The profile lists a Dhule address (Plot 16, Choriya Nagar) and highlights “Sourdough pizza • Mocktails”, reinforcing the menu focus.  
- **Google Business/Maps (via share link):** The provided Google Maps share link could contain business name, address (Pimpri/PCMC area), phone, hours, and customer reviews/photos. (We cannot scrape it directly without violating terms, but we will use official Google APIs/embeds.) Any available Google reviews will be aggregated using a widget or API (with proper attribution) rather than copying text. Google data (place ID, coordinates) will be integrated for maps embeds and local SEO. We will note any citations or disclaimers: e.g. “Google ratings will be shown via the Google Maps embed (which auto-updates).”  
- **Competitor/Reference Site – Si Nonna’s (The Original Sourdough Pizza):** Si Nonna’s (a multi-city sourdough pizza chain) uses rich storytelling and high-impact visuals. For example, their homepage declares **“THIS PIZZA TOOK OVER 500 YEARS TO REACH YOU!”** as a hero headline, emphasizing heritage. They highlight their story (“Our mother Nonna’s 24-hour dough... same passion...”) and emphasize fresh ingredients and local sourcing (“with the true flavors of the freshest ingredients… local vendors and suppliers”). We will use this inspiration by crafting a compelling brand story/mission on the About section and by spotlighting “fresh ingredients, classic recipes” as The Corner Pizzeria’s promise (their current site already states “fresh ingredients, classic recipes…made with care”). Si Nonna’s also categorizes menu items clearly (e.g. “Sourdough Pizzas #1–#10” with images), a pattern we will emulate by structured menu sections. However, we will not copy exact images or text; instead, we adopt similar UI patterns (e.g. a long scrolling layout, prominent anchor navigation, large mouth-watering food photos, and big call-to-action buttons).  
- **UX/UI Patterns:** Key takeaways: Use a large **hero image of signature pizza** with an overlay tagline/CTA (as seen on Si Nonna’s and The Corner’s existing page). Break content into clear sections (Menu, Reviews, About, Contact). Use big, readable headings and short explanatory copy (Si Nonna’s uses concise bullet points and ingredients list under each pizza). Prioritize user flows – e.g., the menu page should allow filtering by category or size. For mobile, a hamburger menu and collapsible menu categories will keep it organized. User testing (outside scope) suggests placing trust signals (star rating and review count) near the top, since **customers often choose businesses by rating**.  

## Information Architecture  
**Top-level pages/sections:** Home, Menu, Reviews/Testimonials, About (Story + Mission), Contact/Location. Likely a fixed header or anchor links to these sections.  
- **Home:** Hero (pizza photo, tagline, “View Menu” CTA), a brief intro (e.g. “Fresh, hand-tossed sourdough pizzas made to bring people together”), featured specialties (e.g. showcase one pizza and one burger), aggregated star rating (via Google Business embed).  
- **Menu:** Show all categories (Sourdough Pizzas, Garlic Breads, Burgers, Sandwiches, Snacks, Beverages, Desserts, Mocktails). Each category lists items with names, description/ingredients (where needed), and prices for each size. Include a note “Jain options available” as indicated on PDF. The “5 Cheese” burger with no price will be marked “Price coming soon” or similar, pending confirmation.  
- **Reviews/Testimonials:** Display Google Business rating and curated recent reviews via widget. Possibly a section with “What our customers say” and 3–5 highlighted review snippets (with author and date, per Google’s policy). Also include a link/button: “Read all reviews on Google” (linking to Google Maps profile). We will follow Google guidelines strictly: show reviewer names with attribution and link to source, and note if only showing 4–5★ (FTC advice suggests disclaimers).  
- **About Us:** Brand story (why “Above The Corner”? e.g. “Above” hints at quality or lofted experience), history (short, friendly story). Emphasize core values (“fresh ingredients, local sourcing”). Possibly introduce owner/head chef.  
- **Contact/Location:** Address, phone (click-to-call), hours. Embed Google Map showing the exact location (which will automatically display business name, address, rating, and allow getting directions). Provide a “Get Directions” and “Call Now” button. Optionally a small contact form (if a newsletter or inquiries are needed) — this is secondary.  

Each page/section will have clear headings, breadcrumb/anchor navigation, and calls-to-action (e.g. “Order Now” or “View Menu” on Home). The design uses the PDF’s warm terracotta and cream palette (e.g. background accents, button colors) and bold sans-serif headings (mirroring the menu’s “oversized, editorial headings”). Organic wavy separators (from PDF theme) will be used in section transitions.

## Page-by-Page Requirements  

1. **Home:**  
   - **Hero:** Full-width image (e.g. steaming pizza) with tagline and primary CTA (View Menu). The tagline could echo “Beyond delicious, beyond pizza” or a variation of Si Nonna’s “500 years” line. The hero overlay shows average Google star rating and number of reviews (via Google Maps embed for credibility).  
   - **Trust Banner:** Just below hero, a row highlighting “★★★★★ [4.8] – Rated by 345 happy customers on Google” (with stars). This draws from UX research: users scan ratings first.  
   - **Featured Items:** High-quality images (e.g. the Margherita and Pesto Delight) with short captions. Example: “Signature Sourdough Margherita” and “Indulge in our Five-Cheese specialty”. Each links to the menu section or a detailed overlay.  
   - **Specialty/Promotion:** A section “New: Jamun Kalakhatta Mocktail ₹130” or similar, since the PDF menu highlights “Mocktails” separately. This uses an eye-catching image or graphic.  
   - **Call to Action:** Prominent buttons (e.g. “View Full Menu”, “Order Online”) and a note “Order in 30 min or less” if delivery is offered (if not, skip).  
   - **Footer Preview:** A short blurb of About (“Above The Corner Pizzeria – fresh artisan pizzas since 2023”), social media icons (link to Instagram), and “Call us” with phone number.  

2. **Menu:**  
   - **Introduction:** A brief sentence (“All pizzas are sourdough, Jain & vegan options available. We bake fresh bread daily.”). Possibly include iconography (leaf for vegetarian, spice, etc.).  
   - **Categories:** Clearly separated sections (as subheadings or tabs) for each category: *Sourdough Pizzas, Burgers, Garlic Bread, Sandwiches, Snacks (Paneer Popcorns, Fries, Maggie), Beverages, Desserts, Mocktails*. Each section has a list of items from the PDF. For pizzas, list size options and prices (8″/12″). For clarity, present each item as “Name – Ingredients (if any) – Price(s)”. E.g. “Margherita (8″/12″) – Tomato, Mozzarella, Basil – ₹220/₹320.” The 5 Cheese burger is listed as “5 Cheese (NEW) – [price TBD]” with a note to update.  
   - **Design Note:** Use an accessible table or flex layout for items; ensure text contrast and legibility. The menu should support screen readers and allow filtering or expansion on mobile for readability.  
   - **Download PDF:** A link/button to download the menu PDF (for printing), similar to Sinonna’s “Download Menu”, labeled “Download Our Menu (PDF)”.  

3. **Reviews/Testimonials:**  
   - **Aggregated Rating:** Display overall star rating and review count (pulled via Google Maps embed or Places API).  
   - **Review Snippets:** Show 2–3 recent reviews (author + date + ★★★★★ + excerpt) with a note like “Google Review” as the source. Use quotes format and attribute to each reviewer (e.g. “Akash P., Oct 2026”). Ensure attribution rules: include author name and “Google review” label.  
   - **Widgets/Embeds:** We will *not* hardcode any reviews text. Instead, use a trusted Google Reviews widget or the Places API. Per Google policy, each review display must show the author’s name and keep Google branding. Alternatively, we can embed the Google Maps “Write a Review” widget (it shows a clickable frame).  
   - **CTA:** Button “Read all Google reviews” linking to the Google Maps listing. And “Leave us a review” linking to the Google review form (using the Google short link). Provide hover text or small note: “See our customers’ honest opinions on Google” to reassure users.  
   - **Social Proof:** Optionally include a couple of testimonial quotes from Instagram or manually obtained feedback (with permission), styled similarly to Google reviews. These should also be clearly labeled (e.g. “Instagram @username”). Ensure any republished text attributes properly as user-generated and not misleadingly from the business.  

4. **About / Story:**  
   - **Brand Story:** A compelling narrative (“Our pizza has an old-world sourdough tradition. We import our mother dough from Italy…” etc.). We can adapt lines like “We combine fresh ingredients, classic recipes, and a love for great flavor” to fit our voice. Emphasize family/community (corner spot) and quality.  
   - **Values:** Highlight Jain- and vegetarian-friendly, daily fresh bread, local suppliers (inspired by “freshest ingredients… where food has come from”).  
   - **Mission/Tagline:** If “Above” has meaning, explain (“‘Above’ signifies taking pizza experience to new heights” or simply a play on being on a corner). Use large stylized typography for the heading.  
   - **Team (optional):** Photo or names of owner/head chef if relevant, humanizing brand.  
   - **Awards/Press (if any):** If there are any media mentions or certificates, display logos or quotes here (with attribution).  
   - **Photo:** Possibly include an image of the interior or storefront (with permission), or a team photo, to personalize the page.  

5. **Contact/Location:**  
   - **Map Embed:** A Google Maps iframe showing the exact store location. (This will show business name, address, rating, etc..) It ensures up-to-date info (no need to manually update hours/ address changes).  
   - **Address & Hours:** Textual listing of address, contact number (click-to-call), and opening hours.  
   - **Form (optional):** A simple contact form (name, email, message) for inquiries or catering requests. If used, it must comply with privacy laws (no hidden tracking).  
   - **Footer:** Repeat key info (Phone, email, social icons, link to Google Review). Include links to Privacy Policy and Terms & Conditions.  

## Menu Data Model (Schema)  
- **Category** (string): e.g. `Sourdough Pizza`, `Burgers`, `Sandwiches`, etc.  
- **Item** (object):  
  - **Name** (string): e.g. `"Margherita"`.  
  - **Description/Ingredients** (string, optional): e.g. `"Tomato sauce, mozzarella, basil."` (if needed for clarity).  
  - **Sizes/Variants** (array of objects): Each with **size** (string, e.g. `"8-inch"`/`"12-inch"` or `"Regular"`) and **price** (number). E.g. `[{size: "8\"", price: 220}, {size: "12\"", price: 320}]`. If only one size, use one entry.  
  - **Tags** (flags): e.g. `isVegetarian`, `isJain`, `isNew` for the 5 Cheese burger (`isNew: true`).  
- **SpecialNotes** (string, optional): e.g. “Served with Jain option.” or “Fresh bread baked daily.”  
- **MissingDataFlags:** e.g. mark `"5 Cheese Burger" price as TBD until confirmed`.  

We will input all menu items exactly as in the PDF, careful to match names/spelling. For example:  
  - *Sourdough Pizza*: Margherita (₹220/320), Veggie Paradise (₹280/380), Paneer Tandoori (₹280/380), Pepe Paneer (₹280/380), Onion Capsicum (₹260/360), Cheese Corn (₹260/360), Mushroom Cheese (₹270/370), Pesto Delight (₹340/430), 5 Cheese (₹300/430). Jain options indicated for all.  
  - *Burgers*: Aloo Pattie (₹140), Vegetable Burger (₹140), Paneer Cottage (₹160), **5 Cheese** (NEW, price missing).  
  - *Garlic Bread*: Plain (₹140), Stuffed (₹180), Cheese (₹150), Rustic (₹180), Mushroom Cheese (₹180), Corn Cheese (₹180).  
  - *Sandwiches*: Veg Grill (₹120), Veg Cheese Grill (₹150), Tandoori Paneer (₹160), Cheese Chilli (₹150), Mushroom & Cheese (₹160), Bombay Sandwich (₹160), Sauté Mushroom & Pesto (₹160).  
  - *Sides*: Paneer Popcorns (₹220); *Maggi*: Veg (₹90), Veg Cheese (₹120), Corn Cheese (₹130), Garlic Tadka (₹120), Plain (₹70), Plain Cheese (₹90), Jain (₹90); *French Fries*: Plain (₹80), Cheesy (₹120), Peri Peri (₹120), PeriPeri Cheesy (₹150).  
  - *Beverages*: Diet Coke (Can, ₹60), Coke (Can, ₹60), Thums Up (Can, ₹60), Red Bull (Can, ₹130), Cold Coffee (₹130), Iced Tea (₹90), Peach Ice Tea (₹110).  
  - *Desserts*: Biscoff Brownie (₹130), Brownie w/ Ice Cream (₹160), Tiramisu (₹140), Cheese Cake (₹150), Nutella Cheese Cake (₹180).  
  - *Mocktails*: Jamun Kalakhatta (₹130), Rose Lychee (₹130), Guava Chilli (₹130), Watermelon Zen (₹130), Tropical Rush (₹130), Blueberry Magic (₹130).  

Each item and price will appear on the Menu page and be editable via the CMS. If any OCR or content errors were detected (e.g. mis-scanned text), we will list them in an appendix and verify with the owner. For now, we will **faithfully replicate the menu** as given (not inventing missing data).  

## Reviews Aggregation & Display Strategy  
- **Source/Permission:** We will *not* manually copy Google reviews. Instead, we will use either the Google Maps Embed or the Google Places API to show reviews. Google’s policies require that we show each review’s author and keep the Google attribution. We plan to use a **Google Reviews widget or the Places API** (server-side) so the latest reviews are pulled automatically. This ensures compliance and avoids outdated screenshots. For example, the Google Maps embed (iframe) will display the business name, rating, and review count; we will use it on the Contact page.  
- **Display:** On the Reviews page/section, we will display the **average rating (e.g. “4.8 stars”) and total review count** prominently (users decide by these). We will also show a carousel or list of 3–5 starred review excerpts (with author, date, and the first sentence or two). Each excerpt will include the reviewer name (as on Google) and “Google review” label. If we only highlight 4–5★ reviews, we will add a note “showing 4★–5★ reviews” to avoid misleading (FTC guidance).  
- **Permissions & Authenticity:** We will not republish any review text beyond short quotes, and only with attribution (per Google’s rules). If for any reason we use a static excerpt (rare, since we use API), it will include the exact quoted text, reviewer name, date, and “(Google review)” to avoid deception. No fake reviews will be created – only authentic user content.  
- **Calls to Action:** Include a “Read more reviews on Google” link/button. Also a “Leave us a review” button linking directly to Google’s review form (using a Google-generated short link). We might use calls like ⭐ “Visited us? Leave a Google review” per Google’s own suggestions.  

## Photo/Video Content Strategy  
- **Food Photography:** To match the menu and PDF visuals, use high-quality photos of pizzas, burgers, and mocktails styled with the terracotta/cream aesthetic. For example, overhead shots of a margherita or paneer pizza on rustic wood (see image example below). Imagery should be warm and appetizing. We will encourage owner-provided photography or professionally shot images (no unlicensed stock), especially for hero sections.  
   *Example style:* Rich-color photo of a Neapolitan-style pizza on a brown background. This evokes the handcrafted, fresh ingredients ethos. We will incorporate brand colors (warm reds/browns, cream accents) in image overlays and site graphics.  
- **Branding Elements:** Incorporate the menu’s organic wavy shapes in background images or section dividers. Use close-ups of key menu items (like the above pizza image) as section headers. For the burger/Garlic Bread section, we’ll similarly use a styled shot. All images will have appropriate alt text (e.g. “Sourdough margherita pizza”).  
- **User-Generated Content:** We may embed select Instagram posts (e.g. tagged customer photos) using Instagram’s embed code, ensuring user handles remain. Videos (Instagram Reels or TikToks) should be embedded, not downloaded, to respect copyright. We will explicitly link or embed only content that is public or owner-approved. For example, a short looping video of dough being stretched could play silently in background (with embed from Instagram/TikTok).  
- **Google Media:** If Google Maps/business has customer photos (approved for share), we might link to them via the Maps embed or Google API. We will not download or display any Google image outside of official widgets.  
- **Permissions/Copyright:** All images (food, interior, logos) must be licensed or owned. No unauthorized use of Instagram or Google images. We will credit photographers when required and keep “Photo by [name] on Unsplash” if stock images are used (Unsplash license allows it). No watermarking other brands.  

## Design System & Visual Elements  
- **Color Palette:** Use the PDF’s *warm terracotta/rust-red (#B15347 or similar)* and *cream (#F4E1C1)* as primary colors. Darker brown (#5C3A21) or black for text. Accent colors (e.g. basil green) can appear in food images but not as text colors. Ensure 4.5:1 contrast at minimum for text over backgrounds.  
- **Typography:** Bold, condensed sans-serif for headings (mimicking the retro menu style). A clean sans-serif for body text (e.g. Google Font “Montserrat” or “Rubik”). Headings are oversized as in the PDF, with ample letter-spacing on big titles.  
- **Layout Components:** Card-based or list layouts for menu items; full-width rows for hero sections. Buttons are solid terracotta with cream text (invert on hover). Navigation bar is sticky/top with links to page sections. Organic curved dividers between sections echo the menu’s wavy shapes.  
- **Icons/Graphics:** Use simple line icons for Veg/Jain labels, phone, location, social. Incorporate small graphic elements from the PDF art style (e.g. a subtle half-plate graphic behind menu titles).  
- **Responsive Design:** The layout stacks vertically on mobile: the menu could collapse categories in accordions. Font sizes and tap targets scale up. We will follow WCAG AA for color contrast and provide alt text on all images.  

## UX Flows  
- **Home ➔ Menu:** User clicks “View Menu” ➔ scrolls to Menu section. On mobile, taps “Menu” in hamburger menu to jump there.  
- **Menu ➔ Order (if applicable):** If integrated with an online ordering system (e.g. Swiggy/Paytm link), each item will have an “Order Now” button leading to the third-party ordering page. If not, we highlight “Call to Order” buttons.  
- **Reviews Interaction:** On “Reviews”, user can scroll through snippets or click stars to see more. “Leave a Review” leads to Google’s form (opens in Google Maps app or web).  
- **Contact/Map:** User can zoom map, click on listing (via Google embed) to call or get directions. Clicking phone number triggers call on mobile.  
- **Social Integration:** Instagram and Facebook icons link externally. Embeds (if used) may play in-page.  

## Responsive & Accessibility Requirements  
- **Responsive:** Layout must adapt for screens from 320px (phone) to 4K. Images should use `srcset` for performance. Navigation collapses on small screens (mobile menu). Ensure menus are scrollable and buttons easily tappable (min 44px targets).  
- **Accessibility:** Follow WCAG 2.1 AA. All images have meaningful `alt` attributes. ARIA labels for any custom controls. Sufficient color contrast (e.g. terracotta on cream is high contrast). Use accessible markup for menus (semantic `<nav>`, headings in order). Forms (newsletter/contact) must have `label`s. Keyboard navigation must work (tab through links/buttons).  
- **Language/Locale:** Content will be in English (en-US). If needed, the site can support Hindi/Marathi in the future, but not required initially. Use `<html lang="en-US">`.  

## SEO and Local SEO  
- **Meta/Data:** Each page has a unique title and meta description (e.g. “The Corner Pizzeria (Pimpri) – Sourdough Pizza Menu & Reviews”). Use structured data (schema.org) for Restaurant or LocalBusiness, including address, phone, opening hours, and menu (MenuSections with MenuItem schema). If the CMS supports it, markup menu items/prices as structured data.  
- **Local Signals:** Embed the Google Business Place using a map; link to the Google Maps profile. Display NAP (Name, Address, Phone) prominently. Encourage Google reviews (see Reviews section). Use local keywords (“Pizzeria in Pimpri”, “Best Sourdough Pizza Pune”) naturally in copy and headings. Register site in Google Search Console and Google Business Profile (map listing).  
- **Technical SEO:** Site speed optimized (minified CSS/JS, compressed images, caching). Mobile-first indexing (passing Google’s Mobile-Friendly test). Provide a sitemap.xml and robots.txt. Use descriptive filenames/URLs (e.g. `/menu`, `/contact`, `/about-us`).  
- **Review SEO:** It’s noted that on-site reviews do not directly improve SEO, but they build trust. Our focus is UX; Google rich-snippet stars only appear if third-party (like Yelp) or plugin markup is used – we may mark up rating with aggregateRating schema (value and count) on the site.  

## Technical Architecture & CMS  
- **CMS/Platform:** We recommend a headless-CMS or WordPress. Given simplicity and flexibility, **WordPress** (or Wix/Squarespace if non-technical) could work, with a theme built on these design specs. Alternatively, a static site generator (e.g. Jekyll/Hugo/Next.js) with Netlify CMS could be used for performance and security. The key is easy menu editing and review integration.  
- **Backend:** For Places API usage (reviews), we’ll have a minimal backend (Node.js/Python) to store the Google API key (not exposed to client) and fetch data on request, or we use a trusted third-party reviews widget (which abstracts this).  
- **Hosting:** Any reliable host with SSL (HTTPS required). Use Cloudflare or similar CDN for caching and security.  
- **Integrations:**  
  - *Google Places API* (to fetch rating and select reviews). Must comply with Google Maps Platform terms.  
  - *Instagram API/Embeds* for social content (if requiring a feed). Otherwise, simple links.  
  - *Analytics*: Google Analytics 4 (for traffic), Google Tag Manager.  
  - *Google Tag Manager* (to manage any future tracking pixels, conversion events).  
  - *Optional*: Booking or delivery services (not currently in scope, but design placeholders could link to Swiggy or Zomato if needed later).  

## Analytics & Event Tracking  
- **Pageviews** (via GA4) for all pages.  
- **Events:** Menu interactions (e.g. clicks on “Call to Order”, “View More”), review section interactions (“Write Review” click).  
- **Goal Conversions:** Track “Leave a Review” button click, “Call Now” click, and “Order Online” click (if integrated).  
- **Google Search Console:** Monitor queries for local terms (“Corner Pizzeria Pimpri”).  
- **Heatmaps/UX (optional):** Tools like Hotjar can later be added to see how users scroll through the menu and reviews.  

## Performance, Security, Privacy  
- **Performance:** Optimize images (serve WebP/AVIF where possible), lazy-load below-the-fold content (e.g. reviews carousel). Minify scripts/styles, use caching headers. Aim for PageSpeed Insights score > 90.  
- **Security:** SSL certificate mandatory. Protect against XSS/SQLi via framework best practices. If using WordPress, install security plugins and keep CMS updated. Use HTTP headers (HSTS, CSP) to harden site.  
- **Privacy:** If collecting emails (e.g. newsletter), provide a GDPR-compliant consent checkbox. Link to a Privacy Policy. We must inform users that third-party cookies (Google Analytics) are used. Use Google’s Analytics Data Sharing settings responsibly.  
- **API Keys:** Secure Google API keys (Places API) by restricting referer domains. Do not expose keys in client-side code (fetch through backend).  

## Acceptance Criteria  
- All menu items and prices from the PDF are correctly listed (no invented data). The missing “5 Cheese burger” price is clearly flagged as pending.  
- Google rating and number of reviews appear accurately via official integration. Clicking “Read reviews” navigates to actual Google profile.  
- Homepage loads in under 3 seconds on mobile 4G. All pages pass automated accessibility checks (color contrast, alt tags, form labels).  
- Navigation and calls-to-action work: “View Menu” scrolls to menu, “Call Now” initiates dialing, “Leave a review” opens Google form.  
- Site titles and meta descriptions follow SEO guidelines. The site is indexable (no noindex tags).  
- Google Analytics and Search Console are set up and recording data.  
- CMS is set up so that non-technical staff can update menu text/prices without code changes.  

## Phased Roadmap  
1. **Phase 1 (MVP):** Launch core static site with Home, Menu, About, Contact. Hardcode content and images. Ensure basic SEO and analytics. Skip reviews integration (or use a simple maps iframe for rating).  
2. **Phase 2:** Integrate dynamic reviews (Google widget or API); enable CMS editing for menu and content. Add contact form. Refine design per feedback.  
3. **Phase 3:** Add advanced features: online ordering link, newsletter signup, or any loyalty program. Optimize performance further (e.g. use CDN). Add multi-language if needed.  
4. **Ongoing:** Monitor analytics, solicit user feedback, update content (new menu items or promotions), ensure all third-party widgets remain functional (update API keys if needed).  

## Risks & Dependencies  
- **Data Ambiguity:** Some menu items (e.g. “5 Cheese” burger) lacked a price. We must confirm these details with the owner; otherwise leave as “TBD” to avoid mistakes.  
- **Content Licensing:** All photos (especially Instagram content) require permission. Failure to obtain images will risk using only generic stock, which may not match brand authenticity.  
- **API Limits:** Google Maps API has quota (though low usage expected). Need to handle if limit is reached (e.g. caching recent reviews).  
- **Third-Party Uptime:** Relying on external widgets (Google, Instagram) means site functionality partly depends on them. Plan fallbacks (e.g. if Google embed fails, at least link to Maps).  
- **Regulatory:** New FTC rules (Oct 2024) prohibit fake/misleading reviews. We must ensure review display is transparent (no cherry-picking without note). Also any health/safety guidelines (e.g. pandemic) should be noted if needed by law.  
- **Stakeholder Availability:** We rely on the restaurant owner for final content (logo files, high-res photos, branding guidelines). Delays in those will delay design finalization.  

## Launch Checklist  
- [ ] Content finalized and proofread (menu, about text, hours).  
- [ ] All menu prices and descriptions match authoritative sources (PDF).  
- [ ] Design implementation matches mockups (color contrast, responsive layouts).  
- [ ] Functionality tested: menu opens correctly, navigation links work, map embeds, review widget shows data.  
- [ ] Analytics & tags installed and tested (GA4, Tag Manager).  
- [ ] SEO basics in place: meta tags, sitemap submitted, GMB profile claimed.  
- [ ] Performance tested (PageSpeed, mobile).  
- [ ] Accessibility tested (keyboard nav, screen reader spot check).  
- [ ] Backup and publishing plan ready (host, domain pointing, SSL cert).  
- [ ] Team training: If using a CMS, train staff on how to update the menu and page text.  
- [ ] Legal: Privacy Policy and Terms pages drafted and linked.  

## Open Questions  
- **Brand Name Clarification:** The prompt mentions “Above The Corner Pizzeria / The Corner Pizzeria”. Which is official? Should “Above” be part of the name or a slogan?  
- **Location Details:** Confirm the exact address and contact info in Pimpri. The Instagram suggests Dhule; is Pimpri a new branch? GMB listing needed.  
- **Menu Updates:** We have the initial menu from PDF, but will prices/items change? What is the process for future updates?  
- **Review Integration:** Does the owner have a Google Business Profile set up and API access? Any preferred review service/plugin?  
- **Assets:** Obtain official logo vector, high-res photos of pizzas/burgers, and any brand fonts or style guides.  
- **Ordering:** Will the site link to a delivery partner (Swiggy/Zomato) or accept online orders later?  
- **Social Content:** Can we use Instagram photos or are there brand-specific campaigns planned (e.g. reels) we should embed?  

**Sources:** We referenced industry best practices and competitor examples. For instance, design and menu tone draw on Si Nonna’s branding. Review display guidelines follow Google’s official policy summary and UX research on review impact. All citations are included for factual claims and policy requirements. 

