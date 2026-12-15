import { NextResponse } from "next/server";
import { checkoutReadiness } from "@/lib/digital/checkout";
import { createGiftCheckout } from "@/lib/digital/gift";
import { getVerifiedUser } from "@/lib/data";
import { siteConfig } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function back(notice: string) {
  const url = new URL("/gift", siteConfig.url);
  url.searchParams.set("notice", notice);
  return NextResponse.redirect(url, 303);
}

/** Starts Stripe Checkout for a Digital Edition gift at the same $4.97 price. The buyer must be signed in. */
export async function POST() {
  if (!checkoutReadiness().ready) return back("Checkout is not open yet, so nothing was charged.");
  const { supabase, user } = await getVerifiedUser();
  if (!supabase || !user) {
    const login = new URL("/login", siteConfig.url);
    login.searchParams.set("next", "/gift");
    return NextResponse.redirect(login, 303);
  }
  try {
    const session = await createGiftCheckout({ userId: user.id, email: user.email ?? null, origin: siteConfig.url });
    if (!session.url) throw new Error("Stripe did not return a checkout page.");
    return NextResponse.redirect(session.url, 303);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    return back("Checkout could not start, and nothing was charged. Please try again later.");
  }
}
