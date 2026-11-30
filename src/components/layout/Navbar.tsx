// src/components/layout/Navbar.tsx
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";

export interface CurrencyOption {
  label: string;
  symbol: string;
  rate: number;
}

interface NavbarProps {
  currency: CurrencyOption;
  onCycleCurrency: () => void;
  onOpenTripPlanner: () => void;
  onOpenContact: () => void;
  logoSrc?: string;
}

const NAV_LINKS = [
  { label: "Tours", href: "#services" },
  { label: "Activities", href: "#activities" },
  { label: "Wildlife Guide", href: "#wildlife-guide" },
  { label: "Accommodation", href: "#accommodation-tiers" },
  { label: "Safari Map", href: "#safari-map" },
  { label: "Guides", href: "#guides" },
  { label: "Reviews", href: "#reviews" },
];

export default function Navbar({
  currency,
  onCycleCurrency,
  onOpenTripPlanner,
  onOpenContact,
  logoSrc = "/logo.png",
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-white/15 bg-[#0A110D]/95 py-2.5 shadow-[0_14px_36px_-10px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          : "bg-gradient-to-b from-black/75 via-black/40 to-transparent py-4 sm:py-5"
      }`}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 sm:px-8">
        {/* ================= JEBRI SAFARIS LOGO ================= */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-white shadow-[0_6px_18px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-105">
            <img
              src={logoSrc}
              alt="Jebri Safaris Logo"
              className="h-full w-full object-cover"
            />
          </div>

          <span className="text-[13px] font-extrabold tracking-[0.16em] text-white drop-shadow-xs sm:text-sm">
            JEBRI SAFARIS
          </span>
        </Link>

        {/* ================= HIGH-CONTRAST DESKTOP PILL NAV ================= */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full border border-white/20 bg-[#0B120E]/80 px-2.5 py-1.5 text-[11.5px] font-semibold text-white shadow-[0_10px_28px_-6px_rgba(0,0,0,0.75)] backdrop-blur-xl md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1 text-white/95 transition-all duration-200 hover:bg-white/12 hover:text-[#EEFA6E]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenContact}
            className="rounded-full px-3 py-1 text-white/95 transition-all duration-200 hover:bg-white/12 hover:text-[#EEFA6E]"
          >
            Contact
          </button>
        </nav>

        {/* ================= RIGHT ACTION CLUSTER ================= */}
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-2 rounded-full border border-white/20 bg-[#0B120E]/85 py-1 pl-3.5 pr-1.5 text-[11.5px] text-white shadow-[0_10px_26px_-6px_rgba(0,0,0,0.75)] backdrop-blur-xl">
            <button
              type="button"
              onClick={onCycleCurrency}
              title="Switch display currency"
              className="hidden items-center gap-1 font-semibold text-neutral-100 transition hover:text-[#EEFA6E] sm:inline-flex"
            >
              {currency.label}{" "}
              <ChevronDown className="h-3.5 w-3.5 text-[#EEFA6E]" />
            </button>

            <span className="hidden h-4 w-px bg-white/20 sm:inline-block" />

            <button
              type="button"
              onClick={onOpenTripPlanner}
              className="inline-flex items-center gap-2 rounded-full bg-[#EEFA6E] py-1 pl-3 pr-2 text-[11px] font-bold text-[#18181A] shadow-xs transition duration-200 hover:bg-white"
            >
              <span>Trip Planner</span>
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#18181A] text-white">
                <ChevronRight className="h-3 w-3" />
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#0B120E]/85 text-white shadow-md backdrop-blur-xl transition hover:border-[#EEFA6E] hover:bg-[#EEFA6E] hover:text-[#18181A] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* ================= MOBILE DROPDOWN DRAWER ================= */}
      {mobileMenuOpen && (
        <div className="mx-4 mt-3 rounded-2xl border border-white/20 bg-[#0B120E]/95 p-4 text-white shadow-2xl backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1 text-xs font-semibold">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-2 text-white/95 transition hover:bg-white/10 hover:text-[#EEFA6E]"
              >
                <span>{link.label}</span>
                <ChevronRight className="h-3.5 w-3.5 text-[#EEFA6E]" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenContact();
              }}
              className="flex items-center justify-between rounded-xl px-3 py-2 text-left text-white/95 transition hover:bg-white/10 hover:text-[#EEFA6E]"
            >
              <span>Contact</span>
              <ChevronRight className="h-3.5 w-3.5 text-[#EEFA6E]" />
            </button>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-3 text-[11px]">
            <span className="font-medium text-neutral-300">
              Display Currency
            </span>
            <button
              type="button"
              onClick={onCycleCurrency}
              className="inline-flex items-center gap-1 rounded-full bg-[#EEFA6E] px-3 py-1 text-[10.5px] font-bold text-[#18181A]"
            >
              {currency.label} <ChevronDown className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}