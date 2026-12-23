import { NextResponse } from "next/server";
import { recordEditionPurchase } from "@/lib/digital/access";
import { checkoutReadiness, retrieveCheckoutSession, verifiedPurchase } from "@/lib/digital/checkout";
import { getVerifiedUser } from "@/lib/data";
import { siteConfig } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Stripe sends the buyer here after Checkout. The session is read back from Stripe; only a paid
 * session for this owner and the exact Digital Edition amount is recorded. The webhook records the
 * same purchase if the buyer never comes back.
 */
export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get("session_id") ?? "";
  const dashboard = new URL("/dashboard", siteConfig.url);
  if (!checkoutReadiness().ready) return NextResponse.redirect(dashboard, 303);
  const { user } = await getVerifiedUser();
  if (!user) return NextResponse.redirect(new URL("/login", siteConfig.url), 303);
  try {
    const session = await retrieveCheckoutSession(sessionId);
    const purchase = session ? verifiedPurchase(session, { userId: user.id }) : null;
    if (!purchase) {
      const chronicleId = session?.metadata?.chronicle_id;
      const target = chronicleId ? new URL("/dashboard/chronicles/" + chronicleId + "/digital", siteConfig.url) : dashboard;
      target.searchParams.set("notice", "Stripe has not confirmed this payment yet. Nothing unlocks until it does.");
      return NextResponse.redirect(target, 303);
    }
    await recordEditionPurchase(purchase);
    const target = new URL("/dashboard/chronicles/" + purchase.chronicleId + "/digital", siteConfig.url);
    target.searchParams.set("notice", "Thank you. The Digital Edition is ready below.");
    return NextResponse.redirect(target, 303);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    dashboard.searchParams.set("notice", "The payment could not be confirmed just now. If Stripe charged you, the edition will unlock once it is confirmed.");
    return NextResponse.redirect(dashboard, 303);
  }
}
