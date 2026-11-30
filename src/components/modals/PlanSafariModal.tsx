// src/components/modals/PlanSafariModal.tsx
"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Mail,
  MessageCircle,
  Sparkles,
  X,
} from "lucide-react";

export interface OfferedActivity {
  id: string;
  title: string;
  price: number; // Base USD price
  pricingType: "per_person" | "flat";
  duration?: string;
}

export interface SelectedTourPackage {
  name: string;
  days: number;
  pricePerPerson: number; // Base USD price
  tier?: string;
}

interface PlanSafariModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: { label: string; symbol: string; rate: number };
  initialPackage?: SelectedTourPackage | null;
  initialActivityId?: string | null;
  activities?: OfferedActivity[];
}

const DEFAULT_ACTIVITIES: OfferedActivity[] = [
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

export default function PlanSafariModal({
  isOpen,
  onClose,
  currency,
  initialPackage = null,
  initialActivityId = null,
  activities = DEFAULT_ACTIVITIES,
}: PlanSafariModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: Activities & Optional Selected Package
  const [selectedPackage, setSelectedPackage] =
    useState<SelectedTourPackage | null>(initialPackage);
  const [selectedActivityIds, setSelectedActivityIds] = useState<string[]>(
    initialActivityId ? [initialActivityId] : []
  );

  // Step 2: Traveler Details
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [flightDate, setFlightDate] = useState("");
  const [travelers, setTravelers] = useState<number>(2);
  const [tripLengthDays, setTripLengthDays] = useState<number>(
    initialPackage?.days || 7
  );
  const [countryFrom, setCountryFrom] = useState("");
  const [accommodationTier, setAccommodationTier] = useState(
    initialPackage?.tier || "Standard Comfort"
  );

  // Step 3: Contact Details
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneWhatsapp, setPhoneWhatsapp] = useState("");
  const [budgetPerPerson, setBudgetPerPerson] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");

  // Frontend Confirmation State
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setConfirmed(false);
      setSelectedPackage(initialPackage || null);
      if (initialPackage?.days) setTripLengthDays(initialPackage.days);
      if (initialPackage?.tier) setAccommodationTier(initialPackage.tier);
      setSelectedActivityIds(initialActivityId ? [initialActivityId] : []);
    }
  }, [isOpen, initialPackage, initialActivityId]);

  // Auto-calculate trip length when both start & end dates are selected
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

  const formatAmount = (usdAmount: number) => {
    const converted = Math.round(usdAmount * currency.rate);
    return `${currency.symbol}${converted.toLocaleString()}`;
  };

  const chosenActivities = useMemo(
    () => activities.filter((a) => selectedActivityIds.includes(a.id)),
    [activities, selectedActivityIds]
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
      : `Tours (0)\n- Custom Safari Itinerary (${accommodationTier})`;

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

  const handleConfirmPlan = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5">
      <div className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#121614] text-white shadow-2xl">
        {/* ================= HEADER & STEP TABS ================= */}
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0B120E] px-5 py-4 sm:px-7">
          <div>
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#EEFA6E]">
              JEBRI SAFARIS TRIP PLANNER
            </span>
            <h2 className="mt-0.5 text-lg font-semibold sm:text-xl">
              {step === 1 && "1. Choose Your Activities"}
              {step === 2 && "2. Traveler & Trip Details"}
              {step === 3 && "3. Contact & Plan Summary"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close safari planner"
            className="rounded-full border border-white/15 p-2 text-neutral-300 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 border-b border-white/10 bg-[#0F1512] text-[11px] font-semibold">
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
                  ? "border-[#EEFA6E] bg-white/[0.04] text-[#EEFA6E]"
                  : "border-transparent text-neutral-400 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ================= BODY ================= */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7">
          {/* ---------------- STEP 1: ACTIVITIES ---------------- */}
          {step === 1 && (
            <div className="space-y-5">
              {selectedPackage && (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#EEFA6E]/35 bg-[#EEFA6E]/10 px-4 py-3 text-xs">
                  <div>
                    <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#EEFA6E]">
                      Selected Safari Package
                    </span>
                    <p className="font-semibold text-white">
                      {selectedPackage.name} ({selectedPackage.days} days ·{" "}
                      {formatAmount(selectedPackage.pricePerPerson)} / person)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPackage(null)}
                    className="rounded-full border border-white/20 px-3 py-1 text-[10.5px] text-neutral-200 hover:bg-white/10"
                  >
                    Remove Tour
                  </button>
                </div>
              )}

              <div>
                <p className="text-xs text-neutral-300">
                  Choose any activities from the experiences offered below (or
                  proceed directly to traveler details):
                </p>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activities.map((activity) => {
                    const checked = selectedActivityIds.includes(activity.id);
                    return (
                      <button
                        key={activity.id}
                        type="button"
                        onClick={() => toggleActivity(activity.id)}
                        className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                          checked
                            ? "border-[#EEFA6E] bg-[#EEFA6E]/12 shadow-md"
                            : "border-white/12 bg-white/[0.03] hover:border-white/30"
                        }`}
                      >
                        <div>
                          <span className="text-xs font-semibold text-white">
                            {activity.title}
                          </span>
                          <div className="mt-1.5 flex items-center gap-2 text-[11px] text-neutral-300">
                            <span className="font-semibold text-[#EEFA6E]">
                              {formatAmount(activity.price)}
                            </span>
                            <span>
                              {activity.pricingType === "per_person"
                                ? "/ person"
                                : "flat fee"}
                            </span>
                            {activity.duration && (
                              <span className="text-neutral-500">
                                · {activity.duration}
                              </span>
                            )}
                          </div>
                        </div>

                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            checked
                              ? "border-[#EEFA6E] bg-[#EEFA6E] text-[#18181A]"
                              : "border-white/30 text-transparent"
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

          {/* ---------------- STEP 2: TRAVELERS ---------------- */}
          {step === 2 && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold text-neutral-300">
                  Start date
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#EEFA6E]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold text-neutral-300">
                  End date
                </label>
                <input
                  type="date"
                  value={endDate}
                  min={startDate || undefined}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#EEFA6E]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold text-neutral-300">
                  Flight date
                </label>
                <input
                  type="date"
                  value={flightDate}
                  onChange={(e) => setFlightDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#EEFA6E]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold text-neutral-300">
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
                  className="w-full rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#EEFA6E]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold text-neutral-300">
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
                  className="w-full rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold text-neutral-300">
                  Country you're flying from
                </label>
                <input
                  type="text"
                  placeholder="e.g. USA"
                  value={countryFrom}
                  onChange={(e) => setCountryFrom(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11px] font-semibold text-neutral-300">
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
                          ? "border-[#EEFA6E] bg-[#EEFA6E]/15 text-white"
                          : "border-white/12 bg-black/35 text-neutral-300 hover:border-white/30"
                      }`}
                    >
                      <span>{tier}</span>
                      {accommodationTier === tier && (
                        <Sparkles className="h-3.5 w-3.5 text-[#EEFA6E]" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ---------------- STEP 3: CONTACT & YOUR PLAN SUMMARY ---------------- */}
          {step === 3 && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Left 7 Columns: Contact Section */}
              <form
                onSubmit={handleConfirmPlan}
                className="space-y-3.5 lg:col-span-7"
              >
                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-neutral-300">
                    Full name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-neutral-300">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-neutral-300">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 555 234 5678"
                      value={phoneWhatsapp}
                      onChange={(e) => setPhoneWhatsapp(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-neutral-300">
                    Total budget per person (optional)
                  </label>
                  <input
                    type="text"
                    placeholder={`e.g. ${currency.symbol}2,500`}
                    value={budgetPerPerson}
                    onChange={(e) => setBudgetPerPerson(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-[11px] font-semibold text-neutral-300">
                    Anything else we should know? (Mobility considerations,
                    dietary needs and special occasions)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Mobility considerations, dietary needs, special occasions..."
                    value={specialNotes}
                    onChange={(e) => setSpecialNotes(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-[#EEFA6E]"
                  />
                </div>

                {confirmed ? (
                  <div className="space-y-2 rounded-2xl border border-[#EEFA6E]/40 bg-[#EEFA6E]/15 p-3.5 text-xs text-[#EEFA6E]">
                    <div className="flex items-center gap-2 font-semibold">
                      <CheckCircle2 className="h-4 w-4 shrink-0" />
                      <span>Your safari plan is ready!</span>
                    </div>
                    <p className="text-[11px] text-neutral-200">
                      Use the buttons on the right to send your summary directly
                      to WhatsApp, send it to your email, or download a copy.
                    </p>
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#EEFA6E] py-3 text-xs font-bold text-[#18181A] shadow-lg transition hover:bg-white"
                  >
                    Finalize My Safari Plan
                  </button>
                )}
              </form>

              {/* Right 5 Columns: Your Plan Summary */}
              <aside className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#0B120E] p-4 sm:p-5 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <h3 className="text-sm font-bold text-white">
                      Your plan summary
                    </h3>
                    <button
                      type="button"
                      onClick={handleDownloadSummary}
                      className="inline-flex items-center gap-1 rounded-full border border-white/20 px-2.5 py-1 text-[10.5px] font-medium text-neutral-200 transition hover:border-[#EEFA6E] hover:text-[#EEFA6E]"
                    >
                      <Download className="h-3 w-3" />
                      Download
                    </button>
                  </div>

                  {/* Send to WhatsApp & Send by email */}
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
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-[11px] font-semibold text-white transition hover:border-[#EEFA6E] hover:text-[#EEFA6E]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Send by email
                    </button>
                  </div>

                  {/* Tours & Activities */}
                  <div className="mt-4 border-t border-white/10 pt-3 text-xs">
                    <p className="font-semibold text-white">
                      Tours ({selectedPackage ? 1 : 0})
                    </p>
                    {selectedPackage ? (
                      <ul className="mt-1 space-y-0.5 text-[11px] text-neutral-300">
                        <li>
                          - {selectedPackage.name} ({selectedPackage.days} days
                          · {formatAmount(selectedPackage.pricePerPerson)} /
                          person)
                        </li>
                        <li className="font-semibold text-[#EEFA6E]">
                          - {formatAmount(pricing.pkgGroupTotal)} group
                        </li>
                      </ul>
                    ) : (
                      <p className="mt-1 text-[11px] text-neutral-400">
                        - Custom Safari ({accommodationTier})
                      </p>
                    )}

                    {chosenActivities.length > 0 && (
                      <div className="mt-2.5">
                        <p className="font-semibold text-white">
                          Activities ({chosenActivities.length})
                        </p>
                        <ul className="mt-1 space-y-0.5 text-[11px] text-neutral-300">
                          {chosenActivities.map((act) => (
                            <li key={act.id}>
                              - {act.title} ({formatAmount(act.price)})
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Traveler Summary Lines */}
                  <dl className="mt-3.5 space-y-1 border-t border-white/10 pt-3 text-[11px]">
                    <div className="flex justify-between">
                      <dt className="text-neutral-400">Start date:</dt>
                      <dd className="font-medium text-white">
                        {startDate || "Not set"}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-neutral-400">End date:</dt>
                      <dd className="font-medium text-white">
                        {endDate || "Not set"}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-neutral-400">Flight date:</dt>
                      <dd className="font-medium text-white">
                        {flightDate || "Not set"}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-neutral-400">Travelers:</dt>
                      <dd className="font-medium text-white">
                        {pricing.safeTravelers}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-neutral-400">Duration:</dt>
                      <dd className="font-medium text-white">
                        {tripLengthDays}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-neutral-400">Flying from:</dt>
                      <dd className="font-medium text-white">
                        {countryFrom || "Not set"}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-neutral-400">Accommodation:</dt>
                      <dd className="font-medium text-white">
                        {accommodationTier}
                      </dd>
                    </div>
                  </dl>

                  {/* Price Breakdown */}
                  <div className="mt-3.5 space-y-1.5 border-t border-white/10 pt-3 text-[11px]">
                    <p className="font-semibold text-white">Price breakdown</p>
                    <div className="flex justify-between text-neutral-300">
                      <span>
                        Tour packages ({formatAmount(pricing.pkgPerPerson)} ×{" "}
                        {pricing.safeTravelers})
                      </span>
                      <span>{formatAmount(pricing.pkgGroupTotal)}</span>
                    </div>
                    <div className="flex justify-between text-neutral-300">
                      <span>
                        Per-person activities (
                        {formatAmount(pricing.perPersonActivitiesUnit)} ×{" "}
                        {pricing.safeTravelers})
                      </span>
                      <span>
                        {formatAmount(pricing.perPersonActivitiesTotal)}
                      </span>
                    </div>
                    <div className="flex justify-between text-neutral-300">
                      <span>Flat activity fees</span>
                      <span>{formatAmount(pricing.flatActivityFees)}</span>
                    </div>
                    <div className="flex justify-between border-t border-white/10 pt-2 text-xs font-bold text-[#EEFA6E]">
                      <span>Estimated group total</span>
                      <span>{formatAmount(pricing.estimatedGroupTotal)}</span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 text-[10px] leading-relaxed text-neutral-400">
                  Indicative estimate for {pricing.safeTravelers} travelers;
                  final quote confirmed by our team.
                </p>
              </aside>
            </div>
          )}
        </div>

        {/* ================= BOTTOM NAVIGATION BAR ================= */}
        <div className="flex items-center justify-between border-t border-white/10 bg-[#0B120E] px-5 py-3.5 sm:px-7">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Back
            </button>
          ) : (
            <span className="text-[11px] text-neutral-400">
              {selectedActivityIds.length} activit
              {selectedActivityIds.length === 1 ? "y" : "ies"} selected
            </span>
          )}

          {step < 3 && (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev === 1 ? 2 : 3))}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EEFA6E] px-5 py-2 text-xs font-bold text-[#18181A] transition hover:bg-white"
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
  );
}