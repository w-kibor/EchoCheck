/**
 * EchoCheck - Accessibility Audit API Route
 * POST /api/audit - Main endpoint for running accessibility audits
 */

import { NextRequest, NextResponse } from "next/server";
import { auditAccessibility } from "@/services/auditService";
import { AuditOptions } from "@/types/audit";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as AuditOptions;

    // Validate request
    if (!body.url && !body.html) {
      return NextResponse.json(
        {
          error: "Either 'url' or 'html' must be provided in the request body",
        },
        { status: 400 }
      );
    }

    // Run audit
    const result = await auditAccessibility(body);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error("API error:", error);

    return NextResponse.json(
      {
        error: "Failed to process audit request",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

/**
 * Health check endpoint
 */
export async function GET() {
  return NextResponse.json(
    {
      status: "ok",
      service: "EchoCheck Accessibility Audit API",
      version: "1.0.0",
      endpoints: {
        audit: "POST /api/audit - Run accessibility audit on URL or HTML",
      },
    },
    { status: 200 }
  );
}
