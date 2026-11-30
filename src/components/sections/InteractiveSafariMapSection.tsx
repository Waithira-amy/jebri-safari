// src/components/sections/InteractiveSafariMapSection.tsx
"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  Bookmark,
  Check,
  ChevronDown,
  Compass,
  Filter,
  Layers,
  MapPin,
  Minus,
  Mountain,
  Plus,
  Search,
  Sparkles,
} from "lucide-react";

export type SafariCircuit =
  | "All Circuits"
  | "Northern Tanzania"
  | "Southern Tanzania"
  | "Kenya Circuit"
  | "Coastal & Island";

export interface SafariParkNode {
  id: string;
  shortName: string;
  name: string;
  subtitle: string;
  badge: string;
  badgeTone: "emerald" | "dark";
  circuit: Exclude<SafariCircuit, "All Circuits">;
  fromPriceUsd: number;
  dailyTag: string;
  sightingsStat: string;
  highlightsStat: string;
  coords: string;
  elevation: string;
  x: number;
  y: number;
  description: string;
  tags: string[];
  bestTime: string;
  transit: string;
  imageUrl: string;
}

interface InteractiveSafariMapSectionProps {
  onBrowseTours?: (parkName: string) => void;
  onPlanSafari?: (selectedParks: SafariParkNode[]) => void;
  targetSectionId?: string;
}

const CIRCUITS: SafariCircuit[] = [
  "All Circuits",
  "Northern Tanzania",
  "Southern Tanzania",
  "Kenya Circuit",
  "Coastal & Island",
];

