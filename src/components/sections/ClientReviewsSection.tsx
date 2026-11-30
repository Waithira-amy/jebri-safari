// src/components/sections/ClientReviewsSection.tsx
"use client";

import React, { useRef } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  ShieldCheck,
  Star,
} from "lucide-react";

export interface GuestReview {
  id: string;
  initial: string;
  author: string;
  subtitle: string;
  tripTag: string;
  rating: number;
  quote: string;
}

interface ClientReviewsSectionProps {
  onPlanSimilarTrip?: (tripTitle: string) => void;
}

const GUEST_REVIEWS: GuestReview[] = [
  {
    id: "sarah-david-usa",
    initial: "S",
    author: "Sarah & David, USA",
    subtitle: "Verified Honeymoon Safari",
    tripTag: "Serengeti & Ngorongoro",
    rating: 5,
    quote:
      "Jebri Safaris turned our honeymoon into the trip of a lifetime. Our guide Joseph spotted a leopard on day one — we never would have seen it without him.",
  },
  {
    id: "priya-r-india",
    initial: "P",
    author: "Priya R., India",
    subtitle: "Verified Cultural Journey",
    tripTag: "Maasai Boma Immersion",
    rating: 5,
    quote:
      "Loved the Maasai village visit — respectful, authentic, and the community was so welcoming.",
  },
  {
    id: "james-w-uk",
    initial: "J",
    author: "James W., UK",
    subtitle: "Verified Wildlife Expedition",
    tripTag: "Northern Circuit 4x4",
    rating: 4,
    quote:
      "Excellent service end-to-end. Only minor thing: a few lodges were tired. Will book another safari add-on next year.",
  },
  {
    id: "claire-henrik-sweden",
    initial: "C",
    author: "Claire & Henrik, Sweden",
    subtitle: "Verified Migration Safari",
    tripTag: "Great Migration & Balloon",
    rating: 5,
    quote:
      "Floating over the Serengeti at first light and landing for a bush breakfast was surreal. Zero crowds and guaranteed window seats in our custom 4x4.",
  },
  {
    id: "samuel-grace-kenya",
    initial: "G",
    author: "Samuel & Grace, Kenya",
    subtitle: "Verified Family Safari",
    tripTag: "Tarangire & Crater Rim",
    rating: 5,
    quote:
      "Our custom Land Cruiser handled every ridge effortlessly, and our guide read tracks and bird calls like an open book from morning till sundowner.",
  },
];

