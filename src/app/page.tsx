// src/app/page.tsx
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ChevronRight, Compass, X } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import HelpServicesSection from "@/components/sections/HelpServicesSection";
import WildlifeSightingGuide from "@/components/sections/WildlifeSightingGuide";
import AccommodationTiersSection from "@/components/sections/AccommodationTiersSection";
import InteractiveSafariMapSection from "@/components/sections/InteractiveSafariMapSection";
import ActivitiesSection from "@/components/sections/ActivitiesSection";
import MeetTheGuidesSection from "@/components/sections/MeetTheGuidesSection";
import ClientReviewsSection from "@/components/sections/ClientReviewsSection";
import Footer from "@/components/layout/Footer";

const HERO_SCENES = [
  {
    id: "acacia-sunset",
    label: "Golden Savannah",
    url: "/images/hero-acacia-sunset.jpg",
    alt: "Solitary flat-topped acacia tree silhouetted on the East African savannah at golden sunset",
  },
  {
    id: "leopard",
    label: "Leopard Dusk",
    url: "https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=2000&q=90",
    alt: "Close-up leopard resting on a tree branch at dusk",
  },
  {
    id: "elephant",
    label: "Savannah Giants",
    url: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=2000&q=90",
    alt: "African elephant walking through tall savanna grass and acacia trees",
  },
  {
    id: "lion",
    label: "Golden Hour Lion",
    url: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=2000&q=90",
    alt: "Golden hour backlit lion walking across the savanna",
  },
];

const CURRENCIES = [
  { label: "USD $", symbol: "$", rate: 1 },
  { label: "EUR €", symbol: "€", rate: 0.92 },
  { label: "KES", symbol: "KES ", rate: 129 },
  { label: "GBP £", symbol: "£", rate: 0.7645 },
  { label: "AUD A$", symbol: "A$", rate: 1.5049 },
  { label: "CAD C$", symbol: "C$", rate: 1.426 },
  { label: "TZS", symbol: "TZS ", rate: 2692.74 },
] as const;

