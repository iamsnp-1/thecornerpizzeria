"use client";

import { useEffect, useState } from "react";
import { ExternalLink, MessageSquareQuote, Star } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { RevealOnScroll } from "./RevealOnScroll";

interface ReviewSnippet {
  id: string;
  author: string;
  authorUri: string | null;
  rating: number;
  relativeTime: string;
  text: string;
}

interface ReviewsApiPayload {
  configured: boolean;
  rating: number | null;
  reviewCount: number | null;
  googleMapsUri: string | null;
  reviews: ReviewSnippet[];
}

export function ReviewsSection() {
  const [data, setData] = useState<ReviewsApiPayload | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((json: ReviewsApiPayload | null) => {
        if (active && json) setData(json);
      })
      .catch(() => {
        // Keep silent fallback with compliant link-out
      });
    return () => {
      active = false;
    };
  }, []);

  const hasLiveReviews = Boolean(data?.configured && data.reviews.length > 0);
  const googleLink = data?.googleMapsUri || SITE_CONFIG.links.googleShare;

  return (
    <section
      id="reviews"
      className="relative bg-[#f5e6d3] text-[#301a11] py-20 md:py-28 paper-texture"
    >
      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-10">
        <RevealOnScroll className="text-center max-w-3xl mx-auto">
          <p className="font-subdisplay text-xs uppercase tracking-[0.26em] text-[#a93215] font-semibold">
            Google Reviews
          </p>
          {/* Directly echoes the printed PDF footer: "THANK'S A LOT — DROP US YOUR HONEST REVIEWS ON GOOGLE" */}
          <h2 className="font-display text-[clamp(2.8rem,7vw,5.4rem)] leading-[0.9] uppercase text-[#a93215] mt-2">
            Thanks a Lot.
          </h2>
          <p className="mt-4 font-subdisplay text-sm md:text-base uppercase tracking-[0.2em] text-[#301a11]">
            Drop us your honest reviews on Google
          </p>
        </RevealOnScroll>

        {hasLiveReviews && data ? (
          <div className="mt-12">
            {data.rating !== null && (
              <div className="mb-10 flex flex-wrap items-center justify-center gap-3 pb-6 border-b border-[#a93215]/20">
                <span className="font-display text-5xl text-[#a93215] tabular-nums">
                  {data.rating.toFixed(1)}
                </span>
                <div className="flex flex-col items-start">
                  <div
                    className="flex items-center gap-0.5 text-[#c84a20]"
                    aria-label={`${data.rating.toFixed(1)} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  {data.reviewCount !== null && (
                    <span className="text-xs font-subdisplay uppercase tracking-[0.16em] text-[#6f4837]">
                      Based on {data.reviewCount} Google reviews
                    </span>
                  )}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {data.reviews.map((rev) => (
                <article
                  key={rev.id}
                  className="border-t-2 border-[#a93215] pt-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div
                      className="flex items-center gap-0.5 text-[#c84a20] mb-3"
                      aria-label={`${rev.rating} out of 5 stars`}
                    >
                      {Array.from({ length: Math.round(rev.rating) }).map(
                        (_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-current"
                            aria-hidden="true"
                          />
                        )
                      )}
                    </div>
                    <p className="text-sm text-[#301a11] leading-relaxed">
                      &ldquo;{rev.text}&rdquo;
                    </p>
                  </div>
                  <footer className="text-xs font-subdisplay uppercase tracking-[0.16em] text-[#6f4837] flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#301a11]">
                      {rev.author}
                    </span>
                    <span>{rev.relativeTime || "Google review"}</span>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <RevealOnScroll
            delayMs={100}
            className="mt-10 border-y-2 border-[#a93215]/30 py-10 md:py-12 px-4 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="flex items-start gap-4 max-w-xl text-left">
              <MessageSquareQuote
                className="w-8 h-8 text-[#a93215] shrink-0 mt-1"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display text-2xl md:text-3xl uppercase text-[#301a11]">
                  Read Real Guest Feedback
                </h3>
                <p className="mt-2 text-sm md:text-base text-[#6f4837] leading-relaxed">
                  We never post fake ratings or copied testimonials. Check our
                  live Google Business profile to read authentic reviews from
                  diners in Dhule — or share your own experience after your
                  visit.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 shrink-0 w-full md:w-auto">
              <a
                href={googleLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#a93215] text-[#f5e6d3] px-6 py-3.5 font-subdisplay text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#7f210c] transition-colors"
              >
                <span>Read Reviews on Google</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={googleLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-[#a93215] text-[#a93215] px-6 py-3 font-subdisplay text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#a93215] hover:text-[#f5e6d3] transition-colors"
              >
                <span>Leave a Review</span>
              </a>
            </div>
          </RevealOnScroll>
        )}

        {hasLiveReviews && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href={googleLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#a93215] text-[#f5e6d3] px-6 py-3.5 font-subdisplay text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#7f210c] transition-colors"
            >
              <span>Read All Reviews on Google</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={googleLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-[#a93215] text-[#a93215] px-6 py-3 font-subdisplay text-xs uppercase tracking-[0.18em] font-bold hover:bg-[#a93215] hover:text-[#f5e6d3] transition-colors"
            >
              <span>Leave a Review</span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