export default function ClientReviewsSection({
  onPlanSimilarTrip,
}: ClientReviewsSectionProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleHorizontalStep = (direction: "left" | "right") => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const stepAmount = 370;
    container.scrollBy({
      left: direction === "left" ? -stepAmount : stepAmount,
      behavior: "smooth",
    });
  };

  // Duplicate list for seamless infinite horizontal hover-glide track
  const loopingReviews = [...GUEST_REVIEWS, ...GUEST_REVIEWS];

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-[#FAF9F6] py-16 text-[#18181A] sm:py-22"
    >
      {/* Inline Keyframes for Smooth Horizontal Drift (Pauses on Hover) */}
      <style>{`
        @keyframes jebriHorizontalDrift {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .jebri-reviews-marquee {
          display: flex;
          width: max-content;
          animation: jebriHorizontalDrift 38s linear infinite;
        }
        .jebri-reviews-wrapper:hover .jebri-reviews-marquee,
        .jebri-reviews-wrapper:focus-within .jebri-reviews-marquee {
          animation-play-state: paused;
        }
      `}</style>

      {/* Subtle Warm Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(217,155,38,0.10),rgba(20,61,48,0.04)_55%,transparent_80%)]"
      />

      {/* Section Header + Horizontal Controls */}
      <div className="relative mx-auto max-w-6xl px-4 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row sm:items-end">
          <div className="text-center sm:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A84D28]/20 bg-[#F5EFE6] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A84D28]">
              <ShieldCheck className="h-3 w-3 text-[#143D30]" />
              <span>STORIES FROM THE FIELD</span>
            </span>

            <h2 className="mt-2.5 font-display text-3xl font-normal tracking-tight text-[#143D30] sm:text-[42px]">
              What our guests say
            </h2>
          </div>

          {/* Horizontal Scroll / Step Arrows + Rating Pill */}
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1.5 rounded-full border border-[#143D30]/15 bg-white px-3.5 py-1.5 text-[11px] font-medium text-[#143D30] shadow-2xs md:flex">
              <Star className="h-3.5 w-3.5 fill-[#D99B26] text-[#D99B26]" />
              <span className="font-semibold">4.9 / 5</span>
              <span className="text-neutral-400">•</span>
              <span className="text-neutral-500">Hover to pause</span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleHorizontalStep("left")}
                aria-label="Scroll reviews left"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#143D30]/15 bg-white text-[#143D30] shadow-2xs transition hover:-translate-x-0.5 hover:border-[#143D30] hover:bg-[#143D30] hover:text-[#EEFA6E]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleHorizontalStep("right")}
                aria-label="Scroll reviews right"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#143D30]/15 bg-white text-[#143D30] shadow-2xs transition hover:translate-x-0.5 hover:border-[#143D30] hover:bg-[#143D30] hover:text-[#EEFA6E]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Horizontal Hover-Gliding Review Track */}
      <div
        ref={scrollContainerRef}
        className="jebri-reviews-wrapper relative mt-10 overflow-x-auto pb-4 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="jebri-reviews-marquee gap-6 px-4 sm:px-8">
          {loopingReviews.map((review, index) => (
            <article
              key={`${review.id}-${index}`}
              onClick={() =>
                onPlanSimilarTrip?.(
                  `${review.tripTag} (Inspired by ${review.author})`
                )
              }
              className="group relative flex w-[315px] shrink-0 cursor-pointer flex-col justify-between overflow-hidden rounded-tl-[32px] rounded-br-[32px] rounded-tr-xl rounded-bl-xl border border-[#E6DFD3] bg-white p-6 shadow-[0_14px_34px_-16px_rgba(20,61,48,0.12)] transition-all duration-300 ease-out hover:translate-x-1.5 hover:-translate-y-1 hover:border-[#A84D28]/55 hover:shadow-[0_24px_48px_-16px_rgba(20,61,48,0.22)] sm:w-[365px] sm:p-7"
            >
              {/* Top Signature Terracotta-to-Gold Accent Strip */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#143D30] via-[#A84D28] to-[#D99B26] opacity-75 transition-opacity duration-300 group-hover:opacity-100"
              />

              {/* Subtle Decorative Watermark Quote */}
              <Quote
                aria-hidden="true"
                className="pointer-events-none absolute right-5 top-5 h-9 w-9 text-[#143D30]/[0.06] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#A84D28]/[0.12]"
              />

              <div>
                {/* Top Rating + Trip Pill */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1 text-[#D99B26]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => {
                      const isFilled = starIdx < review.rating;
                      return (
                        <Star
                          key={starIdx}
                          className={`h-3.5 w-3.5 ${
                            isFilled
                              ? "fill-[#D99B26] text-[#D99B26]"
                              : "fill-transparent text-[#D99B26]"
                          }`}
                        />
                      );
                    })}
                  </div>

                  <span className="rounded-full bg-[#143D30]/[0.07] px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#143D30]">
                    {review.tripTag}
                  </span>
                </div>

                {/* Editorial Serif Italic Quote */}
                <p className="mt-4 font-serif text-[13.5px] italic leading-[1.7] text-[#262629]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              {/* Bottom Sculpted Author Strip */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#F0ECE4] pt-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-tl-xl rounded-br-xl rounded-tr-md rounded-bl-md border border-[#A84D28]/20 bg-gradient-to-br from-[#F7EFE6] to-[#EADBC8] font-display text-xs font-bold text-[#7C3210] transition-colors duration-300 group-hover:bg-[#143D30] group-hover:from-[#143D30] group-hover:to-[#0E2B22] group-hover:text-[#EEFA6E]">
                    {review.initial}
                  </span>

                  <div>
                    <h3 className="text-xs font-semibold leading-tight text-[#18181A]">
                      {review.author}
                    </h3>
                    <p className="mt-0.5 text-[10.5px] text-neutral-500">
                      {review.subtitle}
                    </p>
                  </div>
                </div>

                {/* Horizontal Hover Glide Action Prompt */}
                <span className="inline-flex -translate-x-1 items-center gap-1 text-[10px] font-semibold text-[#A84D28] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                  <span>Plan trip</span>
                  <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}