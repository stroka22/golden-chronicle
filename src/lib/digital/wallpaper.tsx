import { ImageResponse } from "next/og";
import { palette } from "@/lib/digital/palette";
import { wallpaperDevices, type WallpaperDevice } from "@/lib/digital/picks";

export type WallpaperStyle = "named" | "plain";

export function isWallpaperStyle(value: string | null | undefined): value is WallpaperStyle {
  return value === "named" || value === "plain";
}

/**
 * A phone wallpaper: the photograph fills the screen. The "named" style adds the Golden's name and
 * years low on the screen, clear of the clock at the top and above the home bar.
 */
export function renderWallpaper(input: { src: string; device: WallpaperDevice; style: WallpaperStyle; name: string; years: string | null; filename: string }) {
  const { width, height } = wallpaperDevices[input.device];
  const unit = width / 1080;
  return new ImageResponse(
    (
      <div style={{ width, height, display: "flex", position: "relative", backgroundColor: palette.pine }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the browser */}
        <img src={input.src} alt="" width={width} height={height} style={{ position: "absolute", top: 0, left: 0, width, height, objectFit: "cover" }} />
        {input.style === "named" ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: height * 0.32,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-end",
              paddingBottom: height * 0.12,
              backgroundImage: "linear-gradient(to bottom, rgba(31,61,46,0), rgba(31,61,46,0.78))",
            }}
          >
            <div style={{ display: "flex", width: 90 * unit, height: 3 * unit, backgroundColor: palette.goldSoft, marginBottom: 28 * unit }} />
            <div style={{ display: "flex", fontSize: 76 * unit, letterSpacing: 10 * unit, color: palette.cream, textTransform: "uppercase" }}>{input.name}</div>
            {input.years ? (
              <div style={{ display: "flex", fontSize: 34 * unit, letterSpacing: 8 * unit, color: palette.goldSoft, marginTop: 14 * unit }}>{input.years}</div>
            ) : null}
          </div>
        ) : null}
      </div>
    ),
    {
      width,
      height,
      headers: {
        "Content-Disposition": 'attachment; filename="' + input.filename + '"',
        "Cache-Control": "private, no-store",
      },
    },
  );
}
