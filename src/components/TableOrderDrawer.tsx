"use client";

import { useEffect, useState } from "react";
import {
  X,
  Plus,
  Minus,
  Trash2,
  Copy,
  Check,
  Info,
  ClipboardList,
} from "lucide-react";
import { useOrderList } from "./OrderListContext";
import { SITE_CONFIG } from "@/data/site";

export function TableOrderDrawer() {
  const {
    items,
    totalCount,
    totalPrice,
    isOpen,
    openDrawer,
    closeDrawer,
    updateQty,
    removeItem,
    clearList,
  } = useOrderList();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, closeDrawer]);

  const handleCopy = async () => {
    if (items.length === 0) return;
    const lines = [
      `${SITE_CONFIG.name} — Table Order Notes:`,
      ...items.map(
        (it) =>
          `• ${it.quantity}× ${it.name}${
            it.variantLabel !== "Regular" &&
            it.variantLabel !== "Serving" &&
            it.variantLabel !== "Plate"
              ? ` (${it.variantLabel})`
              : ""
          } — ${SITE_CONFIG.currencySymbol}${it.price * it.quantity}`
      ),
      `Estimated Total: ${SITE_CONFIG.currencySymbol}${totalPrice}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <>
      {/* Subtle floating mobile bar when diner has shortlisted items */}
      {totalCount > 0 && !isOpen && (
        <button
          type="button"
          onClick={openDrawer}
          className="fixed bottom-4 inset-x-4 sm:inset-x-auto sm:right-6 sm:bottom-6 z-40 inline-flex items-center justify-between gap-4 bg-[#24140e] text-[#f5e6d3] px-5 py-3.5 border-2 border-[#f5e6d3]/25 shadow-[0_14px_34px_rgba(36,20,14,0.45)] hover:bg-[#352017] transition-colors cursor-pointer no-print"
          aria-label="Open your saved table order list"
        >
          <span className="inline-flex items-center gap-2.5 font-subdisplay text-xs uppercase tracking-[0.18em] font-semibold">
            <ClipboardList className="w-4 h-4 text-[#f7c89b]" />
            <span>
              {totalCount} {totalCount === 1 ? "item" : "items"} in list
            </span>
          </span>
          <span className="font-subdisplay text-sm font-bold text-[#f7c89b] tabular-nums">
            {SITE_CONFIG.currencySymbol}
            {totalPrice} →
          </span>
        </button>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-[75] flex justify-end bg-[#140a06]/60"
          role="dialog"
          aria-modal="true"
          aria-label="Table order reference list"
          onClick={closeDrawer}
        >
          <aside
            className="w-full max-w-md h-full bg-[#faf2e8] text-[#301a11] flex flex-col border-l-2 border-[#a93215] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="px-6 py-5 bg-[#a93215] text-[#f5e6d3] flex items-center justify-between">
              <div>
                <h2 className="font-display text-2xl uppercase tracking-wide">
                  Table Order List
                </h2>
                <p className="text-[11px] font-subdisplay uppercase tracking-[0.18em] text-[#f5e6d3]/85">
                  {totalCount} {totalCount === 1 ? "item" : "items"} saved
                </p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                className="w-10 h-10 inline-flex items-center justify-center border border-[#f5e6d3]/35 hover:bg-[#f5e6d3]/15 cursor-pointer"
                aria-label="Close list drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </header>

            {/* Clear waiter-reference notice requested by user */}
            <div className="px-6 py-3.5 bg-[#ead5bc] border-b border-[#a93215]/25 flex items-start gap-2.5 text-xs text-[#301a11] leading-relaxed">
              <Info
                className="w-4 h-4 text-[#a93215] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>
                <strong className="font-semibold text-[#a93215]">
                  Not for online ordering.
                </strong>{" "}
                Use this list simply as a handy reference to tell your order to
                our waiter at your table.
              </p>
            </div>

            {/* Saved items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ClipboardList
                    className="w-10 h-10 text-[#a93215]/40 mb-3"
                    aria-hidden="true"
                  />
                  <p className="font-display text-2xl uppercase text-[#301a11]">
                    Your list is empty
                  </p>
                  <p className="mt-2 text-sm text-[#6f4837] max-w-xs">
                    Tap the <strong>+</strong> button next to any item on the
                    menu to keep track of what your table wants to order.
                  </p>
                  <a
                    href="#menu"
                    onClick={closeDrawer}
                    className="mt-6 bg-[#a93215] text-[#f5e6d3] px-5 py-2.5 font-subdisplay text-xs uppercase tracking-[0.18em] font-bold"
                  >
                    Browse Menu
                  </a>
                </div>
              ) : (
                <ul className="divide-y divide-[#a93215]/15">
                  {items.map((it) => (
                    <li key={it.key} className="py-4 flex items-center gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-sm text-[#301a11] leading-snug">
                          {it.name}
                        </p>
                        <p className="text-xs font-subdisplay uppercase tracking-[0.14em] text-[#6f4837] mt-0.5">
                          {it.categoryTitle}
                          {it.variantLabel !== "Regular" &&
                          it.variantLabel !== "Serving" &&
                          it.variantLabel !== "Plate"
                            ? ` • ${it.variantLabel}`
                            : ""}{" "}
                          • {SITE_CONFIG.currencySymbol}
                          {it.price}
                        </p>
                      </div>

                      <div className="flex items-center border border-[#a93215]/30 bg-white">
                        <button
                          type="button"
                          onClick={() => updateQty(it.key, -1)}
                          className="w-7 h-7 inline-flex items-center justify-center text-[#301a11] hover:bg-[#ead5bc] cursor-pointer"
                          aria-label={`Decrease quantity of ${it.name}`}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold tabular-nums">
                          {it.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(it.key, 1)}
                          className="w-7 h-7 inline-flex items-center justify-center text-[#301a11] hover:bg-[#ead5bc] cursor-pointer"
                          aria-label={`Increase quantity of ${it.name}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex flex-col items-end shrink-0 w-14">
                        <span className="font-subdisplay font-bold text-sm text-[#a93215] tabular-nums">
                          {SITE_CONFIG.currencySymbol}
                          {it.price * it.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(it.key)}
                          className="text-[#6f4837] hover:text-[#a93215] mt-1 cursor-pointer"
                          aria-label={`Remove ${it.name}`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="px-6 py-5 border-t-2 border-[#a93215]/25 bg-[#f5e6d3] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-subdisplay text-xs uppercase tracking-[0.2em] text-[#6f4837] font-semibold">
                    Estimated Subtotal
                  </span>
                  <span className="font-display text-3xl text-[#a93215] tabular-nums">
                    {SITE_CONFIG.currencySymbol}
                    {totalPrice}
                  </span>
                </div>
                <p className="text-[11px] text-[#6f4837]">
                  Menu prices shown before any applicable taxes or table notes.
                </p>
                <div className="flex items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#a93215] text-[#f5e6d3] px-4 py-3 font-subdisplay text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#7f210c] transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy List</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={clearList}
                    className="border border-[#a93215]/40 text-[#a93215] px-4 py-3 font-subdisplay text-xs uppercase tracking-[0.16em] font-semibold hover:bg-[#a93215]/10 cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </footer>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
