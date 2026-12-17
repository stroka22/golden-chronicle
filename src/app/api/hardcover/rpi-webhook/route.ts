import { createAdminClient } from "@/lib/supabase/admin";
import { readRpiOrder, rpiWebhookSecrets, verifyRpiSignature, webhookPatch } from "@/lib/hardcover/rpi";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * RPI Print order events (shipped, failed, cancelled...). The body is signed with HMAC-SHA256 in
 * x-rpi-printapi-hmac-sha256; RPI_WEBHOOK_SECRET holds the sandbox and/or production secret
 * (comma-separated). RPI retries anything but a 2xx for about 7.5 hours, so unknown orders get a 200.
 */
export async function POST(request: Request) {
  const secrets = rpiWebhookSecrets();
  if (secrets.length === 0) return new Response("RPI webhooks are not configured.", { status: 503 });
  const body = await request.text();
  if (!verifyRpiSignature(body, request.headers.get("x-rpi-printapi-hmac-sha256"), secrets)) {
    return new Response("Bad signature.", { status: 401 });
  }
  let event: { source?: unknown; time?: unknown; data?: unknown };
  try {
    event = JSON.parse(body);
  } catch {
    return new Response("Not JSON.", { status: 400 });
  }
  const source = typeof event.source === "string" ? event.source : "Unknown";
  const time = typeof event.time === "string" && !Number.isNaN(Date.parse(event.time)) ? new Date(event.time).toISOString() : new Date().toISOString();
  const view = readRpiOrder(event.data);
  const fromId = view.customerOrderId?.startsWith("gc-") ? view.customerOrderId.slice(3) : null;
  const orderId = [view.payload, fromId].find((id): id is string => !!id && uuid.test(id));
  if (!orderId) return Response.json({ received: true, matched: false });

  const admin = createAdminClient();
  if (!admin) return new Response("Storage is not configured.", { status: 503 });
  const { data: order, error } = await admin.from("hardcover_orders").select("id, fulfillment_status, rpi_last_event_at").eq("id", orderId).maybeSingle();
  if (error) return new Response("Could not read the order.", { status: 500 });
  if (!order) return Response.json({ received: true, matched: false });
  // Events can arrive out of order on retries; never let an older one overwrite a newer one.
  if (order.rpi_last_event_at && Date.parse(order.rpi_last_event_at as string) > Date.parse(time)) {
    return Response.json({ received: true, stale: true });
  }
  const patch = webhookPatch(source, view, order.fulfillment_status as string, time);
  const { error: updateError } = await admin.from("hardcover_orders").update(patch).eq("id", orderId);
  if (updateError) return new Response("Could not update the order.", { status: 500 });
  return Response.json({ received: true, matched: true });
}