const SAFARI_PARKS: SafariParkNode[] = [
  {
    id: "serengeti",
    shortName: "Serengeti",
    name: "Serengeti National Park, TZ",
    subtitle: "Endless Plains & Great Migration",
    badge: "WORLD #1 PARK",
    badgeTone: "emerald",
    circuit: "Northern Tanzania",
    fromPriceUsd: 2465,
    dailyTag: "5-Day Circuit",
    sightingsStat: "~98% Big 5 density",
    highlightsStat: "14,750 km² plains • Year-round",
    coords: "2.3333° S, 34.8333° E",
    elevation: "1,850m",
    x: 39.2,
    y: 35.8,
    description:
      "Voted Africa's leading national park, with the highest predator density on earth and the world-famous wildebeest migration.",
    tags: ["Lions", "Leopards", "Great Migration", "Black Rhino"],
    bestTime: "Year-round (Jan–Mar calving; Jul–Oct river crossings)",
    transit: "50-min bush flight from Arusha to Seronera",
    imageUrl:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "ngorongoro",
    shortName: "Ngorongoro",
    name: "Ngorongoro Crater, TZ",
    subtitle: "Africa's Eden & Caldera Sanctuary",
    badge: "UNESCO HERITAGE",
    badgeTone: "dark",
    circuit: "Northern Tanzania",
    fromPriceUsd: 1892,
    dailyTag: "3-Day Express",
    sightingsStat: "~92% Black Rhino odds",
    highlightsStat: "260 km² caldera • 25k mammals",
    coords: "3.1618° S, 35.5877° E",
    elevation: "2,400m",
    x: 43.2,
    y: 44.5,
    description:
      "The world's largest intact volcanic caldera shelters 25,000+ large mammals year-round, including rare black rhinos.",
    tags: ["Black Rhino", "Lions", "Flamingos", "Cape Buffalo"],
    bestTime: "Year-round (Jun–Sep dry floor; Nov–May green)",
    transit: "3.5 hrs scenic highland drive from Arusha",
    imageUrl:
      "https://images.unsplash.com/photo-1535338454770-8be927b5a00b?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "masai-mara",
    shortName: "Maasai Mara",
    name: "Maasai Mara Reserve, KE",
    subtitle: "Great Migration River Crossings",
    badge: "FEATURED",
    badgeTone: "emerald",
    circuit: "Kenya Circuit",
    fromPriceUsd: 2150,
    dailyTag: "4-Day Fly-In",
    sightingsStat: "~96% Big Cat sightings",
    highlightsStat: "Mara River • Hot air balloons",
    coords: "1.4061° S, 35.0085° E",
    elevation: "2,180m",
    x: 41.8,
    y: 25.5,
    description:
      "Kenya's flagship reserve where two million wildebeest and zebra brave the crocodile-filled Mara River.",
    tags: ["River Crossings", "Cheetah", "Marsh Pride Lions"],
    bestTime: "Jul–Oct river crossings; Dec–Mar big cats",
    transit: "45-min bush flight from Nairobi Wilson Airport",
    imageUrl:
      "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "tarangire",
    shortName: "Tarangire",
    name: "Tarangire National Park, TZ",
    subtitle: "Land of Giants & Ancient Baobabs",
    badge: "ELEPHANT HUB",
    badgeTone: "dark",
    circuit: "Northern Tanzania",
    fromPriceUsd: 1463,
    dailyTag: "6-Day Camping",
    sightingsStat: "~99% Elephant herds",
    highlightsStat: "300+ elephant herds • Baobabs",
    coords: "3.8333° S, 36.0000° E",
    elevation: "1,500m",
    x: 46.8,
    y: 51.6,
    description:
      "Famous for massive elephant herds gathering along the Tarangire River beneath towering centuries-old baobab silhouettes.",
    tags: ["Elephants", "Baobabs", "Tree-Climbing Lions"],
    bestTime: "Jun–Oct peak dry season river concentration",
    transit: "2 hrs south of Arusha via Great North Road",
    imageUrl:
      "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "amboseli",
    shortName: "Amboseli",
    name: "Amboseli National Park, KE",
    subtitle: "Crown of Kilimanjaro",
    badge: "10% OFF",
    badgeTone: "emerald",
    circuit: "Kenya Circuit",
    fromPriceUsd: 1680,
    dailyTag: "3-Day Kenya",
    sightingsStat: "~95% Super Tuskers",
    highlightsStat: "Kilimanjaro backdrop • Swamps",
    coords: "2.6527° S, 37.2606° E",
    elevation: "1,200m",
    x: 53.6,
    y: 37.5,
    description:
      "Unrivaled views of snow-capped Mount Kilimanjaro rising above swampy springs frequented by super-tusker elephant families.",
    tags: ["Super Tuskers", "Kilimanjaro Views", "Cheetah"],
    bestTime: "Jun–Oct & Jan–Feb clear mountain mornings",
    transit: "4 hrs from Nairobi or 45-min bush flight",
    imageUrl:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "manyara",
    shortName: "Manyara",
    name: "Lake Manyara Park, TZ",
    subtitle: "Tree-Climbing Lions & Soda Lake",
    badge: "RIFT VALLEY",
    badgeTone: "dark",
    circuit: "Northern Tanzania",
    fromPriceUsd: 1590,
    dailyTag: "4-Day Northern",
    sightingsStat: "~88% Flamingo flocks",
    highlightsStat: "Groundwater forest • Escarpment",
    coords: "3.4833° S, 35.8167° E",
    elevation: "1,820m",
    x: 45.2,
    y: 48.2,
    description:
      "Nestled beneath the Great Rift Valley escarpment, famous for groundwater forests, pink flamingos, and tree-climbing lions.",
    tags: ["Tree-Climbing Lions", "Flamingos", "Blue Monkeys"],
    bestTime: "Jun–Oct dry forest trails; Nov–May birding",
    transit: "1.5 hrs drive west of Arusha",
    imageUrl:
      "https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "arusha",
    shortName: "Arusha",
    name: "Arusha National Park, TZ",
    subtitle: "Gateway to the Northern Circuit",
    badge: "SAFARI HUB",
    badgeTone: "dark",
    circuit: "Northern Tanzania",
    fromPriceUsd: 1290,
    dailyTag: "2-Day Intro",
    sightingsStat: "~94% Colobus & Giraffe",
    highlightsStat: "Mount Meru • Momella Lakes",
    coords: "3.2500° S, 36.8333° E",
    elevation: "4,566m",
    x: 50.6,
    y: 45.2,
    description:
      "Tanzania's safari headquarters framed by Mount Meru, offering canoeing on Momella Lakes and guided walking safaris.",
    tags: ["Mount Meru", "Momella Lakes", "Walking Safaris"],
    bestTime: "Year-round gateway; Jun–Feb clearest peaks",
    transit: "45 mins from Kilimanjaro Airport (JRO)",
    imageUrl:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "kilimanjaro",
    shortName: "Kilimanjaro",
    name: "Mount Kilimanjaro, TZ",
    subtitle: "Roof of Africa (5,895m)",
    badge: "SUMMIT TREK",
    badgeTone: "emerald",
    circuit: "Northern Tanzania",
    fromPriceUsd: 2650,
    dailyTag: "7-Day Lemosho",
    sightingsStat: "~91% Summit success",
    highlightsStat: "Uhuru Peak • 5 climate zones",
    coords: "3.0674° S, 37.3556° E",
    elevation: "5,895m",
    x: 54.4,
    y: 42.2,
    description:
      "Trek through five distinct ecological zones—from lush rainforest to arctic summit glaciers—to Uhuru Peak.",
    tags: ["Uhuru Peak", "Machame Route", "Lemosho Route"],
    bestTime: "Jan–Mar & Jun–Oct summit windows",
    transit: "1 hr from JRO Airport to Moshi trailheads",
    imageUrl:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "zanzibar",
    shortName: "Zanzibar",
    name: "Zanzibar Archipelago, TZ",
    subtitle: "Spice Island & Stone Town",
    badge: "BUSH TO BEACH",
    badgeTone: "emerald",
    circuit: "Coastal & Island",
    fromPriceUsd: 1750,
    dailyTag: "5-Day Island",
    sightingsStat: "30°C Turquoise lagoons",
    highlightsStat: "Stone Town • Mnemba coral reefs",
    coords: "6.1659° S, 39.2026° E",
    elevation: "120m",
    x: 56.2,
    y: 59.0,
    description:
      "The post-safari paradise: white sand beaches, turquoise lagoons, spice plantations and historic Stone Town alleys.",
    tags: ["Nungwi Beaches", "Stone Town", "Spice Tours"],
    bestTime: "Year-round (dry sun Jun–Oct & Dec–Feb)",
    transit: "1 hr direct flight from Arusha or Serengeti",
    imageUrl:
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "nyerere",
    shortName: "Nyerere",
    name: "Nyerere National Park, TZ",
    subtitle: "Rufiji River Boat & Walking",
    badge: "UNTAMED SOUTH",
    badgeTone: "dark",
    circuit: "Southern Tanzania",
    fromPriceUsd: 4374,
    dailyTag: "9-Day Southern",
    sightingsStat: "~78% Wild Dog packs",
    highlightsStat: "Rufiji boat safaris • Selous",
    coords: "7.8000° S, 37.8000° E",
    elevation: "1,300m",
    x: 49.2,
    y: 72.5,
    description:
      "Formerly Selous Game Reserve, featuring boat safaris past hippo pods and walking expeditions in untouched wilderness.",
    tags: ["Boat Safaris", "African Wild Dog", "Hippos"],
    bestTime: "Jun–Oct dry season oxbow lakes",
    transit: "45-min flight from Dar es Salaam or Zanzibar",
    imageUrl:
      "https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "ruaha",
    shortName: "Ruaha",
    name: "Ruaha National Park, TZ",
    subtitle: "Wild Dog & Super-Pride Stronghold",
    badge: "10% OFF",
    badgeTone: "emerald",
    circuit: "Southern Tanzania",
    fromPriceUsd: 3890,
    dailyTag: "7-Day Fly-In",
    sightingsStat: "~82% Wild Dog & Kudu",
    highlightsStat: "20,226 km² • Crowd-free",
    coords: "7.5000° S, 35.0000° E",
    elevation: "1,868m",
    x: 42.5,
    y: 70.0,
    description:
      "Tanzania's largest national park offers crowd-free wilderness, 10% of the world's lions, and thriving wild dog packs.",
    tags: ["African Wild Dog", "Greater Kudu", "Lion Prides"],
    bestTime: "Jun–Nov dry season along Great Ruaha River",
    transit: "1.5-hr bush flight from Dar es Salaam or Arusha",
    imageUrl:
      "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=900&q=85",
  },
];