export default function JebriSafarisPage() {
  const router = useRouter();
  const [currencyIndex, setCurrencyIndex] = useState(0);
  const currency = CURRENCIES[currencyIndex];
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);

  // Quick Contact Modal State
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactError, setContactError] = useState("");

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitting(true);
    setContactError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: contactName,
          email: contactEmail,
          message: contactMessage,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not send your message.");
      }

      setContactSent(true);
      setContactName("");
      setContactEmail("");
      setContactMessage("");
    } catch (err) {
      setContactError(
        err instanceof Error
          ? err.message
          : "Something went wrong sending your message."
      );
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white font-sans text-[#18181A]">
      <Navbar
        currency={currency}
        onCycleCurrency={() =>
          setCurrencyIndex((prev) => (prev + 1) % CURRENCIES.length)
        }
        onOpenTripPlanner={() => router.push("/book")}
        onOpenContact={() => {
          setContactSent(false);
          setContactError("");
          setContactOpen(true);
        }}
      />

      {/* ================= FULL-BLEED HERO WITH SMOOTH TRANSITIONS ================= */}
      <div className="relative -mt-[72px] flex min-h-screen flex-col justify-between overflow-hidden bg-[#111613] pt-[72px] pb-8 text-white">
        {HERO_SCENES.map((scene, idx) => {
          const isActive = idx === activeSceneIndex;
          return (
            <div
              key={scene.id}
              className={`pointer-events-none absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                src={scene.url}
                alt={scene.alt}
                className={`h-full w-full object-cover object-center transition-transform duration-[9000ms] ease-out ${
                  isActive ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          );
        })}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/75"
        />

        <section className="relative z-20 mx-auto my-auto w-full max-w-6xl px-4 py-12 sm:px-8">
          <div className="max-w-2xl">
            {/* Warm gold accent rule matching Venture Kenya hero */}
            <div
              aria-hidden="true"
              className="mb-5 h-[2px] w-8 rounded-full bg-[#E5B887]"
            />

            <h1 className="font-serif text-4xl font-bold leading-[1.04] tracking-[-0.02em] text-white drop-shadow-sm sm:text-6xl lg:text-[68px]">
              Welcome to
              <span className="mt-1 block italic font-normal text-[#E5B887]">
                Jebri Safaris.
              </span>
            </h1>

            <p className="mt-4 max-w-md text-xs leading-relaxed text-neutral-200 sm:text-sm">
              Wildlife safaris, cultural journeys, and conservation-led
              experiences across Tanzania and Kenya.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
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
                type="button"
                onClick={() => router.push("/book")}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/35 px-4 py-2 text-[11px] font-semibold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#E5B887] hover:bg-black/55 hover:text-[#E5B887]"
              >
                <Compass className="h-3.5 w-3.5 text-[#E5B887]" />
                Build Your Custom Trip
              </button>
            </div>
          </div>
        </section>

        {/* Subtle Scene Transition Switcher (replaces slideshow dots) */}
        <div className="relative z-20 mx-auto w-full max-w-6xl px-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {HERO_SCENES.map((scene, idx) => {
              const isActive = idx === activeSceneIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => setActiveSceneIndex(idx)}
                  className={`rounded-full border px-3 py-1 text-[10px] font-medium tracking-wider uppercase backdrop-blur-md transition-all duration-300 ${
                    isActive
                      ? "border-[#E5B887] bg-black/60 text-[#E5B887]"
                      : "border-white/15 bg-black/30 text-white/65 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {scene.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================= SAFARI PACKAGES SECTION ================= */}
      <HelpServicesSection
        currency={currency}
        onSelectPackage={(pkg) => router.push(`/book?tour=${pkg.id}`)}
        onAction={() => router.push("/book")}
      />

      {/* ================= WILDLIFE SIGHTING GUIDE ================= */}
      <WildlifeSightingGuide
        currency={currency}
        onSelectJourney={(journeyName, speciesName) =>
          router.push(
            `/book?custom=${encodeURIComponent(
              `${journeyName} — ${speciesName} Tracking`
            )}`
          )
        }
        onContact={() => {
          setContactSent(false);
          setContactError("");
          setContactOpen(true);
        }}
      />

      {/* ================= COMPARE ACCOMMODATION TIERS ================= */}
      <AccommodationTiersSection
        currency={currency}
        onSelectTier={(tier) => {
          const mappedTier =
            tier.id === "budget"
              ? "Budget Camping"
              : tier.id === "luxury"
              ? "Luxury Lodges & Tented Camps"
              : "Standard Comfort";
          router.push(
            `/book?custom=${encodeURIComponent(
              tier.samplePackageName
            )}&tier=${encodeURIComponent(mappedTier)}`
          );
        }}
      />

      {/* ================= INTERACTIVE SAFARI MAP ================= */}
      <InteractiveSafariMapSection
        targetSectionId="services"
        onPlanSafari={(parks) => {
          const selectedNames = parks.map((p) => p.shortName).join(" + ");
          router.push(
            selectedNames
              ? `/book?custom=${encodeURIComponent(
                  `${selectedNames} Custom Safari`
                )}`
              : "/book"
          );
        }}
        onBrowseTours={() => scrollToSection("services")}
      />

      {/* ================= OUR ACTIVITIES ================= */}
      <div id="activities">
        <ActivitiesSection
          currency={currency}
          onSelectActivity={() => router.push("/book")}
        />
      </div>

      {/* ================= MEET YOUR SAFARI GUIDES ================= */}
      <MeetTheGuidesSection
        onSelectGuide={(guide) =>
          router.push(
            `/book?custom=${encodeURIComponent(
              `Private Guided Safari with ${guide.name}`
            )}`
          )
        }
      />

      {/* ================= CLIENT REVIEWS ================= */}
      <ClientReviewsSection
        onPlanSimilarTrip={(tripTitle) =>
          router.push(`/book?custom=${encodeURIComponent(tripTitle)}`)
        }
      />

      {/* ================= COMPACT FOOTER ================= */}
      <Footer
        currency={currency}
        onCycleCurrency={() =>
          setCurrencyIndex((prev) => (prev + 1) % CURRENCIES.length)
        }
        onOpenTripPlanner={() => router.push("/book")}
        onOpenContact={() => {
          setContactSent(false);
          setContactError("");
          setContactOpen(true);
        }}
      />

      {/* ================= QUICK CONTACT MODAL ================= */}
      {contactOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#1E1E21] p-5 text-white shadow-2xl sm:p-6">
            <button
              type="button"
              onClick={() => setContactOpen(false)}
              aria-label="Close contact modal"
              className="absolute right-4 top-4 rounded-full p-1.5 text-neutral-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            {contactSent ? (
              <div className="py-5 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[#EEFA6E]" />
                <h3 className="mt-3 text-xl font-semibold">Message Sent</h3>
                <p className="mt-1.5 text-xs text-neutral-300">
                  Our Arusha & Nairobi specialists will get back to you
                  shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setContactOpen(false)}
                  className="mt-5 w-full rounded-full bg-[#EEFA6E] py-2.5 text-xs font-semibold text-[#18181A]"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-normal">
                  Connect With Jebri Safaris
                </h3>
                <p className="mt-1 text-[11px] text-neutral-400">
                  Have a quick question before planning your trip? Send us a
                  note below.
                </p>
                <form onSubmit={handleContactSubmit} className="mt-4 space-y-3">
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                  />
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                  />
                  <textarea
                    rows={3}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                  />

                  {contactError && (
                    <p className="text-[11px] font-medium text-red-400">
                      {contactError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={contactSubmitting}
                    className="w-full rounded-full bg-[#EEFA6E] py-2.5 text-xs font-semibold text-[#18181A] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {contactSubmitting ? "Sending..." : "Send Message"}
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