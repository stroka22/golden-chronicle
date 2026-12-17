import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * RPI Print API (https://docs.api.rpiprint.com). One host serves sandbox and production; the API key
 * decides which mode a request runs in, so a sandbox key never prints or charges anything.
 *
 * Settings (all server-only, none set yet):
 *  RPI_API_KEY         the "Authorization Header value" from RPI's API Keys table (a Basic credential).
 *  RPI_API_BASE        optional, defaults to https://open.api.rpiprint.com.
 *  RPI_WEBHOOK_SECRET  webhook secret(s) from the same page; comma-separate sandbox and production.
 *  RPI_SHIPPING        optional shipping classification, default "standard".
 * With no RPI_API_KEY nothing is sent: paid orders simply wait as awaiting_print_partner.
 */
export const rpiDefaultBase = "https://open.api.rpiprint.com";

export type RpiConfig = { ready: true; authorization: string; base: string; shipping: string } | { ready: false };

export function rpiConfig(env: Record<string, string | undefined> = process.env): RpiConfig {
  const key = env.RPI_API_KEY?.trim();
  if (!key) return { ready: false };
  const base = (env.RPI_API_BASE?.trim() || rpiDefaultBase).replace(/\/+$/, "");
  if (!/^https:\/\//.test(base)) return { ready: false };
  const authorization = /^basic\s/i.test(key) ? key : "Basic " + key;
  const shipping = env.RPI_SHIPPING?.trim().toLowerCase() || "standard";
  return { ready: true, authorization, base, shipping };
}

export function rpiWebhookSecrets(env: Record<string, string | undefined> = process.env) {
  return (env.RPI_WEBHOOK_SECRET ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
}

/** RPI order id for one of our orders: unique, at most 40 characters, and never reused. */
export function rpiCustomerOrderId(orderId: string) {
  return "gc-" + orderId;
}

/** Checks the x-rpi-printapi-hmac-sha256 header: Base64 HMAC-SHA256 of the raw body with a webhook secret. */
export function verifyRpiSignature(body: string, header: string | null, secrets: string[]) {
  if (!header || secrets.length === 0) return false;
  let given: Buffer;
  try {
    given = Buffer.from(header.trim(), "base64");
  } catch {
    return false;
  }
  if (given.length !== 32) return false;
  return secrets.some((secret) => {
    const expected = createHmac("sha256", secret).update(body, "utf8").digest();
    return timingSafeEqual(given, expected);
  });
}

export type RpiOrderInput = {
  orderId: string;
  sku: string;
  quantity: number;
  /** Price of one copy in cents (goods only). Printed on the packing slip at most. */
  unitCents: number;
  title: string;
  ship: { name: string; line1: string; line2: string | null; city: string; state: string; postalCode: string; country: string; phone: string | null };
  files: { coverUrl: string; gutsUrl: string };
  webhookUrl: string | null;
  shipping: string;
};

/** Body of POST /orders/create. */
export function buildRpiOrderRequest(input: RpiOrderInput) {
  const cut = (value: string, max: number) => value.slice(0, max);
  return {
    customerOrderId: rpiCustomerOrderId(input.orderId),
    payload: input.orderId,
    currency: "USD",
    shippingClassification: input.shipping,
    ...(input.webhookUrl && /^https:\/\//.test(input.webhookUrl) ? { webhookUrl: input.webhookUrl } : {}),
    destination: {
      name: cut(input.ship.name, 200),
      address1: cut(input.ship.line1, 50),
      ...(input.ship.line2 ? { address2: cut(input.ship.line2, 50) } : {}),
      city: cut(input.ship.city, 50),
      // Stripe gives US states as postal codes (FL); RPI takes those as regionCode, full names as state.
      ...(/^[A-Za-z]{2,3}$/.test(input.ship.state.trim()) ? { regionCode: input.ship.state.trim().toUpperCase() } : { state: input.ship.state.trim() }),
      postal: cut(input.ship.postalCode, 20),
      country: input.ship.country,
      ...(input.ship.phone ? { phone: cut(input.ship.phone, 20) } : {}),
    },
    orderItems: [
      {
        sku: input.sku,
        quantity: input.quantity,
        retailPrice: (input.unitCents / 100).toFixed(2),
        itemDescription: cut(input.title + " · Golden Chronicle keepsake", 100),
        product: { coverUrl: input.files.coverUrl, gutsUrl: input.files.gutsUrl },
      },
    ],
  };
}

export type RpiTracking = { number: string | null; url: string | null };

export type RpiOrderView = {
  customerOrderId: string | null;
  payload: string | null;
  status: string | null;
  tracking: RpiTracking[];
  problems: string[];
};

type Loose = Record<string, unknown>;
const obj = (value: unknown): Loose => (value && typeof value === "object" && !Array.isArray(value) ? (value as Loose) : {});
const arr = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);
const str = (value: unknown) => (typeof value === "string" && value.trim() ? value.trim() : null);

/** Reads the parts we keep from an OrderFullResponse / OrderWebhookData. */
export function readRpiOrder(data: unknown): RpiOrderView {
  const root = obj(data);
  const order = obj(root.order);
  const tracking = arr(root.shipmentTracking).flatMap((entry) =>
    arr(obj(entry).trackingNumbers).map((pkg) => ({ number: str(obj(pkg).trackingNumber), url: str(obj(pkg).trackingUrl) })),
  );
  const problems = arr(root.validations)
    .concat(arr(obj(root.validations).validations))
    .map((item) => str(obj(item).message) ?? str(obj(item).description))
    .filter((value): value is string => Boolean(value))
    .slice(0, 5);
  return { customerOrderId: str(order.customerOrderId), payload: str(order.payload), status: str(order.status), tracking, problems };
}

export type FulfillmentPatch = {
  fulfillment_status?: "submitted" | "shipped" | "print_failed" | "cancelled";
  rpi_status?: string | null;
  rpi_last_event: string;
  rpi_last_event_at: string;
  rpi_last_error?: string | null;
  tracking?: RpiTracking[];
  shipped_at?: string;
};

const failureSources = new Set(["OrderFailed", "OrderValidationFailed", "OrderErrorAtPrinter", "OrderInExceptionState", "OrderExceedsLimitQueue", "PaymentFailure"]);
const cancelSources = new Set(["OrderCancelled", "OrderCancelledBeforeSubmissionToPrinter", "OrderVoidedByPrinter"]);

/** What a webhook changes on our order. A shipped or cancelled order is never moved back by a late event. */
export function webhookPatch(source: string, view: RpiOrderView, current: string, time: string): FulfillmentPatch {
  const patch: FulfillmentPatch = { rpi_status: view.status, rpi_last_event: source, rpi_last_event_at: time };
  const final = current === "shipped" || current === "cancelled";
  if (source === "OrderShipped") {
    patch.fulfillment_status = "shipped";
    patch.tracking = view.tracking;
    patch.shipped_at = time;
    patch.rpi_last_error = null;
  } else if (final) {
    // Keep the final state; record the event only.
  } else if (cancelSources.has(source)) {
    patch.fulfillment_status = "cancelled";
  } else if (failureSources.has(source)) {
    // A payment failure is retried by RPI the next day, so the order stays submitted with a note.
    if (source !== "PaymentFailure") patch.fulfillment_status = "print_failed";
    patch.rpi_last_error = (source + (view.problems.length ? ": " + view.problems.join("; ") : "")).slice(0, 500);
  } else if (current !== "submitted") {
    patch.fulfillment_status = "submitted";
  }
  return patch;
}

export class RpiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

async function rpiRequest(config: Extract<RpiConfig, { ready: true }>, path: string, init: { method: "GET" | "POST"; body?: unknown }) {
  const response = await fetch(config.base + path, {
    method: init.method,
    headers: { Authorization: config.authorization, "Content-Type": "application/json", Accept: "application/json" },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    cache: "no-store",
    signal: AbortSignal.timeout(20000),
  });
  const text = await response.text();
  let json: unknown = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  if (!response.ok) {
    const message = str(obj(json).message) ?? str(obj(json).statusDescription) ?? "HTTP " + response.status;
    throw new RpiError("RPI " + init.method + " " + path.split("?")[0] + ": " + message.slice(0, 300), response.status);
  }
  return json;
}

export async function rpiCreateOrder(config: Extract<RpiConfig, { ready: true }>, body: ReturnType<typeof buildRpiOrderRequest>) {
  return rpiRequest(config, "/orders/create", { method: "POST", body });
}

/** The order, or null when RPI has none under this id. */
export async function rpiGetOrder(config: Extract<RpiConfig, { ready: true }>, customerOrderId: string) {
  try {
    return await rpiRequest(config, "/orders/" + encodeURIComponent(customerOrderId), { method: "GET" });
  } catch (error) {
    if (error instanceof RpiError && error.status === 404) return null;
    throw error;
  }
}
