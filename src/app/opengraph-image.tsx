import { ImageResponse } from "next/og";
import { sealDataUrl } from "@/lib/seal";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Golden Chronicle seal";

export default async function OpenGraphImage() {
  const seal = await sealDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 64,
          background: "#f8f2e7",
          color: "#143047",
        }}
      >
        <img src={seal} alt="" width={340} height={340} />
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 560 }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#6a4b2a" }}>
            Everything Golden Retriever
          </div>
          <div style={{ display: "flex", fontSize: 76, lineHeight: 1.05, marginTop: 16 }}>Golden Chronicle</div>
          <div style={{ display: "flex", width: 160, height: 6, background: "#d9a441", marginTop: 28 }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
