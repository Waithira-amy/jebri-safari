// src/app/page.tsx
"use client";

import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  Mail,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import HelpServicesSection from "@/components/sections/HelpServicesSection";
import WildlifeSightingGuide from "@/components/sections/WildlifeSightingGuide";
import AccommodationTiersSection from "@/components/sections/AccommodationTiersSection";
import InteractiveSafariMapSection from "@/components/sections/InteractiveSafariMapSection";
import ActivitiesSection from "@/components/sections/ActivitiesSection";
import MeetTheGuidesSection from "@/components/sections/MeetTheGuidesSection";
import ClientReviewsSection from "@/components/sections/ClientReviewsSection";
import Footer from "@/components/layout/Footer";

interface OfferedActivity {
  id: string;
  title: string;
  price: number;
  pricingType: "per_person" | "flat";
  duration?: string;
}

interface SelectedTourPackage {
  name: string;
  days: number;
  pricePerPerson: number;
  tier?: string;
}

const OFFERED_ACTIVITIES: OfferedActivity[] = [
  {
    id: "hot-air-balloon",
    title: "Serengeti Sunrise Hot Air Balloon & Bush Breakfast",
    price: 590,
    pricingType: "per_person",
    duration: "Half Day",
  },
  {
    id: "maasai-village",
    title: "Authentic Maasai Boma Cultural Visit",
    price: 65,
    pricingType: "per_person",
    duration: "2–3 Hours",
  },
  {
    id: "night-game-drive",
    title: "Tarangire / Lake Manyara Night Game Drive",
    price: 140,
    pricingType: "per_person",
    duration: "3 Hours",
  },
  {
    id: "walking-safari",
    title: "Armed Ranger Guided Bush Walking Safari",
    price: 95,
    pricingType: "per_person",
    duration: "Half Day",
  },
  {
    id: "private-4x4-upgrade",
    title: "Dedicated Private Pop-Up Roof 4x4 Land Cruiser",
    price: 350,
    pricingType: "flat",
    duration: "Full Trip",
  },
  {
    id: "zanzibar-spice-stone",
    title: "Stone Town & Zanzibar Spice Farm Private Tour",
    price: 180,
    pricingType: "flat",
    duration: "Full Day",
  },
];

const ACCOMMODATION_TIERS = [
  "Budget Camping",
  "Standard Comfort",
  "Luxury Lodges & Tented Camps",
  "Ultra-Luxury Fly-In",
];

const WHATSAPP_NUMBER = "255657253723";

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

const CURRENCIES = [
  { label: "USD $", symbol: "$", rate: 1 },
  { label: "EUR €", symbol: "€", rate: 0.92 },
  { label: "KES", symbol: "KES ", rate: 129 },
] as const;

