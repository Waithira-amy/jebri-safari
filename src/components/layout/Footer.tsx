// src/components/layout/Footer.tsx
"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";

interface FooterProps {
  currency?: { label: string; symbol: string; rate: number };
  onCycleCurrency?: () => void;
  onOpenTripPlanner?: () => void;
  onOpenContact?: () => void;
}

const WHATSAPP_URL =
  "https://wa.me/255657253723?text=Hello%20Jebri%20Safaris!%20I'd%20love%20to%20hear%20about%20seasonal%20sightings%20and%20safari%20routes.";

const TRIPADVISOR_URL =
  "https://www.tripadvisor.com/Attraction_Review-g297913-d34687915-Reviews-Jebrisafaris";

export default function Footer({
  currency = { label: "USD $", symbol: "$", rate: 1 },
  onCycleCurrency,
  onOpenTripPlanner,
  onOpenContact,
}: FooterProps) {
  return (
    <footer className="relative bg-[#08241B] text-white">
      {/* Top Arch Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none -mt-0.5 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 30"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-full sm:h-7"
          preserveAspectRatio="none"
        >
          <path d="M0 0H1440V5C1180 28 260 28 0 5V0Z" fill="#FAF9F6" />
        </svg>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-6 pt-6 sm:px-8 sm:pt-8">
        {/* ================= BALANCED 4-COLUMN GRID ================= */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {/* COLUMN 1: BRAND, SOCIALS, QR & WHATSAPP */}
          <div className="lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <span className="flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-full border border-[#D9A75A]/50 bg-[#F7F1E5] text-[#08241B] shadow-xs">
                  <svg
                    viewBox="0 0 32 24"
                    className="h-3.5 w-4 text-[#7C3210]"
                    fill="currentColor"
                  >
                    <path d="M16 3c-3.5 0-6.2 2.4-6.5 5.8-.2 2.1.8 4.1 2.4 5.2l-1.4 4.5h11l-1.4-4.5c1.6-1.1 2.6-3.1 2.4-5.2C22.2 5.4 19.5 3 16 3zm-2.2 6.5a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2zm4.4 0a1.1 1.1 0 110 2.2 1.1 1.1 0 010-2.2z" />
                  </svg>
                  <span className="font-mono text-[5.5px] font-bold tracking-widest text-[#08241B]">
                    JEBRI
                  </span>
                </span>

                <div>
                  <span className="block font-serif text-base font-semibold leading-none tracking-tight text-white">
                    Jebri Safaris
                  </span>
                  <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.18em] text-emerald-200/70">
                    EXPLORE · EXPERIENCE · REMEMBER
                  </span>
                </div>
              </Link>

              {/* Social Icons Row */}
              <div className="flex items-center gap-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jebri Safaris on WhatsApp"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition hover:border-[#EEFA6E] hover:bg-[#EEFA6E] hover:text-[#08241B]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://instagram.com/jebri_safaris"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jebri Safaris on Instagram"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition hover:border-[#EEFA6E] hover:bg-[#EEFA6E] hover:text-[#08241B]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-3.5 w-3.5"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                  </svg>
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jebri Safaris on Facebook"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition hover:border-[#EEFA6E] hover:bg-[#EEFA6E] hover:text-[#08241B]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5"
                  >
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                  </svg>
                </a>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Jebri Safaris on TikTok"
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition hover:border-[#EEFA6E] hover:bg-[#EEFA6E] hover:text-[#08241B]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5"
                  >
                    <path d="M16.6 5.82A4.28 4.28 0 0115.54 3h-3.09v12.4a2.59 2.59 0 01-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 004.3 1.38V7.3s-1.88.09-3.24-1.48z" />
                  </svg>
                </a>
              </div>
            </div>

            <p className="mt-3 max-w-md text-xs leading-relaxed text-emerald-100/80">
              Locally-rooted, internationally-trusted. East African safaris that
              fund conservation and communities.
            </p>

            {/* Side-by-Side Instagram QR Badge & Direct WhatsApp Callout */}
            <div className="mt-3.5 flex flex-wrap items-center gap-4">
              <a
                href="https://instagram.com/jebri_safaris"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-2 pr-3 transition hover:border-white/25 hover:bg-white/[0.07]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-white p-1 shadow-xs">
                  <svg viewBox="0 0 36 36" className="h-full w-full">
                    <defs>
                      <linearGradient
                        id="igQrGrad"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stopColor="#E1306C" />
                        <stop offset="100%" stopColor="#F77737" />
                      </linearGradient>
                    </defs>
                    <g fill="url(#igQrGrad)">
                      <rect x="2" y="2" width="10" height="10" rx="2" />
                      <rect x="4" y="4" width="6" height="6" fill="#fff" />
                      <rect x="5.5" y="5.5" width="3" height="3" />
                      <rect x="24" y="2" width="10" height="10" rx="2" />
                      <rect x="26" y="4" width="6" height="6" fill="#fff" />
                      <rect x="27.5" y="5.5" width="3" height="3" />
                      <rect x="2" y="24" width="10" height="10" rx="2" />
                      <rect x="4" y="26" width="6" height="6" fill="#fff" />
                      <rect x="5.5" y="27.5" width="3" height="3" />
                      <rect x="15" y="4" width="3" height="3" />
                      <rect x="19" y="7" width="3" height="3" />
                      <rect x="4" y="15" width="4" height="3" />
                      <rect x="10" y="16" width="3" height="4" />
                      <rect x="24" y="15" width="3" height="4" />
                      <rect x="29" y="18" width="5" height="3" />
                      <rect x="15" y="24" width="4" height="3" />
                      <rect x="22" y="25" width="3" height="5" />
                      <rect x="28" y="28" width="6" height="6" rx="1" />
                      <circle cx="18" cy="18" r="4" />
                    </g>
                  </svg>
                </span>
                <span className="leading-snug">
                  <span className="block text-[11px] font-semibold text-white">
                    @jebri_safaris
                  </span>
                  <span className="block text-[10px] text-emerald-100/65">
                    Weekly sightings & photos
                  </span>
                </span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="leading-snug transition hover:text-[#EEFA6E]"
              >
                <span className="block font-mono text-[8.5px] font-semibold uppercase tracking-widest text-emerald-200/60">
                  WHATSAPP
                </span>
                <span className="block text-xs font-semibold text-white">
                  Chat with our safari team
                </span>
                <span className="block text-[10px] text-emerald-100/65">
                  Fast answers during office hours.
                </span>
              </a>
            </div>
          </div>

          {/* COLUMN 2: EXPLORE */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-sm font-medium text-white">
              Explore
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-emerald-100/80">
              <li>
                <Link
                  href="/#services"
                  className="transition hover:text-[#EEFA6E]"
                >
                  All Tours
                </Link>
              </li>
              <li>
                <Link
                  href="/#wildlife-guide"
                  className="transition hover:text-[#EEFA6E]"
                >
                  Wildlife Safaris
                </Link>
              </li>
              <li>
                <Link
                  href="/#activities"
                  className="transition hover:text-[#EEFA6E]"
                >
                  Activities & Add-ons
                </Link>
              </li>
              <li>
                <Link
                  href="/#safari-map"
                  className="transition hover:text-[#EEFA6E]"
                >
                  Safari Map
                </Link>
              </li>
              <li>
                <Link
                  href="/#reviews"
                  className="transition hover:text-[#EEFA6E]"
                >
                  Guest Reviews
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: COMPANY */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-sm font-medium text-white">
              Company
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-emerald-100/80">
              <li>
                <Link
                  href="/#guides"
                  className="transition hover:text-[#EEFA6E]"
                >
                  About Us & Guides
                </Link>
              </li>
              <li>
                {onOpenContact ? (
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="transition hover:text-[#EEFA6E]"
                  >
                    Contact
                  </button>
                ) : (
                  <a
                    href="mailto:info@jebrisafaris.com"
                    className="transition hover:text-[#EEFA6E]"
                  >
                    Contact
                  </a>
                )}
              </li>
              <li>
                <Link
                  href="/#accommodation-tiers"
                  className="transition hover:text-[#EEFA6E]"
                >
                  FAQ & Advice
                </Link>
              </li>
              <li>
                {onOpenTripPlanner ? (
                  <button
                    type="button"
                    onClick={onOpenTripPlanner}
                    className="transition hover:text-[#EEFA6E]"
                  >
                    Trip Planner
                  </button>
                ) : (
                  <Link
                    href="/#services"
                    className="transition hover:text-[#EEFA6E]"
                  >
                    Trip Planner
                  </Link>
                )}
              </li>
              <li>
                <Link
                  href="/#services"
                  className="transition hover:text-[#EEFA6E]"
                >
                  Terms & Privacy
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: STAY CLOSE TO THE WILD */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-sm font-medium text-white">
              Stay close to the wild
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-emerald-100/80">
              Ask about seasonal sightings, fresh routes, and last-minute
              spaces on WhatsApp.
            </p>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 flex w-full items-center justify-center rounded-full bg-[#C86D3B] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#D87944]"
            >
              Get WhatsApp updates
            </a>

            <div className="mt-3.5 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="text-[11px] text-emerald-100/75">Currency:</span>
              <button
                type="button"
                onClick={onCycleCurrency}
                title="Switch display currency"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-0.5 font-mono text-[10px] font-semibold text-[#18181A] shadow-xs transition hover:bg-[#EEFA6E]"
              >
                <span>{currency.label}</span>
                <ChevronDown className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>

        {/* ================= TRIPADVISOR TRAVELLERS' CHOICE BANNER ================= */}
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-[#DFB84C]/25 bg-gradient-to-r from-[#3A3816] via-[#202D1A] to-[#0D291F] px-5 py-5 shadow-[0_16px_36px_-16px_rgba(0,0,0,0.45)] sm:px-7 sm:py-6">
          <svg
            aria-hidden="true"
            viewBox="0 0 900 180"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
            preserveAspectRatio="xMidYMid slice"
          >
            <circle cx="550" cy="100" r="38" fill="#E5C158" fillOpacity="0.35" />
            <path
              d="M0 150 Q240 125 480 142 T900 135 L900 180 L0 180 Z"
              fill="#051711"
              fillOpacity="0.8"
            />
          </svg>

          <div className="relative z-10 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
            {/* Left Heading & Description */}
            <div className="max-w-lg">
              <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-[#E5C158]">
                TRIPADVISOR TRAVELLERS SAY
              </span>
              <h3 className="mt-1 font-serif text-2xl font-normal leading-tight text-[#E5C158] sm:text-[28px]">
                Travellers’ Choice Best of the Best
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-emerald-50/85">
                Our travellers rank Jebri Safaris among the best experiences in
                Arusha. One scan or one click leaves a review that helps the
                next traveller choose.
              </p>

              {/* Action Pills */}
              <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                <a
                  href={TRIPADVISOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-2 pr-4 text-[#18181A] shadow-sm transition hover:-translate-y-0.5"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#34E0A1] text-[#18181A]">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3.5 w-3.5"
                      fill="currentColor"
                    >
                      <circle
                        cx="8.5"
                        cy="13"
                        r="3.2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <circle cx="8.5" cy="13" r="1.2" />
                      <circle
                        cx="15.5"
                        cy="13"
                        r="3.2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      />
                      <circle cx="15.5" cy="13" r="1.2" />
                      <path
                        d="M4 9.5C6.5 8 17.5 8 20 9.5M12 14.5l-1.5 2h3L12 14.5z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        fill="none"
                      />
                    </svg>
                  </span>
                  <span className="text-left leading-none">
                    <span className="block font-mono text-[7.5px] font-bold uppercase tracking-widest text-neutral-500">
                      TRIPADVISOR
                    </span>
                    <span className="mt-0.5 block text-[11px] font-semibold text-[#18181A]">
                      Read our reviews
                    </span>
                  </span>
                </a>

                <a
                  href={TRIPADVISOR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#1B4A32] px-4 py-2 text-[11px] font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#245E41]"
                >
                  <span>Leave a Review</span>
                  <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Right QR Code Card */}
            <a
              href={TRIPADVISOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center self-center lg:self-auto"
            >
              <div className="rounded-lg bg-white p-1.5 shadow-md transition-transform duration-300 hover:scale-105">
                <svg
                  viewBox="0 0 100 100"
                  className="h-16 w-16 text-[#18181A] sm:h-[72px] sm:w-[72px]"
                  fill="currentColor"
                >
                  <path d="M6 6h26v26H6V6zm5 5v16h16V11H11zm4 4h8v8h-8v-8z" />
                  <path d="M68 6h26v26H68V6zm5 5v16h16V11H73zm4 4h8v8h-8v-8z" />
                  <path d="M6 68h26v26H6V68zm5 5v16h16V73H11zm4 4h8v8h-8v-8z" />
                  <rect x="38" y="8" width="5" height="5" />
                  <rect x="48" y="8" width="5" height="10" />
                  <rect x="58" y="13" width="5" height="5" />
                  <rect x="38" y="20" width="10" height="5" />
                  <rect x="53" y="24" width="10" height="5" />
                  <rect x="8" y="38" width="10" height="5" />
                  <rect x="23" y="42" width="5" height="10" />
                  <rect x="34" y="38" width="8" height="8" />
                  <rect x="47" y="35" width="5" height="12" />
                  <rect x="57" y="40" width="10" height="5" />
                  <rect x="73" y="38" width="5" height="10" />
                  <rect x="84" y="42" width="10" height="5" />
                  <rect x="10" y="54" width="6" height="8" />
                  <rect x="22" y="57" width="12" height="5" />
                  <rect x="40" y="53" width="10" height="10" />
                  <rect x="55" y="55" width="6" height="12" />
                  <rect x="67" y="54" width="12" height="5" />
                  <rect x="85" y="56" width="8" height="8" />
                  <rect x="38" y="70" width="5" height="12" />
                  <rect x="48" y="74" width="10" height="5" />
                  <rect x="63" y="70" width="10" height="10" />
                  <rect x="78" y="72" width="6" height="12" />
                  <rect x="88" y="76" width="6" height="6" />
                  <rect x="38" y="88" width="12" height="6" />
                  <rect x="56" y="86" width="8" height="8" />
                  <rect x="70" y="88" width="14" height="6" />
                </svg>
              </div>
              <span className="mt-1.5 text-[10px] font-medium text-emerald-100/80">
                Scan to Review Us on Tripadvisor
              </span>
            </a>
          </div>
        </div>

        {/* ================= BOTTOM COPYRIGHT BAR ================= */}
        <div className="mt-5 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-3.5 text-[10.5px] text-emerald-100/65 sm:flex-row">
          <p>
            © 2026 Jebri Safaris. All rights reserved. Registered Tanzania tour
            operator.
          </p>
          <p>Made with care on the slopes of Mount Meru</p>
        </div>
      </div>
    </footer>
  );
}