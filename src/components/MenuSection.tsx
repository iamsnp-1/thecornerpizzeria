"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  X,
  FileDown,
  Plus,
  Minus,
  Check,
  ArrowDownRight,
  Leaf,
  UtensilsCrossed,
} from "lucide-react";
import {
  MENU_CATEGORIES,
  STANDALONE_MENU_FEATURES,
  TOTAL_MENU_ITEMS,
  type MenuCategory,
  type MenuItem,
} from "@/data/menu";
import { SITE_CONFIG } from "@/data/site";
import { NewBurstBadge } from "./NewBurstBadge";
import { useOrderList } from "./OrderListContext";
import { RevealOnScroll } from "./RevealOnScroll";

type FilterMode = "all" | "new";
type PizzaSizeFocus = "both" | '8"' | '12"';

function VegMark() {
  return (
    <span
      className="inline-flex items-center justify-center w-3.5 h-3.5 border border-[#3e5b32] shrink-0"
      title="Vegetarian"
      aria-label="Vegetarian"
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#3e5b32]" />
    </span>
  );
}

export function MenuSection() {
  const [activeCat, setActiveCat] = useState<string>(MENU_CATEGORIES[0].id);
  const [search, setSearch] = useState("");
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [pizzaSizeFocus, setPizzaSizeFocus] = useState<PizzaSizeFocus>("both");
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null);
  const [mobileIndexOpen, setMobileIndexOpen] = useState(false);
  const [menuInView, setMenuInView] = useState(false);
  const menuSectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const {
    addItem,
    updateQty,
    items: orderItems,
    totalCount,
    isOpen: isOrderDrawerOpen,
  } = useOrderList();

  const qtyByKey = useMemo(() => {
    const map = new Map<string, number>();
    for (const entry of orderItems) {
      map.set(entry.key, entry.quantity);
    }
    return map;
  }, [orderItems]);

  // Smooth scroll-spy tracking the currently visible category
  useEffect(() => {
    const sections = MENU_CATEGORIES.map((c) =>
      document.getElementById(`cat-${c.id}`)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) {
          const id = visible[0].target.id.replace("cat-", "");
          setActiveCat(id);
        }
      },
      { rootMargin: "-140px 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Show the floating mobile Menu Index only while browsing the menu section
  useEffect(() => {
    const el = menuSectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setMenuInView(entry.isIntersecting);
        if (!entry.isIntersecting) {
          setMobileIndexOpen(false);
        }
      },
      { threshold: 0, rootMargin: "-120px 0px -120px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Allow Escape to close mobile Menu Index popover
  useEffect(() => {
    if (!mobileIndexOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileIndexOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileIndexOpen]);

  // Keep active category button centered inside horizontal rail on mobile
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const btn = rail.querySelector<HTMLButtonElement>(
      `[data-cat-tab="${activeCat}"]`
    );
    if (btn) {
      const target =
        btn.offsetLeft - rail.clientWidth / 2 + btn.clientWidth / 2;
      rail.scrollTo({ left: Math.max(0, target), behavior: "smooth" });
    }
  }, [activeCat]);

  const normalizedQuery = search.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return MENU_CATEGORIES.map((cat) => {
      const matchesCatName =
        normalizedQuery.length > 0 &&
        cat.title.toLowerCase().includes(normalizedQuery);

      const items = cat.items.filter((item) => {
        if (filterMode === "new" && !item.isNew) return false;
        if (normalizedQuery.length === 0 || matchesCatName) return true;
        return item.name.toLowerCase().includes(normalizedQuery);
      });

      return { ...cat, items };
    }).filter((cat) => cat.items.length > 0);
  }, [normalizedQuery, filterMode]);

  // Keep active category tab aligned with visible categories when filtering/searching
  useEffect(() => {
    if (
      filteredCategories.length > 0 &&
      !filteredCategories.some((c) => c.id === activeCat)
    ) {
      setActiveCat(filteredCategories[0].id);
    }
  }, [filteredCategories, activeCat]);

  const filteredStandalone = useMemo(() => {
    if (filterMode === "new") return [];
    if (!normalizedQuery) return STANDALONE_MENU_FEATURES;
    return STANDALONE_MENU_FEATURES.filter((feat) =>
      feat.name.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery, filterMode]);

  const handleAdd = (
    itemId: string,
    name: string,
    categoryTitle: string,
    variantLabel: string,
    price: number
  ) => {
    addItem({ itemId, name, categoryTitle, variantLabel, price });
    const k = `${itemId}::${variantLabel}`;
    setJustAddedKey(k);
    window.setTimeout(() => {
      setJustAddedKey((curr) => (curr === k ? null : curr));
    }, 900);
  };

  const jumpToCategory = (id: string) => {
    setActiveCat(id);
    setMobileIndexOpen(false);
    const target = document.getElementById(`cat-${id}`);
    if (target) {
      const offset = window.innerWidth >= 768 ? 152 : 88;
      const top =
        target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      id="menu"
      ref={menuSectionRef}
      className="relative bg-[#f5e6d3] text-[#301a11] pt-10 md:pt-16 pb-24 md:pb-28 paper-texture"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
        {/* Editorial Menu Masthead */}
        <RevealOnScroll className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b-2 border-[#a93215]">
          <div>
            <p className="font-subdisplay text-xs md:text-sm uppercase tracking-[0.26em] text-[#a93215] font-semibold">
              {TOTAL_MENU_ITEMS} items • 100% Vegetarian • Fresh Daily
            </p>
            <h2 className="font-display text-[clamp(3.2rem,8vw,6.2rem)] leading-[0.9] uppercase text-[#a93215] mt-2">
              The Full Menu
            </h2>
            <p className="mt-3 text-sm md:text-base text-[#6f4837] max-w-xl">
              Every sourdough pizza, burger, garlic bread, sandwich, Maggi,
              fries, beverage, dessert, and mocktail straight from our printed
              menu. Tap{" "}
              <span className="font-semibold text-[#a93215]">+</span> on any
              dish to build a quick list to tell your waiter at the table.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONFIG.links.menuPdf}
              download="The-Corner-Pizzeria-Menu.pdf"
              className="inline-flex items-center gap-2 border-2 border-[#a93215] text-[#a93215] px-5 py-3 font-subdisplay text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#a93215] hover:text-[#f5e6d3] transition-colors"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              <span>Download Menu PDF</span>
            </a>
          </div>
        </RevealOnScroll>

        {/* Controls row: search + quick filter + 8"/12" toggle */}
        <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="w-4 h-4 text-[#6f4837] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              name="menu-search"
              type="text"
              inputMode="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search pizza, paneer, maggi, biscoff..."
              aria-label="Search menu items"
              className="w-full bg-[#faf2e8] border border-[#a93215]/30 pl-10 pr-9 py-2.5 text-sm text-[#301a11] placeholder:text-[#6f4837]/70 focus:border-[#a93215] focus:outline-none"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6f4837] hover:text-[#a93215] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: "All Items" },
                { id: "new", label: "New Picks" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilterMode(opt.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-subdisplay uppercase tracking-[0.16em] font-semibold border transition-colors cursor-pointer ${
                  filterMode === opt.id
                    ? "bg-[#a93215] text-[#f5e6d3] border-[#a93215]"
                    : "bg-transparent text-[#301a11] border-[#a93215]/30 hover:border-[#a93215]"
                }`}
              >
                <span>{opt.label}</span>
              </button>
            ))}

            <div
              className="flex items-center border border-[#a93215]/30 bg-[#faf2e8] ml-auto lg:ml-2"
              role="group"
              aria-label="Highlight sourdough pizza size"
            >
              {(
                [
                  { id: "both", label: '8" & 12"' },
                  { id: '8"', label: '8"' },
                  { id: '12"', label: '12"' },
                ] as const
              ).map((sz) => (
                <button
                  key={sz.id}
                  type="button"
                  onClick={() => setPizzaSizeFocus(sz.id)}
                  className={`px-3 py-2 text-xs font-subdisplay uppercase tracking-[0.12em] font-bold transition-colors cursor-pointer ${
                    pizzaSizeFocus === sz.id
                      ? "bg-[#301a11] text-[#f5e6d3]"
                      : "text-[#6f4837] hover:text-[#301a11]"
                  }`}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Category Jump Bar (Desktop & Tablet) */}
      <div className="hidden md:block sticky top-[61px] z-40 mt-6 bg-[#f5e6d3]/97 border-y border-[#a93215]/25 backdrop-blur-sm">
        <div
          ref={railRef}
          className="max-w-7xl mx-auto px-5 md:px-10 flex items-center gap-1.5 overflow-x-auto no-scrollbar py-2.5"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCat === cat.id;
            const hasMatches = filteredCategories.some((c) => c.id === cat.id);
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-cat-tab={cat.id}
                onClick={() => jumpToCategory(cat.id)}
                disabled={!hasMatches && (normalizedQuery.length > 0 || filterMode !== "all")}
                className={`shrink-0 px-3.5 py-2 text-xs font-subdisplay uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                  isActive
                    ? "bg-[#a93215] text-[#f5e6d3]"
                    : "text-[#301a11] hover:bg-[#ead5bc]"
                }`}
              >
                {cat.shortLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Menu Category Editorial Spreads */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 mt-12 md:mt-16 space-y-20 md:space-y-24">
        {filteredCategories.length === 0 && filteredStandalone.length === 0 && (
          <div className="py-20 text-center border-y border-[#a93215]/20">
            <p className="font-display text-3xl uppercase text-[#a93215]">
              Nothing matched &ldquo;{search}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setFilterMode("all");
              }}
              className="mt-4 font-subdisplay text-xs uppercase tracking-[0.2em] underline underline-offset-4 text-[#301a11] cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}

        {filteredCategories.map((category, idx) => {
          const isReversed = idx % 2 === 1;
          const isPizza = Boolean(category.dualSizeColumns);

          return (
            <div key={category.id} className="space-y-16 md:space-y-20">
              <article
                id={`cat-${category.id}`}
                className="scroll-mt-40 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
              >
                {/* Menu Typographic List Column */}
                <div
                  className={`lg:col-span-7 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <RevealOnScroll>
                    <header className="pb-4 border-b-2 border-[#a93215] flex flex-wrap items-end justify-between gap-4">
                      <div>
                        {category.displayEyebrow && (
                          <span className="block font-subdisplay text-xs uppercase tracking-[0.26em] text-[#c84a20] font-bold mb-1">
                            {category.displayEyebrow}
                          </span>
                        )}
                        <h3 className="font-display text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[0.9] uppercase text-[#a93215]">
                          {category.title}
                        </h3>
                        {category.subtitle && (
                          <p className="mt-2 font-subdisplay text-xs uppercase tracking-[0.2em] text-[#6f4837] font-semibold">
                            {category.subtitle}
                          </p>
                        )}
                      </div>

                      {category.dualSizeColumns && (
                        <div className="hidden sm:flex items-center gap-8 pr-11 font-subdisplay text-base font-bold uppercase tracking-wider text-[#a93215]">
                          <span
                            className={
                              pizzaSizeFocus === '12"' ? "opacity-35" : ""
                            }
                          >
                            {category.dualSizeColumns[0]}
                          </span>
                          <span
                            className={
                              pizzaSizeFocus === '8"' ? "opacity-35" : ""
                            }
                          >
                            {category.dualSizeColumns[1]}
                          </span>
                        </div>
                      )}
                    </header>

                    {/* PDF-inspired Dot-Leader Rows (no boxy cards!) */}
                    <ul className="divide-y divide-[#a93215]/14 mt-2">
                      {category.items.map((item) => (
                        <MenuRow
                          key={item.id}
                          item={item}
                          category={category}
                          isPizza={isPizza}
                          pizzaSizeFocus={pizzaSizeFocus}
                          qtyByKey={qtyByKey}
                          justAddedKey={justAddedKey}
                          onAdd={handleAdd}
                          onUpdateQty={updateQty}
                        />
                      ))}
                    </ul>

                    {isPizza && (
                      <p className="mt-4 inline-flex items-center gap-2 text-xs font-subdisplay uppercase tracking-[0.16em] text-[#3e5b32] font-semibold">
                        <Leaf className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          Jain preparation available across all sourdough pizzas
                        </span>
                      </p>
                    )}

                    {category.footerCallout && (
                      <div className="mt-6 pt-4 border-t border-dashed border-[#a93215]/35 flex items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={() =>
                            category.footerCallout?.href &&
                            jumpToCategory(category.footerCallout.href)
                          }
                          className="inline-flex items-center gap-2.5 text-left font-subdisplay text-sm uppercase tracking-[0.16em] font-bold text-[#a93215] hover:underline underline-offset-4 cursor-pointer"
                        >
                          <span>{category.footerCallout.label}</span>
                          <ArrowDownRight
                            className="w-4 h-4 shrink-0"
                            aria-hidden="true"
                          />
                        </button>
                        {category.footerCallout.badge && (
                          <NewBurstBadge
                            label={category.footerCallout.badge}
                            tone="red"
                            size="sm"
                          />
                        )}
                      </div>
                    )}
                  </RevealOnScroll>
                </div>

                {/* Flanking Editorial Food Photography */}
                {category.image && (
                  <div
                    className={`lg:col-span-5 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    } lg:sticky lg:top-40`}
                  >
                    <RevealOnScroll delayMs={100}>
                      <figure className="relative">
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ead5bc] border-2 border-[#301a11]/12 shadow-[0_18px_40px_rgba(48,26,17,0.12)]">
                          <Image
                            src={category.image.src}
                            alt={category.image.alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 42vw"
                            className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                          />
                        </div>
                        <figcaption
                          className={`mt-3 flex items-center gap-3 text-xs font-subdisplay uppercase tracking-[0.18em] text-[#6f4837] ${
                            category.secondaryImage
                              ? "justify-between sm:justify-end sm:gap-4 sm:pl-32 md:pl-40 text-right"
                              : "justify-between"
                          }`}
                        >
                          <span>{category.image.caption}</span>
                          <span className="shrink-0">
                            {category.items.length}{" "}
                            {category.items.length === 1 ? "item" : "items"}
                          </span>
                        </figcaption>

                        {category.secondaryImage && (
                          <div className="hidden sm:block absolute -bottom-10 -left-5 w-32 md:w-36 aspect-[4/3] overflow-hidden border-[3px] border-[#f5e6d3] shadow-[0_14px_28px_rgba(48,26,17,0.22)] -rotate-3 bg-[#ead5bc]">
                            <Image
                              src={category.secondaryImage.src}
                              alt={category.secondaryImage.alt}
                              fill
                              sizes="150px"
                              className="object-cover"
                            />
                          </div>
                        )}
                      </figure>
                    </RevealOnScroll>
                  </div>
                )}
              </article>

              {/* Standalone bold print callout mirroring PDF: PANEER POPCORNS ___ 220 */}
              {category.id === "sandwiches" &&
                filteredStandalone.length > 0 && (
                  <div className="my-4 py-6 md:py-8 px-6 md:px-10 bg-[#a93215] text-[#f5e6d3] paper-texture on-dark flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-y-2 border-[#7f210c]">
                    {filteredStandalone.map((feat) => {
                      const key = `${feat.id}::Plate`;
                      const qty = qtyByKey.get(key) ?? 0;
                      const added = justAddedKey === key;
                      return (
                        <div
                          key={feat.id}
                          className="relative z-10 w-full flex flex-wrap items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-subdisplay text-xs uppercase tracking-[0.24em] text-[#f7c89b] font-semibold">
                              {feat.categoryLabel}
                            </span>
                            <span className="hidden sm:inline text-[#f5e6d3]/40">
                              •
                            </span>
                            <h4 className="font-display text-3xl md:text-5xl uppercase tracking-wide">
                              {feat.name}
                            </h4>
                          </div>
                          <div className="flex items-center gap-5">
                            <span className="font-display text-3xl md:text-4xl tabular-nums text-[#f7c89b]">
                              {SITE_CONFIG.currencySymbol}
                              {feat.price}
                            </span>
                            {qty > 0 ? (
                              <div
                                className="inline-flex items-center border-2 border-[#f5e6d3] bg-[#f5e6d3] text-[#a93215]"
                                role="group"
                                aria-label={`Quantity controls for ${feat.name}`}
                              >
                                <button
                                  type="button"
                                  onClick={() => updateQty(key, -1)}
                                  aria-label={`Remove one ${feat.name}`}
                                  className="w-9 h-9 inline-flex items-center justify-center hover:bg-[#ead5bc] transition-colors cursor-pointer"
                                >
                                  <Minus className="w-4 h-4" aria-hidden="true" />
                                </button>
                                <span className="w-8 text-center font-subdisplay text-sm font-bold tabular-nums">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleAdd(
                                      feat.id,
                                      feat.name,
                                      "Snack",
                                      "Plate",
                                      feat.price
                                    )
                                  }
                                  aria-label={`Add one more ${feat.name}`}
                                  className={`w-9 h-9 inline-flex items-center justify-center transition-colors cursor-pointer ${
                                    added
                                      ? "bg-[#3e5b32] text-[#f5e6d3]"
                                      : "hover:bg-[#ead5bc]"
                                  }`}
                                >
                                  {added ? (
                                    <Check className="w-4 h-4" aria-hidden="true" />
                                  ) : (
                                    <Plus className="w-4 h-4" aria-hidden="true" />
                                  )}
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  handleAdd(
                                    feat.id,
                                    feat.name,
                                    "Snack",
                                    "Plate",
                                    feat.price
                                  )
                                }
                                className="inline-flex items-center gap-1.5 bg-[#f5e6d3] text-[#a93215] px-4 py-2 font-subdisplay text-xs uppercase tracking-[0.16em] font-bold hover:bg-white transition-colors cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Add to List</span>
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
            </div>
          );
        })}
      </div>

      {/* Mobile Floating Menu Index (original printed-menu-inspired popover) */}
      <AnimatePresence>
        {mobileIndexOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden fixed inset-0 z-[55] bg-[#140a06]/45 backdrop-blur-[1.5px]"
            onClick={() => setMobileIndexOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {menuInView && !isOrderDrawerOpen && (
          <div
            className={`md:hidden fixed right-4 z-[60] flex flex-col items-end gap-3 transition-[bottom] duration-300 no-print ${
              totalCount > 0 ? "bottom-[4.85rem]" : "bottom-5"
            }`}
          >
            <AnimatePresence>
              {mobileIndexOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.96 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "bottom right" }}
                  className="w-[min(82vw,290px)] max-h-[60svh] overflow-y-auto overscroll-contain bg-[#24140e] text-[#f5e6d3] border-2 border-[#dc8657]/55 shadow-[0_24px_56px_rgba(20,10,6,0.55)] paper-texture on-dark"
                  role="dialog"
                  aria-label="Jump to menu section"
                >
                  <div className="relative z-10 px-4 py-3 bg-[#a93215] border-b border-[#dc8657]/35 flex items-center justify-between">
                    <span className="font-subdisplay text-[11px] uppercase tracking-[0.24em] font-bold text-[#f5e6d3]">
                      Menu Index
                    </span>
                    <span className="font-subdisplay text-[11px] uppercase tracking-[0.16em] text-[#f7c89b] tabular-nums">
                      {TOTAL_MENU_ITEMS} items
                    </span>
                  </div>

                  <ul className="relative z-10 py-1.5 divide-y divide-[#f5e6d3]/10">
                    {MENU_CATEGORIES.map((cat) => {
                      const isActive = activeCat === cat.id;
                      const filteredMatch = filteredCategories.find(
                        (c) => c.id === cat.id
                      );
                      const count =
                        normalizedQuery.length > 0 || filterMode !== "all"
                          ? filteredMatch?.items.length ?? 0
                          : cat.items.length;
                      const disabled =
                        count === 0 &&
                        (normalizedQuery.length > 0 || filterMode !== "all");
                      const hasNew = cat.items.some((it) => it.isNew);

                      return (
                        <li key={cat.id}>
                          <button
                            type="button"
                            disabled={disabled}
                            onClick={() => jumpToCategory(cat.id)}
                            className={`w-full px-4 py-2.5 flex items-center gap-2.5 text-left transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                              isActive
                                ? "bg-[#352017] text-[#f7c89b] border-l-[3px] border-[#dc8657]"
                                : "text-[#f5e6d3]/90 hover:bg-[#352017]/60 border-l-[3px] border-transparent"
                            }`}
                          >
                            <span
                              className={`text-sm tracking-wide truncate ${
                                isActive
                                  ? "font-bold"
                                  : "font-medium"
                              }`}
                            >
                              {cat.shortLabel}
                            </span>

                            {hasNew && (
                              <span className="shrink-0 text-[9px] font-subdisplay font-bold uppercase tracking-[0.14em] px-1.5 py-0.5 bg-[#a93215] text-[#f5e6d3]">
                                New
                              </span>
                            )}

                            <span
                              className="flex-1 h-px border-b border-dotted border-[#f5e6d3]/25 mx-1"
                              aria-hidden="true"
                            />

                            <span
                              className={`font-subdisplay text-xs tabular-nums shrink-0 ${
                                isActive
                                  ? "text-[#f7c89b] font-bold"
                                  : "text-[#f5e6d3]/65"
                              }`}
                            >
                              {count}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.92 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setMobileIndexOpen((prev) => !prev)}
              aria-expanded={mobileIndexOpen}
              aria-label={
                mobileIndexOpen ? "Close menu index" : "Open menu index"
              }
              className={`inline-flex items-center gap-2 px-4 py-3 border-2 shadow-[0_12px_28px_rgba(36,20,14,0.42)] font-subdisplay text-xs uppercase tracking-[0.18em] font-bold transition-colors cursor-pointer ${
                mobileIndexOpen
                  ? "bg-[#a93215] text-[#f5e6d3] border-[#f5e6d3]/50"
                  : "bg-[#24140e] text-[#f5e6d3] border-[#dc8657]/65 hover:bg-[#352017]"
              }`}
            >
              {mobileIndexOpen ? (
                <X className="w-4 h-4 text-[#f7c89b]" aria-hidden="true" />
              ) : (
                <UtensilsCrossed
                  className="w-4 h-4 text-[#f7c89b]"
                  aria-hidden="true"
                />
              )}
              <span>{mobileIndexOpen ? "Close" : "items"}</span>
            </motion.button>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

interface MenuRowProps {
  item: MenuItem;
  category: MenuCategory;
  isPizza: boolean;
  pizzaSizeFocus: PizzaSizeFocus;
  qtyByKey: Map<string, number>;
  justAddedKey: string | null;
  onAdd: (
    itemId: string,
    name: string,
    categoryTitle: string,
    variantLabel: string,
    price: number
  ) => void;
  onUpdateQty: (key: string, delta: number) => void;
}

function MenuRow({
  item,
  category,
  isPizza,
  pizzaSizeFocus,
  qtyByKey,
  justAddedKey,
  onAdd,
  onUpdateQty,
}: MenuRowProps) {
  if (isPizza && item.variants.length === 2) {
    const [v8, v12] = item.variants;
    const key8 = `${item.id}::${v8.label}`;
    const key12 = `${item.id}::${v12.label}`;
    const qty8 = qtyByKey.get(key8) ?? 0;
    const qty12 = qtyByKey.get(key12) ?? 0;
    const totalItemQty = qty8 + qty12;

    return (
      <li className="py-3.5 md:py-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-x-4 gap-y-2 group">
        <div className="flex items-center gap-2.5 min-w-0">
          <VegMark />
          <span className="font-medium text-base md:text-[17px] text-[#301a11] leading-snug">
            {item.name}
          </span>
          {item.isNew && <NewBurstBadge label="NEW" tone="red" size="sm" />}
          {totalItemQty > 0 && (
            <span className="text-[11px] font-subdisplay font-bold uppercase tracking-wider bg-[#301a11] text-[#f5e6d3] px-1.5 py-0.5 tabular-nums">
              ×{totalItemQty}
            </span>
          )}
        </div>

        {/* Dot leader line on desktop */}
        <span
          className="hidden sm:block flex-1 h-4 menu-leader mx-2"
          aria-hidden="true"
        />

        <div className="flex items-center gap-2 sm:gap-3 ml-auto shrink-0">
          {qty8 > 0 ? (
            <div
              className={`inline-flex items-center border border-[#a93215] bg-[#faf2e8] ${
                pizzaSizeFocus === '12"'
                  ? "opacity-35 text-[#6f4837]"
                  : "text-[#a93215]"
              }`}
              role="group"
              aria-label={`Quantity controls for 8 inch ${item.name}`}
            >
              <button
                type="button"
                onClick={() => onUpdateQty(key8, -1)}
                aria-label={`Remove one 8 inch ${item.name}`}
                className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#ead5bc] transition-colors cursor-pointer"
              >
                <Minus className="w-3 h-3" aria-hidden="true" />
              </button>
              <span className="px-1.5 text-xs font-subdisplay font-bold tabular-nums">
                <span className="sm:hidden text-[10px] font-normal text-[#6f4837] mr-1">
                  8&Prime;
                </span>
                {qty8}
              </span>
              <button
                type="button"
                onClick={() =>
                  onAdd(item.id, item.name, category.title, v8.label, v8.price)
                }
                aria-label={`Add one more 8 inch ${item.name}`}
                className={`w-7 h-7 inline-flex items-center justify-center transition-colors cursor-pointer ${
                  justAddedKey === key8
                    ? "bg-[#3e5b32] text-[#f5e6d3]"
                    : "hover:bg-[#ead5bc]"
                }`}
              >
                {justAddedKey === key8 ? (
                  <Check className="w-3 h-3" aria-hidden="true" />
                ) : (
                  <Plus className="w-3 h-3" aria-hidden="true" />
                )}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() =>
                onAdd(item.id, item.name, category.title, v8.label, v8.price)
              }
              aria-label={`Add 8 inch ${item.name} (₹${v8.price}) to table order list`}
              className={`inline-flex items-center gap-1 px-2 py-1 text-sm md:text-base font-subdisplay font-bold tabular-nums border border-transparent hover:border-[#a93215] hover:bg-[#faf2e8] transition-all cursor-pointer ${
                pizzaSizeFocus === '12"'
                  ? "opacity-35 text-[#6f4837]"
                  : "text-[#a93215]"
              }`}
            >
              <span className="sm:hidden text-[11px] font-normal text-[#6f4837] mr-0.5">
                8&Prime;
              </span>
              <span>
                {SITE_CONFIG.currencySymbol}
                {v8.price}
              </span>
              <Plus className="w-3 h-3 opacity-50 group-hover:opacity-100" />
            </button>
          )}

          {qty12 > 0 ? (
            <div
              className={`inline-flex items-center border border-[#301a11] bg-[#faf2e8] ${
                pizzaSizeFocus === '8"'
                  ? "opacity-35 text-[#6f4837]"
                  : "text-[#301a11]"
              }`}
              role="group"
              aria-label={`Quantity controls for 12 inch ${item.name}`}
            >
              <button
                type="button"
                onClick={() => onUpdateQty(key12, -1)}
                aria-label={`Remove one 12 inch ${item.name}`}
                className="w-7 h-7 inline-flex items-center justify-center hover:bg-[#ead5bc] transition-colors cursor-pointer"
              >
                <Minus className="w-3 h-3" aria-hidden="true" />
              </button>
              <span className="px-1.5 text-xs font-subdisplay font-bold tabular-nums">
                <span className="sm:hidden text-[10px] font-normal text-[#6f4837] mr-1">
                  12&Prime;
                </span>
                {qty12}
              </span>
              <button
                type="button"
                onClick={() =>
                  onAdd(item.id, item.name, category.title, v12.label, v12.price)
                }
                aria-label={`Add one more 12 inch ${item.name}`}
                className={`w-7 h-7 inline-flex items-center justify-center transition-colors cursor-pointer ${
                  justAddedKey === key12
                    ? "bg-[#3e5b32] text-[#f5e6d3]"
                    : "hover:bg-[#ead5bc]"
                }`}
              >
                {justAddedKey === key12 ? (
                  <Check className="w-3 h-3" aria-hidden="true" />
                ) : (
                  <Plus className="w-3 h-3" aria-hidden="true" />
                )}
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() =>
                onAdd(item.id, item.name, category.title, v12.label, v12.price)
              }
              aria-label={`Add 12 inch ${item.name} (₹${v12.price}) to table order list`}
              className={`inline-flex items-center gap-1 px-2 py-1 text-sm md:text-base font-subdisplay font-bold tabular-nums border border-transparent hover:border-[#a93215] hover:bg-[#faf2e8] transition-all cursor-pointer ${
                pizzaSizeFocus === '8"'
                  ? "opacity-35 text-[#6f4837]"
                  : "text-[#301a11]"
              }`}
            >
              <span className="sm:hidden text-[11px] font-normal text-[#6f4837] mr-0.5">
                12&Prime;
              </span>
              <span>
                {SITE_CONFIG.currencySymbol}
                {v12.price}
              </span>
              <Plus className="w-3 h-3 opacity-50 group-hover:opacity-100" />
            </button>
          )}
        </div>
      </li>
    );
  }

  const single = item.variants[0];
  const key = `${item.id}::${single.label}`;
  const qty = qtyByKey.get(key) ?? 0;
  const added = justAddedKey === key;

  return (
    <li className="py-3.5 md:py-4 flex items-center justify-between gap-x-3 group">
      <div className="flex items-center gap-2.5 min-w-0">
        <VegMark />
        <span className="font-medium text-base md:text-[17px] text-[#301a11] leading-snug">
          {item.name}
        </span>
        {item.isJain && (
          <span className="text-[10px] font-subdisplay font-bold uppercase tracking-[0.14em] px-1.5 py-0.5 border border-[#3e5b32] text-[#3e5b32]">
            Jain
          </span>
        )}
        {item.isNew && <NewBurstBadge label="NEW" tone="red" size="sm" />}
        {qty > 0 && (
          <span className="text-[11px] font-subdisplay font-bold uppercase tracking-wider bg-[#301a11] text-[#f5e6d3] px-1.5 py-0.5 tabular-nums">
            ×{qty}
          </span>
        )}
      </div>

      <span
        className="hidden sm:block flex-1 h-4 menu-leader mx-2"
        aria-hidden="true"
      />

      <div className="flex items-center gap-3 shrink-0">
        <span className="font-subdisplay font-bold text-base md:text-[17px] text-[#a93215] tabular-nums">
          {SITE_CONFIG.currencySymbol}
          {single.price}
        </span>
        {qty > 0 ? (
          <div
            className="inline-flex items-center border border-[#a93215] bg-[#faf2e8]"
            role="group"
            aria-label={`Quantity controls for ${item.name}`}
          >
            <button
              type="button"
              onClick={() => onUpdateQty(key, -1)}
              aria-label={`Remove one ${item.name}`}
              className="w-8 h-8 inline-flex items-center justify-center text-[#a93215] hover:bg-[#ead5bc] transition-colors cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <span className="w-7 text-center font-subdisplay text-xs font-bold text-[#301a11] tabular-nums">
              {qty}
            </span>
            <button
              type="button"
              onClick={() =>
                onAdd(
                  item.id,
                  item.name,
                  category.title,
                  single.label,
                  single.price
                )
              }
              aria-label={`Add one more ${item.name}`}
              className={`w-8 h-8 inline-flex items-center justify-center transition-colors cursor-pointer ${
                added
                  ? "bg-[#3e5b32] text-[#f5e6d3]"
                  : "bg-[#a93215] text-[#f5e6d3] hover:bg-[#7f210c]"
              }`}
            >
              {added ? (
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() =>
              onAdd(
                item.id,
                item.name,
                category.title,
                single.label,
                single.price
              )
            }
            aria-label={`Add ${item.name} (₹${single.price}) to table order list`}
            className="w-8 h-8 inline-flex items-center justify-center border border-[#a93215]/35 text-[#a93215] hover:bg-[#a93215] hover:text-[#f5e6d3] hover:border-[#a93215] transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </li>
  );
}
