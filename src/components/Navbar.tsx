"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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

  const closeMobileMenu = () => {
    document.body.style.overflow = "";
    setMobileOpen(false);
  };

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        document.body.style.overflow = "";
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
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
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 group"
            aria-label="The Corner Pizzeria home"
          >
            <CornerLogo
              variant={scrolled ? "badge" : "badge"}
              className={`shrink-0 transition-transform duration-300 group-hover:-rotate-3 ${
                scrolled ? "w-10 h-10" : "w-12 h-12"
              }`}
            />
            <div
              className={`flex flex-col leading-none transition-all duration-300 ${
                scrolled
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-2 pointer-events-none sm:opacity-100 sm:translate-x-0 sm:pointer-events-auto"
              }`}
            >
              <span className="font-display text-[17px] sm:text-lg tracking-wide uppercase truncate">
                {SITE_CONFIG.shortName}
              </span>
              <span
                className={`font-subdisplay text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] whitespace-nowrap ${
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
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-[70] md:hidden flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="fixed inset-0 bg-[#140a06]/55 backdrop-blur-[2px]"
              onClick={closeMobileMenu}
              aria-hidden="true"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-[min(80vw,320px)] h-full bg-[#a93215] text-[#f5e6d3] border-l-2 border-[#f5e6d3]/25 shadow-2xl flex flex-col justify-between p-6 overflow-y-auto overscroll-contain paper-texture on-dark"
            >
              <div className="relative z-10 flex items-center justify-between pb-4 border-b border-[#f5e6d3]/20">
                <div className="flex items-center gap-2.5">
                  <CornerLogo variant="badge" className="w-10 h-10 shrink-0" />
                  <span className="font-display text-base uppercase tracking-wide">
                    {SITE_CONFIG.shortName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  className="w-10 h-10 inline-flex items-center justify-center border border-[#f5e6d3]/40 text-[#f5e6d3] hover:bg-[#f5e6d3]/12 transition-colors cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="relative z-10 flex flex-col gap-1 my-auto py-8">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: 0.08 + idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-display text-4xl uppercase tracking-wide py-2 border-b border-[#f5e6d3]/20 hover:pl-2 transition-all"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.a
                  href={SITE_CONFIG.links.menuPdf}
                  download="The-Corner-Pizzeria-Menu.pdf"
                  onClick={closeMobileMenu}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.28,
                    delay: 0.08 + NAV_LINKS.length * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="mt-5 font-subdisplay text-xs uppercase tracking-[0.2em] text-[#f5e6d3]/85 underline underline-offset-4"
                >
                  Download Printed Menu (PDF)
                </motion.a>
              </nav>

              <div className="relative z-10 flex flex-col gap-2 text-[11px] uppercase tracking-[0.16em] text-[#f5e6d3]/85 border-t border-[#f5e6d3]/25 pt-4">
                <span>
                  {SITE_CONFIG.address.street}, {SITE_CONFIG.address.city}
                </span>
                <a
                  href={SITE_CONFIG.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white w-fit"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
