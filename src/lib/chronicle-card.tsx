/* eslint-disable @next/next/no-img-element -- ImageResponse renders plain img elements. */
import { ImageResponse } from "next/og";
import { formatIsoDate } from "@/lib/dates";
import type { ChroniclePreview } from "@/lib/data";

// The Chronicle link preview card (1200x630): the main photo, the name, and the seal.
// Brand: pine green, cranberry, warm gold, cream. Never health or care data.

export const chronicleCardSize = { width: 1200, height: 630 };
const size = chronicleCardSize;
const pine = "#1f4d3a";
const cranberry = "#9b2335";
const gold = "#d9a441";
const cream = "#f8f2e7";

/** Fetches a photo for the card as a data URL. JPEG and PNG only; anything else gives the text card. */
export async function photoDataUrl(url: string | null) {
  if (!url) return null;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) return null;
    const type = (response.headers.get("content-type") ?? "").split(";")[0].trim();
    if (type !== "image/jpeg" && type !== "image/png") return null;
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.byteLength > 12 * 1024 * 1024) return null;
    return "data:" + type + ";base64," + bytes.toString("base64");
  } catch {
    return null;
  }
}

export function chronicleCard(chronicle: Omit<ChroniclePreview, "photoUrl"> | null, seal: string, photo: string | null) {
  const name = chronicle?.name ?? "Golden Chronicle";
  const line = chronicle
    ? chronicle.status === "in_loving_memory"
      ? "In Loving Memory"
      : "A Golden's Chronicle"
    : "The Golden Chronicle registry";
  const dates = chronicle?.birthDate
    ? (chronicle.dateKind === "adoption" ? "Adopted " : "Born ") + formatIsoDate(chronicle.birthDate)
    : "For every chapter of a Golden's life";
  const initial = name.trim().charAt(0).toUpperCase() || "G";
  const nameSize = name.length > 22 ? 60 : name.length > 14 ? 72 : 88;

  const image = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: cream }}>
        {photo ? (
          <div style={{ width: 560, height: 630, display: "flex", position: "relative" }}>
            <img src={photo} alt="" width={560} height={630} style={{ width: 560, height: 630, objectFit: "cover" }} />
            <div style={{ position: "absolute", top: 0, right: 0, width: 10, height: 630, background: gold, display: "flex" }} />
          </div>
        ) : null}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: photo ? "56px 56px 56px 60px" : "72px",
            color: pine,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
            <img src={seal} alt="" width={104} height={104} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, textTransform: "uppercase", color: pine }}>Golden Chronicle</div>
              <div style={{ display: "flex", fontSize: 16, letterSpacing: 4, textTransform: "uppercase", color: cranberry, marginTop: 6 }}>
                Every chapter · Every Golden
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, textTransform: "uppercase", color: cranberry }}>{line}</div>
            <div style={{ display: "flex", fontSize: nameSize, lineHeight: 1.05, marginTop: 14, color: "#3b2a1a" }}>{name}</div>
            <div style={{ display: "flex", fontSize: 30, marginTop: 18, color: "#6a4b2a" }}>{dates}</div>
          </div>
          <div style={{ display: "flex", width: 160, height: 6, background: gold }} />
        </div>
        {!photo && chronicle ? (
          <div style={{ width: 420, display: "flex", alignItems: "center", justifyContent: "center", paddingRight: 40 }}>
            <div
              style={{
                display: "flex",
                width: 300,
                height: 300,
                borderRadius: 999,
                border: "8px solid " + gold,
                alignItems: "center",
                justifyContent: "center",
                fontSize: 150,
                color: cranberry,
                background: "#fcf7ee",
              }}
            >
              {initial}
            </div>
          </div>
        ) : null}
      </div>
    ),
    { ...size },
  );
  return image;
}
