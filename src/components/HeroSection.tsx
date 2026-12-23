import Image from "next/image";
import { ArrowDown, MapPin, FileDown } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { NewBurstBadge } from "./NewBurstBadge";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative bg-[#a93215] text-[#f5e6d3] pt-28 md:pt-32 pb-16 md:pb-24 overflow-hidden paper-texture on-dark"
    >
      {/* Subtle warm radial depth echoing the printed menu's terracotta-to-burnt-orange wash */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full opacity-35"
        style={{
          background:
            "radial-gradient(circle, #dc8657 0%, rgba(169,50,21,0) 70%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(circle, #7f210c 0%, rgba(169,50,21,0) 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left editorial poster typography column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2.5 border border-[#f5e6d3]/35 px-3.5 py-1.5 mb-6">
              <span
                className="w-2 h-2 rounded-full bg-[#f5e6d3]"
                aria-hidden="true"
              />
              <span className="font-subdisplay text-xs uppercase tracking-[0.22em] text-[#f5e6d3]">
                {SITE_CONFIG.eyebrow}
              </span>
            </div>

            <h1 className="font-display uppercase leading-[0.9] tracking-[0.01em] text-[#f5e6d3]">
              <span className="block text-[clamp(3.6rem,9.5vw,6.8rem)]">
                Sourdough
              </span>
              <span className="block text-[clamp(3.6rem,9.5vw,6.8rem)] text-[#f7c89b]">
                Pizza.
              </span>
              <span className="block text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.06] mt-3 text-[#f5e6d3]/95">
                Baked fresh at the corner.
              </span>
            </h1>

            <p className="mt-6 text-base md:text-lg text-[#f5e6d3]/88 max-w-md leading-relaxed">
              Wood-fired 8&Prime; &amp; 12&Prime; sourdough pies with Jain
              options, new gourmet burgers, garlic bread, Maggi, house mocktails,
              and brownies — all in one easy-to-browse menu.
            </p>

            {/* Primary CTA group */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#menu"
                className="inline-flex items-center gap-2.5 bg-[#f5e6d3] text-[#a93215] px-7 py-4 font-subdisplay text-sm uppercase tracking-[0.18em] font-bold hover:bg-[#faf2e8] transition-colors"
              >
                <span>Explore Full Menu</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.links.menuPdf}
                download="The-Corner-Pizzeria-Menu.pdf"
                className="inline-flex items-center gap-2 border border-[#f5e6d3]/55 text-[#f5e6d3] px-5 py-4 font-subdisplay text-sm uppercase tracking-[0.16em] font-semibold hover:bg-[#f5e6d3]/12 transition-colors"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                <span>PDF Menu</span>
              </a>
            </div>

            {/* Quiet verified location stamp */}
            <div className="mt-8 pt-6 border-t border-[#f5e6d3]/22 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-subdisplay uppercase tracking-[0.18em] text-[#f5e6d3]/85">
              <a
                href={SITE_CONFIG.links.googleShare}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{SITE_CONFIG.address.street}, {SITE_CONFIG.address.city}</span>
              </a>
              <span>Jain Options Available</span>
              <span>100% Vegetarian</span>
            </div>
          </div>

          {/* Right asymmetric visual collage mimicking the bold PDF composition */}
          <div className="lg:col-span-6 relative">
            {/* Organic cream crescent arch hugging primary pizza photo cleanly */}
            <div
              className="hidden sm:block absolute -inset-3 md:-inset-4 rounded-[38%_62%_50%_50%/48%_42%_58%_52%] bg-[#f5e6d3] rotate-[1.5deg]"
              aria-hidden="true"
            />

            {/* Primary signature sourdough pizza frame */}
            <div className="relative z-10 overflow-hidden aspect-[4/3] sm:aspect-[5/4] border-4 border-[#f5e6d3] bg-[#24140e] shadow-[0_24px_60px_rgba(36,20,14,0.38)] rounded-[28px] sm:rounded-[38%_62%_50%_50%/48%_42%_58%_52%]">
              <Image
                src="/images/pizza-pesto-studio.webp"
                alt="Freshly baked Pesto Delight sourdough pizza on a wooden board at The Corner Pizzeria"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Stamp badge echoing "ALL NEW 5 CHEESE" / "PESTO DELIGHT" from menu 1.1.pdf */}
            <div className="absolute -top-4 -right-1 sm:top-2 sm:-right-3 z-20 flex items-center gap-2 bg-[#7f210c] text-[#f5e6d3] border-2 border-[#f5e6d3] px-3.5 py-2 rotate-3 shadow-lg">
              <NewBurstBadge label="NEW" tone="cream" size="sm" />
              <div className="leading-tight">
                <span className="block font-display text-lg uppercase tracking-wide">
                  5 Cheese &amp; Pesto
                </span>
                <span className="block font-subdisplay text-[10px] uppercase tracking-[0.2em] text-[#f5e6d3]/85">
                  8&Prime; &amp; 12&Prime; Sourdough
                </span>
              </div>
            </div>

            {/* Overlapping authentic real café cheese-pull polaroid inset */}
            <div className="hidden sm:block absolute -bottom-10 -left-8 z-20 w-44 md:w-52 bg-[#faf2e8] p-2 pb-7 shadow-[0_18px_40px_rgba(36,20,14,0.45)] -rotate-6 border border-[#301a11]/10">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src="/images/pizza-veggie-pull.webp"
                  alt="Authentic melted cheese pull on a Veggie Paradise sourdough pizza from our oven"
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 font-subdisplay text-[10.5px] uppercase tracking-[0.18em] text-[#a93215] font-semibold text-center">
                Fresh from our oven
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle marquee strip of menu categories at base of hero */}
      <div className="relative z-10 mt-14 md:mt-20 border-y border-[#f5e6d3]/25 py-3 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between gap-6 overflow-x-auto no-scrollbar font-subdisplay text-xs md:text-sm uppercase tracking-[0.26em] text-[#f5e6d3]/90 whitespace-nowrap">
          <span>Sourdough Pizza</span>
          <span aria-hidden="true">•</span>
          <span>Burgers</span>
          <span aria-hidden="true">•</span>
          <span>Garlic Bread</span>
          <span aria-hidden="true">•</span>
          <span>Sandwiches</span>
          <span aria-hidden="true">•</span>
          <span>Maggi</span>
          <span aria-hidden="true">•</span>
          <span>Fries</span>
          <span aria-hidden="true">•</span>
          <span>Beverages</span>
          <span aria-hidden="true">•</span>
          <span>Desserts</span>
          <span aria-hidden="true">•</span>
          <span>Mocktails</span>
        </div>
      </div>
    </section>
  );
}
