// src/components/sections/WildlifeSightingGuide.tsx
"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  ChevronRight,
  Clock,
  MapPin,
  Sparkles,
} from "lucide-react";

export interface WildlifeSpecies {
  id: string;
  code: string;
  name: string;
  swahili: string;
  probability: number;
  primeLocations: string[];
  peakHours: string;
  insight: string;
  featuredJourney: string;
  featuredPriceUsd: number;
  imageUrl: string;
}

interface WildlifeSightingGuideProps {
  currency?: { label: string; symbol: string; rate: number };
  onSelectJourney?: (journeyName: string, speciesName: string) => void;
  onContact?: () => void;
}

const WILDLIFE_SPECIES: WildlifeSpecies[] = [
  {
    id: "lion",
    code: "/ 01",
    name: "Lion",
    swahili: "Simba",
    probability: 98,
    primeLocations: ["Central Serengeti (Seronera)", "Ngorongoro Crater"],
    peakHours: "Early morning & golden hour sundown",
    insight:
      "Often lounge atop granite Simba Kopjes in the Serengeti to scan the plains for zebra and wildebeest.",
    featuredJourney: "5-Day Classic Northern Circuit",
    featuredPriceUsd: 2465,
    imageUrl:
      "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "leopard",
    code: "/ 02",
    name: "Leopard",
    swahili: "Chui",
    probability: 85,
    primeLocations: ["Seronera River Valley", "Tarangire Baobabs"],
    peakHours: "Early dawn & resting in sausage trees midday",
    insight:
      "Solitary tree climbers that haul kills high into yellow fever branches away from lions and hyenas.",
    featuredJourney: "3-Day Serengeti & Ngorongoro Express",
    featuredPriceUsd: 1892,
    imageUrl:
      "https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "black-rhino",
    code: "/ 03",
    name: "Black Rhino",
    swahili: "Faru",
    probability: 92,
    primeLocations: ["Ngorongoro Crater Floor", "Mkomazi Sanctuary"],
    peakHours: "Early morning near Lerai Forest",
    insight:
      "Ngorongoro’s 600m caldera walls shelter one of East Africa’s highest densities of wild black rhinos.",
    featuredJourney: "7-Day Wildlife & Maasai Culture Safari",
    featuredPriceUsd: 3950,
    imageUrl:
      "https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "african-elephant",
    code: "/ 04",
    name: "African Elephant",
    swahili: "Ndovu",
    probability: 99,
    primeLocations: ["Tarangire River Corridor", "Ruaha National Park"],
    peakHours: "All day; riverbeds during hot afternoons",
    insight:
      "Tarangire draws breeding herds of up to 300 elephants digging for water beneath ancient baobab trees.",
    featuredJourney: "5-Day Classic Northern Circuit",
    featuredPriceUsd: 2465,
    imageUrl:
      "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "cape-buffalo",
    code: "/ 05",
    name: "Cape Buffalo",
    swahili: "Nyati",
    probability: 99,
    primeLocations: ["Ngorongoro Crater", "Nyerere (Selous)"],
    peakHours: "Morning grazing & waterhole wallowing",
    insight:
      "Herds exceeding 500 strong gather along Ngorongoro swamp edges at daybreak.",
    featuredJourney: "6-Day Budget Group Camping Safari",
    featuredPriceUsd: 1463,
    imageUrl:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "cheetah",
    code: "/ 06",
    name: "Cheetah",
    swahili: "Duma",
    probability: 88,
    primeLocations: ["Southern Serengeti (Ndutu)", "Grumeti Plains"],
    peakHours: "Mid-morning & afternoon on termite mounds",
    insight:
      "Daylight hunters reaching 110 km/h, frequently using termite mounds as open-plain lookout posts.",
    featuredJourney: "8-Day Luxury Fly-In Safari",
    featuredPriceUsd: 6900,
    imageUrl:
      "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "african-wild-dog",
    code: "/ 07",
    name: "African Wild Dog",
    swahili: "Mbwa Mwitu",
    probability: 75,
    primeLocations: ["Nyerere National Park", "Ruaha Untamed"],
    peakHours: "Cool dawn & twilight pack hunts",
    insight:
      "Tanzania’s vast southern parks are East Africa’s premier stronghold for these rare, coordinated pack hunters.",
    featuredJourney: "9-Day Southern Circuit Untamed",
    featuredPriceUsd: 4374,
    imageUrl:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function WildlifeSightingGuide({
  currency = { label: "USD $", symbol: "$", rate: 1 },
  onSelectJourney,
  onContact,
}: WildlifeSightingGuideProps) {
  const [showRates, setShowRates] = useState<boolean>(true);

  const formatPrice = (usd: number) => {
    const amount = Math.round(usd * currency.rate);
    return `${currency.symbol}${amount.toLocaleString()}`;
  };

  const marqueeSpecies = [...WILDLIFE_SPECIES, ...WILDLIFE_SPECIES];

  return (
    <div className="bg-white py-12 font-sans sm:py-16">
      <style>{`
        @keyframes wildlifeMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        .animate-wildlife-marquee {
          display: flex;
          width: max-content;
          animation: wildlifeMarquee 46s linear infinite;
        }
        .animate-wildlife-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Wider Centered Container on White Background */}
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
        {/* ================= STEPPED NOTCHED TOP-RIGHT TAB ================= */}
        <div className="flex justify-end">
          <div
            style={{
              clipPath: "polygon(26px 0, 100% 0, 100% 100%, 0 100%)",
            }}
            className="flex items-center gap-3 rounded-tr-2xl bg-[#04291E] py-2.5 pl-8 pr-5 text-[11px] text-emerald-50 shadow-[-6px_-4px_16px_rgba(2,18,13,0.16)]"
          >
            <span className="font-medium tracking-wide text-emerald-50/90">
              Sighting Odds
            </span>
            <div className="inline-flex items-center rounded-full border border-white/15 bg-[#031B14] p-0.5 text-[10px] font-semibold">
              <button
                type="button"
                onClick={() => setShowRates(true)}
                className={`rounded-full px-2.5 py-0.5 transition ${
                  showRates
                    ? "bg-white text-[#04291E]"
                    : "text-emerald-100/70 hover:text-white"
                }`}
              >
                On
              </button>
              <button
                type="button"
                onClick={() => setShowRates(false)}
                className={`rounded-full px-2.5 py-0.5 transition ${
                  !showRates
                    ? "bg-white text-[#04291E]"
                    : "text-emerald-100/70 hover:text-white"
                }`}
              >
                Off
              </button>
            </div>
          </div>
        </div>

        {/* ================= WRAPPED DEEP FOREST EMERALD CARD ================= */}
        <section
          id="wildlife-guide"
          className="overflow-hidden rounded-b-[28px] rounded-tl-[28px] bg-gradient-to-b from-[#04291E] via-[#042219] to-[#031B14] text-white shadow-[0_24px_56px_-18px_rgba(3,27,20,0.45)]"
        >
          {/* ================= CENTERED SECTION HEADER ================= */}
          <div className="mx-auto w-full max-w-3xl px-4 pt-12 text-center sm:px-8 sm:pt-14">
            <span className="inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#EEFA6E] sm:text-sm">
              <Sparkles className="h-4 w-4" />
              WILDLIFE SIGHTING GUIDE
            </span>

            <h2 className="mt-3 font-sans text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-white sm:text-5xl">
              The “Big 5” & Predator Probability
            </h2>

            <p className="mx-auto mt-3.5 max-w-xl text-xs leading-relaxed text-emerald-50/80 sm:text-sm">
              Seasonal wildlife movements, prime locations, peak activity
              windows, and sighting probabilities across our East African safari
              circuits.
            </p>

            <div className="mt-5 flex justify-center">
              <button
                onClick={() => onContact?.()}
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] py-1.5 pl-2 pr-4 text-xs font-semibold text-white backdrop-blur-xs transition hover:border-[#EEFA6E] hover:text-[#EEFA6E]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#04291E] transition-transform group-hover:translate-x-0.5 group-hover:bg-[#EEFA6E]">
                  <ChevronRight className="h-3 w-3" />
                </span>
                Ask a Field Tracker
              </button>
            </div>
          </div>

          {/* ================= CRISP WHITE HORIZONTAL CARDS ================= */}
          <div className="relative mt-11 pb-14 sm:mt-12 sm:pb-16">
            {/* Smooth Edge Fade Masks Inside Wrapped Card */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#04231A] to-transparent sm:w-16" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#04231A] to-transparent sm:w-16" />

            <div className="animate-wildlife-marquee gap-6 px-6">
              {marqueeSpecies.map((species, idx) => (
                <article
                  key={`${species.id}-${idx}`}
                  className="group relative flex min-h-[300px] w-[520px] shrink-0 overflow-hidden rounded-[22px] border border-white/80 bg-white text-[#18181A] shadow-[0_24px_48px_-16px_rgba(1,12,9,0.85)] transition-all duration-300 hover:-translate-y-1 sm:min-h-[320px] sm:w-[600px]"
                >
                  {/* Left Framed Portrait Panel */}
                  <div className="relative w-48 shrink-0 bg-white p-2.5 sm:w-56">
                    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-[#031B14]">
                      <img
                        src={species.imageUrl}
                        alt={species.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                      {/* Top Index Pill */}
                      <span className="absolute left-2.5 top-2.5 rounded-full bg-[#04291E]/95 px-2.5 py-0.5 text-[10px] font-semibold text-[#EEFA6E] shadow-sm">
                        {species.code}
                      </span>

                      {/* Bottom Swahili Tag on Photo */}
                      <div className="absolute inset-x-2.5 bottom-2.5 rounded-xl border border-white/15 bg-[#04291E]/90 px-2.5 py-1.5 backdrop-blur-md">
                        <span className="block text-[8.5px] font-medium uppercase tracking-[0.14em] text-emerald-200/80">
                          Swahili Name
                        </span>
                        <span className="text-xs font-semibold tracking-wide text-[#EEFA6E]">
                          {species.swahili}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Crisp White Telemetry Panel */}
                  <div className="flex flex-1 flex-col justify-between bg-white p-5 sm:p-6">
                    {/* Top Header + Sighting Odds Badge */}
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#7C3210]">
                            East Africa Big 5 & Predators
                          </span>
                          <h3 className="mt-1 font-sans text-xl font-semibold leading-tight tracking-tight text-[#18181A] sm:text-2xl">
                            {species.name}
                          </h3>
                        </div>

                        {showRates && (
                          <div className="rounded-xl bg-[#04291E] px-3 py-1.5 text-right shadow-xs">
                            <span className="block text-lg font-bold leading-none text-[#EEFA6E]">
                              {species.probability}%
                            </span>
                            <span className="mt-0.5 block text-[8.5px] font-medium uppercase tracking-wider text-emerald-100/80">
                              odds
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Visual Sighting Odds Progress Bar */}
                      {showRates && (
                        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#04291E] to-[#0E5B45]"
                            style={{ width: `${species.probability}%` }}
                          />
                        </div>
                      )}
                    </div>

                    {/* Structured Warm-Stone Telemetry Cards */}
                    <div className="my-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <div className="rounded-xl border border-black/[0.06] bg-[#F5F5F3] p-2.5">
                        <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-[#04291E]">
                          <MapPin className="h-3 w-3 shrink-0 text-[#7C3210]" />
                          <span>Prime Locations</span>
                        </div>
                        <p className="mt-1 text-[11px] font-medium leading-snug text-[#18181A]">
                          {species.primeLocations.join(" • ")}
                        </p>
                      </div>

                      <div className="rounded-xl border border-black/[0.06] bg-[#F5F5F3] p-2.5">
                        <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-[#04291E]">
                          <Clock className="h-3 w-3 shrink-0 text-[#7C3210]" />
                          <span>Peak Window</span>
                        </div>
                        <p className="mt-1 text-[11px] font-medium leading-snug text-[#18181A]">
                          {species.peakHours}
                        </p>
                      </div>
                    </div>

                    {/* Field Tracker Note */}
                    <p className="mb-4 border-l-2 border-[#04291E] pl-3 text-[11px] leading-relaxed text-neutral-600">
                      {species.insight}
                    </p>

                    {/* Bottom Featured Journey CTA */}
                    <button
                      onClick={() =>
                        onSelectJourney?.(species.featuredJourney, species.name)
                      }
                      className="inline-flex w-full items-center justify-between rounded-full bg-[#04291E] py-2 pl-4 pr-2 text-[11px] font-semibold text-white shadow-sm transition hover:bg-[#7C3210]"
                    >
                      <span className="truncate pr-2">
                        {species.featuredJourney} (
                        {formatPrice(species.featuredPriceUsd)})
                      </span>
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEFA6E] text-[#04291E]">
                        <ArrowUpRight className="h-3 w-3" />
                      </span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}