export default function InteractiveSafariMapSection({
  onBrowseTours,
  onPlanSafari,
  targetSectionId = "services",
}: InteractiveSafariMapSectionProps) {
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [selectedCircuit, setSelectedCircuit] =
    useState<SafariCircuit>("All Circuits");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"relevance" | "price-asc" | "price-desc">(
    "relevance"
  );
  // Hidden until hovered over a green location icon
  const [hoveredParkId, setHoveredParkId] = useState<string | null>(null);
  const [selectedTripIds, setSelectedTripIds] = useState<string[]>([
    "serengeti",
    "ngorongoro",
  ]);
  const [showRoutesLayer, setShowRoutesLayer] = useState<boolean>(true);
  const [showReliefLayer, setShowReliefLayer] = useState<boolean>(true);
  const [layersOpen, setLayersOpen] = useState<boolean>(false);
  const [zoomLevel, setZoomLevel] = useState<number>(1.08);
  const [savedNotice, setSavedNotice] = useState<boolean>(false);

  const visibleParks = useMemo(() => {
    const filtered = SAFARI_PARKS.filter((park) => {
      const matchesCircuit =
        selectedCircuit === "All Circuits" || park.circuit === selectedCircuit;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        park.name.toLowerCase().includes(q) ||
        park.shortName.toLowerCase().includes(q) ||
        park.tags.some((t) => t.toLowerCase().includes(q)) ||
        park.circuit.toLowerCase().includes(q);
      return matchesCircuit && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...filtered].sort((a, b) => a.fromPriceUsd - b.fromPriceUsd);
    }
    if (sortBy === "price-desc") {
      return [...filtered].sort((a, b) => b.fromPriceUsd - a.fromPriceUsd);
    }
    return filtered;
  }, [selectedCircuit, searchQuery, sortBy]);

  const viewportTransform = useMemo(() => {
    switch (selectedCircuit) {
      case "Northern Tanzania":
        return `scale(${Math.max(zoomLevel, 1.32)}) translate(3%, 5%)`;
      case "Kenya Circuit":
        return `scale(${Math.max(zoomLevel, 1.35)}) translate(2%, 14%)`;
      case "Southern Tanzania":
        return `scale(${Math.max(zoomLevel, 1.32)}) translate(2%, -18%)`;
      case "Coastal & Island":
        return `scale(${Math.max(zoomLevel, 1.4)}) translate(-8%, -10%)`;
      default:
        return `scale(${zoomLevel}) translate(0%, 1%)`;
    }
  }, [selectedCircuit, zoomLevel]);

  const handlePointMouseEnter = (parkId: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setHoveredParkId(parkId);
  };

  const handlePointMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredParkId(null);
    }, 120);
  };

  const toggleTripSelection = (id: string) => {
    setSelectedTripIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const redirectToPackagesSection = (parksToPass: SafariParkNode[]) => {
    const activeParks =
      parksToPass.length > 0
        ? parksToPass
        : SAFARI_PARKS.filter((p) => selectedTripIds.includes(p.id));

    onPlanSafari?.(activeParks);

    if (activeParks.length === 1) {
      onBrowseTours?.(activeParks[0].name);
    } else if (activeParks.length > 1) {
      onBrowseTours?.(activeParks.map((p) => p.shortName).join(" + "));
    }

    const sectionEl = document.getElementById(targetSectionId);
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handlePlanSafariClick = () => {
    const chosenParks = SAFARI_PARKS.filter((p) =>
      selectedTripIds.includes(p.id)
    );
    redirectToPackagesSection(chosenParks);
  };

  return (
    <section
      id="safari-map"
      className="relative bg-[#F4F5F7] py-12 text-[#0E1117] sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Clean Editorial Section Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#249669]">
              <Compass className="h-3.5 w-3.5" />
              EAST AFRICA SAFARI CATALOG & ATLAS
            </span>
            <h2 className="mt-1 font-display text-2xl font-semibold tracking-[-0.025em] text-[#0E1117] sm:text-4xl">
              Interactive East Africa Safari Map
            </h2>
          </div>

          <p className="max-w-md text-xs leading-relaxed text-[#6B7280]">
            Hover over any green location pin on the East Africa map to view
            reserve details, or press Plan Safari to view Jebri Safaris packages.
          </p>
        </div>

        {/* ================= MAIN CLEAN SPLIT CATALOG + MAP WORKSPACE ================= */}
        <div className="overflow-hidden rounded-[22px] border border-[#E5E7EB] bg-white shadow-[0_24px_60px_-20px_rgba(14,17,23,0.12)]">
          {/* Top Unified Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] bg-white px-4 py-3 sm:px-5">
            {/* Left Pill Controls: Filters + Reserves Count + Packages */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCircuit("All Circuits");
                    setSearchQuery("");
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium text-[#374151] transition hover:bg-white"
                >
                  <Filter className="h-3 w-3 text-[#6B7280]" />
                  <span>Filters</span>
                  <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#249669] px-1 font-mono text-[9.5px] font-bold text-white">
                    {selectedCircuit === "All Circuits" ? 1 : 2}
                  </span>
                </button>

                <div className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1 text-[11px] font-semibold text-[#0E1117] shadow-2xs">
                  <span>{visibleParks.length} Reserves</span>
                  <ChevronDown className="h-3 w-3 text-[#6B7280]" />
                </div>

                <button
                  type="button"
                  onClick={() => handlePlanSafariClick()}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-medium text-[#6B7280] transition hover:bg-white hover:text-[#0E1117]"
                >
                  <Sparkles className="h-3 w-3" />
                  <span>Packages</span>
                </button>
              </div>
            </div>

            {/* Right Circuit Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {CIRCUITS.map((circuit) => {
                const isActive = selectedCircuit === circuit;
                return (
                  <button
                    key={circuit}
                    type="button"
                    onClick={() => {
                      setSelectedCircuit(circuit);
                      setHoveredParkId(null);
                    }}
                    className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                      isActive
                        ? "bg-[#0E1117] text-white shadow-2xs"
                        : "bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB] hover:text-[#0E1117]"
                    }`}
                  >
                    {circuit}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Split Body: Left White Catalog List + Right East Africa Map */}
          <div className="grid lg:grid-cols-12">
            {/* ================= LEFT CATALOG PANEL (5 COLS) ================= */}
            <div className="flex h-[540px] flex-col border-b border-[#E5E7EB] bg-white lg:col-span-5 lg:border-b-0 lg:border-r">
              {/* Search & Sort Header */}
              <div className="space-y-2.5 border-b border-[#F3F4F6] px-4 py-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9CA3AF]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Serengeti, Rhino, Kilimanjaro..."
                    className="w-full rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] py-1.5 pl-8 pr-3 text-xs text-[#0E1117] placeholder-[#9CA3AF] outline-none transition focus:border-[#249669] focus:bg-white"
                  />
                </div>

                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#6B7280]">
                    Filtered{" "}
                    <strong className="font-semibold text-[#0E1117]">
                      {visibleParks.length} Results
                    </strong>
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setSortBy((prev) =>
                        prev === "relevance"
                          ? "price-asc"
                          : prev === "price-asc"
                          ? "price-desc"
                          : "relevance"
                      )
                    }
                    className="inline-flex items-center gap-1 font-medium text-[#374151] hover:text-[#0E1117]"
                  >
                    <span>
                      Sort by:{" "}
                      {sortBy === "relevance"
                        ? "Relevance"
                        : sortBy === "price-asc"
                        ? "Lowest Rate"
                        : "Luxury First"}
                    </span>
                    <ChevronDown className="h-3 w-3 text-[#6B7280]" />
                  </button>
                </div>
              </div>

              {/* Scrollable Reserve Cards List */}
              <div className="flex-1 divide-y divide-[#F3F4F6] overflow-y-auto px-3 py-1.5">
                {visibleParks.map((park) => {
                  const isHovered = park.id === hoveredParkId;
                  const isAdded = selectedTripIds.includes(park.id);

                  return (
                    <div
                      key={park.id}
                      onMouseEnter={() => handlePointMouseEnter(park.id)}
                      onMouseLeave={handlePointMouseLeave}
                      className={`group my-1.5 flex items-center gap-3 rounded-xl border p-2.5 transition ${
                        isHovered
                          ? "border-[#249669] bg-[#F9FAFB] shadow-2xs"
                          : "border-transparent bg-white hover:border-[#E5E7EB] hover:bg-[#F9FAFB]/70"
                      }`}
                    >
                      {/* Thumbnail with Top-Left Pill Badge */}
                      <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-lg bg-[#E5E7EB]">
                        <img
                          src={park.imageUrl}
                          alt={park.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                        <span
                          className={`absolute left-1.5 top-1.5 rounded-full px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider shadow-xs ${
                            park.badgeTone === "emerald"
                              ? "bg-[#249669] text-white"
                              : "bg-white/95 text-[#0E1117]"
                          }`}
                        >
                          {park.badge}
                        </span>
                      </div>

                      {/* Card Typography */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="truncate text-xs font-semibold text-[#0E1117]">
                            {park.name}
                          </h3>
                          <button
                            type="button"
                            aria-label={`Toggle ${park.shortName} in trip`}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleTripSelection(park.id);
                            }}
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs transition ${
                              isAdded
                                ? "border-[#249669] bg-[#249669] text-white"
                                : "border-[#E5E7EB] bg-white text-[#6B7280] hover:border-[#0E1117] hover:text-[#0E1117]"
                            }`}
                          >
                            {isAdded ? (
                              <Check className="h-3 w-3" />
                            ) : (
                              <Plus className="h-3 w-3" />
                            )}
                          </button>
                        </div>

                        <div className="mt-1 flex items-baseline gap-1.5">
                          <span className="font-display text-sm font-bold text-[#0E1117]">
                            ${park.fromPriceUsd.toLocaleString()}
                          </span>
                          <span className="text-[10px] text-[#6B7280]">
                            {park.dailyTag}
                          </span>
                        </div>

                        <p className="mt-0.5 truncate text-[11px] font-medium text-[#374151]">
                          {park.sightingsStat}
                        </p>

                        <p className="mt-0.5 truncate text-[10px] text-[#9CA3AF]">
                          {park.highlightsStat}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Dual CTA Footer: Save Draft + Emerald Plan Safari */}
              <div className="grid grid-cols-2 gap-2.5 border-t border-[#E5E7EB] bg-white p-3.5">
                <button
                  type="button"
                  onClick={() => {
                    setSavedNotice(true);
                    setTimeout(() => setSavedNotice(false), 2200);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D1D5DB] bg-white px-3 py-2 text-xs font-semibold text-[#111827] transition hover:bg-[#F9FAFB]"
                >
                  <Bookmark className="h-3.5 w-3.5 text-[#6B7280]" />
                  <span>
                    {savedNotice
                      ? "Saved!"
                      : `Save Draft (${selectedTripIds.length})`}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handlePlanSafariClick}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#249669] px-3 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#1D7D57]"
                >
                  <span>Plan Safari ({selectedTripIds.length})</span>
                </button>
              </div>
            </div>

            {/* ================= RIGHT EAST AFRICA MAP PANEL (7 COLS) ================= */}
            <div className="relative h-[540px] overflow-hidden bg-[#EEF1F4] lg:col-span-7">
              {/* Zoomable / Pannable East Africa Cartography */}
              <div
                style={{ transform: viewportTransform }}
                className="relative h-full w-full origin-center transition-transform duration-500 ease-out"
              >
                {/* Exact East Africa Map Geography */}
                <svg
                  viewBox="0 0 1000 560"
                  preserveAspectRatio="xMidYMid slice"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  {/* Indian Ocean */}
                  <path
                    d="M 628 0 L 1000 0 L 1000 560 L 535 560 C 530 500, 545 450, 550 398 C 556 355, 536 318, 556 278 C 575 240, 612 205, 628 160 Z"
                    fill="#DCE5EC"
                  />

                  {/* Zanzibar & Pemba Islands */}
                  <ellipse
                    cx="562"
                    cy="330"
                    rx="6.5"
                    ry="14"
                    fill="#F8F9FA"
                    stroke="#CBD5E1"
                    strokeWidth="1.2"
                  />
                  <ellipse
                    cx="572"
                    cy="296"
                    rx="4.5"
                    ry="10"
                    fill="#F8F9FA"
                    stroke="#CBD5E1"
                    strokeWidth="1.2"
                  />

                  {/* Subtle Graticule Lines */}
                  <g stroke="#E2E8F0" strokeWidth="1.2">
                    <line x1="0" y1="130" x2="1000" y2="130" />
                    <line x1="0" y1="260" x2="1000" y2="260" />
                    <line x1="0" y1="390" x2="1000" y2="390" />
                    <line x1="250" y1="0" x2="250" y2="560" />
                    <line x1="480" y1="0" x2="480" y2="560" />
                    <line x1="710" y1="0" x2="710" y2="560" />
                  </g>

                  {/* Optional Relief Zones */}
                  {showReliefLayer && (
                    <g fill="#E2E7EC" opacity="0.85">
                      <ellipse cx="415" cy="195" rx="76" ry="48" />
                      <ellipse cx="470" cy="255" rx="84" ry="52" />
                      <ellipse cx="542" cy="226" rx="56" ry="36" />
                      <ellipse cx="462" cy="398" rx="88" ry="56" />
                    </g>
                  )}

                  {/* Lake Victoria */}
                  <path
                    d="M 270 115 C 305 102, 338 118, 344 150 C 349 182, 322 204, 286 198 C 258 192, 250 148, 270 115 Z"
                    fill="#DCE5EC"
                    stroke="#CBD5E1"
                    strokeWidth="1.5"
                  />

                  {/* Lake Manyara & Lake Eyasi */}
                  <ellipse cx="448" cy="272" rx="4.5" ry="12" fill="#DCE5EC" />
                  <ellipse
                    cx="410"
                    cy="268"
                    rx="14"
                    ry="4.5"
                    transform="rotate(-28 410 268)"
                    fill="#DCE5EC"
                  />

                  {/* Kenya - Tanzania Border */}
                  <path
                    d="M 342 162 L 586 290"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="1.6"
                    strokeDasharray="5 4"
                  />

                  {/* Safari Circuit Routes */}
                  {showRoutesLayer && (
                    <g>
                      <path
                        d="M 418 143 L 392 200 L 536 210"
                        fill="none"
                        stroke="#94A3B8"
                        strokeWidth="1.6"
                        strokeDasharray="4 4"
                      />
                      <path
                        d="M 392 200 L 432 249 L 452 270 L 468 289 L 506 253 L 544 236"
                        fill="none"
                        stroke="#249669"
                        strokeWidth="2"
                      />
                      <path
                        d="M 392 200 Q 495 245 562 330"
                        fill="none"
                        stroke="#94A3B8"
                        strokeWidth="1.4"
                        strokeDasharray="3 4"
                      />
                    </g>
                  )}

                  {/* Cartographic Labels */}
                  <g
                    fill="#9CA3AF"
                    fontFamily="sans-serif"
                    fontSize="8.5"
                    fontWeight="600"
                    letterSpacing="1.4"
                  >
                    <text x="515" y="102">
                      KENYA
                    </text>
                    <text x="412" y="348">
                      TANZANIA
                    </text>
                    <text x="272" y="158">
                      LAKE VICTORIA
                    </text>
                    <text x="488" y="142">
                      NAIROBI
                    </text>
                    <text x="492" y="246">
                      ARUSHA
                    </text>
                    <text x="532" y="262">
                      MOSHI
                    </text>
                    <text x="530" y="348">
                      ZANZIBAR CITY
                    </text>
                  </g>
                </svg>

                {/* ================= GREEN LOCATION ICONS WITH HOVER-ONLY CARD ================= */}
                {visibleParks.map((park) => {
                  const isHovered = park.id === hoveredParkId;
                  const opensBelow = park.y < 38;

                  return (
                    <div
                      key={park.id}
                      onMouseEnter={() => handlePointMouseEnter(park.id)}
                      onMouseLeave={handlePointMouseLeave}
                      style={{ left: `${park.x}%`, top: `${park.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 ${
                        isHovered ? "z-30" : "z-10"
                      }`}
                    >
                      {/* INFORMATION CARD SHOWN ONLY WHEN HOVERED */}
                      {isHovered && (
                        <div
                          className={`absolute left-1/2 w-[232px] -translate-x-1/2 rounded-2xl border border-[#E5E7EB] bg-white p-2.5 text-left shadow-[0_20px_45px_-12px_rgba(14,17,23,0.28)] ${
                            opensBelow ? "top-9" : "bottom-9"
                          }`}
                        >
                          {/* Top Photo with Badge */}
                          <div className="relative h-24 w-full overflow-hidden rounded-xl bg-[#F3F4F6]">
                            <img
                              src={park.imageUrl}
                              alt={park.name}
                              className="h-full w-full object-cover"
                            />
                            <span
                              className={`absolute left-2 top-2 rounded-full px-2 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider shadow-xs ${
                                park.badgeTone === "emerald"
                                  ? "bg-[#249669] text-white"
                                  : "bg-white/95 text-[#0E1117]"
                              }`}
                            >
                              {park.badge}
                            </span>
                          </div>

                          {/* Card Body */}
                          <div className="mt-2 px-0.5">
                            <div className="flex items-start justify-between gap-1.5">
                              <h4 className="text-xs font-semibold leading-snug text-[#0E1117]">
                                {park.name}
                              </h4>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleTripSelection(park.id);
                                }}
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-[11px] transition ${
                                  selectedTripIds.includes(park.id)
                                    ? "border-[#249669] bg-[#249669] text-white"
                                    : "border-[#E5E7EB] text-[#6B7280] hover:border-[#0E1117]"
                                }`}
                              >
                                {selectedTripIds.includes(park.id) ? (
                                  <Check className="h-3 w-3" />
                                ) : (
                                  <Plus className="h-3 w-3" />
                                )}
                              </button>
                            </div>

                            <div className="mt-1 flex items-baseline gap-1.5">
                              <span className="font-display text-sm font-bold text-[#0E1117]">
                                ${park.fromPriceUsd.toLocaleString()}
                              </span>
                              <span className="text-[10px] text-[#6B7280]">
                                {park.dailyTag}
                              </span>
                            </div>

                            <p className="mt-0.5 text-[10.5px] font-medium text-[#374151]">
                              {park.sightingsStat}
                            </p>

                            <div className="mt-1.5 flex items-center gap-1 text-[9.5px] text-[#6B7280]">
                              <Mountain className="h-3 w-3 text-[#249669]" />
                              <span>Elev. {park.elevation}</span>
                              <span>•</span>
                              <span className="truncate">{park.circuit}</span>
                            </div>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                redirectToPackagesSection([park]);
                              }}
                              className="mt-2.5 w-full rounded-lg bg-[#0E1117] py-1.5 text-[10.5px] font-semibold text-white transition hover:bg-[#249669]"
                            >
                              Plan {park.shortName} Safari
                            </button>
                          </div>

                          {/* Caret Pointer */}
                          <div
                            className={`absolute left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white ${
                              opensBelow
                                ? "-top-1.5 border-l border-t border-[#E5E7EB]"
                                : "-bottom-1.5 border-b border-r border-[#E5E7EB]"
                            }`}
                          />
                        </div>
                      )}

                      {/* GREEN LOCATION ICON PIN */}
                      <button
                        type="button"
                        aria-label={park.name}
                        onClick={() => redirectToPackagesSection([park])}
                        className="group relative flex items-center justify-center p-1 focus:outline-none"
                      >
                        <span
                          className={`flex items-center justify-center rounded-full border-2 border-white bg-[#249669] text-white shadow-md transition-all duration-200 ${
                            isHovered
                              ? "h-7 w-7 scale-110 bg-[#1B7A54] ring-4 ring-[#249669]/30"
                              : "h-6 w-6 group-hover:scale-110 group-hover:bg-[#1B7A54]"
                          }`}
                        >
                          <MapPin className="h-3.5 w-3.5 stroke-[2.4]" />
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* ================= TOP-RIGHT FLOATING "LAYERS" PILL ================= */}
              <div className="absolute right-4 top-4 z-20 flex flex-col items-end">
                <button
                  type="button"
                  onClick={() => setLayersOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#0E1117] shadow-sm transition hover:bg-[#F9FAFB]"
                >
                  <Layers className="h-3.5 w-3.5 text-[#374151]" />
                  <span>Layers</span>
                  <ChevronDown className="h-3 w-3 text-[#6B7280]" />
                </button>

                {layersOpen && (
                  <div className="mt-1.5 w-48 rounded-xl border border-[#E5E7EB] bg-white p-2.5 text-[11px] shadow-lg">
                    <label className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 hover:bg-[#F9FAFB]">
                      <span className="font-medium text-[#374151]">
                        Safari Circuit Routes
                      </span>
                      <input
                        type="checkbox"
                        checked={showRoutesLayer}
                        onChange={(e) => setShowRoutesLayer(e.target.checked)}
                        className="accent-[#249669]"
                      />
                    </label>
                    <label className="flex cursor-pointer items-center justify-between rounded-lg px-2 py-1.5 hover:bg-[#F9FAFB]">
                      <span className="font-medium text-[#374151]">
                        Park Relief Zones
                      </span>
                      <input
                        type="checkbox"
                        checked={showReliefLayer}
                        onChange={(e) => setShowReliefLayer(e.target.checked)}
                        className="accent-[#249669]"
                      />
                    </label>
                  </div>
                )}
              </div>

              {/* ================= BOTTOM-RIGHT HORIZONTAL "- | +" ZOOM CONTROL ================= */}
              <div className="absolute bottom-4 right-4 z-20 inline-flex items-center overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm">
                <button
                  type="button"
                  aria-label="Zoom out"
                  onClick={() =>
                    setZoomLevel((z) => Math.max(1.0, +(z - 0.14).toFixed(2)))
                  }
                  className="flex h-8 w-8 items-center justify-center border-r border-[#E5E7EB] text-[#374151] transition hover:bg-[#F9FAFB] hover:text-[#0E1117]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Zoom in"
                  onClick={() =>
                    setZoomLevel((z) => Math.min(1.65, +(z + 0.14).toFixed(2)))
                  }
                  className="flex h-8 w-8 items-center justify-center text-[#374151] transition hover:bg-[#F9FAFB] hover:text-[#0E1117]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}