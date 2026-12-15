import { loadEditionAccess } from "@/lib/digital/access";
import { ownerSource } from "@/lib/digital/owner";
import { fileSlug, isWallpaperDevice } from "@/lib/digital/picks";
import { phoneWallpapers } from "@/lib/digital/products";
import { yearsLine } from "@/lib/digital/stages";
import { isWallpaperStyle, renderWallpaper } from "@/lib/digital/wallpaper";
import { photoDataUri } from "@/lib/keepsake/photo-source";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 30;

export async function GET(request: Request, context: { params: Promise<{ chronicleId: string }> }) {
  const { chronicleId } = await context.params;
  const query = new URL(request.url).searchParams;
  const device = query.get("device") ?? "iphone";
  const style = query.get("style") ?? "named";
  const photoId = query.get("photo") ?? "";
  if (!isWallpaperDevice(device) || !isWallpaperStyle(style)) return new Response("Unknown wallpaper option.", { status: 400 });
  const loaded = await ownerSource(chronicleId);
  if ("error" in loaded) return loaded.error;
  if (phoneWallpapers.access === "edition") {
    const access = await loadEditionAccess(loaded.supabase, chronicleId);
    if (!access.purchased) return new Response("Wallpapers come with the Digital Edition.", { status: 402 });
  }
  const photo = loaded.source.photos.find((item) => item.id === photoId);
  if (!photo) return new Response("That photograph is not in this Chronicle.", { status: 404 });
  const src = await photoDataUri(photo.url);
  if (!src) return new Response("That photograph could not be read.", { status: 422 });
  return renderWallpaper({
    src,
    device,
    style,
    name: loaded.source.name,
    years: yearsLine(loaded.source),
    filename: fileSlug(loaded.source.name) + "-wallpaper-" + device + "-" + photo.id.slice(0, 8) + ".png",
  });
}
