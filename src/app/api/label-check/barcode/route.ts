import { NextResponse } from "next/server";
import { catalogByBarcode } from "@/lib/label-check/catalog";
import { normalizeBarcode } from "@/lib/label-check/barcode";
import { lookupOpenPetFoodFacts } from "@/lib/label-check/open-pet-food-facts";
import { createRateLimiter } from "@/lib/newsletter";

export const dynamic = "force-dynamic";

const allow = createRateLimiter(30, 10 * 60 * 1000);
const noStore = { "Cache-Control": "no-store" };

function clientIp(request: Request) {
  return (request.headers.get("x-forwarded-for") ?? "").split(",")[0]!.trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function GET(request: Request) {
  if (!allow(clientIp(request))) {
    return NextResponse.json({ ok: false, error: "Too many barcode lookups. Please wait a few minutes." }, { status: 429, headers: noStore });
  }

  const barcode = normalizeBarcode(new URL(request.url).searchParams.get("code") ?? "");
  if (!barcode) {
    return NextResponse.json({ ok: false, error: "Enter a UPC or EAN barcode with 8 to 14 digits." }, { status: 400, headers: noStore });
  }

  const local = catalogByBarcode(barcode);
  if (local) {
    return NextResponse.json(
      {
        ok: true,
        source: "catalog",
        product: {
          id: local.id,
          brand: local.brand,
          name: local.name,
          kind: local.kind,
          ingredients: local.ingredients,
          aafco: local.aafco ?? "",
          sourceUrl: local.sourceUrl,
          sourceLabel: local.sourceLabel,
        },
      },
      { headers: noStore },
    );
  }

  const remote = await lookupOpenPetFoodFacts(barcode);
  if (!remote) {
    return NextResponse.json(
      {
        ok: false,
        error: "No product was found for that barcode. Paste the ingredient list or try another code.",
      },
      { status: 404, headers: noStore },
    );
  }

  if (!remote.ingredients) {
    return NextResponse.json(
      {
        ok: false,
        error: "That barcode was found, but the public record has no ingredient list. Photograph or paste the label.",
        product: { brand: remote.brand, name: remote.name, kind: remote.kind, ingredients: "", aafco: "" },
      },
      { status: 404, headers: noStore },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      source: remote.source,
      product: {
        brand: remote.brand,
        name: remote.name,
        kind: remote.kind,
        ingredients: remote.ingredients,
        aafco: "",
        sourceUrl: `https://world.openpetfoodfacts.org/product/${remote.barcode}`,
        sourceLabel: "Open Pet Food Facts",
      },
    },
    { headers: noStore },
  );
}
