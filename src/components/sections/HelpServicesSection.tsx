// src/components/sections/HelpServicesSection.tsx
"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  MapPin,
  Search,
} from "lucide-react";

type ExperienceCategory = "Wildlife Safari" | "Cultural Tour";
type TravelerStyle =
  | "Couples"
  | "Family"
  | "Group"
  | "Honeymoon"
  | "Photography";
type SortOption = "recommended" | "price-asc" | "price-desc" | "shortest";

export interface SafariPackageSelection {
  id: string;
  code: string;
  name: string;
  location: string;
  description: string;
  priceUsd: number;
  days: string;
  daysNumber: number;
  tier: string;
  category: ExperienceCategory;
  styles: TravelerStyle[];
  imageUrl: string;
}

interface HelpServicesSectionProps {
  currency?: { label: string; symbol: string; rate: number };
  onSelectPackage?: (pkg: SafariPackageSelection) => void;
  onAction?: (type: "packages" | "custom" | "contact") => void;
}

const TEN_SAFARI_PACKAGES: SafariPackageSelection[] = [
  {
    id: "01",
    code: "/ 01",
    name: "3-Day Serengeti & Ngorongoro Express",
    location: "Central Serengeti & Ngorongoro Crater, Tanzania",
    description:
      "Witness the endless Seronera plains and descend into the wildlife-packed Ngorongoro Crater with a private 4x4 cruiser and safari chef.",
    priceUsd: 1892,
    days: "3 Days",
    daysNumber: 3,
    tier: "Budget Camping",
    category: "Wildlife Safari",
    styles: ["Couples", "Group"],
    imageUrl:
      "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "02",
    code: "/ 02",
    name: "5-Day Classic Northern Circuit",
    location: "Tarangire, Serengeti & Ngorongoro, Tanzania",
    description:
      "Track Tarangire elephant herds among ancient baobabs, Serengeti big cats, and the Big Five from en-suite canvas tented lodges.",
    priceUsd: 2465,
    days: "5 Days",
    daysNumber: 5,
    tier: "Standard Comfort",
    category: "Wildlife Safari",
    styles: ["Couples", "Family", "Photography"],
    imageUrl:
      "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "03",
    code: "/ 03",
    name: "7-Day Serengeti & Zanzibar Escape",
    location: "Serengeti, Ngorongoro & Zanzibar Coast, Tanzania",
    description:
      "Pair Ngorongoro and Serengeti game drives with a scenic bush flight to Zanzibar for three days of turquoise Indian Ocean relaxation.",
    priceUsd: 3881,
    days: "7 Days",
    daysNumber: 7,
    tier: "Standard Comfort",
    category: "Wildlife Safari",
    styles: ["Couples", "Honeymoon", "Family"],
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "04",
    code: "/ 04",
    name: "10-Day Honeymoon Safari & Beach Retreat",
    location: "Tarangire, Serengeti, Ngorongoro & Zanzibar",
    description:
      "Celebrate in the wild with private bush dinners, a sunrise Serengeti hot-air balloon flight, and secluded Zanzibar oceanfront villas.",
    priceUsd: 6788,
    days: "10 Days",
    daysNumber: 10,
    tier: "Luxury",
    category: "Wildlife Safari",
    styles: ["Couples", "Honeymoon"],
    imageUrl:
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "05",
    code: "/ 05",
    name: "8-Day Luxury Fly-In Safari",
    location: "Arusha, Tarangire & Private Serengeti, Tanzania",
    description:
      "Skip long road transfers with light-aircraft bush hops into 5-star secluded tented camps and open-sided photographic safari vehicles.",
    priceUsd: 6900,
    days: "8 Days",
    daysNumber: 8,
    tier: "Luxury",
    category: "Wildlife Safari",
    styles: ["Couples", "Honeymoon", "Photography"],
    imageUrl:
      "https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "06",
    code: "/ 06",
    name: "6-Day Budget Group Camping Safari",
    location: "Tarangire, Lake Manyara, Serengeti & Ngorongoro",
    description:
      "Sleep beneath the African stars inside national park campsites across all four iconic Northern parks with a dedicated private chef.",
    priceUsd: 1463,
    days: "6 Days",
    daysNumber: 6,
    tier: "Budget Camping",
    category: "Wildlife Safari",
    styles: ["Group", "Photography"],
    imageUrl:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "07",
    code: "/ 07",
    name: "7-Day Wildlife & Maasai Culture Safari",
    location: "Lake Manyara, Serengeti & Ngorongoro Highlands",
    description:
      "Combine Big Five safaris with Mto wa Mbu farm-to-table tastings and an authentic Maasai boma immersion in the Ngorongoro Highlands.",
    priceUsd: 3950,
    days: "7 Days",
    daysNumber: 7,
    tier: "Standard Comfort",
    category: "Cultural Tour",
    styles: ["Family", "Couples", "Group"],
    imageUrl:
      "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "08",
    code: "/ 08",
    name: "10-Day Complete Northern Circuit & Beach",
    location: "Tarangire, Manyara, Serengeti, Crater & Zanzibar",
    description:
      "Our flagship itinerary covering all four Northern Circuit parks followed by UNESCO Stone Town spice tours and Kendwa coral reefs.",
    priceUsd: 4273,
    days: "10 Days",
    daysNumber: 10,
    tier: "Standard Comfort",
    category: "Wildlife Safari",
    styles: ["Family", "Couples", "Group"],
    imageUrl:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "09",
    code: "/ 09",
    name: "9-Day Southern Circuit Untamed",
    location: "Nyerere (Selous) & Ruaha National Park, Tanzania",
    description:
      "Escape the crowds with Rufiji River boat safaris in Nyerere and fly-in predator tracking through rugged, baobab-dotted Ruaha.",
    priceUsd: 4374,
    days: "9 Days",
    daysNumber: 9,
    tier: "Luxury",
    category: "Wildlife Safari",
    styles: ["Couples", "Photography", "Group"],
    imageUrl:
      "https://images.unsplash.com/photo-1547721064-da6cfb341d50?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "10",
    code: "/ 10",
    name: "14-Day Ultimate Kili Climb & Safari",
    location: "Mount Kilimanjaro, Tarangire, Serengeti & Crater",
    description:
      "Summit Uhuru Peak (5,895m) via the scenic 7-day Machame Route, recover in Arusha, and celebrate on a 6-day Northern Circuit safari.",
    priceUsd: 4890,
    days: "14 Days",
    daysNumber: 14,
    tier: "Standard Comfort",
    category: "Wildlife Safari",
    styles: ["Couples", "Group", "Photography"],
    imageUrl:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85",
  },
];

