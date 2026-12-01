// src/app/admin/page.tsx
"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Compass,
  Mail,
  MessageCircle,
  RefreshCw,
  Search,
  Users,
} from "lucide-react";

interface BookingActivity {
  id: string;
  title: string;
  priceUsd: number | null;
  priceLabel: string;
}

interface BookingRecord {
  id: string;
  referenceCode: string;
  status: string;
  tourId: string;
  tourName: string;
  isCustomTour: boolean;
  activities: BookingActivity[];
  startDate: string;
  endDate: string;
  flightDate: string | null;
  travelers: number;
  tripLengthDays: number;
  countryFrom: string;
  accommodationTier: string;
  fullName: string;
  email: string;
  phoneWhatsapp: string;
  budgetPerPerson: string | null;
  specialNotes: string | null;
  currencyCode: string;
  estimatedGroupTotalUsd: number;
  hasCustomQuoteActivity: boolean;
  createdAt: string;
}

interface InquiryRecord {
  id: string;
  fullName: string;
  email: string;
  message: string;
  status: string;
  createdAt: string;
}

const BOOKING_STATUSES = ["PENDING", "QUOTED", "CONFIRMED", "CANCELLED"] as const;
const INQUIRY_STATUSES = ["UNREAD", "REPLIED", "ARCHIVED"] as const;

