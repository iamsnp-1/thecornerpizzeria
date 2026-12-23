import Link from "next/link";
import { CornerLogo } from "@/components/CornerLogo";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#f5e6d3] text-[#301a11] flex flex-col items-center justify-center px-6 text-center paper-texture">
      <div className="relative z-10 flex flex-col items-center">
        <CornerLogo variant="badge" className="w-20 h-20 mb-6" />
        <p className="font-subdisplay text-xs uppercase tracking-[0.26em] text-[#a93215] font-semibold">
          404 • Wrong Turn
        </p>
        <h1 className="font-display text-6xl md:text-7xl uppercase text-[#a93215] mt-2">
          Slice Not Found
        </h1>
        <p className="mt-4 text-sm md:text-base text-[#6f4837] max-w-sm">
          The page you are looking for moved or does not exist. Head back to our
          wood-fired sourdough menu.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center bg-[#a93215] text-[#f5e6d3] px-7 py-3.5 font-subdisplay text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#7f210c] transition-colors"
        >
          Back to Menu
        </Link>
      </div>
    </main>
  );
}
