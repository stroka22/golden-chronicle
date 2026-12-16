/* eslint-disable @next/next/no-img-element -- ImageResponse renders plain img elements. */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { formatIsoDate } from "@/lib/dates";
import type { ChroniclePreview } from "@/lib/data";

// The Chronicle link preview card (1200x630): the main photo, the name, and the seal.
// Brand: pine green, cranberry, warm gold, cream. Never health or care data.

export const chronicleCardSize = { width: 1200, height: 630 };
const size = chronicleCardSize;
const cranberry = "#9b2335";
const gold = "#d9a441";
const cream = "#f8f2e7";

function sniffImageType(bytes: Buffer): "image/jpeg" | "image/png" | "image/webp" | null {
  if (bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "image/jpeg";
  if (bytes.length > 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "image/png";
  if (bytes.length > 12 && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "image/webp";
  return null;
}

/**
 * Fetches a photo for the card as a JPEG data URL. The type is read from the bytes, not the header.
 * The photo is turned upright from its EXIF orientation, shrunk to card size, and re-encoded as JPEG,
 * so WebP and odd encodings still render. Anything that cannot be read gives null (the card without a photo).
 */
export async function photoDataUrl(url: string | null) {
  if (!url) return null;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) return null;
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.byteLength === 0 || bytes.byteLength > 25 * 1024 * 1024) return null;
    if (!sniffImageType(bytes)) return null;
    try {
      const { default: sharp } = await import("sharp");
      const jpeg = await sharp(bytes, { failOn: "none" })
        .rotate()
        .resize(1200, 1260, { fit: "inside", withoutEnlargement: true })
        .jpeg({ quality: 84, mozjpeg: true })
        .toBuffer();
      return "data:image/jpeg;base64," + jpeg.toString("base64");
    } catch {
      // sharp unavailable or could not decode: use the original if it is a plain JPEG or PNG.
      const type = sniffImageType(bytes);
      if ((type === "image/jpeg" || type === "image/png") && bytes.byteLength <= 12 * 1024 * 1024) {
        return "data:" + type + ";base64," + bytes.toString("base64");
      }
      return null;
    }
  } catch {
    return null;
  }
}

async function cardFonts() {
  try {
    const dir = path.join(process.cwd(), "src/assets/fonts");
    const [serif, sans, sansRegular] = await Promise.all([
      readFile(path.join(dir, "Fraunces-SemiBold.ttf")),
      readFile(path.join(dir, "SourceSans3-SemiBold.ttf")),
      readFile(path.join(dir, "SourceSans3-Regular.ttf")),
    ]);
    return [
      { name: "Fraunces", data: serif, weight: 600 as const, style: "normal" as const },
      { name: "Source Sans 3", data: sans, weight: 600 as const, style: "normal" as const },
      { name: "Source Sans 3", data: sansRegular, weight: 400 as const, style: "normal" as const },
    ];
  } catch {
    return undefined;
  }
}

/**
 * Photo-led card for a readable Chronicle: the main photo fills the right side, the left is deep pine
 * with the seal, "A Golden's Chronicle", the name in Fraunces, and "Free Chronicle at goldenchronicle.com".
 * Without a photo, the pine panel spans the card with the seal as the picture. A null Chronicle gets the
 * generic registry card, which names no dog.
 */
export async function chronicleCard(chronicle: Omit<ChroniclePreview, "photoUrl"> | null, seal: string, photo: string | null) {
  const fonts = await cardFonts();
  const options = { ...size, ...(fonts ? { fonts } : {}) };

  if (!chronicle) {
    const image = new ImageResponse(
      (
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 64, padding: "0 80px", background: cream, fontFamily: "Source Sans 3" }}>
          <img src={seal} alt="" width={330} height={330} />
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, textTransform: "uppercase", color: "#1f3d2e", fontWeight: 600 }}>Golden Chronicle</div>
            <div style={{ display: "flex", fontSize: 17, letterSpacing: 4, textTransform: "uppercase", color: cranberry, marginTop: 8, fontWeight: 600 }}>
              Every chapter · Every Golden
            </div>
            <div style={{ display: "flex", fontSize: 72, lineHeight: 1.05, marginTop: 34, color: "#3b2a1a", fontFamily: "Fraunces" }}>The Golden Chronicle Registry</div>
            <div style={{ display: "flex", fontSize: 30, marginTop: 16, color: "#6a4b2a" }}>For every chapter of a Golden&apos;s life</div>
            <div style={{ display: "flex", width: 160, height: 6, background: gold, marginTop: 30 }} />
          </div>
        </div>
      ),
      options,
    );
    return image;
  }

  const name = chronicle.name;
  const nameSize = name.length > 22 ? 64 : name.length > 14 ? 80 : name.length > 8 ? 104 : 124;
  const dates = chronicle.birthDate
    ? (chronicle.dateKind === "adoption" ? "Adopted " : "Born ") + formatIsoDate(chronicle.birthDate)
    : null;
  const panelWidth = photo ? 540 : 1200;

  const image = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#143024", fontFamily: "Source Sans 3" }}>
        <div
          style={{
            width: panelWidth,
            height: 630,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 56px 48px 60px",
            background: "linear-gradient(160deg, #1d3a2b 0%, #143024 100%)",
            position: "relative",
          }}
        >
          <div style={{ position: "absolute", left: 22, top: 22, right: 22, bottom: 22, border: "1.5px solid rgba(227,189,107,0.55)", display: "flex" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img src={seal} alt="" width={92} height={92} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: 21, letterSpacing: 5, textTransform: "uppercase", color: "#f3e6c8", fontWeight: 600 }}>Golden Chronicle</div>
              <div style={{ display: "flex", fontSize: 14, letterSpacing: 3.5, textTransform: "uppercase", color: "#e3bd6b", marginTop: 5, fontWeight: 600 }}>
                Every chapter · Every Golden
              </div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 22, letterSpacing: 5, textTransform: "uppercase", color: "#e3bd6b", fontWeight: 600 }}>A Golden&apos;s Chronicle</div>
            <div style={{ display: "flex", fontSize: nameSize, lineHeight: 1.02, marginTop: 12, color: "#f1d58c", fontFamily: "Fraunces" }}>{name}</div>
            {dates ? <div style={{ display: "flex", fontSize: 24, marginTop: 14, color: "#e9dcc2" }}>{dates}</div> : null}
            <div style={{ display: "flex", width: 96, height: 3, background: "#c4922a", marginTop: 22 }} />
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#e9dcc2", letterSpacing: 0.5 }}>Free Chronicle at goldenchronicle.com</div>
        </div>
        {photo ? (
          <div style={{ width: 660, height: 630, display: "flex", position: "relative" }}>
            <img src={photo} alt="" width={660} height={630} style={{ width: 660, height: 630, objectFit: "cover" }} />
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 120,
                height: 630,
                display: "flex",
                background: "linear-gradient(90deg, #143024 0%, rgba(20,48,36,0) 100%)",
              }}
            />
            <div style={{ position: "absolute", left: 0, top: 0, width: 4, height: 630, background: "#c4922a", display: "flex" }} />
          </div>
        ) : (
          <div style={{ position: "absolute", right: 90, top: 135, width: 360, height: 360, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <img src={seal} alt="" width={360} height={360} style={{ opacity: 0.9 }} />
          </div>
        )}
      </div>
    ),
    options,
  );
  return image;
}
