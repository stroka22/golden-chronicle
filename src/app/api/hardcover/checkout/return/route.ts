import { after, NextResponse } from "next/server";
import { submitHardcoverOrder } from "@/lib/hardcover/fulfillment";
import { retrieveCheckoutSession } from "@/lib/digital/checkout";
import { hardcoverRecordingReady, verifiedHardcoverOrder, type HardcoverSession } from "@/lib/hardcover/checkout";
import { recordHardcoverOrder } from "@/lib/hardcover/orders";
import { getVerifiedUser } from "@/lib/data";
import { siteConfig } from "@/lib/config";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 300;

/**
 * Stripe sends the buyer here after Checkout. The session is read back from Stripe; only a paid
 * session for this owner at the exact price is recorded. The webhook records the same order if the
 * buyer never comes back.
 */
export async function GET(request: Request) {
  const sessionId = new URL(request.url).searchParams.get("session_id") ?? "";
  const dashboard = new URL("/dashboard", siteConfig.url);
  if (!hardcoverRecordingReady()) return NextResponse.redirect(dashboard, 303);
  const { user } = await getVerifiedUser();
  if (!user) return NextResponse.redirect(new URL("/login", siteConfig.url), 303);
  try {
    const session = (await retrieveCheckoutSession(sessionId)) as HardcoverSession | null;
    const order = session ? verifiedHardcoverOrder(session, { userId: user.id }) : null;
    if (!order) {
      const chronicleId = session?.metadata?.chronicle_id;
      const target = chronicleId && /^[0-9a-f-]{36}$/i.test(chronicleId) ? new URL("/dashboard/chronicles/" + chronicleId + "/book", siteConfig.url) : dashboard;
      target.searchParams.set("notice", "Stripe has not confirmed this payment yet. The order is recorded once it does.");
      return NextResponse.redirect(target, 303);
    }
    const orderId = await recordHardcoverOrder(order);
    // Same as the webhook: send to RPI Print after the redirect; claiming makes a double send impossible.
    if (orderId) after(() => submitHardcoverOrder(orderId).then(() => undefined));
    const target = new URL("/dashboard/chronicles/" + order.chronicleId + "/book", siteConfig.url);
    target.searchParams.set("book", order.bookId);
    target.searchParams.set("notice", "Thank you. Your hardcover order is recorded.");
    return NextResponse.redirect(target, 303);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    dashboard.searchParams.set("notice", "The payment could not be confirmed just now. If Stripe charged you, the order will be recorded once it is confirmed.");
    return NextResponse.redirect(dashboard, 303);
  }
}
