// src/app/page.tsx
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  MapPin,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import HelpServicesSection from "@/components/sections/HelpServicesSection";
import WildlifeSightingGuide from "@/components/sections/WildlifeSightingGuide";
import AccommodationTiersSection from "@/components/sections/AccommodationTiersSection";
import InteractiveSafariMapSection from "@/components/sections/InteractiveSafariMapSection";
import ActivitiesSection from "@/components/sections/ActivitiesSection";
import MeetTheGuidesSection from "@/components/sections/MeetTheGuidesSection";
import ClientReviewsSection from "@/components/sections/ClientReviewsSection";
import Footer from "@/components/layout/Footer";

const HERO_SLIDES = [
  {
    id: "leopard",
    url: "https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=2000&q=90",
    alt: "Close-up leopard resting on a tree branch at dusk",
  },
  {
    id: "elephant",
    url: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=2000&q=90",
    alt: "African elephant walking through tall savanna grass and acacia trees",
  },
  {
    id: "lion",
    url: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=2000&q=90",
    alt: "Golden hour backlit lion walking across the savanna",
  },
];

const DESTINATIONS = [
  "All Destinations & Parks",
  "Serengeti & Ngorongoro",
  "Tarangire & Manyara",
  "Zanzibar & Coast",
  "Nyerere & Ruaha",
  "Kilimanjaro",
];

const SAFARI_STYLES = [
  "All Safari Styles",
  "Budget Camping",
  "Standard Comfort",
  "Luxury",
];

const CURRENCIES = [
  { label: "USD $", symbol: "$", rate: 1 },
  { label: "EUR €", symbol: "€", rate: 0.92 },
  { label: "KES", symbol: "KES ", rate: 129 },
] as const;

