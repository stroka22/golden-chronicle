import { recordEditionPurchase } from "@/lib/digital/access";
import { verifiedHardcoverOrder, type HardcoverSession } from "@/lib/hardcover/checkout";
import { recordHardcoverOrder } from "@/lib/hardcover/orders";
import { hardcoverProductId } from "@/lib/hardcover/products";
import { checkoutReadiness, verifiedPurchase, verifyStripeSignature, type CheckoutSession } from "@/lib/digital/checkout";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Stripe webhook: records a Digital Edition purchase or a hardbound book order from a signed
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
    try {
      await recordHardcoverOrder(order);
    } catch (error) {
      console.error(error instanceof Error ? error.message : error);
      return new Response("Could not record the order.", { status: 500 });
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
