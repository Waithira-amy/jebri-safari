// src/app/api/audit/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, domain, scale } = body;

    if (!name || !email || !domain) {
      return NextResponse.json(
        { error: "Name, work email, and target domain are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid corporate email address." },
        { status: 400 }
      );
    }

    const assessmentId = `JBR-${Math.floor(100000 + Math.random() * 900000)}`;

    return NextResponse.json(
      {
        status: "scheduled",
        assessmentId,
        targetDomain: domain,
        allocatedCluster:
          scale === "enterprise"
            ? "Dedicated Edge Mesh"
            : "Multi-Tenant Soft Shield",
        message: `Soft Protection perimeter scan queued for ${domain}.`,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 500 }
    );
  }
}