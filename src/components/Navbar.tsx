"use client";

import { useEffect, useState } from "react";
import { Menu, X, ClipboardList, Instagram } from "lucide-react";
import { CornerLogo } from "./CornerLogo";
import { useOrderList } from "./OrderListContext";
import { SITE_CONFIG } from "@/data/site";

const NAV_LINKS = [
  { href: "#menu", label: "Menu" },
  { href: "#story", label: "Our Place" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit Us" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { totalCount, openDrawer } = useOrderList();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#f5e6d3]/96 border-b border-[#a93215]/20 py-2.5 text-[#301a11]"
            : "bg-transparent py-4 text-[#f5e6d3]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-10 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="flex items-center gap-3 shrink-0 group"
            aria-label="The Corner Pizzeria home"
          >
            <CornerLogo
              variant={scrolled ? "badge" : "badge"}
              className={`transition-transform duration-300 group-hover:-rotate-3 ${
                scrolled ? "w-10 h-10" : "w-12 h-12"
              }`}
            />
            <div className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-lg tracking-wide uppercase">
                {SITE_CONFIG.shortName}
              </span>
              <span
                className={`font-subdisplay text-[11px] uppercase tracking-[0.22em] ${
                  scrolled ? "text-[#a93215]" : "text-[#f5e6d3]/85"
                }`}
              >
                Pizzeria • Dhule
              </span>
            </div>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-subdisplay text-sm uppercase tracking-[0.16em] font-medium transition-opacity hover:opacity-70 ${
                  link.href === "#menu"
                    ? scrolled
                      ? "text-[#a93215] font-semibold"
                      : "underline underline-offset-4 decoration-[#f5e6d3]/70"
                    : ""
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={openDrawer}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-subdisplay uppercase tracking-[0.15em] font-semibold border transition-colors cursor-pointer ${
                scrolled
                  ? "bg-[#a93215] text-[#f5e6d3] border-[#a93215] hover:bg-[#7f210c]"
                  : "bg-[#f5e6d3] text-[#a93215] border-[#f5e6d3] hover:bg-[#faf2e8]"
              }`}
              aria-label={`Open table order list (${totalCount} items)`}
            >
              <ClipboardList className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">My List</span>
              <span
                className={`inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1 text-[11px] font-bold tabular-nums ${
                  scrolled
                    ? "bg-[#f5e6d3] text-[#a93215]"
                    : "bg-[#a93215] text-[#f5e6d3]"
                }`}
              >
                {totalCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`md:hidden inline-flex items-center justify-center w-10 h-10 border cursor-pointer ${
                scrolled
                  ? "border-[#a93215]/30 text-[#301a11]"
                  : "border-[#f5e6d3]/40 text-[#f5e6d3]"
              }`}
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-height editorial menu overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[70] bg-[#a93215] text-[#f5e6d3] flex flex-col justify-between p-6 paper-texture on-dark"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="relative z-10 flex items-center justify-between">
            <CornerLogo variant="badge" className="w-12 h-12" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="w-11 h-11 inline-flex items-center justify-center border border-[#f5e6d3]/40 text-[#f5e6d3] cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="relative z-10 flex flex-col gap-3 my-auto py-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-display text-5xl uppercase tracking-wide py-1 border-b border-[#f5e6d3]/20 hover:pl-2 transition-all"
              >
                {link.label}
              </a>
            ))}
            <a
              href={SITE_CONFIG.links.menuPdf}
              download="The-Corner-Pizzeria-Menu.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-4 font-subdisplay text-sm uppercase tracking-[0.2em] text-[#f5e6d3]/85 underline underline-offset-4"
            >
              Download Printed Menu (PDF)
            </a>
          </nav>

          <div className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-[#f5e6d3]/85 border-t border-[#f5e6d3]/25 pt-4">
            <span>{SITE_CONFIG.address.street}, {SITE_CONFIG.address.city}</span>
            <a
              href={SITE_CONFIG.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
