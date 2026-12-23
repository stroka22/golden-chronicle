/* eslint-disable @next/next/no-img-element -- ImageResponse renders plain img elements. */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { sealDataUrl } from "@/lib/seal";

/** Development only: the edition link preview with the sample dog. */
export async function GET() {
  if (process.env.NODE_ENV === "production") notFound();
  const seal = await sealDataUrl();
  const photo = "data:image/jpeg;base64," + (await readFile(path.join(process.cwd(), "public/sample/keepsake/thumbs/01.jpg"))).toString("base64");
  const name = "Barley";
  const linen =
    "repeating-linear-gradient(0deg, rgba(255,255,255,0.025) 0 2px, transparent 2px 5px), repeating-linear-gradient(90deg, rgba(0,0,0,0.07) 0 2px, transparent 2px 5px)";
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ece3d3" }}>
        <div style={{ display: "flex", width: 1080, height: 540, boxShadow: "0 30px 60px rgba(40,28,16,0.35)" }}>
          <div style={{ display: "flex", width: 470, height: 540, backgroundColor: "#1d3a2b", backgroundImage: linen, padding: 26, position: "relative" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 26, height: 540, display: "flex", background: "linear-gradient(90deg, rgba(0,0,0,0.45), rgba(227,189,107,0.15))" }} />
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", width: "100%", height: "100%", border: "2px solid rgba(227,189,107,0.8)", padding: "22px 20px 20px 34px" }}>
              <img src={seal} alt="" width={84} height={84} />
              <div style={{ display: "flex", fontSize: 16, letterSpacing: 6, color: "#e3bd6b", textTransform: "uppercase" }}>The Digital Edition</div>
              <div style={{ display: "flex", padding: 6, border: "2px solid #d9ae55" }}>
                <img src={photo} alt="" width={210} height={230} style={{ width: 210, height: 230, objectFit: "cover" }} />
              </div>
              <div style={{ display: "flex", fontSize: 64, color: "#e9c97a", lineHeight: 1 }}>{name}</div>
              <div style={{ display: "flex", fontSize: 16, letterSpacing: 5, color: "#e3bd6b", textTransform: "uppercase" }}>Since 2016</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 610, height: 540, background: "#fbf6ec", padding: "0 64px", borderLeft: "10px solid rgba(60,42,24,0.12)" }}>
            <div style={{ display: "flex", fontSize: 18, letterSpacing: 5, color: "#8e2c3f", textTransform: "uppercase" }}>A Golden Chronicle Digital Edition</div>
            <div style={{ display: "flex", fontSize: 58, lineHeight: 1.08, marginTop: 18, color: "#1f3d2e" }}>Turn the pages of {name}&apos;s book</div>
            <div style={{ display: "flex", width: 90, height: 2, background: "#c4922a", marginTop: 28 }} />
            <div style={{ display: "flex", fontSize: 26, marginTop: 24, color: "#6a4b2a", fontStyle: "italic" }}>Photographs, milestones and films, kept like an heirloom.</div>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
