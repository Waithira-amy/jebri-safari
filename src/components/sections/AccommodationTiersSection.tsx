// src/components/sections/AccommodationTiersSection.tsx
"use client";

import React, { useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Star,
  X,
} from "lucide-react";

export interface AccommodationTier {
  id: "budget" | "standard" | "luxury";
  tabLabel: string;
  badge: string;
  minUsd: number;
  maxUsd: number;
  priceSubnote?: string;
  headline: string;
  description: string;
  inclusions: string[];
  samplePackageName: string;
  samplePackagePriceUsd: number;
  ctaLabel: string;
  imageUrl: string;
}

interface AccommodationTiersSectionProps {
  currency?: { label: string; symbol: string; rate: number };
  onSelectTier?: (tier: AccommodationTier) => void;
}

const ACCOMMODATION_TIERS: AccommodationTier[] = [
  {
    id: "budget",
    tabLabel: "Budget Safari Camping",
    badge: "AUTHENTIC & ADVENTURE",
    minUsd: 1463,
    maxUsd: 1892,
    priceSubnote: "Group-load pricing applies to the camping itinerary",
    headline: "Sleep under African constellations right inside the parks",
    description:
      "For travelers who want raw, immersive wildlife exposure and campfire camaraderie without paying luxury lodge premiums.",
    inclusions: [
      "High-grade waterproof dome canvas tents",
      "Thick ground mattresses & warm sleeping bags",
      "Dedicated private safari chef on every trip",
      "3 freshly cooked hot meals every day",
      "Shared national park washrooms & showers",
      "Real campfire dinners under star-filled skies",
    ],
    samplePackageName: "The 6-Day Budget Group Camping Safari",
    samplePackagePriceUsd: 1463,
    ctaLabel: "Explore Camping Safari",
    imageUrl:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "standard",
    tabLabel: "Standard & Mid-Range Comfort",
    badge: "MOST POPULAR CHOICE",
    minUsd: 2465,
    maxUsd: 4427,
    headline: "Permanent safari lodges & luxury en-suite tented suites",
    description:
      "The sweet spot of Tanzanian safaris. Enjoy the nocturnal sounds of the savanna while sleeping in real beds with private en-suite bathrooms.",
    inclusions: [
      "Permanent tented suites on elevated wooden platforms",
      "Private en-suite bathroom with hot running water & flush toilet",
      "King or twin beds with crisp linens & mosquito nets",
      "Full-board buffet & table d'hôte lodge dining",
      "Swimming pools and scenic sunset veranda decks",
      "Solar-powered charging stations in rooms",
    ],
    samplePackageName: "The 5-Day Classic Northern Circuit",
    samplePackagePriceUsd: 2465,
    ctaLabel: "Explore Classic Safari",
    imageUrl:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "luxury",
    tabLabel: "Luxury Fly-In & Bespoke Lodges",
    badge: "FIVE-STAR SAVANNA ELEGANCE",
    minUsd: 4374,
    maxUsd: 6900,
    headline: "Exclusive light aircraft hops, private suites & gourmet bush dining",
    description:
      "Skip long dusty road transfers. Fly straight into secluded wilderness concessions with open-sided 4x4s, champagne sundowners, and private guides.",
    inclusions: [
      "Boutique five-star luxury camps & private villas",
      "Bush flights via light aircraft skipping highway drives",
      "Open-sided 4x4 vehicles for unhindered 360° photography",
      "Multi-course gourmet meals, wine pairings & champagne",
      "Private plunge pools & secluded outdoor bush showers",
      "Included dawn Hot Air Balloon flight (Honeymoon package)",
    ],
    samplePackageName: "The 8-Day Luxury Fly-In Safari",
    samplePackagePriceUsd: 6900,
    ctaLabel: "Explore Luxury Safari",
    imageUrl:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function AccommodationTiersSection({
  currency = { label: "USD $", symbol: "$", rate: 1 },
  onSelectTier,
}: AccommodationTiersSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const [detailTier, setDetailTier] = useState<AccommodationTier | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const formatMoney = (usd: number) => {
    const val = Math.round(usd * currency.rate);
    return `${currency.symbol}${val.toLocaleString()}`;
  };

  const scrollToCard = (index: number) => {
    const bounded =
      (index + ACCOMMODATION_TIERS.length) % ACCOMMODATION_TIERS.length;
    setActiveIndex(bounded);

    const container = trackRef.current;
    if (!container) return;
    const child = container.children[bounded] as HTMLElement | undefined;
    if (child) {
      container.scrollTo({
        left: child.offsetLeft - 24,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="accommodation-tiers"
      className="relative bg-white py-10 text-[#18181A] sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Centered Header matching Reference Layout */}
        <div className="text-center">
          <p className="text-xs font-medium tracking-wide text-neutral-500">
            Accommodation transparency
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold uppercase tracking-[0.06em] text-[#2A2A2D] sm:text-3xl">
            SAFARI ACCOMMODATION TIERS
          </h2>
          {/* Signature Short Gold-Amber Accent Bar */}
          <div className="mx-auto mt-3 h-[3px] w-10 rounded-full bg-[#E5A93C]" />
        </div>

        {/* Horizontal Portrait Photo Cards Carousel */}
        <div className="relative mt-7">
          {/* Left Floating Circular Navigation Button */}
          <button
            type="button"
            onClick={() => scrollToCard(activeIndex - 1)}
            aria-label="Previous accommodation tier"
            className="absolute -left-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/95 text-[#18181A] shadow-md transition hover:bg-[#04291E] hover:text-white sm:-left-4"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {/* Right Floating Circular Navigation Button */}
          <button
            type="button"
            onClick={() => scrollToCard(activeIndex + 1)}
            aria-label="Next accommodation tier"
            className="absolute -right-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white/95 text-[#18181A] shadow-md transition hover:bg-[#04291E] hover:text-white sm:-right-4"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          {/* 3-Column Portrait Card Grid / Scroll Track */}
          <div
            ref={trackRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible"
          >
            {ACCOMMODATION_TIERS.map((tier, idx) => {
              const rangeText = `${formatMoney(tier.minUsd)} – ${formatMoney(
                tier.maxUsd
              )}`;

              return (
                <article
                  key={tier.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="group relative h-[320px] min-w-[275px] flex-1 snap-center overflow-hidden rounded-xl bg-[#04291E] shadow-[0_14px_32px_-12px_rgba(0,0,0,0.28)] sm:h-[340px]"
                >
                  {/* Full-Bleed Background Photography */}
                  <img
                    src={tier.imageUrl}
                    alt={tier.tabLabel}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Bottom Dark Scrim for High Text Legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />

                  {/* Overlaid Bottom-Left Content matching Reference */}
                  <div className="absolute inset-x-5 bottom-5 text-left text-white">
                    <div className="font-display text-lg font-bold leading-tight tracking-tight sm:text-xl">
                      {rangeText}{" "}
                      <span className="text-xs font-normal text-white/80">
                        / person
                      </span>
                    </div>

                    <h3 className="mt-1 text-xs font-semibold leading-snug text-white sm:text-[13px]">
                      {tier.tabLabel}
                    </h3>

                    <p className="mt-0.5 text-[11px] font-medium text-white/80">
                      Tanzania • {tier.badge}
                    </p>

                    {/* 5 Gold Stars */}
                    <div
                      className="mt-2 flex items-center gap-0.5 text-[#F5B942]"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className="h-3 w-3 fill-[#F5B942] text-[#F5B942]"
                        />
                      ))}
                    </div>

                    {/* Signature Pill CTA Button */}
                    <button
                      type="button"
                      onClick={() => setDetailTier(tier)}
                      className="mt-3.5 inline-flex items-center justify-center rounded-full bg-[#04291E] px-5 py-1.5 text-[11px] font-semibold text-white shadow-sm ring-1 ring-white/20 transition hover:bg-[#7C3210]"
                    >
                      Read more
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination Dots Indicator */}
          <div className="mt-4 flex items-center justify-center gap-1.5">
            {ACCOMMODATION_TIERS.map((tier, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={tier.id}
                  type="button"
                  aria-label={`Select ${tier.tabLabel}`}
                  onClick={() => scrollToCard(idx)}
                  className={`h-1.5 rounded-full transition-all ${
                    isActive
                      ? "w-5 bg-[#04291E]"
                      : "w-1.5 bg-neutral-300 hover:bg-neutral-400"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= TIER DETAILS MODAL (OPENED BY "READ MORE") ================= */}
      {detailTier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs">
          <div className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-6 text-[#18181A] shadow-2xl sm:p-7">
            <button
              type="button"
              onClick={() => setDetailTier(null)}
              aria-label="Close tier details"
              className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-400 transition hover:bg-neutral-100 hover:text-[#18181A]"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-block rounded-full bg-[#04291E] px-3 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#EEFA6E]">
              {detailTier.badge}
            </span>

            <h3 className="mt-2.5 font-display text-2xl font-normal text-[#18181A]">
              {detailTier.tabLabel}
            </h3>

            <div className="mt-1 font-mono text-xs font-bold text-[#7C3210]">
              {formatMoney(detailTier.minUsd)} –{" "}
              {formatMoney(detailTier.maxUsd)} / PERSON
            </div>
            {detailTier.priceSubnote && (
              <p className="mt-0.5 text-[11px] text-neutral-500">
                {detailTier.priceSubnote}
              </p>
            )}

            <p className="mt-3 text-xs font-semibold text-[#18181A]">
              {detailTier.headline}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-neutral-600">
              {detailTier.description}
            </p>

            <div className="mt-5 border-t border-black/[0.08] pt-4">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#04291E]">
                <Sparkles className="h-3.5 w-3.5 text-[#7C3210]" />
                <span>What's Included In This Tier</span>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {detailTier.inclusions.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-xs text-neutral-700"
                  >
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#04291E]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] pt-4">
              <div>
                <span className="block text-[10px] text-neutral-400">
                  Sample Package:
                </span>
                <span className="text-xs font-bold text-[#18181A]">
                  {detailTier.samplePackageName} (
                  {formatMoney(detailTier.samplePackagePriceUsd)}/person)
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  const chosen = detailTier;
                  setDetailTier(null);
                  onSelectTier?.(chosen);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#04291E] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#7C3210]"
              >
                <span>{detailTier.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#EEFA6E]" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}