import { NextRequest, NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { saveCmsFormSubmission } from "@/lib/cms/forms";

const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "unknown-client";
    const now = Date.now();
    const timestamps = rateLimitMap.get(ip) || [];
    const validTimestamps = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);

    if (validTimestamps.length >= MAX_REQUESTS_PER_WINDOW) {
      return NextResponse.json(
        { success: false, error: "Too many requests. Please wait a minute before trying again." },
        { status: 429 }
      );
    }
    validTimestamps.push(now);
    rateLimitMap.set(ip, validTimestamps);

    let body: { email?: unknown };
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Malformed request payload." },
        { status: 400 }
      );
    }

    if (typeof body.email !== "string") {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const cleanEmail = body.email.trim().toLowerCase();
    if (!cleanEmail || cleanEmail.length > 150 || !EMAIL_REGEX.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const web3FormsAccessKey = process.env.WEB3FORMS_ACCESS_KEY;
    const supabase = getSupabaseServerClient();

    if (!web3FormsAccessKey && !supabase) {
      return NextResponse.json(
        { success: false, error: "Submission service is currently unavailable." },
        { status: 503 }
      );
    }

    if (web3FormsAccessKey) {
      const timestamp =
        new Date().toLocaleString("en-US", {
          timeZone: "Asia/Kolkata",
          dateStyle: "full",
          timeStyle: "medium",
        }) + " (IST)";

      try {
        const web3Response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3FormsAccessKey,
            subject: "New Blueprint Download Request - Grow Invicta",
            from_name: "Grow Invicta Blog Blueprint",
            to_email: "iamchethandm@gmail.com",
            replyto: cleanEmail,
            "Email Address": cleanEmail,
            Resource: "The Digital Agency Handover Blueprint",
            "Submitted At": timestamp,
            botcheck: "",
          }),
        });

        const web3Result = await web3Response.json().catch(() => null);
        if (!web3Response.ok || !web3Result?.success) {
          console.error("[Blueprint Web3Forms Error]:", web3Result || web3Response.statusText);
        }
      } catch (emailErr) {
        console.error("[Blueprint Web3Forms Exception]:", emailErr);
      }
    }

    if (supabase) {
      const cmsResult = await saveCmsFormSubmission({
        formName: "Blueprint Download",
        submissionData: {
          email: cleanEmail,
          resource: "The Digital Agency Handover Blueprint",
          submitted_at: new Date().toISOString(),
        },
      });

      if (!cmsResult.success) {
        console.error("[Blueprint CMS Error]:", cmsResult.error);
        return NextResponse.json(
          { success: false, error: "Unable to save your request right now. Please try again." },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      {
        success: true,
        email: cleanEmail,
        message: "Handover blueprint unlocked.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("[Blueprint API Unexpected Error]:", error);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
