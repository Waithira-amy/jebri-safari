// src/app/api/bookings/route.ts
import crypto from "crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

function generateReferenceCode() {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `JBR-${year}-${rand}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      tourId,
      tourName,
      isCustomTour,
      activities,
      startDate,
      endDate,
      flightDate,
      travelers,
      tripLengthDays,
      countryFrom,
      accommodationTier,
      fullName,
      email,
      phoneWhatsapp,
      budgetPerPerson,
      specialNotes,
      currencyCode,
      pkgPerPersonUsd,
      pkgGroupTotalUsd,
      activitiesPerPersonUsd,
      activitiesGroupTotalUsd,
      estimatedGroupTotalUsd,
      hasCustomQuoteActivity,
    } = body;

    if (
      !tourId ||
      !tourName ||
      !startDate ||
      !endDate ||
      !countryFrom ||
      !accommodationTier ||
      !fullName ||
      !email ||
      !phoneWhatsapp
    ) {
      return NextResponse.json(
        { error: "Missing required booking fields." },
        { status: 400 }
      );
    }

    const id = crypto.randomUUID();
    const referenceCode = generateReferenceCode();

    const { rows } = await db.query(
      `INSERT INTO bookings (
        id,
        reference_code,
        tour_id,
        tour_name,
        is_custom_tour,
        activities,
        start_date,
        end_date,
        flight_date,
        travelers,
        trip_length_days,
        country_from,
        accommodation_tier,
        full_name,
        email,
        phone_whatsapp,
        budget_per_person,
        special_notes,
        currency_code,
        pkg_per_person_usd,
        pkg_group_total_usd,
        activities_per_person_usd,
        activities_group_total_usd,
        estimated_group_total_usd,
        has_custom_quote_activity
      ) VALUES (
        $1, $2, $3, $4, $5, $6::jsonb, $7, $8, $9, $10,
        $11, $12, $13, $14, $15, $16, $17, $18, $19, $20,
        $21, $22, $23, $24, $25
      )
      RETURNING id, reference_code AS "referenceCode", status, created_at AS "createdAt"`,
      [
        id,
        referenceCode,
        String(tourId),
        String(tourName),
        Boolean(isCustomTour),
        JSON.stringify(Array.isArray(activities) ? activities : []),
        String(startDate),
        String(endDate),
        flightDate ? String(flightDate) : null,
        Math.max(1, Number(travelers) || 1),
        Math.max(1, Number(tripLengthDays) || 1),
        String(countryFrom).trim(),
        String(accommodationTier),
        String(fullName).trim(),
        String(email).trim().toLowerCase(),
        String(phoneWhatsapp).trim(),
        budgetPerPerson ? String(budgetPerPerson).trim() : null,
        specialNotes ? String(specialNotes).trim() : null,
        currencyCode || "USD",
        Number(pkgPerPersonUsd) || 0,
        Number(pkgGroupTotalUsd) || 0,
        Number(activitiesPerPersonUsd) || 0,
        Number(activitiesGroupTotalUsd) || 0,
        Number(estimatedGroupTotalUsd) || 0,
        Boolean(hasCustomQuoteActivity),
      ]
    );

    return NextResponse.json({ booking: rows[0] }, { status: 201 });
  } catch (error) {
    console.error("POST /api/bookings error:", error);
    return NextResponse.json(
      { error: "Failed to save safari booking plan." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const { rows } = await db.query(
      `SELECT
        id,
        reference_code AS "referenceCode",
        status,
        tour_id AS "tourId",
        tour_name AS "tourName",
        is_custom_tour AS "isCustomTour",
        activities,
        start_date AS "startDate",
        end_date AS "endDate",
        flight_date AS "flightDate",
        travelers,
        trip_length_days AS "tripLengthDays",
        country_from AS "countryFrom",
        accommodation_tier AS "accommodationTier",
        full_name AS "fullName",
        email,
        phone_whatsapp AS "phoneWhatsapp",
        budget_per_person AS "budgetPerPerson",
        special_notes AS "specialNotes",
        currency_code AS "currencyCode",
        estimated_group_total_usd AS "estimatedGroupTotalUsd",
        has_custom_quote_activity AS "hasCustomQuoteActivity",
        created_at AS "createdAt"
      FROM bookings
      ORDER BY created_at DESC`
    );

    return NextResponse.json({ bookings: rows }, { status: 200 });
  } catch (error) {
    console.error("GET /api/bookings error:", error);
    return NextResponse.json(
      { error: "Failed to fetch bookings." },
      { status: 500 }
    );
  }
}