export default function JebriSafarisPage() {
  const [currencyIndex, setCurrencyIndex] = useState(0);
  const currency = CURRENCIES[currencyIndex];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const [destination, setDestination] = useState("All Destinations & Parks");
  const [safariStyle, setSafariStyle] = useState("All Safari Styles");

  const [activeModal, setActiveModal] = useState<
    "packages" | "custom" | "contact" | null
  >(null);
  const [submitted, setSubmitted] = useState(false);
  const [tripForm, setTripForm] = useState({
    name: "",
    email: "",
    destination: "Serengeti & Ngorongoro",
    style: "Standard Comfort",
    days: "7 Days",
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleFindSafaris = () => {
    setSubmitted(false);
    setTripForm((prev) => ({
      ...prev,
      destination:
        destination === "All Destinations & Parks"
          ? "Serengeti & Ngorongoro"
          : destination,
      style:
        safariStyle === "All Safari Styles" ? "Standard Comfort" : safariStyle,
    }));
    setActiveModal("custom");
  };

  const handleTripSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="relative min-h-screen bg-white font-sans text-[#18181A]">
      {/* ================= FULL-BLEED SAFARI HERO SLIDESHOW ================= */}
      <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#111613] pb-6 text-white">
        {/* Full-Screen Background Slideshow Images */}
        {HERO_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.url}
              alt={slide.alt}
              className={`h-full w-full object-cover object-center transition-transform duration-[7000ms] ease-out ${
                idx === currentSlide ? "scale-105" : "scale-100"
              }`}
            />
          </div>
        ))}

        {/* Dark Gradient Overlays for Readability */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/75"
        />

        {/* ================= TOP NAVBAR ================= */}
        <header className="relative z-30 mx-auto flex w-full max-w-6xl items-center justify-between px-4 pt-4 sm:px-8 sm:pt-5">
          <Link href="/" className="group flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md border-[1.5px] border-white/80 bg-black/30 backdrop-blur-xs transition-transform duration-300 group-hover:rotate-6">
              <span className="h-2 w-2 rounded-xs bg-[#EEFA6E]" />
            </span>
            <span className="text-xs font-bold tracking-[0.12em] text-white">
              JEBRI SAFARIS
            </span>
          </Link>

          <nav className="hidden items-center gap-5 rounded-full border border-white/15 bg-black/35 px-5 py-1.5 text-[11px] font-medium text-white/95 shadow-[0_6px_20px_-8px_rgba(0,0,0,0.4)] backdrop-blur-md md:flex">
            <a href="#services" className="transition hover:text-[#EEFA6E]">
              Tours
            </a>
            <a href="#activities" className="transition hover:text-[#EEFA6E]">
              Activities
            </a>
            <a
              href="#wildlife-guide"
              className="transition hover:text-[#EEFA6E]"
            >
              Wildlife Guide
            </a>
            <a
              href="#accommodation-tiers"
              className="transition hover:text-[#EEFA6E]"
            >
              Accommodation
            </a>
            <a href="#safari-map" className="transition hover:text-[#EEFA6E]">
              Safari Map
            </a>
            <a href="#guides" className="transition hover:text-[#EEFA6E]">
              Guides
            </a>
            <a href="#reviews" className="transition hover:text-[#EEFA6E]">
              Reviews
            </a>
            <button
              onClick={() => setActiveModal("contact")}
              className="transition hover:text-[#EEFA6E]"
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-black/45 py-1 pl-3 pr-1.5 text-[11px] text-white shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5)] backdrop-blur-md">
              <button
                onClick={() =>
                  setCurrencyIndex((prev) => (prev + 1) % CURRENCIES.length)
                }
                title="Switch currency"
                className="hidden items-center gap-1 text-[10px] font-medium text-neutral-200 transition hover:text-[#EEFA6E] sm:inline-flex"
              >
                {currency.label} <ChevronDown className="h-3 w-3" />
              </button>
              <span className="hidden h-3.5 w-px bg-white/20 sm:inline-block" />
              <button
                onClick={() => setActiveModal("custom")}
                className="inline-flex items-center gap-2 rounded-full py-0.5 pl-0.5 pr-1.5 font-medium text-white transition hover:text-[#EEFA6E]"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#EEFA6E] text-[#18181A]">
                  <ChevronRight className="h-3 w-3" />
                </span>
                Trip Planner
              </button>
            </div>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md transition hover:bg-[#EEFA6E] hover:text-[#18181A] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-3.5 w-3.5" />
              ) : (
                <Menu className="h-3.5 w-3.5" />
              )}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="absolute inset-x-4 top-14 z-40 rounded-2xl border border-white/15 bg-[#141816]/95 p-4 text-white shadow-xl backdrop-blur-md md:hidden">
              <div className="flex flex-col gap-2 text-xs font-medium">
                <a
                  href="#services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 hover:bg-white/10"
                >
                  <span>Tours</span>
                  <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
                <a
                  href="#activities"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 hover:bg-white/10"
                >
                  <span>Activities</span>
                  <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
                <a
                  href="#wildlife-guide"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 hover:bg-white/10"
                >
                  <span>Wildlife Guide</span>
                  <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
                <a
                  href="#accommodation-tiers"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 hover:bg-white/10"
                >
                  <span>Accommodation</span>
                  <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
                <a
                  href="#safari-map"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 hover:bg-white/10"
                >
                  <span>Safari Map</span>
                  <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
                <a
                  href="#guides"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 hover:bg-white/10"
                >
                  <span>Guides</span>
                  <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
                <a
                  href="#reviews"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 hover:bg-white/10"
                >
                  <span>Reviews</span>
                  <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActiveModal("contact");
                  }}
                  className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-left hover:bg-white/10"
                >
                  <span>Contact</span>
                  <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5 text-[11px]">
                <span className="text-neutral-300">Display Currency</span>
                <button
                  onClick={() =>
                    setCurrencyIndex((prev) => (prev + 1) % CURRENCIES.length)
                  }
                  className="inline-flex items-center gap-1 rounded-full bg-[#EEFA6E] px-2.5 py-0.5 text-[10px] font-semibold text-[#18181A]"
                >
                  {currency.label} <ChevronDown className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}
        </header>

        {/* ================= HERO CONTENT OVER FULL-BLEED PHOTO ================= */}
        <section className="relative z-20 mx-auto my-auto w-full max-w-6xl px-4 py-12 sm:px-8">
          <div className="max-w-xl">
            <h1 className="text-4xl font-medium leading-[1.06] tracking-[-0.025em] text-white drop-shadow-sm sm:text-5xl lg:text-[58px]">
              Welcome to
              <span className="mt-0.5 block">Jebri Safaris</span>
            </h1>

            <p className="mt-3.5 max-w-md text-xs leading-relaxed text-neutral-200 sm:text-sm">
              Wildlife safaris, cultural journeys, and conservation-led
              experiences across Tanzania and Kenya.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="#services"
                className="group inline-flex items-center gap-2 rounded-full bg-[#EEFA6E] py-2 pl-2.5 pr-5 text-[11px] font-semibold text-[#18181A] shadow-[0_10px_24px_-8px_rgba(0,0,0,0.5)] transition duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#18181A] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  <ChevronRight className="h-3 w-3" />
                </span>
                Explore 10 Safari Packages
              </a>

              <button
                onClick={() => setActiveModal("custom")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/35 px-4 py-2 text-[11px] font-semibold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#EEFA6E] hover:bg-black/55 hover:text-[#EEFA6E]"
              >
                <Compass className="h-3.5 w-3.5 text-[#EEFA6E]" />
                Build Your Custom Trip
              </button>
            </div>
          </div>
        </section>

        {/* ================= SLIDER DOTS + BOTTOM SEARCH BAR ================= */}
        <div className="relative z-20 mx-auto w-full max-w-6xl px-4 sm:px-8">
          {/* Slide Indicator Dots */}
          <div className="mb-3 flex items-center justify-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Show ${slide.alt}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentSlide
                    ? "w-6 bg-[#EEFA6E]"
                    : "w-1.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>

          <div className="flex flex-col items-stretch gap-1.5 rounded-2xl border border-white/20 bg-white/95 p-1 text-[#18181A] shadow-[0_14px_34px_-10px_rgba(0,0,0,0.45)] backdrop-blur-md sm:flex-row sm:items-center sm:gap-2 sm:rounded-full sm:p-1">
            <div className="flex flex-1 items-center gap-2.5 px-3 py-1">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7C3210]/15 text-[#7C3210]">
                <MapPin className="h-3.5 w-3.5" />
              </span>
              <div className="w-full">
                <span className="block text-[8.5px] font-semibold uppercase tracking-wider text-neutral-400">
                  Where To?
                </span>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  aria-label="Where To?"
                  className="w-full cursor-pointer bg-transparent text-[11px] font-semibold text-[#18181A] outline-none"
                >
                  {DESTINATIONS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="h-px w-full bg-black/[0.06] sm:h-6 sm:w-px sm:bg-black/10" />

            <div className="flex flex-1 items-center gap-2.5 px-3 py-1">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEFA6E]/70 text-[#18181A]">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <div className="w-full">
                <span className="block text-[8.5px] font-semibold uppercase tracking-wider text-neutral-400">
                  Safari Tier
                </span>
                <select
                  value={safariStyle}
                  onChange={(e) => setSafariStyle(e.target.value)}
                  aria-label="Safari Tier"
                  className="w-full cursor-pointer bg-transparent text-[11px] font-semibold text-[#18181A] outline-none"
                >
                  {SAFARI_STYLES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleFindSafaris}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#18181A] px-5 py-2 text-[11px] font-semibold text-white transition hover:bg-[#7C3210] sm:rounded-full sm:py-2.5"
            >
              Find Safaris
              <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* ================= WRAPPED GINGER PACKAGES SECTION ================= */}
      <HelpServicesSection
        currency={currency}
        onSelectPackage={(pkg) => {
          setSubmitted(false);
          setTripForm((prev) => ({
            ...prev,
            destination: `${pkg.name} (${pkg.location})`,
            style: pkg.tier,
            days: pkg.days,
          }));
          setActiveModal("custom");
        }}
        onAction={(type) => setActiveModal(type)}
      />

      {/* ================= WRAPPED WILDLIFE SIGHTING GUIDE ================= */}
      <WildlifeSightingGuide
        currency={currency}
        onSelectJourney={(journeyName, speciesName) => {
          setSubmitted(false);
          setTripForm((prev) => ({
            ...prev,
            destination: `${journeyName} — ${speciesName} Tracking`,
          }));
          setActiveModal("custom");
        }}
        onContact={() => setActiveModal("contact")}
      />

      {/* ================= COMPARE SAFARI ACCOMMODATION TIERS ================= */}
      <AccommodationTiersSection
        currency={currency}
        onSelectTier={(tier) => {
          setSubmitted(false);
          setTripForm((prev) => ({
            ...prev,
            destination: tier.samplePackageName,
            style:
              tier.id === "budget"
                ? "Budget Camping"
                : tier.id === "luxury"
                ? "Luxury"
                : "Standard Comfort",
          }));
          setActiveModal("custom");
        }}
      />

      {/* ================= INTERACTIVE EAST AFRICA SAFARI MAP ================= */}
      <InteractiveSafariMapSection
        targetSectionId="services"
        onPlanSafari={(parks) => {
          const selectedNames = parks.map((p) => p.shortName).join(" + ");
          if (selectedNames) {
            setTripForm((prev) => ({ ...prev, destination: selectedNames }));
          }
          scrollToSection("services");
        }}
        onBrowseTours={(parkName) => {
          setTripForm((prev) => ({
            ...prev,
            destination: parkName,
          }));
          scrollToSection("services");
        }}
      />

      {/* ================= OUR ACTIVITIES ================= */}
      <div id="activities">
        <ActivitiesSection
          currency={currency}
          onSelectActivity={(activity) => {
            setSubmitted(false);
            setTripForm((prev) => ({
              ...prev,
              destination: `${activity.title} (${activity.priceLabel})`,
            }));
            setActiveModal("custom");
          }}
        />
      </div>

      {/* ================= MEET YOUR SAFARI GUIDES ================= */}
      <MeetTheGuidesSection
        onSelectGuide={(guide) => {
          setSubmitted(false);
          setTripForm((prev) => ({
            ...prev,
            destination: guide.specialty
              ? `Guided Safari with ${guide.name} (${guide.specialty})`
              : `Guided Safari with ${guide.name}`,
          }));
          scrollToSection("services");
        }}
      />

      {/* ================= CLIENT REVIEWS ================= */}
      <ClientReviewsSection
        onPlanSimilarTrip={(tripTitle) => {
          setSubmitted(false);
          setTripForm((prev) => ({
            ...prev,
            destination: tripTitle,
          }));
          setActiveModal("custom");
        }}
      />

      {/* ================= COMPACT FOOTER ================= */}
      <Footer
        currency={currency}
        onCycleCurrency={() =>
          setCurrencyIndex((prev) => (prev + 1) % CURRENCIES.length)
        }
        onOpenTripPlanner={() => {
          setSubmitted(false);
          setActiveModal("custom");
        }}
        onOpenContact={() => {
          setSubmitted(false);
          setActiveModal("contact");
        }}
      />

      {/* ================= PACKAGES / CUSTOM TRIP / CONTACT MODAL ================= */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="relative max-h-[85vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/15 bg-[#1E1E21] p-5 text-white shadow-2xl sm:p-6">
            <button
              onClick={() => {
                setActiveModal(null);
                setSubmitted(false);
              }}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-5 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#EEFA6E]" />
                <h3 className="mt-3 text-xl font-semibold">
                  Safari Inquiry Received
                </h3>
                <p className="mt-1.5 text-xs text-neutral-300">
                  Our Arusha & Nairobi safari specialists will send your
                  custom itinerary for{" "}
                  <span className="text-white">{tripForm.destination}</span>{" "}
                  shortly.
                </p>
                <button
                  onClick={() => {
                    setActiveModal(null);
                    setSubmitted(false);
                  }}
                  className="mt-5 w-full rounded-full bg-[#EEFA6E] py-2.5 text-xs font-semibold text-[#18181A]"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-normal">
                  {activeModal === "packages"
                    ? "Explore 10 Safari Packages"
                    : activeModal === "custom"
                    ? "Build Your Custom Trip"
                    : "Connect With Jebri Safaris"}
                </h3>
                <p className="mt-1 text-[11px] text-neutral-400">
                  Includes mandatory TANAPA / NCAA fees, 18% VAT, AMREF Flying
                  Doctors evacuation & travel insurance.
                </p>

                <form onSubmit={handleTripSubmit} className="mt-4 space-y-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={tripForm.name}
                    onChange={(e) =>
                      setTripForm({ ...tripForm, name: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={tripForm.email}
                    onChange={(e) =>
                      setTripForm({ ...tripForm, email: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                  />
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <input
                      type="text"
                      value={tripForm.destination}
                      onChange={(e) =>
                        setTripForm({
                          ...tripForm,
                          destination: e.target.value,
                        })
                      }
                      placeholder="Preferred Destination"
                      className="rounded-xl border border-white/15 bg-[#141416] px-3 py-2.5 text-xs text-white outline-none focus:border-[#EEFA6E]"
                    />
                    <select
                      value={tripForm.style}
                      onChange={(e) =>
                        setTripForm({ ...tripForm, style: e.target.value })
                      }
                      className="rounded-xl border border-white/15 bg-[#141416] px-3 py-2.5 text-xs text-white outline-none focus:border-[#EEFA6E]"
                    >
                      <option value="Budget Camping">Budget Camping</option>
                      <option value="Standard Comfort">Standard Comfort</option>
                      <option value="Luxury">Luxury Fly-In</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#EEFA6E] py-2.5 text-xs font-semibold text-[#18181A] transition hover:opacity-90"
                  >
                    Request Custom Safari Plan
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}