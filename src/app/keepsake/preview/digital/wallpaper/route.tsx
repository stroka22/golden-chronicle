import { isWallpaperDevice } from "@/lib/digital/picks";
import { loadSamplePhoto, sampleDigitalSource } from "@/lib/digital/sample";
import { yearsLine } from "@/lib/digital/stages";
import { isWallpaperStyle, renderWallpaper } from "@/lib/digital/wallpaper";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") return new Response("Not found", { status: 404 });
  const query = new URL(request.url).searchParams;
  const device = query.get("device") ?? "iphone";
  const style = query.get("style") ?? "named";
  if (!isWallpaperDevice(device) || !isWallpaperStyle(style)) return new Response("Unknown option.", { status: 400 });
  const source = sampleDigitalSource();
  const photo = source.photos.find((item) => item.id === query.get("photo")) ?? source.photos[0];
  const src = photo ? await loadSamplePhoto(photo.url) : null;
  if (!photo || !src) return new Response("No photograph.", { status: 404 });
  return renderWallpaper({ src, device, style, name: source.name, years: yearsLine(source), filename: "barley-sample-wallpaper-" + device + "-" + photo.id + ".png" });
}