export default function AdminDashboardPage() {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activeTab, setActiveTab] = useState<"bookings" | "inquiries">(
    "bookings"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const fetchAdminData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin", { cache: "no-store" });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to fetch records.");
      }

      setBookings(data.bookings || []);
      setInquiries(data.inquiries || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load records.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAdminData();
  }, [fetchAdminData]);

  const handleStatusChange = async (
    type: "booking" | "inquiry",
    id: string,
    newStatus: string
  ) => {
    try {
      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id, status: newStatus }),
      });

      if (!res.ok) return;

      if (type === "booking") {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
        );
      } else {
        setInquiries((prev) =>
          prev.map((i) => (i.id === id ? { ...i, status: newStatus } : i))
        );
      }
    } catch {
      // Keep current UI state on network error
    }
  };

  const filteredBookings = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return bookings.filter((b) => {
      const matchesStatus =
        statusFilter === "ALL" || b.status === statusFilter;
      const matchesQuery =
        !q ||
        b.referenceCode.toLowerCase().includes(q) ||
        b.fullName.toLowerCase().includes(q) ||
        b.email.toLowerCase().includes(q) ||
        b.tourName.toLowerCase().includes(q) ||
        b.countryFrom.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [bookings, searchQuery, statusFilter]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return inquiries.filter((i) => {
      const matchesStatus =
        statusFilter === "ALL" || i.status === statusFilter;
      const matchesQuery =
        !q ||
        i.fullName.toLowerCase().includes(q) ||
        i.email.toLowerCase().includes(q) ||
        i.message.toLowerCase().includes(q);
      return matchesStatus && matchesQuery;
    });
  }, [inquiries, searchQuery, statusFilter]);

  const totalPipelineUsd = bookings.reduce(
    (sum, b) => sum + (b.estimatedGroupTotalUsd || 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#FAF8F4] pb-16 font-sans text-[#18181A]">
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        {/* Top Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-black/10 bg-white px-5 py-3 shadow-xs">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18181A] text-[#EEFA6E]">
                <Compass className="h-4 w-4" />
              </span>
              <span className="text-xs font-extrabold tracking-[0.18em] uppercase">
                JEBRI ADMIN
              </span>
            </Link>
            <span className="hidden rounded-full bg-[#EEFA6E] px-2.5 py-0.5 font-mono text-[10px] font-bold sm:inline">
              NEON POSTGRES LIVE
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchAdminData}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-[#FAF8F4] px-3.5 py-1.5 text-[11px] font-semibold transition hover:border-[#18181A]"
            >
              <RefreshCw
                className={`h-3 w-3 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>
            <Link
              href="/"
              className="rounded-full bg-[#18181A] px-3.5 py-1.5 text-[11px] font-semibold text-white transition hover:bg-neutral-800"
            >
              View Site
            </Link>
          </div>
        </header>

        {error && (
          <div className="mt-4 rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Summary Metrics */}
        <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
          <div className="rounded-2xl border border-black/10 bg-white p-4">
            <span className="font-mono text-[10px] font-semibold tracking-wider text-[#9A6B26] uppercase">
              Total Safari Plans
            </span>
            <p className="mt-1 font-serif text-2xl font-bold">
              {bookings.length}
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-4">
            <span className="font-mono text-[10px] font-semibold tracking-wider text-[#9A6B26] uppercase">
              Estimated Pipeline (USD)
            </span>
            <p className="mt-1 font-serif text-2xl font-bold">
              ${totalPipelineUsd.toLocaleString()}
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 bg-white p-4">
            <span className="font-mono text-[10px] font-semibold tracking-wider text-[#9A6B26] uppercase">
              Contact Inquiries
            </span>
            <p className="mt-1 font-serif text-2xl font-bold">
              {inquiries.length}
            </p>
          </div>
        </div>

        {/* Tabs + Search + Filter */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-black/10 bg-white p-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveTab("bookings");
                setStatusFilter("ALL");
              }}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                activeTab === "bookings"
                  ? "bg-[#18181A] text-[#EEFA6E]"
                  : "bg-[#FAF8F4] text-neutral-700 hover:text-[#18181A]"
              }`}
            >
              Safari Bookings ({bookings.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab("inquiries");
                setStatusFilter("ALL");
              }}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                activeTab === "inquiries"
                  ? "bg-[#18181A] text-[#EEFA6E]"
                  : "bg-[#FAF8F4] text-neutral-700 hover:text-[#18181A]"
              }`}
            >
              Contact Messages ({inquiries.length})
            </button>
          </div>

          <div className="flex flex-1 flex-wrap items-center justify-end gap-2">
            <div className="relative min-w-[210px] flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, ref code, tour..."
                className="w-full rounded-xl border border-black/15 bg-[#FAF8F4] py-2 pl-8 pr-3 text-xs outline-none focus:border-[#18181A] focus:bg-white"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-black/15 bg-[#FAF8F4] px-3 py-2 text-xs font-semibold outline-none focus:border-[#18181A]"
            >
              <option value="ALL">All Statuses</option>
              {(activeTab === "bookings"
                ? BOOKING_STATUSES
                : INQUIRY_STATUSES
              ).map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ================= BOOKINGS LIST ================= */}
        {activeTab === "bookings" && (
          <div className="mt-4 space-y-3.5">
            {loading ? (
              <div className="rounded-2xl border border-black/10 bg-white p-8 text-center text-xs text-neutral-500">
                Loading safari bookings...
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="rounded-2xl border border-black/10 bg-white p-8 text-center text-xs text-neutral-500">
                No safari bookings match your current filter.
              </div>
            ) : (
              filteredBookings.map((b) => {
                const cleanPhone = b.phoneWhatsapp.replace(/[^\d]/g, "");
                return (
                  <article
                    key={b.id}
                    className="rounded-2xl border border-black/10 bg-white p-5 shadow-2xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/10 pb-3.5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-[#EEFA6E] px-2 py-0.5 font-mono text-[11px] font-bold">
                            {b.referenceCode}
                          </span>
                          <span className="font-mono text-[10.5px] text-neutral-500">
                            {new Date(b.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h2 className="mt-1.5 text-base font-bold">
                          {b.tourName}
                        </h2>
                        <p className="text-xs text-neutral-600">
                          {b.accommodationTier} · {b.tripLengthDays} Days
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-xl bg-[#FAF8F4] px-3 py-1.5 font-mono text-xs font-bold">
                          ${b.estimatedGroupTotalUsd.toLocaleString()} USD
                          {b.hasCustomQuoteActivity ? " + Custom" : ""}
                        </span>

                        <select
                          value={b.status}
                          onChange={(e) =>
                            handleStatusChange("booking", b.id, e.target.value)
                          }
                          className="rounded-xl border border-black/15 bg-white px-3 py-1.5 text-xs font-bold outline-none focus:border-[#18181A]"
                        >
                          {BOOKING_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="mt-3.5 grid grid-cols-1 gap-4 text-xs sm:grid-cols-3">
                      {/* Client */}
                      <div className="space-y-1">
                        <p className="font-mono text-[10px] font-semibold tracking-wider text-[#9A6B26] uppercase">
                          Client
                        </p>
                        <p className="font-bold">{b.fullName}</p>
                        <p className="text-neutral-600">{b.email}</p>
                        <p className="font-mono text-[11px] text-neutral-700">
                          {b.phoneWhatsapp}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1.5">
                          {cleanPhone && (
                            <a
                              href={`https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                                `Hello ${b.fullName}, thank you for planning your ${b.tourName} (${b.referenceCode}) with Jebri Safaris!`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg bg-[#25D366] px-2.5 py-1 text-[11px] font-bold text-[#08241B]"
                            >
                              <MessageCircle className="h-3 w-3" />
                              WhatsApp
                            </a>
                          )}
                          <a
                            href={`mailto:${b.email}?subject=${encodeURIComponent(
                              `Jebri Safaris Quote — ${b.referenceCode}`
                            )}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-black/15 bg-[#FAF8F4] px-2.5 py-1 text-[11px] font-semibold"
                          >
                            <Mail className="h-3 w-3" />
                            Email
                          </a>
                        </div>
                      </div>

                      {/* Dates & Group */}
                      <div className="space-y-1">
                        <p className="font-mono text-[10px] font-semibold tracking-wider text-[#9A6B26] uppercase">
                          Travel Logistics
                        </p>
                        <p className="flex items-center gap-1.5 text-neutral-700">
                          <Calendar className="h-3.5 w-3.5 text-neutral-400" />
                          <span>
                            {b.startDate} → {b.endDate}
                          </span>
                        </p>
                        {b.flightDate && (
                          <p className="text-neutral-600">
                            Flight: {b.flightDate}
                          </p>
                        )}
                        <p className="flex items-center gap-1.5 text-neutral-700">
                          <Users className="h-3.5 w-3.5 text-neutral-400" />
                          <span>
                            {b.travelers} Travelers · From {b.countryFrom}
                          </span>
                        </p>
                        {b.budgetPerPerson && (
                          <p className="text-neutral-600">
                            Stated budget: {b.budgetPerPerson} / person
                          </p>
                        )}
                      </div>

                      {/* Activities & Notes */}
                      <div className="space-y-1">
                        <p className="font-mono text-[10px] font-semibold tracking-wider text-[#9A6B26] uppercase">
                          Activities & Notes
                        </p>
                        {Array.isArray(b.activities) &&
                        b.activities.length > 0 ? (
                          <ul className="space-y-0.5 text-[11px] text-neutral-700">
                            {b.activities.map((act, idx) => (
                              <li key={act.id || idx}>• {act.title}</li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-[11px] text-neutral-500">
                            No extra activities
                          </p>
                        )}
                        {b.specialNotes && (
                          <p className="mt-1.5 rounded-lg bg-[#FAF8F4] p-2 text-[11px] text-neutral-700">
                            “{b.specialNotes}”
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}

        {/* ================= CONTACT INQUIRIES LIST ================= */}
        {activeTab === "inquiries" && (
          <div className="mt-4 space-y-3">
            {loading ? (
              <div className="rounded-2xl border border-black/10 bg-white p-8 text-center text-xs text-neutral-500">
                Loading contact messages...
              </div>
            ) : filteredInquiries.length === 0 ? (
              <div className="rounded-2xl border border-black/10 bg-white p-8 text-center text-xs text-neutral-500">
                No contact inquiries match your current filter.
              </div>
            ) : (
              filteredInquiries.map((inq) => (
                <article
                  key={inq.id}
                  className="rounded-2xl border border-black/10 bg-white p-5 shadow-2xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold">{inq.fullName}</h3>
                        <span className="text-xs text-neutral-500">
                          ({inq.email})
                        </span>
                      </div>
                      <p className="mt-0.5 font-mono text-[10.5px] text-neutral-400">
                        {new Date(inq.createdAt).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`mailto:${inq.email}?subject=${encodeURIComponent(
                          "Re: Your Jebri Safaris Inquiry"
                        )}`}
                        className="inline-flex items-center gap-1 rounded-xl border border-black/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-semibold hover:border-[#18181A]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Reply
                      </a>

                      <select
                        value={inq.status}
                        onChange={(e) =>
                          handleStatusChange("inquiry", inq.id, e.target.value)
                        }
                        className="rounded-xl border border-black/15 bg-white px-3 py-1.5 text-xs font-bold outline-none focus:border-[#18181A]"
                      >
                        {INQUIRY_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <p className="mt-3 rounded-xl bg-[#FAF8F4] p-3.5 text-xs leading-relaxed text-neutral-800">
                    {inq.message}
                  </p>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}