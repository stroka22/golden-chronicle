import { createAdminClient } from "@/lib/supabase/admin";
import { mapKeepsake, type PhotoRow } from "@/lib/data";
import { registryConfig, siteConfig } from "@/lib/config";
import { mapPool, photoDataUri } from "@/lib/keepsake/photo-source";
import { buildKeepsakeSheets } from "@/lib/keepsake/pdf-sheets";
import { isHardcoverSize, hardcoverSize } from "@/lib/hardcover/products";
import { renderPrintCover, renderPrintInterior } from "@/lib/hardcover/print-pdf";
import { rpiSpecs } from "@/lib/hardcover/rpi-spec";
import { buildRpiOrderRequest, readRpiOrder, rpiConfig, rpiCreateOrder, rpiCustomerOrderId, rpiGetOrder, RpiError } from "@/lib/hardcover/rpi";

/** Private bucket for print files (supabase/migrations/20261217010000_hardcover_rpi_print.sql). */
export const printBucket = "hardcover-print";
/** RPI may download files for up to 7 days after an order is created (queued orders). */
export const printUrlSeconds = 7 * 24 * 60 * 60;
/** After this many failed attempts an order waits for someone to press "Send to printer" again. */
export const maxAutomaticAttempts = 3;

export type SubmitResult =
  | { status: "skipped"; reason: "not_configured" | "not_found" | "not_ready" | "already_sent" | "busy" | "too_many_attempts" }
  | { status: "submitted"; rpiOrderId: string }
  | { status: "failed"; error: string };

type OrderRow = {
  id: string;
  chronicle_id: string;
  size: string;
  page_count: number;
  quantity: number | null;
  subtotal_cents: number;
  fulfillment_status: string;
  rpi_attempts: number;
  rpi_order_id: string | null;
  ship_name: string;
  ship_line1: string;
  ship_line2: string | null;
  ship_city: string;
  ship_state: string;
  ship_postal_code: string;
  ship_country: string;
  ship_phone: string | null;
  book_snapshot: Parameters<typeof mapKeepsake>[0] | null;
};

const retryable = new Set(["awaiting_print_partner", "submit_failed"]);

/**
 * Makes the print files for a paid order and sends it to RPI. Safe to call any number of times and
 * from several places at once (Stripe webhook, return page, admin button): one call claims the order
 * by moving it to "submitting", and an order RPI already has is never created twice, because the RPI
 * id is derived from our order id and checked with GET before any repeat create.
 * Does nothing at all while RPI_API_KEY is not set.
 */
