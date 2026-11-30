// src/components/sections/ActivitiesSection.tsx
"use client";

import React from "react";
import { ArrowRight } from "lucide-react";

export interface SafariActivity {
  id: string;
  number: string;
  locationTag: string;
  title: string;
  timing: string;
  priceUsd: number | null;
  priceLabel: string;
  description: string;
  imageUrl: string;
}

interface ActivitiesSectionProps {
  currency?: { label: string; symbol: string; rate: number };
  onSelectActivity?: (activity: SafariActivity) => void;
}

export const SAFARI_ACTIVITIES: SafariActivity[] = [
  {
    id: "hot-air-balloon",
    number: "01",
    locationTag: "Above the Serengeti",
    title: "Hot-air balloon & bush breakfast",
    timing: "FIRST LIGHT · AROUND 3 HOURS",
    priceUsd: 599,
    priceLabel: "$599 / person",
    description:
      "Rise over the plains at sunrise, then land for a relaxed bush breakfast as the day begins.",
    imageUrl:
      "https://images.unsplash.com/photo-1507608616759-54f48f0af0ee?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "nyerere-boat-safari",
    number: "02",
    locationTag: "Along the Rufiji",
    title: "Nyerere River boat safari",
    timing: "2–3 HOURS",
    priceUsd: 180,
    priceLabel: "$180 / person",
    description:
      "Take the slower route along Tanzania's waterways, with time to watch the changing light and life along the shore.",
    imageUrl:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "guided-half-day-drive",
    number: "03",
    locationTag: "Private 4x4",
    title: "Guided half-day game drive",
    timing: "HALF DAY",
    priceUsd: 240,
    priceLabel: "$240 / person",
    description:
      "Explore with a local driver-guide and a dedicated 4x4, following fresh tracks at an unhurried pace.",
    imageUrl:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "cultural-community-visit",
    number: "04",
    locationTag: "With local hosts",
    title: "Cultural & community visit",
    timing: "BY ARRANGEMENT",
    priceUsd: 80,
    priceLabel: "$80 / person",
    description:
      "Spend time with local hosts, learn about community life and traditions, and support locally led initiatives.",
    imageUrl:
      "https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "exclusive-bush-sundowner",
    number: "05",
    locationTag: "Golden hour",
    title: "Exclusive bush sundowner",
    timing: "AT SUNSET",
    priceUsd: null,
    priceLabel: "Custom quote",
    description:
      "Close the day with a private sundowner setting, chosen for the light, the view, and the feeling of being far from it all.",
    imageUrl:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1000&q=85",
  },
];

export default function ActivitiesSection({
  currency = { label: "USD $", symbol: "$", rate: 1 },
  onSelectActivity,
}: ActivitiesSectionProps) {
  const formatActivityPrice = (activity: SafariActivity) => {
    if (activity.priceUsd === null) return activity.priceLabel;
    const converted = Math.round(activity.priceUsd * currency.rate);
    return `${currency.symbol}${converted.toLocaleString()} / person`;
  };

  return (
    <section className="bg-white py-14 text-[#18181A] sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Centered Uppercase Section Heading + Gold Accent Bar */}
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold uppercase tracking-[0.06em] text-[#18181A] sm:text-3xl">
            OUR ACTIVITIES
          </h1>
          <div className="mx-auto mt-3.5 h-[2.5px] w-11 rounded-full bg-[#D9A75A]" />
        </div>

        {/* 3-Column Card Grid Matching Reference Screenshots */}
        <div className="mt-11 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SAFARI_ACTIVITIES.map((activity) => (
            <article
              key={activity.id}
              onClick={() => onSelectActivity?.(activity)}
              className="group relative h-64 cursor-pointer overflow-hidden rounded-xl bg-[#143D30] shadow-[0_14px_32px_-16px_rgba(24,24,26,0.28)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_44px_-16px_rgba(20,61,48,0.4)] sm:h-[260px]"
            >
              {/* Full-Bleed Activity Photograph */}
              <img
                src={activity.imageUrl}
                alt={activity.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Subtle Top-Left Index Pill */}
              <span className="absolute left-3.5 top-3.5 z-10 rounded bg-[#143D30]/85 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-xs transition-opacity duration-300 group-hover:opacity-0">
                {activity.number} / 05
              </span>

              {/* Default Bottom Gradient + Centered Title */}
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/25 to-transparent px-5 pb-5 text-center transition-opacity duration-300 group-hover:opacity-0">
                <h2 className="font-display text-[17px] font-bold leading-snug tracking-tight text-white drop-shadow-xs">
                  {activity.title}
                </h2>
              </div>

              {/* Hover Overlay: Centered Title, Description, Price & Add to Trip Plan */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#121917]/82 px-6 text-center text-white opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100">
                <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#EEFA6E]">
                  {activity.timing}
                </span>

                <h2 className="mt-1.5 font-display text-[17px] font-bold leading-snug text-white">
                  {activity.title}
                </h2>

                <p className="mt-2.5 text-xs leading-relaxed text-white/90">
                  {activity.description}
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <span className="rounded-full bg-white/12 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#D9A75A]">
                    {formatActivityPrice(activity)}
                  </span>

                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#EEFA6E] transition-transform duration-200 group-hover:translate-x-0.5">
                    <span>Add to trip plan</span>
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}