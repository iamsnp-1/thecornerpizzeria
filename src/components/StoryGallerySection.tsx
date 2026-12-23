"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Flame } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/gallery";
import { RevealOnScroll } from "./RevealOnScroll";

type GalleryFilter = "all" | "space" | "food";

export function StoryGallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.group === filter);

  const activeItem: GalleryItem | null =
    lightboxIndex !== null ? visibleItems[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight")
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      if (e.key === "ArrowLeft")
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, visibleItems.length]);

  return (
    <section
      id="story"
      className="relative bg-[#24140e] text-[#f5e6d3] py-16 md:py-24 on-dark"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
        {/* Our Wood-Fired Corner Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 md:pb-24 border-b border-[#f5e6d3]/15">
          <RevealOnScroll className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-[#dc8657] font-subdisplay text-xs uppercase tracking-[0.24em] font-semibold mb-4">
              <Flame className="w-4 h-4" aria-hidden="true" />
              <span>Real Photos • Choriya Nagar, Dhule</span>
            </div>
            <h2 className="font-display text-[clamp(2.8rem,6.2vw,4.8rem)] leading-[0.9] uppercase text-[#f5e6d3]">
              Open Air.
              <br />
              <span className="text-[#dc8657]">Wood Fire.</span>
              <br />
              Warm Evenings.
            </h2>
            <p className="mt-6 text-base text-[#f5e6d3]/80 leading-relaxed max-w-md">
              Tucked beneath bamboo roofing, woven lanterns, and warm string
              lights, The Corner Pizzeria bakes every sourdough pie to order in
              a real brick dome wood-fired oven. Pull up a corner table, order
              two pies for the middle, and stay awhile.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6 font-subdisplay text-xs uppercase tracking-[0.2em] text-[#f5e6d3]/75">
              <span>Live Brick Oven</span>
              <span>•</span>
              <span>Garden Seating</span>
              <span>•</span>
              <span>Jain Options</span>
            </div>
          </RevealOnScroll>

          <RevealOnScroll
            delayMs={120}
            className="lg:col-span-7 grid grid-cols-12 gap-4 md:gap-5 items-end"
          >
            <div className="col-span-7 relative aspect-[4/5] sm:aspect-[4/4] overflow-hidden border border-[#f5e6d3]/15 bg-[#352017]">
              <Image
                src="/images/wood-fired-oven.webp"
                alt="Brick dome wood-fired oven lit inside The Corner Pizzeria open kitchen"
                fill
                sizes="(max-width: 1024px) 60vw, 35vw"
                className="object-cover"
                style={{ objectPosition: "center center" }}
              />
            </div>
            <div className="col-span-5 relative aspect-[3/4] overflow-hidden border border-[#f5e6d3]/15 bg-[#352017]">
              <Image
                src="/images/patio-evening.webp"
                alt="Warm string lights over bamboo seating at The Corner Pizzeria patio"
                fill
                sizes="(max-width: 1024px) 40vw, 25vw"
                className="object-cover"
              />
            </div>
          </RevealOnScroll>
        </div>

        {/* Real Photo Gallery */}
        <div id="gallery" className="pt-16 md:pt-20 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10">
            <div>
              <p className="font-subdisplay text-xs uppercase tracking-[0.24em] text-[#dc8657] font-semibold">
                Inside The Corner
              </p>
              <h3 className="font-display text-4xl md:text-5xl uppercase text-[#f5e6d3] mt-1">
                Photo Gallery
              </h3>
            </div>

            <div className="flex items-center gap-2" role="group" aria-label="Filter gallery photos">
              {(
                [
                  { id: "all", label: "All Photos" },
                  { id: "food", label: "From The Oven" },
                  { id: "space", label: "The Patio" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setFilter(tab.id);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 font-subdisplay text-xs uppercase tracking-[0.16em] font-semibold border transition-colors cursor-pointer ${
                    filter === tab.id
                      ? "bg-[#f5e6d3] text-[#24140e] border-[#f5e6d3]"
                      : "border-[#f5e6d3]/25 text-[#f5e6d3]/85 hover:border-[#f5e6d3]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-4">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="group relative aspect-[4/4] overflow-hidden bg-[#352017] border border-[#f5e6d3]/12 text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#f5e6d3]"
                aria-label={`View photo: ${item.caption}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  style={
                    item.objectPosition
                      ? { objectPosition: item.objectPosition }
                      : undefined
                  }
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#160b07]/90 via-[#160b07]/45 to-transparent p-3 pt-10 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                  <p className="font-subdisplay text-[11px] uppercase tracking-[0.14em] text-[#f5e6d3] leading-snug">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[80] bg-[#140a06]/95 flex flex-col items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center border border-[#f5e6d3]/35 text-[#f5e6d3] hover:bg-[#f5e6d3]/15 cursor-pointer"
            aria-label="Close photo preview"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative w-full max-w-4xl aspect-[4/3] max-h-[76vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>

          <div
            className="mt-4 flex items-center justify-between gap-6 w-full max-w-4xl text-[#f5e6d3]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + visibleItems.length) %
                    visibleItems.length
                )
              }
              className="inline-flex items-center gap-1 border border-[#f5e6d3]/30 px-3 py-2 text-xs font-subdisplay uppercase tracking-[0.16em] hover:bg-[#f5e6d3]/12 cursor-pointer"
              aria-label="Previous photo"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Prev</span>
            </button>

            <p className="text-center text-xs sm:text-sm font-subdisplay uppercase tracking-[0.16em] text-[#f5e6d3]/90">
              {activeItem.caption}
            </p>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
              }
              className="inline-flex items-center gap-1 border border-[#f5e6d3]/30 px-3 py-2 text-xs font-subdisplay uppercase tracking-[0.16em] hover:bg-[#f5e6d3]/12 cursor-pointer"
              aria-label="Next photo"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
