// src/app/api/admin/route.ts
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const [bookingsRes, inquiriesRes] = await Promise.all([
      db.query(`
        SELECT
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
          pkg_per_person_usd AS "pkgPerPersonUsd",
          pkg_group_total_usd AS "pkgGroupTotalUsd",
          activities_per_person_usd AS "activitiesPerPersonUsd",
          activities_group_total_usd AS "activitiesGroupTotalUsd",
          estimated_group_total_usd AS "estimatedGroupTotalUsd",
          has_custom_quote_activity AS "hasCustomQuoteActivity",
          created_at AS "createdAt"
        FROM bookings
        ORDER BY created_at DESC
      `),
      db.query(`
        SELECT
          id,
          full_name AS "fullName",
          email,
          message,
          status,
          created_at AS "createdAt"
        FROM contact_inquiries
        ORDER BY created_at DESC
      `),
    ]);

    return NextResponse.json(
      {
        bookings: bookingsRes.rows,
        inquiries: inquiriesRes.rows,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("GET /api/admin error:", error);
    return NextResponse.json(
      { error: "Failed to load admin records." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const { type, id, status } = await request.json();

    if (!type || !id || !status) {
      return NextResponse.json(
        { error: "Missing type, id, or status." },
        { status: 400 }
      );
    }

    if (type === "booking") {
      await db.query(
        `UPDATE bookings SET status = $1, updated_at = NOW() WHERE id = $2`,
        [String(status), String(id)]
      );
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    if (type === "inquiry") {
      await db.query(
        `UPDATE contact_inquiries SET status = $1 WHERE id = $2`,
        [String(status), String(id)]
      );
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    return NextResponse.json({ error: "Invalid record type." }, { status: 400 });
  } catch (error) {
    console.error("PATCH /api/admin error:", error);
    return NextResponse.json(
      { error: "Failed to update status." },
      { status: 500 }
    );
  }
}