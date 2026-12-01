// src/app/api/contact/route.ts
import crypto from "crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, message } = body;

    if (!fullName?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Full name, email, and message are required." },
        { status: 400 }
      );
    }

    const id = crypto.randomUUID();
    const { rows } = await db.query(
      `INSERT INTO contact_inquiries (id, full_name, email, message)
       VALUES ($1, $2, $3, $4)
       RETURNING id, full_name AS "fullName", email, status, created_at AS "createdAt"`,
      [
        id,
        String(fullName).trim(),
        String(email).trim().toLowerCase(),
        String(message).trim(),
      ]
    );

    return NextResponse.json({ inquiry: rows[0] }, { status: 201 });
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { error: "Failed to submit contact inquiry." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const { rows } = await db.query(
      `SELECT
        id,
        full_name AS "fullName",
        email,
        message,
        status,
        created_at AS "createdAt"
      FROM contact_inquiries
      ORDER BY created_at DESC`
    );

    return NextResponse.json({ inquiries: rows }, { status: 200 });
  } catch (error) {
    console.error("GET /api/contact error:", error);
    return NextResponse.json(
      { error: "Failed to fetch contact inquiries." },
      { status: 500 }
    );
  }
}