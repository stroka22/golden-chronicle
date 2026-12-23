/* eslint-disable @next/next/no-img-element -- ImageResponse renders plain img elements. */
import { ImageResponse } from "next/og";
import { sealDataUrl } from "@/lib/seal";

// Branded link preview for a Chronicle link that cannot be opened (private, retired, or unknown).
// It names no dog and shows no photograph. Static, so it is cheap to serve.

const size = { width: 1200, height: 630 };

export async function GET() {
  const seal = await sealDataUrl();
  const image = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 64, padding: "0 80px", background: "#f8f2e7" }}>
        <img src={seal} alt="" width={330} height={330} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, textTransform: "uppercase", color: "#1f3d2e" }}>Golden Chronicle</div>
          <div style={{ display: "flex", fontSize: 17, letterSpacing: 4, textTransform: "uppercase", color: "#9b2335", marginTop: 8 }}>
            Every chapter · Every Golden
          </div>
          <div style={{ display: "flex", fontSize: 70, lineHeight: 1.05, marginTop: 34, color: "#3b2a1a" }}>A Golden&apos;s Chronicle</div>
          <div style={{ display: "flex", fontSize: 30, marginTop: 16, color: "#6a4b2a" }}>For every chapter of a Golden&apos;s life</div>
          <div style={{ display: "flex", width: 160, height: 6, background: "#d9a441", marginTop: 30 }} />
        </div>
      </div>
    ),
    { ...size },
  );
  image.headers.set("Cache-Control", "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400");
  image.headers.set("X-Robots-Tag", "noindex");
  return image;
}