export default function JebriSafarisPage() {
  const [mounted, setMounted] = useState(false);
  const [currencyIndex, setCurrencyIndex] = useState(0);
  const currency = CURRENCIES[currencyIndex];
  const [currentSlide, setCurrentSlide] = useState(0);

  // 3-Step Plan Safari Modal State
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedPackage, setSelectedPackage] =
    useState<SelectedTourPackage | null>(null);
  const [selectedActivityIds, setSelectedActivityIds] = useState<string[]>([]);

  // Step 2: Traveler Details
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [flightDate, setFlightDate] = useState("");
  const [travelers, setTravelers] = useState<number>(2);
  const [tripLengthDays, setTripLengthDays] = useState<number>(7);
  const [countryFrom, setCountryFrom] = useState("");
  const [accommodationTier, setAccommodationTier] = useState("Standard Comfort");

  // Step 3: Contact Details & Summary State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneWhatsapp, setPhoneWhatsapp] = useState("");
  const [budgetPerPerson, setBudgetPerPerson] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");
  const [planConfirmed, setPlanConfirmed] = useState(false);

  // Quick Contact Modal State
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diff = Math.round(
        (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
      );
      if (diff > 0) {
        setTripLengthDays(diff);
      }
    }
  }, [startDate, endDate]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const openPlanner = (pkg?: SelectedTourPackage | null) => {
    setStep(1);
    setPlanConfirmed(false);
    setSelectedActivityIds([]);
    if (pkg) {
      setSelectedPackage(pkg);
      setTripLengthDays(pkg.days || 7);
      if (pkg.tier) setAccommodationTier(pkg.tier);
    } else {
      setSelectedPackage(null);
    }
    setPlannerOpen(true);
  };

  const formatAmount = (usdAmount: number) => {
    const converted = Math.round(usdAmount * currency.rate);
    return `${currency.symbol}${converted.toLocaleString()}`;
  };

  const chosenActivities = useMemo(
    () => OFFERED_ACTIVITIES.filter((a) => selectedActivityIds.includes(a.id)),
    [selectedActivityIds]
  );

  const pricing = useMemo(() => {
    const safeTravelers = Math.max(1, travelers || 1);
    const pkgPerPerson = selectedPackage?.pricePerPerson || 0;
    const pkgGroupTotal = pkgPerPerson * safeTravelers;

    const perPersonActivitiesUnit = chosenActivities
      .filter((a) => a.pricingType === "per_person")
      .reduce((sum, a) => sum + a.price, 0);
    const perPersonActivitiesTotal = perPersonActivitiesUnit * safeTravelers;

    const flatActivityFees = chosenActivities
      .filter((a) => a.pricingType === "flat")
      .reduce((sum, a) => sum + a.price, 0);

    const estimatedGroupTotal =
      pkgGroupTotal + perPersonActivitiesTotal + flatActivityFees;

    return {
      safeTravelers,
      pkgPerPerson,
      pkgGroupTotal,
      perPersonActivitiesUnit,
      perPersonActivitiesTotal,
      flatActivityFees,
      estimatedGroupTotal,
    };
  }, [selectedPackage, chosenActivities, travelers]);

  const toggleActivity = (id: string) => {
    setSelectedActivityIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildPlainTextSummary = () => {
    const tourLines = selectedPackage
      ? `Tours (1)\n- ${selectedPackage.name} (${selectedPackage.days} days · ${formatAmount(
          selectedPackage.pricePerPerson
        )} / person)\n- ${formatAmount(pricing.pkgGroupTotal)} group`
      : `Tours (0)\n- Custom Safari (${accommodationTier})`;

    const activityLines =
      chosenActivities.length > 0
        ? chosenActivities
            .map(
              (a) =>
                `- ${a.title} (${formatAmount(a.price)} ${
                  a.pricingType === "per_person" ? "/ person" : "flat"
                })`
            )
            .join("\n")
        : "- None selected";

    return [
      "Your plan summary",
      "",
      tourLines,
      "",
      `Activities (${chosenActivities.length})`,
      activityLines,
      "",
      `Start date: ${startDate || "Not set"}`,
      `End date: ${endDate || "Not set"}`,
      `Flight date: ${flightDate || "Not set"}`,
      `Travelers: ${pricing.safeTravelers}`,
      `Duration: ${tripLengthDays}`,
      `Flying from: ${countryFrom || "Not set"}`,
      `Preferred accommodation tier: ${accommodationTier}`,
      "",
      "Contact Details",
      `Full name: ${fullName || "—"}`,
      `Email: ${email || "—"}`,
      `Phone / WhatsApp: ${phoneWhatsapp || "—"}`,
      `Budget per person: ${budgetPerPerson || "Flexible"}`,
      `Additional notes: ${specialNotes || "None"}`,
      "",
      "Price breakdown",
      `Tour packages (${formatAmount(pricing.pkgPerPerson)} × ${
        pricing.safeTravelers
      }): ${formatAmount(pricing.pkgGroupTotal)}`,
      `Per-person activities (${formatAmount(
        pricing.perPersonActivitiesUnit
      )} × ${pricing.safeTravelers}): ${formatAmount(
        pricing.perPersonActivitiesTotal
      )}`,
      `Flat activity fees: ${formatAmount(pricing.flatActivityFees)}`,
      `Estimated group total: ${formatAmount(pricing.estimatedGroupTotal)}`,
      "",
      `Indicative estimate for ${pricing.safeTravelers} travelers; final quote confirmed by our team.`,
    ].join("\n");
  };

  const handleDownloadSummary = () => {
    const content = buildPlainTextSummary();
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Jebri-Safaris-Plan-${
      fullName ? fullName.replace(/\s+/g, "-") : "Summary"
    }.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSendWhatsApp = () => {
    const text = encodeURIComponent(buildPlainTextSummary());
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(
      `Your Jebri Safaris Plan Summary (${tripLengthDays} Days · ${pricing.safeTravelers} Travelers)`
    );
    const body = encodeURIComponent(buildPlainTextSummary());
    const recipient = email.trim() || "info@jebrisafaris.com";
    window.location.href = `mailto:${recipient}?cc=info@jebrisafaris.com&subject=${subject}&body=${body}`;
  };

  const plannerModalNode = plannerOpen ? (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/50 p-3 backdrop-blur-xs sm:p-5">
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-black/10 bg-[#FAF8F4] text-[#18181A] shadow-2xl">
        {/* Light Header */}
        <div className="flex items-center justify-between border-b border-black/10 bg-white px-5 py-4 sm:px-7">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7C3210]">
              JEBRI SAFARIS TRIP PLANNER
            </span>
            <h2 className="mt-0.5 text-lg font-semibold text-[#18181A] sm:text-xl">
              {step === 1 && "1. Choose Your Activities"}
              {step === 2 && "2. Traveler & Trip Details"}
              {step === 3 && "3. Contact & Plan Summary"}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setPlannerOpen(false)}
            aria-label="Close safari planner"
            className="rounded-full border border-black/10 bg-[#FAF8F4] p-2 text-neutral-600 transition hover:border-black/25 hover:bg-neutral-100 hover:text-[#18181A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Light Step Tabs */}
        <div className="grid grid-cols-3 border-b border-black/10 bg-white text-[11px] font-semibold">
          {[
            { num: 1, label: "1. Activities" },
            { num: 2, label: "2. Travelers" },
            { num: 3, label: "3. Contact & Summary" },
          ].map((tab) => (
            <button
              key={tab.num}
              type="button"
              onClick={() => setStep(tab.num as 1 | 2 | 3)}
              className={`border-b-2 py-2.5 text-center transition ${
                step === tab.num
                  ? "border-[#7C3210] bg-[#FAF8F4] text-[#7C3210]"
                  : "border-transparent text-neutral-500 hover:text-[#18181A]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Light Body */}
        <div className="flex-1 overflow-y-auto bg-[#FAF8F4] p-5 sm:p-7">
          {step === 1 && (
            <div className="space-y-5">
              {selectedPackage && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#7C3210]/25 bg-white px-4 py-3 text-xs shadow-2xs">
                  <div>
                    <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#7C3210]">
                      Selected Safari Package
                    </span>
                    <p className="font-semibold text-[#18181A]">
                      {selectedPackage.name} ({selectedPackage.days} days ·{" "}
                      {formatAmount(selectedPackage.pricePerPerson)} / person)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPackage(null)}
                    className="rounded-full border border-black/15 px-3 py-1 text-[10.5px] font-medium text-neutral-700 hover:bg-neutral-100"
                  >
                    Remove Tour
                  </button>
                </div>
              )}

              <div>
                <p className="text-xs text-neutral-600">
                  Choose any activities from the experiences offered below (or
                  proceed directly to traveler details):
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {OFFERED_ACTIVITIES.map((activity) => {
                    const checked = selectedActivityIds.includes(activity.id);
                    return (
                      <button
                        key={activity.id}
                        type="button"
                        onClick={() => toggleActivity(activity.id)}
                        className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                          checked
                            ? "border-[#7C3210] bg-[#7C3210]/[0.06] shadow-sm"
                            : "border-black/10 bg-white hover:border-black/25"
                        }`}
                      >
                        <div>
                          <span className="text-xs font-semibold text-[#18181A]">
                            {activity.title}
                          </span>
                          <div className="mt-1.5 flex items-center gap-2 text-[11px] text-neutral-600">
                            <span className="font-bold text-[#7C3210]">
                              {formatAmount(activity.price)}
                            </span>
                            <span>
                              {activity.pricingType === "per_person"
                                ? "/ person"
                                : "flat fee"}
                            </span>
                            {activity.duration && (
                              <span className="text-neutral-400">
                                · {activity.duration}
                              </span>
                            )}
                          </div>
                        </div>

                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            checked
                              ? "border-[#7C3210] bg-[#7C3210] text-white"
                              : "border-black/20 bg-white text-transparent"
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold text-[#18181A]">
                  Start date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-xs text-[#18181A] outline-none focus:border-[#7C3210]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold text-[#18181A]">
                  End date
                </label>
                <input
                  type="date"
                  value={endDate}
                  min={startDate || undefined}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-xs text-[#18181A] outline-none focus:border-[#7C3210]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold text-[#18181A]">
                  Flight date
                </label>
                <input
                  type="date"
                  value={flightDate}
                  onChange={(e) => setFlightDate(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-xs text-[#18181A] outline-none focus:border-[#7C3210]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold text-[#18181A]">
                  Travelers
                </label>
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={travelers}
                  onChange={(e) =>
                    setTravelers(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-xs text-[#18181A] outline-none focus:border-[#7C3210]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold text-[#18181A]">
                  Total trip length
                </label>
                <input
                  type="number"
                  min={1}
                  max={60}
                  placeholder="e.g. 10 days"
                  value={tripLengthDays}
                  onChange={(e) =>
                    setTripLengthDays(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-xs text-[#18181A] placeholder-neutral-400 outline-none focus:border-[#7C3210]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold text-[#18181A]">
                  Country you're flying from
                </label>
                <input
                  type="text"
                  placeholder="e.g. USA"
                  value={countryFrom}
                  onChange={(e) => setCountryFrom(e.target.value)}
                  className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-xs text-[#18181A] placeholder-neutral-400 outline-none focus:border-[#7C3210]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11px] font-semibold text-[#18181A]">
                  Your preferred accommodation tier
                </label>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {ACCOMMODATION_TIERS.map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setAccommodationTier(tier)}
                      className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                        accommodationTier === tier
                          ? "border-[#7C3210] bg-[#7C3210]/[0.07] font-semibold text-[#18181A]"
                          : "border-black/10 bg-white text-neutral-700 hover:border-black/25"
                      }`}
                    >
                      <span>{tier}</span>
                      {accommodationTier === tier && (
                        <Sparkles className="h-3.5 w-3.5 text-[#7C3210]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setPlanConfirmed(true);
                }}
                className="space-y-3.5 lg:col-span-7"
              >
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#18181A]">
                    Full name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-xs text-[#18181A] placeholder-neutral-400 outline-none focus:border-[#7C3210]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#18181A]">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-xs text-[#18181A] placeholder-neutral-400 outline-none focus:border-[#7C3210]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-[#18181A]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 555 234 5678"
                      value={phoneWhatsapp}
                      onChange={(e) => setPhoneWhatsapp(e.target.value)}
                      className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-xs text-[#18181A] placeholder-neutral-400 outline-none focus:border-[#7C3210]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#18181A]">
                    Total budget per person (optional)
                  </label>
                  <input
                    type="text"
                    placeholder={`e.g. ${currency.symbol}2,500`}
                    value={budgetPerPerson}
                    onChange={(e) => setBudgetPerPerson(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-xs text-[#18181A] placeholder-neutral-400 outline-none focus:border-[#7C3210]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-[#18181A]">
                    Anything else we should know? (Mobility considerations,
                    dietary needs and special occasions)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Mobility considerations, dietary needs, special occasions..."
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-xs text-[#18181A] placeholder-neutral-400 outline-none focus:border-[#7C3210]"
                  />
                </div>

                {planConfirmed ? (
                  <div className="space-y-1.5 rounded-2xl border border-[#7C3210]/30 bg-[#7C3210]/[0.08] p-3.5 text-xs text-[#7C3210]">
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>Plan summary finalized!</span>
                    </div>
                    <p className="text-[11px] text-neutral-700">
                      Send it to WhatsApp, send by email, or download your
                      summary using the buttons on the right.
                    </p>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#18181A] py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#7C3210]"
                  >
                    Finalize My Safari Plan
                  </button>
                )}
              </form>

              {/* Right 5 Columns: Light Your Plan Summary */}
              <aside className="flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-4 shadow-2xs sm:p-5 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between border-b border-black/10 pb-3">
                    <h3 className="text-sm font-bold text-[#18181A]">
                      Your plan summary
                    </h3>
                    <button
                      type="button"
                      onClick={handleDownloadSummary}
                      className="inline-flex items-center gap-1 rounded-full border border-black/15 bg-[#FAF8F4] px-2.5 py-1 text-[10.5px] font-medium text-[#18181A] transition hover:border-[#7C3210] hover:text-[#7C3210]"
                    >
                      <Download className="h-3 w-3" />
                      Download
                    </button>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={handleSendWhatsApp}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2 text-[11px] font-semibold text-[#08241B] transition hover:bg-[#1EBE5D]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Send to WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={handleSendEmail}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-black/15 bg-[#FAF8F4] px-3 py-2 text-[11px] font-semibold text-[#18181A] transition hover:border-[#7C3210] hover:text-[#7C3210]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Send by email
                    </button>
                  </div>

                  <div className="mt-4 border-t border-black/10 pt-3 text-xs">
                    <p className="font-semibold text-[#18181A]">
                      Tours ({selectedPackage ? 1 : 0})
                    </p>
                    {selectedPackage ? (
                      <ul className="mt-1 space-y-0.5 text-[11px] text-neutral-600">
                        <li>
                          - {selectedPackage.name} ({selectedPackage.days} days
                          · {formatAmount(selectedPackage.pricePerPerson)} /
                          person)
                        </li>
                        <li className="font-bold text-[#7C3210]">
                          - {formatAmount(pricing.pkgGroupTotal)} group
                        </li>
                      </ul>
                    ) : (
                      <p className="mt-1 text-[11px] text-neutral-500">
                        - Custom Safari ({accommodationTier})
                      </p>
                    )}

                    {chosenActivities.length > 0 && (
                      <div className="mt-2.5">
                        <p className="font-semibold text-[#18181A]">
                          Activities ({chosenActivities.length})
                        </p>
                        <ul className="mt-1 space-y-0.5 text-[11px] text-neutral-600">
                          {chosenActivities.map((act) => (
                            <li key={act.id}>
                              - {act.title} ({formatAmount(act.price)})
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <dl className="mt-3.5 space-y-1 border-t border-black/10 pt-3 text-[11px]">
                    <div className="flex justify-between">
                      <dt className="text-neutral-500">Start date:</dt>
                      <dd className="font-medium text-[#18181A]">
                        {startDate || "Not set"}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-neutral-500">End date:</dt>
                      <dd className="font-medium text-[#18181A]">
                        {endDate || "Not set"}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-neutral-500">Flight date:</dt>
                      <dd className="font-medium text-[#18181A]">
                        {flightDate || "Not set"}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-neutral-500">Travelers:</dt>
                      <dd className="font-medium text-[#18181A]">
                        {pricing.safeTravelers}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-neutral-500">Duration:</dt>
                      <dd className="font-medium text-[#18181A]">
                        {tripLengthDays}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-neutral-500">Flying from:</dt>
                      <dd className="font-medium text-[#18181A]">
                        {countryFrom || "Not set"}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-neutral-500">Accommodation:</dt>
                      <dd className="font-medium text-[#18181A]">
                        {accommodationTier}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-3.5 space-y-1.5 border-t border-black/10 pt-3 text-[11px]">
                    <p className="font-semibold text-[#18181A]">
                      Price breakdown
                    </p>
                    <div className="flex justify-between text-neutral-600">
                      <span>
                        Tour packages ({formatAmount(pricing.pkgPerPerson)} ×{" "}
                        {pricing.safeTravelers})
                      </span>
                      <span>{formatAmount(pricing.pkgGroupTotal)}</span>
                    </div>
                    <div className="flex justify-between text-neutral-600">
                      <span>
                        Per-person activities (
                        {formatAmount(pricing.perPersonActivitiesUnit)} ×{" "}
                        {pricing.safeTravelers})
                      </span>
                      <span>
                        {formatAmount(pricing.perPersonActivitiesTotal)}
                      </span>
                    </div>
                    <div className="flex justify-between text-neutral-600">
                      <span>Flat activity fees</span>
                      <span>{formatAmount(pricing.flatActivityFees)}</span>
                    </div>
                    <div className="flex justify-between border-t border-black/10 pt-2 text-xs font-bold text-[#7C3210]">
                      <span>Estimated group total</span>
                      <span>{formatAmount(pricing.estimatedGroupTotal)}</span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-[10px] leading-relaxed text-neutral-500">
                  Indicative estimate for {pricing.safeTravelers} travelers;
                  final quote confirmed by our team.
                </p>
              </aside>
            </div>
          )}
        </div>

        {/* Light Footer Nav */}
        <div className="flex items-center justify-between border-t border-black/10 bg-white px-5 py-3.5 sm:px-7">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#18181A] transition hover:bg-neutral-100"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Back
            </button>
          ) : (
            <span className="text-[11px] text-neutral-500">
              {selectedActivityIds.length} activit
              {selectedActivityIds.length === 1 ? "y" : "ies"} selected
            </span>
          )}

          {step < 3 && (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev === 1 ? 2 : 3))}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#18181A] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#7C3210]"
            >
              <span>
                {step === 1
                  ? "Next: Traveler Details"
                  : "Next: Contact & Summary"}
              </span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  ) : null;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-white font-sans text-[#18181A]">
      <Navbar
        currency={currency}
        onCycleCurrency={() =>
          setCurrencyIndex((prev) => (prev + 1) % CURRENCIES.length)
        }
        onOpenTripPlanner={() => openPlanner()}
        onOpenContact={() => {
          setContactSent(false);
          setContactOpen(true);
        }}
      />

      <div className="relative -mt-[72px] flex min-h-screen flex-col justify-between overflow-hidden bg-[#111613] pt-[72px] pb-8 text-white">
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
              className="h-full w-full object-cover object-center"
            />
          </div>
        ))}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70"
        />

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
                onClick={() => openPlanner()}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-black/35 px-4 py-2 text-[11px] font-semibold text-white backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-[#EEFA6E] hover:bg-black/55 hover:text-[#EEFA6E]"
              >
                <Compass className="h-3.5 w-3.5 text-[#EEFA6E]" />
                Build Your Custom Trip
              </button>
            </div>
          </div>
        </section>

        <div className="relative z-20 mx-auto w-full max-w-6xl px-4 sm:px-8">
          <div className="flex items-center justify-center gap-2">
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
        </div>
      </div>

      <HelpServicesSection
        currency={currency}
        onSelectPackage={(pkg) =>
          openPlanner({
            name: pkg.name,
            days: pkg.daysNumber,
            pricePerPerson: pkg.priceUsd,
            tier: pkg.tier,
          })
        }
        onAction={() => openPlanner()}
      />

      <WildlifeSightingGuide
        currency={currency}
        onSelectJourney={(journeyName, speciesName) =>
          openPlanner({
            name: `${journeyName} — ${speciesName} Tracking`,
            days: 7,
            pricePerPerson: 2450,
            tier: "Standard Comfort",
          })
        }
        onContact={() => {
          setContactSent(false);
          setContactOpen(true);
        }}
      />

      <AccommodationTiersSection
        currency={currency}
        onSelectTier={(tier) =>
          openPlanner({
            name: tier.samplePackageName,
            days: 6,
            pricePerPerson:
              tier.id === "budget"
                ? 2100
                : tier.id === "luxury"
                ? 4800
                : 2950,
            tier:
              tier.id === "budget"
                ? "Budget Camping"
                : tier.id === "luxury"
                ? "Luxury Lodges & Tented Camps"
                : "Standard Comfort",
          })
        }
      />

      <InteractiveSafariMapSection
        targetSectionId="services"
        onPlanSafari={(parks) => {
          const selectedNames = parks.map((p) => p.shortName).join(" + ");
          openPlanner(
            selectedNames
              ? {
                  name: `${selectedNames} Custom Safari`,
                  days: Math.max(4, parks.length * 2),
                  pricePerPerson: 2350,
                  tier: "Standard Comfort",
                }
              : null
          );
        }}
        onBrowseTours={() => scrollToSection("services")}
      />

      <div id="activities">
        <ActivitiesSection
          currency={currency}
          onSelectActivity={() => openPlanner()}
        />
      </div>

      <MeetTheGuidesSection
        onSelectGuide={(guide) =>
          openPlanner({
            name: `Private Guided Safari with ${guide.name}`,
            days: 7,
            pricePerPerson: 2650,
            tier: "Standard Comfort",
          })
        }
      />

      <ClientReviewsSection
        onPlanSimilarTrip={(tripTitle) =>
          openPlanner({
            name: tripTitle,
            days: 7,
            pricePerPerson: 2550,
            tier: "Standard Comfort",
          })
        }
      />

      <Footer
        currency={currency}
        onCycleCurrency={() =>
          setCurrencyIndex((prev) => (prev + 1) % CURRENCIES.length)
        }
        onOpenTripPlanner={() => openPlanner()}
        onOpenContact={() => {
          setContactSent(false);
          setContactOpen(true);
        }}
      />

      {mounted && plannerModalNode && createPortal(plannerModalNode, document.body)}

      {contactOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#1E1E21] p-5 text-white shadow-2xl sm:p-6">
            <button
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
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSent(true);
                  }}
                  className="mt-4 space-y-3"
                >
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                  />
                  <textarea
                    rows={3}
                    required
                    placeholder="How can we help?"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#EEFA6E] py-2.5 text-xs font-semibold text-[#18181A] transition hover:opacity-90"
                  >
                    Send Message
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