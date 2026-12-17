import { recordEditionPurchase } from "@/lib/digital/access";
import { verifiedHardcoverOrder, type HardcoverSession } from "@/lib/hardcover/checkout";
import { after } from "next/server";
import { recordHardcoverOrder } from "@/lib/hardcover/orders";
import { submitHardcoverOrder } from "@/lib/hardcover/fulfillment";
import { hardcoverProductId } from "@/lib/hardcover/products";
import { giftProductId, recordGift, verifiedGift } from "@/lib/digital/gift";
import { checkoutReadiness, verifiedPurchase, verifyStripeSignature, type CheckoutSession } from "@/lib/digital/checkout";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Sending a hardbound order to the printer (making its PDFs) runs after the response, within this limit.
export const maxDuration = 300;

/**
 * Stripe webhook: records a Digital Edition purchase, a Digital Edition gift, or a hardbound book order from a signed
 * checkout.session.completed event. Hardcover orders are always recorded when Stripe says they are
 * paid, even if ordering has been closed since.
 */
export async function POST(request: Request) {
  if (!checkoutReadiness().ready) return new Response("Checkout is not configured.", { status: 503 });
  const payload = await request.text();
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim() ?? "";
  if (!verifyStripeSignature(payload, request.headers.get("stripe-signature"), secret)) {
    return new Response("Bad signature.", { status: 400 });
  }
  let event: { type?: string; data?: { object?: CheckoutSession } };
  try {
    event = JSON.parse(payload);
  } catch {
    return new Response("Bad payload.", { status: 400 });
  }
  if (event.type !== "checkout.session.completed" && event.type !== "checkout.session.async_payment_succeeded") {
    return Response.json({ received: true });
  }
  const session = event.data?.object;
  if (session?.metadata?.product === hardcoverProductId) {
    const order = verifiedHardcoverOrder(session as HardcoverSession);
    if (!order) return Response.json({ received: true, recorded: false });
    let orderId: string | null;
    try {
      orderId = await recordHardcoverOrder(order);
    } catch (error) {
      console.error(error instanceof Error ? error.message : error);
      return new Response("Could not record the order.", { status: 500 });
    }
    // Send it to RPI Print after answering Stripe. Does nothing until RPI_API_KEY is set.
    if (orderId) {
      const id = orderId;
      after(async () => {
        const result = await submitHardcoverOrder(id);
        if (result.status === "failed") console.error("RPI submit failed for order " + id + ": " + result.error);
      });
    }
    return Response.json({ received: true, recorded: true });
  }
  if (session?.metadata?.product === giftProductId) {
    const gift = verifiedGift(session);
    if (!gift) return Response.json({ received: true, recorded: false });
    try {
      await recordGift(gift);
    } catch (error) {
      console.error(error instanceof Error ? error.message : error);
      return new Response("Could not record the gift.", { status: 500 });
    }
    return Response.json({ received: true, recorded: true });
  }
  const purchase = session ? verifiedPurchase(session) : null;
  if (!purchase) return Response.json({ received: true, recorded: false });
  try {
    await recordEditionPurchase(purchase);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    return new Response("Could not record the purchase.", { status: 500 });
  }
  return Response.json({ received: true, recorded: true });
}
