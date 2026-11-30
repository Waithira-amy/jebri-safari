// src/components/sections/MeetTheGuidesSection.tsx
"use client";

import React from "react";
import { ArrowRight, Globe } from "lucide-react";

export interface SafariGuide {
  id: string;
  name: string;
  firstName: string;
  role: string;
  experienceBadge: string;
  languages: string[];
  bio: string;
  specialty: string;
}

interface MeetTheGuidesSectionProps {
  onSelectGuide?: (guide: SafariGuide) => void;
  onPlanVehicleSafari?: () => void;
}

const SAFARI_GUIDES: SafariGuide[] = [
  {
    id: "joshua-ryan",
    name: "Joshua Ryan Ainembabazi",
    firstName: "Joshua",
    role: "Co-Founder & Lead Expedition Planner",
    experienceBadge: "8+ Years in African Wilderness",
    languages: ["English", "Swahili"],
    bio: "Passionate wildlife conservationist and logistics architect. Joshua designs custom routes ensuring travelers maximize wildlife hours and avoid mass-tourism bottlenecks.",
    specialty: "Migration Corridors & Private Custom Safaris",
  },
  {
    id: "lowasa-gibson",
    name: "Lowasa Gibson",
    firstName: "Lowasa",
    role: "Co-Founder & Head Safari Guide",
    experienceBadge: "12+ Years in Northern Circuit",
    languages: ["English", "Swahili", "Maa"],
    bio: "Born in Arusha with Maasai roots, Gibson reads tracks and savanna scent like an open book. Known for spotting leopards resting in high acacia canopies from hundreds of meters away.",
    specialty: "Predator Tracking & Cultural Immersion",
  },
];

export default function MeetTheGuidesSection({
  onSelectGuide,
}: MeetTheGuidesSectionProps) {
  return (
    <section
      id="guides"
      className="relative border-t border-black/[0.06] bg-[#F7F8F9] pb-16 pt-14 text-[#18181A] sm:pb-20 sm:pt-16"
    >
      {/* Crisp Curved Divider Separating White Activities Section Above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-4 w-full sm:h-6"
          preserveAspectRatio="none"
        >
          <path d="M0 0H1440V4C1120 26 320 26 0 4V0Z" fill="#FFFFFF" />
        </svg>
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        {/* Centered Header Matching Interactive Map Styling */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#143D30]">
            LOCAL TANZANIAN EXPERTISE
          </span>

          <h2 className="mt-2 font-sans text-3xl font-medium tracking-tight text-[#18181A] sm:text-[40px]">
            Meet Your Safari Guides
          </h2>

          <p className="mt-3 text-xs leading-relaxed text-neutral-600 sm:text-[13.5px]">
            A great safari isn’t just about where you go—it’s who is
            behind the wheel. Our guides are born-and-raised Tanzanians with
            deep local knowledge and decades of bush experience.
          </p>
        </div>

        {/* 2-Column Sculpted Cards on Matching #F7F8F9 Canvas */}
        <div className="mx-auto mt-11 grid max-w-4xl grid-cols-1 gap-7 md:grid-cols-2">
          {SAFARI_GUIDES.map((guide) => (
            <article
              key={guide.id}
              onClick={() => onSelectGuide?.(guide)}
              className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-tl-[36px] rounded-br-[36px] rounded-tr-xl rounded-bl-xl border border-black/[0.08] bg-white p-7 shadow-[0_14px_34px_-16px_rgba(24,24,26,0.1)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#143D30]/40 hover:shadow-[0_22px_44px_-16px_rgba(20,61,48,0.18)] sm:p-8"
            >
              {/* Subtle Top Forest-to-Terracotta Accent Bar */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#143D30] via-[#1E5644] to-[#A84D28] opacity-85 transition-opacity group-hover:opacity-100"
              />

              <div>
                {/* Dark Forest Experience Pill Badge */}
                <span className="inline-block rounded-full bg-[#143D30] px-3.5 py-1 text-[10.5px] font-semibold tracking-wide text-white shadow-2xs">
                  {guide.experienceBadge}
                </span>

                {/* Guide Full Name */}
                <h3 className="mt-4 font-sans text-xl font-semibold tracking-tight text-[#18181A] sm:text-[22px]">
                  {guide.name}
                </h3>

                {/* Role in Warm Terracotta */}
                <p className="mt-1 text-xs font-medium text-[#A84D28]">
                  {guide.role}
                </p>

                {/* Languages Row */}
                <div className="mt-2.5 flex items-center gap-1.5 text-[11.5px] text-neutral-500">
                  <Globe className="h-3.5 w-3.5 text-[#143D30]/75" />
                  <span>{guide.languages.join(", ")}</span>
                </div>

                {/* Guide Bio */}
                <p className="mt-4 text-xs leading-[1.7] text-neutral-600 sm:text-[13px]">
                  {guide.bio}
                </p>
              </div>

              {/* Bottom Divider & Specialty Footer */}
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-black/[0.06] pt-4 text-[11.5px]">
                <p className="text-neutral-700">
                  <span className="font-semibold text-[#18181A]">
                    Specialty:
                  </span>{" "}
                  {guide.specialty}
                </p>

                <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#143D30] opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100">
                  <span>Book</span>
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