import { NextResponse } from "next/server";
import { lookupRecalls } from "@/lib/label-check/recalls";
import { createRateLimiter } from "@/lib/newsletter";

export const dynamic = "force-dynamic";

const allow = createRateLimiter(20, 10 * 60 * 1000);
const noStore = { "Cache-Control": "no-store" };

function clientIp(request: Request) {
  return (request.headers.get("x-forwarded-for") ?? "").split(",")[0]!.trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function GET(request: Request) {
  if (!allow(clientIp(request))) {
    return NextResponse.json(
      { ok: true, available: false, hits: [], note: "Too many recall lookups. The label check still stands." },
      { headers: noStore },
    );
  }

  const brand = new URL(request.url).searchParams.get("brand") ?? "";
  const result = await lookupRecalls(brand);
  return NextResponse.json({ ok: true, ...result }, { headers: noStore });
}
