import * as ReactPDF from "@react-pdf/renderer";
import { palette, sealLines } from "@/lib/digital/palette";
import { PdfSeal } from "@/lib/digital/pdf-seal";
import { formatEditionDate } from "@/lib/digital/stages";

const { Document, Page, Text, View, Image, renderToBuffer } = ReactPDF;

export const posterSizes = {
  letter: { label: "8.5 × 11 in", width: 612, height: 792 },
  tabloid: { label: "11 × 17 in", width: 792, height: 1224 },
  large: { label: "18 × 24 in", width: 1296, height: 1728 },
} as const;

export type PosterSize = keyof typeof posterSizes;

export function isPosterSize(value: string | null | undefined): value is PosterSize {
  return value === "letter" || value === "tabloid" || value === "large";
}

export type PosterTile = { src: string | null; label: string | null; date: string | null; caption: string | null };

export function PosterDocument(input: {
  size: PosterSize;
  name: string;
  years: string | null;
  memorial: boolean;
  hero: { src: string | null } | null;
  tiles: PosterTile[];
  sample?: boolean;
}) {
  const box = posterSizes[input.size];
  const s = box.width / 612;
  const margin = 32 * s;
  const inner = box.width - margin * 2;
  const columns = 4;
  const gap = 10 * s;
  const tileW = Math.floor(((inner - gap * (columns - 1)) / columns) * 100) / 100;
  const tileH = tileW * 0.78;
  const rows: PosterTile[][] = [];
  for (let index = 0; index < input.tiles.length; index += columns) rows.push(input.tiles.slice(index, index + columns));
  const headerH = 124 * s;
  const footerH = 46 * s;
  const labelH = 30 * s;
  const tileBlock = rows.length > 0 ? 16 * s + rows.length * (tileH + labelH) + (rows.length - 1) * gap : 0;
  const heroH = Math.max(160 * s, box.height - headerH - margin * 0.75 - tileBlock - footerH - margin * 0.6 - 6 * s);
  return (
    <Document title={input.name + " · Milestone poster"} author="Golden Chronicle" creator="Golden Chronicle">
      <Page size={[box.width, box.height]} style={{ width: box.width, height: box.height, minHeight: box.height, maxHeight: box.height, backgroundColor: palette.cream, fontFamily: "Times-Roman" }} wrap={false}>
        <View style={{ height: headerH, backgroundColor: palette.pine, flexDirection: "row", alignItems: "center", paddingHorizontal: margin }}>
          <PdfSeal size={84 * s} onDark />
          <View style={{ marginLeft: 20 * s, flex: 1 }}>
            <Text style={{ fontFamily: "Helvetica", fontSize: 7.5 * s, letterSpacing: 2.4 * s, color: palette.goldSoft }}>
              {input.memorial ? "IN LOVING MEMORY" : "A GOLDEN CHRONICLE"}
            </Text>
            <Text style={{ fontFamily: "Times-Roman", fontSize: 40 * s, color: palette.cream, marginTop: 4 * s }}>{input.name}</Text>
            {input.years ? <Text style={{ fontFamily: "Helvetica", fontSize: 9 * s, letterSpacing: 2 * s, color: palette.goldSoft, marginTop: 4 * s }}>{input.years}</Text> : null}
          </View>
        </View>
        <View style={{ paddingHorizontal: margin, paddingTop: margin * 0.75 }}>
          <View style={{ borderWidth: 3 * s, borderColor: palette.gold }}>
            {input.hero?.src ? (
              // eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image is not an HTML img
              <Image src={input.hero.src} style={{ width: inner - 6 * s, height: heroH, objectFit: "cover", objectPosition: "50% 35%" }} />
            ) : (
              <View style={{ width: inner - 6 * s, height: heroH, backgroundColor: palette.frame }} />
            )}
          </View>
          {rows.map((row, rowIndex) => (
            <View key={rowIndex} style={{ flexDirection: "row", marginTop: rowIndex === 0 ? 16 * s : gap }}>
              {row.map((tile, index) => (
                <View key={index} style={{ width: tileW, height: tileH + labelH, marginRight: index < columns - 1 ? gap : 0 }}>
                  {tile.src ? (
                    // eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image is not an HTML img
                    <Image src={tile.src} style={{ width: tileW, height: tileH, objectFit: "cover", objectPosition: "50% 35%" }} />
                  ) : (
                    <View style={{ width: tileW, height: tileH, backgroundColor: palette.frame }} />
                  )}
                  <Text style={{ fontFamily: "Helvetica", fontSize: 6.5 * s, letterSpacing: 1.2 * s, color: palette.cranberry, marginTop: 5 * s }}>
                    {(tile.label ?? "").toUpperCase() || " "}
                  </Text>
                  <Text style={{ fontFamily: "Times-Roman", fontSize: 8 * s, color: palette.ink, marginTop: 2 * s }}>{formatEditionDate(tile.date) ?? ""}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>
        <View style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: footerH, alignItems: "center", justifyContent: "center", borderTopWidth: 1 * s, borderTopColor: palette.goldSoft, marginHorizontal: margin }}>
          <Text style={{ fontFamily: "Helvetica", fontSize: 7 * s, letterSpacing: 2.2 * s, color: palette.pine }}>
            {sealLines.top + "  ·  " + sealLines.bottom + (input.sample ? "  ·  SAMPLE" : "")}
          </Text>
        </View>
      </Page>
    </Document>
  );
}

export function renderPosterPdf(input: Parameters<typeof PosterDocument>[0]) {
  return renderToBuffer(<PosterDocument {...input} />);
}
