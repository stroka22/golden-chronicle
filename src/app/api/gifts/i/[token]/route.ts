import { createAdminClient } from "@/lib/supabase/admin";
import { openGiftImage } from "@/lib/gifts/image-token";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const types: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  png: "image/png",
  gif: "image/gif",
};

/**
 * Serves one Chronicle photograph to Zazzle through a short, encrypted, one-hour link made by the
 * owner's "Make gifts" route. No sign-in: Zazzle's servers fetch it. The token is the only key.
 */
export async function GET(_request: Request, context: { params: Promise<{ token: string }> }) {
  const { token: file } = await context.params;
  const token = file.replace(/\.(jpg|jpeg|png|webp)$/i, "");
  const ref = openGiftImage(token);
  if (!ref) return new Response("This photo link has expired.", { status: 404, headers: { "Cache-Control": "no-store" } });
  const admin = createAdminClient();
  if (!admin) return new Response("Not available.", { status: 503, headers: { "Cache-Control": "no-store" } });
  const { data, error } = await admin.storage.from(ref.bucket).download(ref.path);
  if (error || !data) return new Response("Photo not found.", { status: 404, headers: { "Cache-Control": "no-store" } });
  const ext = ref.path.split(".").pop()?.toLowerCase() ?? "jpg";
  const bytes = new Uint8Array(await data.arrayBuffer());
  return new Response(bytes, {
    status: 200,
    headers: {
      "Content-Type": types[ext] ?? data.type ?? "image/jpeg",
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "private, max-age=300",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
