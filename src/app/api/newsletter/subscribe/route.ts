import { NextResponse } from "next/server";
import { createRateLimiter, sendWelcomeEmail, subscribeEmail } from "@/lib/newsletter";
import { createAdminClient } from "@/lib/supabase/admin";

export const dynamic = "force-dynamic";

const allow = createRateLimiter(8, 10 * 60 * 1000);
const noStore = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") ?? "").split(",")[0]!.trim() || request.headers.get("x-real-ip") || "unknown";
  if (!allow(ip)) {
    return NextResponse.json({ ok: false, error: "Too many sign-up attempts. Please wait a few minutes and try again." }, { status: 429, headers: noStore });
  }

  let body: Record<string, unknown>;
  try {
    const parsed = await request.json();
    body = parsed && typeof parsed === "object" ? (parsed as Record<string, unknown>) : {};
  } catch {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400, headers: noStore });
  }

  const result = await subscribeEmail(
    { email: body.email, goldenName: body.goldenName, sourcePath: body.sourcePath, website: body.website },
    { admin: createAdminClient(), sendWelcome: (to) => sendWelcomeEmail(to) },
  );
  if (!result.ok) return NextResponse.json({ ok: false, error: result.error }, { status: result.status, headers: noStore });

  const message =
    result.state === "already"
      ? "You're already on the list. Thank you!"
      : "You're on the list! Your Golden Care Checklist is on its way to your inbox.";
  return NextResponse.json({ ok: true, state: result.state, message }, { status: 200, headers: noStore });
}