export async function submitHardcoverOrder(orderId: string, options: { manual?: boolean } = {}): Promise<SubmitResult> {
  const config = rpiConfig();
  if (!config.ready) return { status: "skipped", reason: "not_configured" };
  const admin = createAdminClient();
  if (!admin) return { status: "skipped", reason: "not_configured" };

  const { data: found, error: findError } = await admin
    .from("hardcover_orders")
    .select(
      "id, chronicle_id, size, page_count, quantity, subtotal_cents, fulfillment_status, rpi_attempts, rpi_order_id, ship_name, ship_line1, ship_line2, ship_city, ship_state, ship_postal_code, ship_country, ship_phone, book_snapshot",
    )
    .eq("id", orderId)
    .maybeSingle();
  if (findError) return { status: "failed", error: findError.message };
  if (!found) return { status: "skipped", reason: "not_found" };
  const order = found as OrderRow;
  if (order.rpi_order_id) return { status: "skipped", reason: "already_sent" };
  // A manual retry may also pick up an order left in "submitting" by an attempt that never finished.
  const stuck = options.manual && order.fulfillment_status === "submitting";
  if (!retryable.has(order.fulfillment_status) && !stuck) return { status: "skipped", reason: order.fulfillment_status === "submitting" ? "busy" : "not_ready" };
  if (!options.manual && order.rpi_attempts >= maxAutomaticAttempts) return { status: "skipped", reason: "too_many_attempts" };

  // Claim: only one caller moves the order out of a retryable state.
  const { data: claimed, error: claimError } = await admin
    .from("hardcover_orders")
    .update({ fulfillment_status: "submitting", rpi_attempts: order.rpi_attempts + 1, rpi_last_error: null })
    .eq("id", order.id)
    .eq("fulfillment_status", order.fulfillment_status)
    .is("rpi_order_id", null)
    .select("id");
  if (claimError) return { status: "failed", error: claimError.message };
  if (!claimed || claimed.length === 0) return { status: "skipped", reason: "busy" };

  const customerOrderId = rpiCustomerOrderId(order.id);
  const fail = async (message: string): Promise<SubmitResult> => {
    await admin
      .from("hardcover_orders")
      .update({ fulfillment_status: "submit_failed", rpi_last_error: message.slice(0, 500) })
      .eq("id", order.id)
      .eq("fulfillment_status", "submitting");
    return { status: "failed", error: message };
  };
  const accepted = async (status: string | null): Promise<SubmitResult> => {
    await admin
      .from("hardcover_orders")
      .update({ fulfillment_status: "submitted", rpi_order_id: customerOrderId, rpi_status: status, rpi_submitted_at: new Date().toISOString(), rpi_last_error: null })
      .eq("id", order.id);
    return { status: "submitted", rpiOrderId: customerOrderId };
  };

  try {
    // An earlier attempt may have reached RPI without us hearing back.
    if (order.rpi_attempts > 0) {
      const existing = await rpiGetOrder(config, customerOrderId);
      if (existing) return accepted(readRpiOrder(existing).status);
    }
    if (!isHardcoverSize(order.size)) return fail("Unknown size " + order.size + ".");
    if (!order.book_snapshot) return fail("The order has no saved book to print.");
    const spec = rpiSpecs[order.size];
    const book = mapKeepsake(order.book_snapshot);

    // Photographs: every photo of the Chronicle, signed by the service role and read as data URIs.
    const { data: photoRows, error: photoError } = await admin
      .from("chronicle_photos")
      .select("id, storage_path, caption, taken_on, milestone, is_cover, position, width, height")
      .eq("chronicle_id", order.chronicle_id);
    if (photoError) return fail(photoError.message);
    const rows = (photoRows ?? []) as PhotoRow[];
    const wanted = new Set(book.pages.flatMap((page) => page.photoIds));
    const cover = rows.find((row) => row.is_cover) ?? rows[0] ?? null;
    if (cover) wanted.add(cover.id);
    const needed = rows.filter((row) => wanted.has(row.id));
    const sources = await mapPool(needed, 4, async (row) => {
      const { data } = await admin.storage.from(registryConfig.photoBucket).createSignedUrl(row.storage_path, 600);
      return [row.id, { src: data?.signedUrl ? await photoDataUri(data.signedUrl) : null, caption: row.caption, milestone: row.milestone }] as const;
    });
    const byId = new Map(sources);
    const missing = [...wanted].filter((id) => id !== cover?.id && !byId.get(id)?.src);
    if (missing.length > 0) return fail(missing.length + " photograph(s) in the book could not be read.");
    const sheets = buildKeepsakeSheets({
      title: book.title,
      yearsLabel: book.yearsLabel,
      dedication: book.dedication,
      pages: book.pages,
      photo: (id) => byId.get(id) ?? null,
      coverSrc: cover ? (byId.get(cover.id)?.src ?? null) : null,
    });
    if (sheets.length !== order.page_count) return fail("The saved book has " + sheets.length + " pages but " + order.page_count + " were paid for.");

    const interior = await renderPrintInterior(sheets, spec);
    const coverPdf = await renderPrintCover(
      { title: book.title, years: book.yearsLabel || null, dedication: book.dedication || null, coverSrc: cover ? (byId.get(cover.id)?.src ?? null) : null },
      spec,
      interior.pageCount,
    );
    const folder = "orders/" + order.id + "/attempt-" + (order.rpi_attempts + 1);
    const interiorPath = folder + "/interior.pdf";
    const coverPath = folder + "/cover.pdf";
    for (const [file, bytes] of [
      [interiorPath, interior.buffer],
      [coverPath, coverPdf],
    ] as const) {
      const { error } = await admin.storage.from(printBucket).upload(file, new Uint8Array(bytes), { contentType: "application/pdf", upsert: true });
      if (error) return fail("Upload failed: " + error.message);
    }
    const signed = await admin.storage.from(printBucket).createSignedUrls([interiorPath, coverPath], printUrlSeconds);
    const gutsUrl = signed.data?.[0]?.signedUrl;
    const coverUrl = signed.data?.[1]?.signedUrl;
    if (!gutsUrl || !coverUrl) return fail("Could not sign the print files.");
    await admin
      .from("hardcover_orders")
      .update({ print_sku: spec.manufacturingSku, print_page_count: interior.pageCount, print_interior_path: interiorPath, print_cover_path: coverPath })
      .eq("id", order.id);

    const quantity = order.quantity && order.quantity > 0 ? order.quantity : 1;
    const body = buildRpiOrderRequest({
      orderId: order.id,
      sku: spec.manufacturingSku,
      quantity,
      unitCents: Math.round(order.subtotal_cents / quantity),
      title: book.title || hardcoverSize(order.size).label,
      ship: {
        name: order.ship_name,
        line1: order.ship_line1,
        line2: order.ship_line2,
        city: order.ship_city,
        state: order.ship_state,
        postalCode: order.ship_postal_code,
        country: order.ship_country,
        phone: order.ship_phone,
      },
      files: { coverUrl, gutsUrl },
      webhookUrl: new URL("/api/hardcover/rpi-webhook", siteConfig.url).toString(),
      shipping: config.shipping,
    });
    try {
      const created = await rpiCreateOrder(config, body);
      return accepted(readRpiOrder({ order: created }).status ?? "RECEIVED");
    } catch (error) {
      // A timeout or a duplicate id may mean RPI has the order after all: ask before reporting failure.
      const existing = await rpiGetOrder(config, customerOrderId).catch(() => null);
      if (existing) return accepted(readRpiOrder(existing).status);
      throw error;
    }
  } catch (error) {
    const message = error instanceof RpiError || error instanceof Error ? error.message : String(error);
    return fail(message);
  }
}

/** Sends every paid order that is waiting (used by the admin page and after configuration changes). */
export async function submitWaitingOrders(limit = 5) {
  const admin = createAdminClient();
  if (!admin || !rpiConfig().ready) return [];
  const { data } = await admin
    .from("hardcover_orders")
    .select("id")
    .in("fulfillment_status", [...retryable])
    .is("rpi_order_id", null)
    .lt("rpi_attempts", maxAutomaticAttempts)
    .order("created_at", { ascending: true })
    .limit(limit);
  const results: { id: string; result: SubmitResult }[] = [];
  for (const row of (data ?? []) as { id: string }[]) results.push({ id: row.id, result: await submitHardcoverOrder(row.id) });
  return results;
}