export default function HelpServicesSection({
  currency = { label: "USD $", symbol: "$", rate: 1 },
  onSelectPackage,
  onAction,
}: HelpServicesSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [showAllPackages, setShowAllPackages] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStyle, setSelectedStyle] = useState<string>("All Styles");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("recommended");

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = TEN_SAFARI_PACKAGES.filter((pkg) => {
      if (selectedCategory !== "All" && pkg.category !== selectedCategory) {
        return false;
      }
      if (
        selectedStyle !== "All Styles" &&
        !pkg.styles.includes(selectedStyle as TravelerStyle)
      ) {
        return false;
      }
      if (q) {
        const match =
          pkg.name.toLowerCase().includes(q) ||
          pkg.location.toLowerCase().includes(q) ||
          pkg.description.toLowerCase().includes(q) ||
          pkg.tier.toLowerCase().includes(q);
        if (!match) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceUsd - b.priceUsd);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceUsd - a.priceUsd);
    }
    if (sortBy === "shortest") {
      return [...list].sort((a, b) => a.daysNumber - b.daysNumber);
    }
    return list;
  }, [selectedCategory, selectedStyle, searchQuery, sortBy]);

  const isFiltering =
    selectedCategory !== "All" ||
    selectedStyle !== "All Styles" ||
    searchQuery.trim().length > 0 ||
    sortBy !== "recommended";

  const visiblePackages =
    showAllPackages || isFiltering
      ? filteredPackages
      : filteredPackages.slice(0, 6);

  const formatPrice = (usd: number) => {
    const amount = Math.round(usd * currency.rate);
    return `${currency.symbol}${amount.toLocaleString()}`;
  };

  return (
    <div className="bg-white py-12 font-sans sm:py-16">
      <div className="mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-10">
        {/* ================= WRAPPED GINGER PACKAGES CONTAINER ON WHITE BACKGROUND ================= */}
        <section
          id="services"
          className="overflow-hidden rounded-[28px] bg-gradient-to-b from-[#7C3210] to-[#5E2309] px-4 py-10 text-white shadow-[0_24px_56px_-18px_rgba(94,35,9,0.45)] sm:px-8 sm:py-12"
        >
          {/* Top Asymmetric Header: Title on Left, Search & Filter Dock on Right */}
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <h2 className="font-sans text-3xl font-medium leading-[1.1] tracking-[-0.025em] text-white sm:text-4xl lg:text-[42px]">
                Jebri Safaris
                <span className="block">Packages</span>
              </h2>

              <button
                onClick={() => onAction?.("custom")}
                className="group mt-3.5 inline-flex items-center gap-2.5 text-[11px] font-semibold text-white transition hover:text-[#EEFA6E]"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#18181A] transition-transform group-hover:translate-x-0.5 group-hover:bg-[#EEFA6E]">
                  <ChevronRight className="h-3 w-3" />
                </span>
                Build Your Custom Trip
              </button>
            </div>

            {/* Right Side: Compact Search & Filter Controls Card */}
            <div className="rounded-2xl bg-[#FAF8F4] p-4 text-[#18181A] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.45)] sm:p-5 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-1.5">
                {["All", "Wildlife Safari", "Cultural Tour"].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                      selectedCategory === cat
                        ? "bg-[#9E4318] text-white shadow-xs"
                        : "border border-black/10 bg-white text-[#18181A] hover:border-black/25"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="mt-3">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.08em] text-neutral-500">
                  Traveler Style
                </span>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  {[
                    "All Styles",
                    "Couples",
                    "Family",
                    "Group",
                    "Honeymoon",
                    "Photography",
                  ].map((style) => (
                    <button
                      key={style}
                      onClick={() => setSelectedStyle(style)}
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                        selectedStyle === style
                          ? "bg-[#1A2E22] text-white shadow-xs"
                          : "border border-black/10 bg-white text-[#18181A] hover:border-black/25"
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by park, safari title, or highlight..."
                    className="w-full rounded-xl border border-black/10 bg-white py-2 pl-9 pr-3 text-[11px] text-[#18181A] placeholder-neutral-400 outline-none transition focus:border-[#7C3210]"
                  />
                </div>

                <div className="relative sm:w-44">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    aria-label="Sort safari packages"
                    className="w-full cursor-pointer appearance-none rounded-xl border border-black/15 bg-white py-2 pl-3 pr-8 text-[11px] font-semibold text-[#18181A] outline-none transition focus:border-[#7C3210]"
                  >
                    <option value="recommended">Recommended</option>
                    <option value="price-asc">Price: low → high</option>
                    <option value="price-desc">Price: high → low</option>
                    <option value="shortest">Shortest first</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Results Count Bar */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-50/90">
            <span className="font-semibold text-white">
              Showing {visiblePackages.length} of {filteredPackages.length} safari
              packages{" "}
              <span className="font-normal text-amber-100/80">
                — Prices based on 2 adults sharing
              </span>
            </span>

            {isFiltering && (
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedStyle("All Styles");
                  setSearchQuery("");
                  setSortBy("recommended");
                }}
                className="text-[11px] font-semibold text-[#EEFA6E] underline underline-offset-4"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Enhanced Chamfered Interactive Package Cards */}
          {visiblePackages.length === 0 ? (
            <div className="mt-5 rounded-2xl bg-[#1E1E21] p-10 text-center text-white">
              <p className="text-xs text-neutral-300">
                No safari packages match your search or selected filters.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSelectedStyle("All Styles");
                  setSearchQuery("");
                  setSortBy("recommended");
                }}
                className="mt-3 rounded-full bg-white px-4 py-1.5 text-[11px] font-semibold text-[#18181A]"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePackages.map((pkg) => {
                const isHovered = hoveredId === pkg.id;

                return (
                  <div
                    key={pkg.id}
                    onMouseEnter={() => setHoveredId(pkg.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => setHoveredId(isHovered ? null : pkg.id)}
                    style={{
                      clipPath:
                        "polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 0 100%)",
                    }}
                    className={`group relative flex min-h-[330px] cursor-pointer flex-col justify-between overflow-hidden rounded-xl transition-all duration-300 ${
                      isHovered
                        ? "-translate-y-1 bg-white text-[#18181A] shadow-[0_24px_48px_-14px_rgba(0,0,0,0.55)] ring-1 ring-white"
                        : "bg-[#19191C] text-white shadow-[0_16px_34px_-14px_rgba(0,0,0,0.5)] ring-1 ring-white/10"
                    }`}
                  >
                    {isHovered ? (
                      /* ================= HOVER STATE: REFINED WHITE EXPEDITION CARD ================= */
                      <div className="flex h-full flex-col justify-between p-5">
                        {/* Top Row: Index + Tier Pill */}
                        <div className="flex items-center justify-between pr-3">
                          <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-bold text-neutral-600">
                            {pkg.code}
                          </span>
                          <span className="rounded-full bg-[#7C3210]/10 px-2.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider text-[#7C3210]">
                            {pkg.days} • {pkg.tier}
                          </span>
                        </div>

                        {/* Middle: Location, Title, Description & Price */}
                        <div className="my-auto py-3">
                          <div className="flex items-start gap-1 text-[10px] font-semibold uppercase tracking-wider text-[#7C3210]">
                            <MapPin className="mt-0.5 h-3 w-3 shrink-0" />
                            <span className="line-clamp-1">{pkg.location}</span>
                          </div>

                          <h3 className="mt-1.5 font-sans text-base font-semibold leading-snug tracking-tight text-[#18181A]">
                            {pkg.name}
                          </h3>

                          <p className="mt-2 text-[11px] leading-relaxed text-neutral-600">
                            {pkg.description}
                          </p>

                          <div className="mt-3 flex items-baseline justify-between border-t border-black/10 pt-2.5">
                            <div>
                              <span className="text-xl font-bold tracking-tight text-[#18181A]">
                                {formatPrice(pkg.priceUsd)}
                              </span>
                              <span className="ml-1.5 text-[10px] font-medium text-neutral-500">
                                based on 2 adults sharing
                              </span>
                            </div>

                            <div className="flex gap-1">
                              {pkg.styles.slice(0, 2).map((s) => (
                                <span
                                  key={s}
                                  className="rounded-full bg-neutral-100 px-2 py-0.5 text-[9px] font-medium text-neutral-600"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Bottom: Plan a Safari CTA */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onSelectPackage) {
                              onSelectPackage(pkg);
                            } else {
                              onAction?.("custom");
                            }
                          }}
                          className="inline-flex w-full items-center justify-between rounded-full bg-[#18181A] py-2 pl-4 pr-2 text-[11px] font-semibold text-white shadow-sm transition hover:bg-[#7C3210]"
                        >
                          <span>Plan a Safari</span>
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#18181A]">
                            <ArrowUpRight className="h-3 w-3" />
                          </span>
                        </button>
                      </div>
                    ) : (
                      /* ================= DEFAULT STATE: ENHANCED PHOTOGRAPHIC CARD ================= */
                      <div className="flex h-full flex-col justify-between">
                        {/* Top Image Container with Framed Vignette & Metadata */}
                        <div className="relative h-48 w-full overflow-hidden bg-black">
                          <img
                            src={pkg.imageUrl}
                            alt={pkg.name}
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#19191C] via-[#19191C]/20 to-black/35" />

                          {/* Top-Left Index Pill */}
                          <span className="absolute left-3.5 top-3.5 rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-md">
                            {pkg.code}
                          </span>

                          {/* Bottom-Left Days & Tier Tag */}
                          <div className="absolute inset-x-3.5 bottom-2.5 flex items-center justify-between">
                            <span className="rounded-full border border-white/15 bg-black/65 px-2.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider text-amber-100 backdrop-blur-md">
                              {pkg.days} • {pkg.tier}
                            </span>
                          </div>
                        </div>

                        {/* Bottom Card Info */}
                        <div className="flex flex-1 flex-col justify-between p-4 pt-3">
                          <div>
                            <span className="block truncate text-[9.5px] font-medium uppercase tracking-wider text-amber-200/70">
                              {pkg.location}
                            </span>
                            <h3 className="mt-1 font-sans text-[15px] font-semibold leading-snug tracking-tight text-white">
                              {pkg.name}
                            </h3>
                          </div>

                          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-[10.5px] text-neutral-400">
                            <span className="inline-flex items-center gap-1 text-neutral-300">
                              Explore <ChevronRight className="h-3 w-3" />
                            </span>
                            <div className="text-right">
                              <span className="text-xs font-bold text-[#EEFA6E]">
                                {formatPrice(pkg.priceUsd)}
                              </span>
                              <span className="ml-1 text-[10px] text-neutral-400">
                                — 2 adults sharing
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* View Full Packages Toggle Button */}
          {!isFiltering && filteredPackages.length > 6 && (
            <div className="mt-9 flex justify-center">
              <button
                onClick={() => setShowAllPackages((prev) => !prev)}
                className="group inline-flex items-center gap-2.5 rounded-full bg-white py-2 pl-5 pr-2.5 text-[11px] font-semibold text-[#18181A] shadow-[0_12px_28px_-8px_rgba(0,0,0,0.4)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#18181A] hover:text-white"
              >
                <span>
                  {showAllPackages
                    ? "Show Fewer Packages"
                    : `View Full Packages (${TEN_SAFARI_PACKAGES.length} Total)`}
                </span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#18181A] text-white transition group-hover:bg-white group-hover:text-[#18181A]">
                  {showAllPackages ? (
                    <ChevronUp className="h-3 w-3" />
                  ) : (
                    <ChevronDown className="h-3 w-3" />
                  )}
                </span>
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}