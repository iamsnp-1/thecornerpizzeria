import {
  MapPin,
  Instagram,
  ExternalLink,
  Clock,
  Phone,
  FileDown,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { CornerLogo } from "./CornerLogo";

export function LocationFooter() {
  return (
    <footer
      id="visit"
      className="relative bg-[#a93215] text-[#f5e6d3] pt-16 md:pt-24 pb-24 sm:pb-10 paper-texture on-dark"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-[#f5e6d3]/22">
          {/* Verified Location & Contact */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <p className="font-subdisplay text-xs uppercase tracking-[0.26em] text-[#f7c89b] font-semibold">
                Find Us In Dhule
              </p>
              <h2 className="font-display text-[clamp(2.8rem,6vw,4.6rem)] leading-[0.9] uppercase mt-2">
                Visit The Corner
              </h2>

              <div className="mt-8 space-y-5 text-sm md:text-base">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#f7c89b] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#f5e6d3]">
                      {SITE_CONFIG.address.street}
                    </p>
                    <p className="text-[#f5e6d3]/85">
                      {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state},{" "}
                      {SITE_CONFIG.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 text-[#f7c89b] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-[#f5e6d3]/85">
                    {SITE_CONFIG.hours.summary || SITE_CONFIG.hours.note}
                  </p>
                </div>

                {SITE_CONFIG.contact.phoneDisplay && (
                  <div className="flex items-center gap-3.5">
                    <Phone
                      className="w-5 h-5 text-[#f7c89b] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="hover:underline underline-offset-4 font-medium"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                )}

                <div className="flex items-center gap-3.5">
                  <Instagram
                    className="w-5 h-5 text-[#f7c89b] shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={SITE_CONFIG.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:underline underline-offset-4 font-medium"
                  >
                    {SITE_CONFIG.links.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.links.googleShare}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#f5e6d3] text-[#a93215] px-6 py-3.5 font-subdisplay text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#faf2e8] transition-colors"
              >
                <span>Google Maps Directions</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#f5e6d3]/55 text-[#f5e6d3] px-5 py-3.5 font-subdisplay text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#f5e6d3]/12 transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                <span>Follow Us</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7">
            <div className="relative block w-full h-[320px] sm:h-[380px] border-2 border-[#f5e6d3]/40 bg-[#7f210c] overflow-hidden">
              <iframe
                title="The Corner Pizzeria location on Google Maps"
                src={SITE_CONFIG.links.googleMapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0"
                style={{ width: "100%", height: "100%" }}
              />
            </div>
            <p className="mt-2.5 text-xs text-[#f5e6d3]/75 flex items-center justify-between gap-4">
              <span>{SITE_CONFIG.address.fullDisplay}</span>
              <a
                href={SITE_CONFIG.links.googleShare}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-white shrink-0"
              >
                Open in Maps
              </a>
            </p>
          </div>
        </div>

        {/* Bottom Brand Stamp & Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <CornerLogo variant="badge" className="w-12 h-12 shrink-0" />
            <div>
              <p className="font-display text-xl uppercase tracking-wide">
                {SITE_CONFIG.name}
              </p>
              <p className="text-xs font-subdisplay uppercase tracking-[0.2em] text-[#f5e6d3]/80">
                Sourdough Pizza • Burgers • Mocktails
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 font-subdisplay text-xs uppercase tracking-[0.18em] text-[#f5e6d3]/85">
            <a href="#menu" className="hover:text-white">
              Menu
            </a>
            <a href="#gallery" className="hover:text-white">
              Gallery
            </a>
            <a href="#reviews" className="hover:text-white">
              Reviews
            </a>
            <a
              href={SITE_CONFIG.links.menuPdf}
              download="The-Corner-Pizzeria-Menu.pdf"
              className="inline-flex items-center gap-1 hover:text-white"
            >
              <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
              <span>PDF</span>
            </a>
          </div>

          <p className="text-xs text-[#f5e6d3]/70">
            © {new Date().getFullYear()} {SITE_CONFIG.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
