import { NextResponse } from "next/server";
import { checkoutReadiness, retrieveCheckoutSession } from "@/lib/digital/checkout";
import { recordGift, verifiedGift } from "@/lib/digital/gift";
import { getVerifiedUser } from "@/lib/data";
import { siteConfig } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Stripe sends the gift buyer here. The session is read back from Stripe; only a paid gift session for
 * this buyer at exactly the Digital Edition amount is recorded. The webhook records it too if the buyer
 * never comes back.
 */
export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get("session_id") ?? "";
  const page = new URL("/gift", siteConfig.url);
  if (!checkoutReadiness().ready) return NextResponse.redirect(page, 303);
  const { user } = await getVerifiedUser();
  if (!user) {
    const login = new URL("/login", siteConfig.url);
    login.searchParams.set("next", "/gift");
    return NextResponse.redirect(login, 303);
  }
  try {
    const session = await retrieveCheckoutSession(sessionId);
    const gift = session ? verifiedGift(session, { userId: user.id }) : null;
    if (!gift) {
      page.searchParams.set("notice", "Stripe has not confirmed this payment yet. Your gift code appears here once it does.");
      return NextResponse.redirect(page, 303);
    }
    await recordGift(gift);
    page.searchParams.set("notice", "Thank you. Your gift code is below. Pass it on to the Golden's owner.");
    return NextResponse.redirect(page, 303);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    page.searchParams.set("notice", "The payment could not be confirmed just now. If Stripe charged you, your gift code appears here once it is confirmed.");
    return NextResponse.redirect(page, 303);
  }
}
