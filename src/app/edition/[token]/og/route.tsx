/* eslint-disable @next/next/no-img-element -- ImageResponse renders plain img elements. */
import { ImageResponse } from "next/og";
import { photoDataUrl } from "@/lib/chronicle-card";
import { loadEditionByToken } from "@/lib/digital/edition-link";
import { yearsLine } from "@/lib/digital/stages";
import { sealDataUrl } from "@/lib/seal";

export const dynamic = "force-dynamic";

// Link preview for a private Digital Edition link: the book's pine cover, the dog's cover photo,
// name and the seal. Only a valid, paid edition link gets the dog; anything else gets a branded card.
// Not indexed.

const size = { width: 1200, height: 630 };

const linen =
  "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0 2px, transparent 2px 5px), repeating-linear-gradient(90deg, rgba(0,0,0,0.07) 0 2px, transparent 2px 5px)";

export async function GET(_request: Request, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const [edition, seal] = await Promise.all([loadEditionByToken(token), sealDataUrl()]);
  const source = edition?.source ?? null;
  const coverPhoto = source ? (source.photos.find((photo) => photo.isCover) ?? source.photos[0] ?? null) : null;
  const photo = coverPhoto ? await photoDataUrl(coverPhoto.thumbUrl ?? coverPhoto.url) : null;
  const name = source?.name ?? "Golden Chronicle";
  const years = source ? yearsLine(source) : null;
  const nameSize = name.length > 18 ? 64 : name.length > 12 ? 78 : 92;

  const image = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ece3d3" }}>
        {/* The open book: cover on the left, a cream page on the right */}
        <div style={{ display: "flex", width: 1080, height: 540, boxShadow: "0 30px 60px rgba(40,28,16,0.35)" }}>
          <div
            style={{
              display: "flex",
              width: 470,
              height: 540,
              backgroundColor: "#1d3a2b",
              backgroundImage: linen,
              padding: 26,
              position: "relative",
            }}
          >
            <div style={{ position: "absolute", left: 0, top: 0, width: 26, height: 540, display: "flex", background: "linear-gradient(90deg, rgba(0,0,0,0.45), rgba(227,189,107,0.15))" }} />
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
                height: "100%",
                border: "2px solid rgba(227,189,107,0.8)",
                padding: "22px 20px 20px 34px",
              }}
            >
              <img src={seal} alt="" width={84} height={84} />
              <div style={{ display: "flex", fontSize: 16, letterSpacing: 6, color: "#e3bd6b", textTransform: "uppercase" }}>The Digital Edition</div>
              {photo ? (
                <div style={{ display: "flex", padding: 6, border: "2px solid #d9ae55" }}>
                  <img src={photo} alt="" width={210} height={230} style={{ width: 210, height: 230, objectFit: "cover" }} />
                </div>
              ) : null}
              <div style={{ display: "flex", fontSize: photo ? Math.min(nameSize, 64) : nameSize, color: "#e9c97a", lineHeight: 1 }}>{name}</div>
              {years ? <div style={{ display: "flex", fontSize: 16, letterSpacing: 5, color: "#e3bd6b", textTransform: "uppercase" }}>{years}</div> : null}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              width: 610,
              height: 540,
              background: "#fbf6ec",
              padding: "0 64px",
              borderLeft: "10px solid rgba(60,42,24,0.12)",
            }}
          >
            <div style={{ display: "flex", fontSize: 18, letterSpacing: 5, color: "#8e2c3f", textTransform: "uppercase" }}>
              {source ? "A Golden Chronicle Digital Edition" : "Golden Chronicle"}
            </div>
            <div style={{ display: "flex", fontSize: 58, lineHeight: 1.08, marginTop: 18, color: "#1f3d2e" }}>
              {source ? "Turn the pages of " + name + "'s book" : "For every chapter of a Golden's life"}
            </div>
            <div style={{ display: "flex", width: 90, height: 2, background: "#c4922a", marginTop: 28 }} />
            <div style={{ display: "flex", fontSize: 26, marginTop: 24, color: "#6a4b2a", fontStyle: "italic" }}>
              {source ? "Photographs, milestones and films, kept like an heirloom." : "Every chapter · Every Golden"}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
  image.headers.set("Cache-Control", "private, no-store");
  image.headers.set("X-Robots-Tag", "noindex");
  image.headers.set("Referrer-Policy", "no-referrer");
  return image;
}
