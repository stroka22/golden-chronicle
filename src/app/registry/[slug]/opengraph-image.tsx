import { ImageResponse } from "next/og";
import { formatIsoDate } from "@/lib/dates";
import { loadPublicChronicle } from "@/lib/data";
import { sealDataUrl } from "@/lib/seal";
import { createClient } from "@/lib/supabase/server";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Golden Chronicle";

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const chronicle = supabase ? await loadPublicChronicle(supabase, slug) : null;
  const name = chronicle?.name ?? "Golden Chronicle";
  const line = chronicle
    ? chronicle.status === "in_loving_memory"
      ? "In Loving Memory"
      : "Living"
    : "A heritage registry for Golden Retrievers";
  const dates = chronicle?.birth_date
    ? `${chronicle.date_kind === "adoption" ? "Adopted" : "Born"} ${formatIsoDate(chronicle.birth_date)}`
    : "An edited life story";
  const seal = await sealDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f8f2e7",
          color: "#143047",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <img src={seal} alt="" width={120} height={120} />
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, textTransform: "uppercase", color: "#6a4b2a" }}>
            Golden Chronicle
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, textTransform: "uppercase" }}>{line}</div>
          <div style={{ display: "flex", fontSize: 84, lineHeight: 1.05, marginTop: 16 }}>{name}</div>
          <div style={{ display: "flex", fontSize: 32, marginTop: 20, color: "#6a4b2a" }}>{dates}</div>
        </div>
        <div style={{ display: "flex", width: 160, height: 6, background: "#d9a441" }} />
      </div>
    ),
    { ...size },
  );
}
