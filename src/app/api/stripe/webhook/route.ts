import { recordEditionPurchase } from "@/lib/digital/access";
import { checkoutReadiness, verifiedPurchase, verifyStripeSignature, type CheckoutSession } from "@/lib/digital/checkout";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Stripe webhook: records a Digital Edition purchase from a signed checkout.session.completed event. */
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
