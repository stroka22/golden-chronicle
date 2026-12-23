import type { NextRequest } from "next/server";
import { isShareToken } from "@/lib/chronicle-extras";
import { chronicleCard, photoDataUrl } from "@/lib/chronicle-card";
import { loadChroniclePreview } from "@/lib/data";
import { sealDataUrl } from "@/lib/seal";
import { createClient } from "@/lib/supabase/server";

// Link preview card for one Chronicle. Public Chronicles load for anyone. Secret links need the
// token, which the shared URL already carries; that response is marked private so shared caches
// do not keep it. Health notes, care plans, vet visits, and weights are never loaded here.

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tokenParam = request.nextUrl.searchParams.get("token");
  const token = isShareToken(tokenParam) ? tokenParam : null;
  const supabase = await createClient();
  const chronicle = supabase && slug.length <= 80 ? await loadChroniclePreview(supabase, slug, token) : null;
  const [seal, photo] = await Promise.all([sealDataUrl(), photoDataUrl(chronicle?.photoUrl ?? null)]);
  const image = await chronicleCard(chronicle, seal, photo);
  image.headers.set(
    "Cache-Control",
    token ? "private, max-age=60" : "public, max-age=60, s-maxage=60, stale-while-revalidate=60",
  );
  image.headers.set("X-Robots-Tag", "noindex");
  return image;
}
