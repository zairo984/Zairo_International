import { NextResponse } from "next/server";
import { checkApplicationEligibility } from "@/lib/careers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const data = await req.json().catch(() => ({}));
    const email = typeof data.email === "string" ? data.email.trim() : "";
    const countryCode =
      typeof data.countryCode === "string" && data.countryCode.trim()
        ? data.countryCode.trim()
        : "+91";
    const phoneDigits =
      typeof data.phone === "string" ? data.phone.replace(/\D/g, "") : "";

    if (!email || !email.includes("@") || !email.includes(".")) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 },
      );
    }
    if (phoneDigits.length !== 10) {
      return NextResponse.json(
        { error: "Phone number must be 10 digits." },
        { status: 400 },
      );
    }

    const { status, body } = await checkApplicationEligibility(
      email,
      `${countryCode}${phoneDigits}`,
    );

    // Adminstro re-checks on submit, so an unavailable check must not block applicants.
    if (!status || status === 404 || status >= 500) {
      return NextResponse.json({ allowed: true });
    }
    if (status >= 400 || body?.success !== true) {
      return NextResponse.json(
        {
          error:
            body?.error ||
            "Could not check your details. Please try again.",
        },
        { status: status && status >= 400 ? status : 500 },
      );
    }

    return NextResponse.json({
      allowed: body.allowed === true,
      message: body.message,
    });
  } catch (error) {
    console.error("Careers eligibility error:", error);
    return NextResponse.json({ allowed: true });
  }
}
