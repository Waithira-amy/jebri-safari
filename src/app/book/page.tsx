// src/app/book/page.tsx
"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  Download,
  Globe,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Plane,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { ACCOMMODATION_TIERS, SAFARI_PACKAGES } from "@/data/safariData";
import {
  SAFARI_ACTIVITIES,
  type SafariActivity,
} from "@/components/sections/ActivitiesSection";

const CURRENCIES = [
  { label: "USD $", symbol: "$", rate: 1 },
  { label: "EUR €", symbol: "€", rate: 0.92 },
  { label: "KES", symbol: "KES ", rate: 129 },
  { label: "GBP £", symbol: "£", rate: 0.7645 },
  { label: "AUD A$", symbol: "A$", rate: 1.5049 },
  { label: "CAD C$", symbol: "C$", rate: 1.426 },
  { label: "TZS", symbol: "TZS ", rate: 2692.74 },
] as const;

const WHATSAPP_NUMBER = "255787996608";

const PAGE_BACKGROUND_IMAGE = "/images/hero-acacia-sunset.jpg";

function BookingFormContent() {
  const searchParams = useSearchParams();
  const initialTourId = searchParams.get("tour");
  const initialCustomTitle = searchParams.get("custom");
  const initialTierParam = searchParams.get("tier");
  const initialActivityId = searchParams.get("activity");

  const [currencyIndex, setCurrencyIndex] = useState(0);
  const currency = CURRENCIES[currencyIndex];

  // Active Step (1..4)
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [stepError, setStepError] = useState<string>("");

  // Step 01: Tour Selection
  const [selectedTourId, setSelectedTourId] = useState<string>(
    initialTourId || ""
  );
  const [customRouteTitle, setCustomRouteTitle] = useState<string>(
    initialCustomTitle || ""
  );

  // Step 02: Activities Selection
  const [selectedActivityIds, setSelectedActivityIds] = useState<string[]>(
    initialActivityId ? [initialActivityId] : []
  );

  // Step 03: Traveler Details
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [flightDate, setFlightDate] = useState("");
  const [travelers, setTravelers] = useState<number>(2);
  const [tripLengthDays, setTripLengthDays] = useState<number>(7);
  const [countryFrom, setCountryFrom] = useState("");
  const [accommodationTier, setAccommodationTier] = useState<string>(
    initialTierParam || ""
  );

  // Step 04: Contact Details & Database Submission State
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneWhatsapp, setPhoneWhatsapp] = useState("");
  const [budgetPerPerson, setBudgetPerPerson] = useState("");
  const [specialNotes, setSpecialNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [bookingRef, setBookingRef] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  // Pre-fill custom tour if ?custom=... was passed in URL
  useEffect(() => {
    if (!initialTourId && initialCustomTitle) {
      setSelectedTourId("custom");
      setCustomRouteTitle(initialCustomTitle);
    }
  }, [initialTourId, initialCustomTitle]);

  const selectedTour = useMemo(
    () => SAFARI_PACKAGES.find((p) => p.id === selectedTourId) || null,
    [selectedTourId]
  );

  useEffect(() => {
    if (selectedTour) {
      setTripLengthDays(selectedTour.daysNumber);
      setAccommodationTier(selectedTour.tier);
    }
  }, [selectedTour]);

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

  // Step Completion Guards
  const isStep1Complete = useMemo(() => {
    if (!selectedTourId) return false;
    if (selectedTourId === "custom") {
      return customRouteTitle.trim().length > 0;
    }
    return Boolean(selectedTour);
  }, [selectedTourId, customRouteTitle, selectedTour]);

  const isStep2Complete = useMemo(
    () => selectedActivityIds.length > 0,
    [selectedActivityIds]
  );

  const isStep3Complete = useMemo(() => {
    if (!startDate || !endDate) return false;
    if (new Date(endDate) < new Date(startDate)) return false;
    if (travelers < 1 || tripLengthDays < 1) return false;
    if (!countryFrom.trim()) return false;
    if (!accommodationTier) return false;
    return true;
  }, [
    startDate,
    endDate,
    travelers,
    tripLengthDays,
    countryFrom,
    accommodationTier,
  ]);

  const handleNextStep = () => {
    setStepError("");

    if (currentStep === 1) {
      if (!isStep1Complete) {
        setStepError(
          selectedTourId === "custom"
            ? "Please enter your preferred parks or custom route name before continuing."
            : "Please choose a safari tour or select Custom Tailor-Made Safari before continuing."
        );
        return;
      }
      setCurrentStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (currentStep === 2) {
      if (!isStep2Complete) {
        setStepError(
          "Please select at least one activity from our activities list before continuing."
        );
        return;
      }
      setCurrentStep(3);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (currentStep === 3) {
      if (!startDate || !endDate) {
        setStepError("Please select both your start date and end date.");
        return;
      }
      if (new Date(endDate) < new Date(startDate)) {
        setStepError("End date cannot be earlier than start date.");
        return;
      }
      if (!countryFrom.trim()) {
        setStepError("Please enter the country you're flying from.");
        return;
      }
      if (!accommodationTier) {
        setStepError("Please choose your preferred accommodation tier.");
        return;
      }
      setCurrentStep(4);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevStep = () => {
    setStepError("");
    setCurrentStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3 | 4) : 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatAmount = (usdAmount: number) => {
    const converted = Math.round(usdAmount * currency.rate);
    return `${currency.symbol}${converted.toLocaleString()}`;
  };

  const formatActivityPrice = (activity: SafariActivity) => {
    if (activity.priceUsd === null) return activity.priceLabel;
    return `${formatAmount(activity.priceUsd)} / person`;
  };

  const chosenActivities = useMemo(
    () => SAFARI_ACTIVITIES.filter((a) => selectedActivityIds.includes(a.id)),
    [selectedActivityIds]
  );

  const pricing = useMemo(() => {
    const safeTravelers = Math.max(1, travelers || 1);
    const pkgPerPerson = selectedTour?.priceUsd || 0;
    const pkgGroupTotal = pkgPerPerson * safeTravelers;

    const perPersonActivitiesUnit = chosenActivities
      .filter((a) => a.priceUsd !== null)
      .reduce((sum, a) => sum + (a.priceUsd || 0), 0);
    const perPersonActivitiesTotal = perPersonActivitiesUnit * safeTravelers;

    const hasCustomQuoteActivity = chosenActivities.some(
      (a) => a.priceUsd === null
    );

    const estimatedGroupTotal = pkgGroupTotal + perPersonActivitiesTotal;

    return {
      safeTravelers,
      pkgPerPerson,
      pkgGroupTotal,
      perPersonActivitiesUnit,
      perPersonActivitiesTotal,
      hasCustomQuoteActivity,
      estimatedGroupTotal,
    };
  }, [selectedTour, chosenActivities, travelers]);

  const toggleActivity = (id: string) => {
    setSelectedActivityIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    if (stepError) setStepError("");
  };

  const handleFinalizeBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tourId: selectedTour ? selectedTour.id : "custom",
          tourName: selectedTour ? selectedTour.name : customRouteTitle,
          isCustomTour: !selectedTour,
          activities: chosenActivities.map((a) => ({
            id: a.id,
            title: a.title,
            priceUsd: a.priceUsd,
            priceLabel: a.priceLabel,
          })),
          startDate,
          endDate,
          flightDate: flightDate || null,
          travelers: pricing.safeTravelers,
          tripLengthDays,
          countryFrom,
          accommodationTier,
          fullName,
          email,
          phoneWhatsapp,
          budgetPerPerson: budgetPerPerson || null,
          specialNotes: specialNotes || null,
          currencyCode: currency.label.split(" ")[0],
          pkgPerPersonUsd: pricing.pkgPerPerson,
          pkgGroupTotalUsd: pricing.pkgGroupTotal,
          activitiesPerPersonUsd: pricing.perPersonActivitiesUnit,
          activitiesGroupTotalUsd: pricing.perPersonActivitiesTotal,
          estimatedGroupTotalUsd: pricing.estimatedGroupTotal,
          hasCustomQuoteActivity: pricing.hasCustomQuoteActivity,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not save your safari plan.");
      }

      setBookingRef(data.booking.referenceCode);
      setConfirmed(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong saving your plan."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const buildPlainTextSummary = () => {
    const tourLines = selectedTour
      ? `Tours (1)\n- ${selectedTour.name} (${selectedTour.daysNumber} days · ${formatAmount(
          selectedTour.priceUsd
        )} / person)\n- ${formatAmount(pricing.pkgGroupTotal)} group`
      : `Tours (0)\n- ${
          customRouteTitle || "Custom Safari"
        } (${accommodationTier})`;

    const activityLines =
      chosenActivities.length > 0
        ? chosenActivities
            .map(
              (a) =>
                `- ${a.title} (${
                  a.priceUsd !== null
                    ? `${formatAmount(a.priceUsd)} / person`
                    : a.priceLabel
                })`
            )
            .join("\n")
        : "- None selected";

    return [
      "Your plan summary",
      ...(bookingRef ? [`Reference Code: ${bookingRef}`] : []),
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
      ...(pricing.hasCustomQuoteActivity
        ? ["Exclusive bush sundowner: Custom quote (added on confirmation)"]
        : []),
      `Estimated group total: ${formatAmount(pricing.estimatedGroupTotal)}${
        pricing.hasCustomQuoteActivity ? " + Custom quote" : ""
      }`,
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
      bookingRef || (fullName ? fullName.replace(/\s+/g, "-") : "Summary")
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
      `Your Jebri Safaris Plan Summary${
        bookingRef ? ` [${bookingRef}]` : ""
      } (${tripLengthDays} Days · ${pricing.safeTravelers} Travelers)`
    );
    const body = encodeURIComponent(buildPlainTextSummary());
    const recipient = email.trim() || "info@jebrisafaris.com";
    window.location.href = `mailto:${recipient}?cc=info@jebrisafaris.com&subject=${subject}&body=${body}`;
  };

  const stepsMeta = [
    { num: 1, label: "01. Tour", unlocked: true },
    { num: 2, label: "02. Activities", unlocked: isStep1Complete },
    {
      num: 3,
      label: "03. Travelers",
      unlocked: isStep1Complete && isStep2Complete,
    },
    {
      num: 4,
      label: "04. Summary",
      unlocked: isStep1Complete && isStep2Complete && isStep3Complete,
    },
  ] as const;

  const progressPercentage = (currentStep / 4) * 100;

  return (
    <div className="relative min-h-screen overflow-x-hidden pb-20 font-sans text-[#18181A]">
      {/* ================= FULL-BLEED SAFARI BACKGROUND IMAGE + OVERLAY ================= */}
      <div aria-hidden="true" className="fixed inset-0 z-0">
        <img
          src={PAGE_BACKGROUND_IMAGE}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F4]/78 via-[#FAF8F4]/84 to-[#FAF8F4]/92 backdrop-blur-[2px]" />
      </div>

      {/* ================= FOREGROUND CONTENT ================= */}
      <div className="relative z-10 mx-auto max-w-3xl px-4 pt-5 sm:px-6">
        {/* ================= WHITE PILL NAVBAR ================= */}
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-black/10 bg-white/95 px-4 py-2.5 text-[#18181A] shadow-[0_12px_30px_-14px_rgba(24,24,26,0.22)] backdrop-blur-md sm:px-6">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18181A] text-[#EEFA6E] shadow-xs transition-transform duration-300 group-hover:rotate-12">
              <Compass className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <span className="block text-xs font-extrabold tracking-[0.18em] text-[#18181A] uppercase">
                JEBRI
              </span>
              <span className="block text-[9px] font-semibold tracking-[0.24em] text-[#9A6B26] uppercase">
                SAFARIS
              </span>
            </div>
          </Link>

          <div className="hidden items-center gap-2 rounded-full border border-black/10 bg-[#FAF8F4] px-3.5 py-1 text-[11px] font-medium text-neutral-600 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#18181A]" />
            <span className="max-w-[195px] truncate font-semibold text-[#18181A]">
              {selectedTour
                ? selectedTour.name
                : selectedTourId === "custom" && customRouteTitle.trim()
                ? customRouteTitle
                : "Select a Safari Tour"}
            </span>
            {pricing.estimatedGroupTotal > 0 && (
              <>
                <span className="text-neutral-300">·</span>
                <span className="font-mono text-[10.5px] font-bold text-[#18181A]">
                  {formatAmount(pricing.estimatedGroupTotal)}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setCurrencyIndex((prev) => (prev + 1) % CURRENCIES.length)
              }
              title="Switch currency"
              className="rounded-full border border-black/15 bg-[#FAF8F4] px-3 py-1 text-[11px] font-semibold text-[#18181A] transition hover:border-[#18181A]"
            >
              {currency.label}
            </button>

            <Link
              href="/"
              className="rounded-full bg-[#18181A] px-3.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase transition hover:bg-neutral-800"
            >
              HOME
            </Link>
          </div>
        </header>

        {/* ================= ← BACK TO HOME LINK ================= */}
        <div className="mt-5 flex items-center justify-between">
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-neutral-700 uppercase backdrop-blur-xs transition hover:bg-white hover:text-[#18181A]"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
            BACK TO HOME
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-neutral-700 backdrop-blur-xs">
            <ShieldCheck className="h-3.5 w-3.5 text-[#18181A]" />
            No upfront payment required
          </span>
        </div>

        {/* ================= WHITE GRID CONTAINER ================= */}
        <section className="relative mt-3.5 overflow-hidden rounded-[28px] border border-black/10 bg-white/95 p-5 text-[#18181A] shadow-[0_24px_60px_-20px_rgba(24,24,26,0.22)] backdrop-blur-md sm:p-7">
          <div className="relative border-b border-black/10 pb-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-2">
                  <span className="h-[1.5px] w-4 rounded-full bg-[#D9A75A]" />
                  <span className="font-mono text-[10px] font-semibold tracking-[0.22em] text-[#9A6B26] uppercase">
                    JEBRI SAFARIS CONCIERGE PLANNER
                  </span>
                </div>
                <h1 className="mt-1.5 font-serif text-2xl font-bold tracking-tight text-[#18181A] sm:text-[28px]">
                  {currentStep === 1 && "Choose Your Safari Tour"}
                  {currentStep === 2 && "Choose Your Activities"}
                  {currentStep === 3 && "Traveler & Trip Details"}
                  {currentStep === 4 && "Contact Details & Plan Summary"}
                </h1>
              </div>

              <div className="flex flex-col items-end gap-1">
                <span className="rounded-full border border-black/15 bg-[#EEFA6E] px-3 py-1 font-mono text-[10.5px] font-bold tracking-wider text-[#18181A]">
                  STEP 0{currentStep} / 04
                </span>
                {pricing.estimatedGroupTotal > 0 && (
                  <span className="font-mono text-[10px] text-neutral-500">
                    Est. group:{" "}
                    <strong className="text-[#18181A]">
                      {formatAmount(pricing.estimatedGroupTotal)}
                    </strong>
                  </span>
                )}
              </div>
            </div>

            {/* Locked/Unlocked Step Pills */}
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {stepsMeta.map((s) => {
                const isActive = currentStep === s.num;
                const isPast = currentStep > s.num;
                return (
                  <button
                    key={s.num}
                    type="button"
                    disabled={!s.unlocked && !isPast}
                    onClick={() => {
                      if (s.unlocked || isPast) {
                        setStepError("");
                        setCurrentStep(s.num);
                      }
                    }}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-[11px] font-semibold transition-all duration-200 ${
                      isActive
                        ? "border-[#18181A] bg-[#18181A] text-white shadow-xs"
                        : isPast
                        ? "border-[#D9A75A]/60 bg-[#FAF8F4] text-[#18181A] hover:border-[#18181A]"
                        : s.unlocked
                        ? "border-black/15 bg-[#FAF8F4] text-[#18181A] hover:border-[#18181A]"
                        : "cursor-not-allowed border-black/8 bg-[#FAF8F4]/60 text-neutral-400"
                    }`}
                  >
                    <span className="truncate">{s.label}</span>
                    {isPast ? (
                      <Check className="h-3 w-3 shrink-0 text-[#9A6B26]" />
                    ) : !s.unlocked ? (
                      <Lock className="h-3 w-3 shrink-0 opacity-65" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Continuous Progress Bar */}
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-neutral-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#D9A75A] to-[#18181A] transition-all duration-500 ease-out"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          {/* Validation Error Banner */}
          {stepError && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
              <span>{stepError}</span>
            </div>
          )}

          {/* ================= STEP 01 ONLY: CHOOSE TOUR ================= */}
          {currentStep === 1 && (
            <div className="mt-5 space-y-4">
              <p className="text-xs leading-relaxed text-neutral-600">
                Select one of our 10 curated East Africa safari packages below,
                or choose{" "}
                <strong className="text-[#18181A]">Custom Safari</strong> to
                build your own route.
              </p>

              {/* Custom Tailor-Made Option */}
              <div
                className={`rounded-2xl border p-4 transition-all duration-200 ${
                  selectedTourId === "custom"
                    ? "border-[#18181A] bg-[#FAF8F4] shadow-xs ring-1 ring-[#18181A]"
                    : "border-black/10 bg-[#FAF8F4]/75 hover:border-black/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedTourId("custom");
                    setStepError("");
                  }}
                  className="flex w-full items-center justify-between gap-3 text-left"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[#D9A75A]/20 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-[#9A6B26] uppercase">
                        BESPOKE
                      </span>
                      <span className="text-xs font-bold text-[#18181A]">
                        Custom Tailor-Made Safari (Build From Scratch)
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-neutral-600">
                      Design your own dates, parks, and activities—our team will
                      prepare a personalized quote.
                    </p>
                  </div>
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                      selectedTourId === "custom"
                        ? "border-[#18181A] bg-[#18181A] text-[#EEFA6E]"
                        : "border-black/25 bg-white text-transparent"
                    }`}
                  >
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                </button>

                {selectedTourId === "custom" && (
                  <div className="mt-3 border-t border-black/10 pt-3">
                    <label className="mb-1.5 block text-[11px] font-semibold text-[#18181A]">
                      Preferred Parks or Custom Route Name *
                    </label>
                    <input
                      type="text"
                      value={customRouteTitle}
                      onChange={(e) => {
                        setCustomRouteTitle(e.target.value);
                        if (stepError) setStepError("");
                      }}
                      placeholder="e.g. Serengeti, Ngorongoro & Zanzibar"
                      className="w-full rounded-xl border border-black/15 bg-white px-3.5 py-2 text-xs text-[#18181A] placeholder-neutral-400 outline-none transition focus:border-[#18181A]"
                    />
                  </div>
                )}
              </div>

              {/* 10 Curated Safari Packages Grid */}
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {SAFARI_PACKAGES.map((pkg) => {
                  const isSelected = selectedTourId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => {
                        setSelectedTourId(pkg.id);
                        setStepError("");
                      }}
                      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border text-left transition-all duration-200 hover:-translate-y-0.5 ${
                        isSelected
                          ? "border-[#18181A] bg-[#FAF8F4] shadow-sm ring-1 ring-[#18181A]"
                          : "border-black/10 bg-white hover:border-black/30 hover:bg-[#FAF8F4]/50"
                      }`}
                    >
                      <div className="relative h-32 w-full overflow-hidden bg-neutral-100">
                        <img
                          src={pkg.imageUrl}
                          alt={pkg.name}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/92 px-2.5 py-0.5 text-[9.5px] font-semibold text-[#18181A] shadow-2xs backdrop-blur-xs">
                          {pkg.days} · {pkg.tier}
                        </span>
                        <span
                          className={`absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full border shadow-xs transition ${
                            isSelected
                              ? "border-[#18181A] bg-[#18181A] text-[#EEFA6E]"
                              : "border-white/80 bg-white/90 text-transparent"
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-3.5">
                        <div>
                          <div className="flex items-center gap-1 text-[9.5px] font-semibold uppercase tracking-wider text-[#9A6B26]">
                            <MapPin className="h-3 w-3 shrink-0" />
                            <span className="line-clamp-1">{pkg.location}</span>
                          </div>
                          <h3 className="mt-1 text-[13px] font-bold leading-snug text-[#18181A]">
                            {pkg.name}
                          </h3>
                        </div>

                        <div className="mt-3 flex items-baseline justify-between border-t border-black/10 pt-2.5">
                          <span className="text-sm font-bold text-[#18181A]">
                            {formatAmount(pkg.priceUsd)}
                            <span className="ml-1 text-[10px] font-normal text-neutral-500">
                              / person
                            </span>
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold transition ${
                              isSelected
                                ? "bg-[#18181A] text-[#EEFA6E]"
                                : "text-[#18181A] group-hover:underline"
                            }`}
                          >
                            {isSelected ? "Selected ✓" : "Select Tour"}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= STEP 02 ONLY: ACTIVITIES ================= */}
          {currentStep === 2 && (
            <div className="mt-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-black/10 bg-[#FAF8F4] px-4 py-3 text-xs">
                <div>
                  <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#9A6B26]">
                    Selected Tour
                  </span>
                  <p className="mt-0.5 font-semibold text-[#18181A]">
                    {selectedTour
                      ? `${selectedTour.name} (${selectedTour.days} · ${formatAmount(
                          selectedTour.priceUsd
                        )} / person)`
                      : customRouteTitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStepError("");
                    setCurrentStep(1);
                  }}
                  className="rounded-full border border-black/15 bg-white px-3 py-1 text-[11px] font-semibold text-[#18181A] transition hover:border-[#18181A]"
                >
                  Change Tour
                </button>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-xs text-neutral-600">
                  Select at least one activity from{" "}
                  <strong className="text-[#18181A]">Our Activities</strong>{" "}
                  below:
                </p>
                <span className="font-mono text-[10.5px] font-semibold text-[#18181A]">
                  {selectedActivityIds.length} selected
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {SAFARI_ACTIVITIES.map((activity) => {
                  const checked = selectedActivityIds.includes(activity.id);
                  return (
                    <button
                      key={activity.id}
                      type="button"
                      onClick={() => toggleActivity(activity.id)}
                      className={`group flex flex-col justify-between overflow-hidden rounded-2xl border text-left transition-all duration-200 hover:-translate-y-0.5 ${
                        checked
                          ? "border-[#18181A] bg-[#FAF8F4] shadow-sm ring-1 ring-[#18181A]"
                          : "border-black/10 bg-white hover:border-black/30 hover:bg-[#FAF8F4]/50"
                      }`}
                    >
                      <div className="relative h-32 w-full overflow-hidden bg-neutral-100">
                        <img
                          src={activity.imageUrl}
                          alt={activity.title}
                          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-white/92 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-[#18181A] shadow-2xs backdrop-blur-xs">
                          {activity.number} / 05 · {activity.locationTag}
                        </span>
                        <span
                          className={`absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full border shadow-xs transition ${
                            checked
                              ? "border-[#18181A] bg-[#18181A] text-[#EEFA6E]"
                              : "border-white/80 bg-white/90 text-transparent"
                          }`}
                        >
                          <Check className="h-3 w-3 stroke-[3]" />
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-3.5">
                        <div>
                          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#9A6B26]">
                            {activity.timing}
                          </span>
                          <h3 className="mt-0.5 text-[13px] font-bold text-[#18181A]">
                            {activity.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-neutral-600">
                            {activity.description}
                          </p>
                        </div>

                        <div className="mt-3 flex items-baseline justify-between border-t border-black/10 pt-2.5">
                          <span className="text-xs font-bold text-[#18181A]">
                            {formatActivityPrice(activity)}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              checked
                                ? "bg-[#18181A] text-[#EEFA6E]"
                                : "text-[#18181A]"
                            }`}
                          >
                            {checked ? "Selected ✓" : "Select Activity"}
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= STEP 03 ONLY: TRAVELERS & ACCOMMODATION ================= */}
          {currentStep === 3 && (
            <div className="mt-5 space-y-4">
              <p className="text-xs leading-relaxed text-neutral-600">
                Complete your travel dates, group size, departure country, and
                preferred accommodation tier to unlock your final quote summary.
              </p>

              <div className="grid grid-cols-1 gap-4 rounded-2xl border border-black/10 bg-[#FAF8F4] p-4 sm:grid-cols-2 sm:p-5">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#18181A]">
                    <Calendar className="h-3.5 w-3.5 text-[#9A6B26]" />
                    <span>Start date *</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => {
                      setStartDate(e.target.value);
                      if (stepError) setStepError("");
                    }}
                    className="w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-xs text-[#18181A] outline-none transition focus:border-[#18181A]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#18181A]">
                    <Calendar className="h-3.5 w-3.5 text-[#9A6B26]" />
                    <span>End date *</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    min={startDate || undefined}
                    onChange={(e) => {
                      setEndDate(e.target.value);
                      if (stepError) setStepError("");
                    }}
                    className="w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-xs text-[#18181A] outline-none transition focus:border-[#18181A]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#18181A]">
                    <Plane className="h-3.5 w-3.5 text-[#9A6B26]" />
                    <span>Flight date (optional)</span>
                  </label>
                  <input
                    type="date"
                    value={flightDate}
                    onChange={(e) => setFlightDate(e.target.value)}
                    className="w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-xs text-[#18181A] outline-none transition focus:border-[#18181A]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#18181A]">
                    <Users className="h-3.5 w-3.5 text-[#9A6B26]" />
                    <span>Travelers *</span>
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={40}
                    value={travelers}
                    onChange={(e) =>
                      setTravelers(Math.max(1, Number(e.target.value) || 1))
                    }
                    className="w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-xs text-[#18181A] outline-none transition focus:border-[#18181A]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold text-[#18181A]">
                    Total trip length (days) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={60}
                    placeholder="e.g. 10 days"
                    value={tripLengthDays}
                    onChange={(e) =>
                      setTripLengthDays(
                        Math.max(1, Number(e.target.value) || 1)
                      )
                    }
                    className="w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-xs text-[#18181A] placeholder-neutral-400 outline-none transition focus:border-[#18181A]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-[#18181A]">
                    <Globe className="h-3.5 w-3.5 text-[#9A6B26]" />
                    <span>Country you're flying from *</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. USA"
                    value={countryFrom}
                    onChange={(e) => {
                      setCountryFrom(e.target.value);
                      if (stepError) setStepError("");
                    }}
                    className="w-full rounded-xl border border-black/15 bg-white px-3 py-2.5 text-xs text-[#18181A] placeholder-neutral-400 outline-none transition focus:border-[#18181A]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-[11px] font-semibold text-[#18181A]">
                    Your preferred accommodation tier *
                  </label>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {ACCOMMODATION_TIERS.map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => {
                          setAccommodationTier(tier);
                          if (stepError) setStepError("");
                        }}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                          accommodationTier === tier
                            ? "border-[#18181A] bg-[#18181A] font-semibold text-white"
                            : "border-black/10 bg-white text-neutral-700 hover:border-black/30"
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
            </div>
          )}

          {/* ================= STEP 04 ONLY: CONTACT + FINAL PLAN SUMMARY ================= */}
          {currentStep === 4 && (
            <div className="mt-5 space-y-5">
              {/* Contact Form */}
              <form
                onSubmit={handleFinalizeBooking}
                className="space-y-3.5 rounded-2xl border border-black/10 bg-[#FAF8F4] p-4 sm:p-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-[#18181A]">
                    Your Contact Details
                  </h2>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#9A6B26]">
                    Direct Specialist Desk
                  </span>
                </div>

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
                    className="w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-xs text-[#18181A] placeholder-neutral-400 outline-none transition focus:border-[#18181A]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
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
                      className="w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-xs text-[#18181A] placeholder-neutral-400 outline-none transition focus:border-[#18181A]"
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
                      className="w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-xs text-[#18181A] placeholder-neutral-400 outline-none transition focus:border-[#18181A]"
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
                    className="w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-xs text-[#18181A] placeholder-neutral-400 outline-none transition focus:border-[#18181A]"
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
                    className="w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-xs text-[#18181A] placeholder-neutral-400 outline-none transition focus:border-[#18181A]"
                  />
                </div>

                {submitError && (
                  <div className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
                    {submitError}
                  </div>
                )}

                {confirmed ? (
                  <div className="space-y-1.5 rounded-xl border border-emerald-300 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                    <div className="flex items-center justify-between gap-2 font-semibold">
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                        <span>Your safari plan is saved & finalized!</span>
                      </span>
                      {bookingRef && (
                        <span className="rounded-md bg-emerald-900/10 px-2 py-0.5 font-mono text-[10.5px] font-bold text-emerald-950">
                          {bookingRef}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-emerald-800">
                      Send your summary to WhatsApp, send it by email, or
                      download your itinerary below.
                    </p>
                  </div>
                ) : (
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-xl bg-[#18181A] py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-xs transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitting
                      ? "Saving Safari Plan..."
                      : "Finalize My Safari Plan"}
                  </button>
                )}
              </form>

              {/* Final Plan Summary Card */}
              <aside className="rounded-2xl border border-black/12 bg-white p-4 shadow-2xs sm:p-5">
                <div className="flex items-center justify-between border-b border-black/10 pb-3">
                  <div>
                    <span className="font-mono text-[9.5px] font-semibold tracking-widest text-[#9A6B26] uppercase">
                      ITINERARY DOSSIER
                    </span>
                    <h3 className="text-sm font-bold text-[#18181A]">
                      Your plan summary
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={handleDownloadSummary}
                    className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-[#FAF8F4] px-3 py-1 text-[11px] font-semibold text-[#18181A] transition hover:border-[#18181A]"
                  >
                    <Download className="h-3 w-3" />
                    Download
                  </button>
                </div>

                {/* Send to WhatsApp & Send by email */}
                <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2.5 text-[11px] font-bold text-[#08241B] shadow-xs transition hover:bg-[#1EBE5D]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Send to WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={handleSendEmail}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-black/15 bg-[#FAF8F4] px-3 py-2.5 text-[11px] font-semibold text-[#18181A] transition hover:border-[#18181A]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Send by email
                  </button>
                </div>

                {/* Tours & Activities */}
                <div className="mt-4 border-t border-black/10 pt-3.5 text-xs">
                  <p className="font-semibold text-[#18181A]">
                    Tours ({selectedTour ? 1 : 0})
                  </p>
                  {selectedTour ? (
                    <ul className="mt-1 space-y-0.5 text-[11px] text-neutral-600">
                      <li>
                        - {selectedTour.name} ({selectedTour.daysNumber} days ·{" "}
                        {formatAmount(selectedTour.priceUsd)} / person)
                      </li>
                      <li className="font-bold text-[#18181A]">
                        - {formatAmount(pricing.pkgGroupTotal)} group
                      </li>
                    </ul>
                  ) : (
                    <p className="mt-1 text-[11px] text-neutral-500">
                      - {customRouteTitle} ({accommodationTier})
                    </p>
                  )}

                  {chosenActivities.length > 0 && (
                    <div className="mt-3">
                      <p className="font-semibold text-[#18181A]">
                        Activities ({chosenActivities.length})
                      </p>
                      <ul className="mt-1 space-y-0.5 text-[11px] text-neutral-600">
                        {chosenActivities.map((act) => (
                          <li key={act.id}>
                            - {act.title} ({formatActivityPrice(act)})
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Traveler Dates & Metadata */}
                <dl className="mt-3.5 space-y-1.5 border-t border-black/10 pt-3.5 text-[11px]">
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

                {/* Price Breakdown */}
                <div className="mt-3.5 space-y-1.5 border-t border-black/10 pt-3.5 text-[11px]">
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
                  {pricing.hasCustomQuoteActivity && (
                    <div className="flex justify-between text-neutral-600">
                      <span>Exclusive bush sundowner</span>
                      <span>Custom quote</span>
                    </div>
                  )}
                  <div className="mt-2 flex justify-between rounded-xl bg-[#EEFA6E] px-3 py-2 text-xs font-bold text-[#18181A]">
                    <span>Estimated group total</span>
                    <span>
                      {formatAmount(pricing.estimatedGroupTotal)}
                      {pricing.hasCustomQuoteActivity ? " + Custom quote" : ""}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-[10px] leading-relaxed text-neutral-500">
                  Indicative estimate for {pricing.safeTravelers} travelers;
                  final quote confirmed by our team.
                </p>
              </aside>
            </div>
          )}

          {/* ================= BOTTOM STEP NAVIGATION BAR ================= */}
          <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handlePrevStep}
                className="inline-flex items-center gap-1.5 rounded-xl border border-black/15 bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#18181A] transition hover:border-[#18181A]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to Step 0{currentStep - 1}
              </button>
            ) : (
              <span className="text-[11px] text-neutral-500">
                {isStep1Complete
                  ? "Tour selected — ready for Step 02"
                  : "Choose a tour above to unlock Step 02"}
              </span>
            )}

            {currentStep < 4 && (
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#18181A] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-xs transition hover:bg-neutral-800"
              >
                <span>
                  {currentStep === 1 && "Next: Choose Activities"}
                  {currentStep === 2 && "Next: Traveler Details"}
                  {currentStep === 3 && "Next: Contact & Summary"}
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function BookSafariPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FAF8F4] text-sm font-medium text-[#18181A]">
          Loading Jebri Safaris Trip Planner...
        </div>
      }
    >
      <BookingFormContent />
    </Suspense>
  );
}