import path from "node:path";
import * as ReactPDF from "@react-pdf/renderer";
import { PdfSeal } from "@/lib/digital/pdf-seal";
import { KeepsakeDocument, type PdfSheet } from "@/lib/keepsake/pdf-document";
import { blankPagesNeeded, coverLayout, interiorPageSize, printPageCount, type RpiBookSpec } from "@/lib/hardcover/rpi-spec";
import { italicFont, sansFont, serifFont } from "@/lib/keepsake/pdf-fonts";

const { Document, Page, Text, View, Image, Font, renderToBuffer } = ReactPDF;

let serif = serifFont;
try {
  Font.register({ family: "Fraunces", src: path.join(process.cwd(), "src/assets/fonts/Fraunces-SemiBold.ttf") });
  serif = "Fraunces";
} catch {
  serif = serifFont;
}

const cream = "#F8F2E7";
const pine = "#1F3D2E";
const gold = "#C4922A";
const goldSoft = "#D9AE55";
const cranberry = "#8E2C3F";
const brown = "#6A4B2A";

export type CoverInput = {
  title: string;
  years: string | null;
  dedication: string | null;
  /** Main photograph as a data URI, or null for the seal-only cover. */
  coverSrc: string | null;
};

/**
 * The printed interior: the same pages as the free PDF, at the printer's trim plus bleed, padded with
 * blank pages to the printer's minimum and an even count. The title page is page 1 (a right-hand page).
 */
export async function renderPrintInterior(sheets: PdfSheet[], spec: RpiBookSpec) {
  const box = interiorPageSize(spec);
  const blankPages = blankPagesNeeded(sheets.length, spec);
  const buffer = await renderToBuffer(
    <KeepsakeDocument trim="square_8" sheets={sheets} box={box} blankPages={blankPages} subject="Hardbound keepsake interior" />,
  );
  return { buffer, pageCount: printPageCount(sheets.length, spec) };
}

/** One wraparound cover page: back board, spine and front board, with wrap bleed all round. */
export function PrintCover({ cover, spec, printPages }: { cover: CoverInput; spec: RpiBookSpec; printPages: number }) {
  const layout = coverLayout(printPages, spec);
  const s = spec.board / 594;
  // Frames and content stay clear of the safe zone and of the 36 pt hinge next to the spine.
  const frameInset = Math.max(spec.hinge, spec.coverSafe) + 10 * s;
  const nameSize = (cover.title.length > 18 ? 34 : cover.title.length > 10 ? 42 : 50) * s;
  const photoW = spec.board * 0.54;
  const photoH = spec.board * 0.4;
  const front = layout.front;
  const back = layout.back;
  const spineText = Math.min(9, Math.max(0, layout.spine - spec.spineSafety * 2 - 4));
  return (
    <Document title={cover.title + " cover"} author="Golden Chronicle" subject="Hardbound keepsake cover" creator="Golden Chronicle">
      <Page size={[layout.width, layout.height]} style={{ backgroundColor: cream, width: layout.width, height: layout.height, minHeight: layout.height, maxHeight: layout.height }} wrap={false}>
        {/* Spine band: pine, running into the top and bottom wrap. */}
        <View style={{ position: "absolute", left: layout.spineBox.x, top: 0, width: layout.spine, height: layout.height, backgroundColor: pine }} />

        {/* Front board */}
        <View style={{ position: "absolute", left: front.x + frameInset, top: front.y + frameInset, width: front.size - frameInset * 2, height: front.size - frameInset * 2, borderWidth: 1.2 * s, borderColor: gold }} />
        <View style={{ position: "absolute", left: front.x + frameInset + 7 * s, top: front.y + frameInset + 7 * s, width: front.size - (frameInset + 7 * s) * 2, height: front.size - (frameInset + 7 * s) * 2, borderWidth: 0.5 * s, borderColor: goldSoft }} />
        <View style={{ position: "absolute", left: front.x, top: front.y + frameInset + 24 * s, width: front.size, alignItems: "center" }}>
          {cover.coverSrc ? <PdfSeal size={64 * s} /> : <View style={{ width: 64 * s, height: 64 * s }} />}
          <Text style={{ fontFamily: sansFont, fontSize: 9 * s, letterSpacing: 3.2 * s, color: cranberry, marginTop: 12 * s }}>A GOLDEN&apos;S CHRONICLE</Text>
          <View style={{ marginTop: 16 * s, width: photoW, height: photoH, borderWidth: cover.coverSrc ? 3 * s : 0, borderColor: gold, padding: cover.coverSrc ? 3 * s : 0, alignItems: "center", justifyContent: "center" }}>
            {cover.coverSrc ? (
              // eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image is not an HTML img
              <Image src={cover.coverSrc} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            ) : (
              <PdfSeal size={Math.min(photoW, photoH) * 0.8} />
            )}
          </View>
          <Text style={{ fontFamily: serif, fontSize: nameSize, color: pine, marginTop: 18 * s, textAlign: "center", maxWidth: front.size - frameInset * 2 - 24 * s }}>{cover.title}</Text>
          {cover.years ? <Text style={{ fontFamily: sansFont, fontSize: 10 * s, letterSpacing: 2.6 * s, color: brown, marginTop: 8 * s }}>{cover.years.toUpperCase()}</Text> : null}
        </View>

        {/* Spine lettering, reading top to bottom, kept inside the spine safety margin. */}
        {spineText >= 5 ? (
          <View
            style={{
              position: "absolute",
              left: layout.spineBox.x + layout.spine / 2 - (spec.board - 80 * s) / 2,
              top: layout.spineBox.y + spec.board / 2 - spineText,
              width: spec.board - 80 * s,
              height: spineText * 2,
              alignItems: "center",
              justifyContent: "center",
              transform: "rotate(90deg)",
            }}
          >
            <Text style={{ fontFamily: sansFont, fontSize: spineText, letterSpacing: 1.5, color: cream }}>
              {cover.title.toUpperCase()}  ·  GOLDEN CHRONICLE
            </Text>
          </View>
        ) : null}

        {/* Back board */}
        <View style={{ position: "absolute", left: back.x + frameInset, top: back.y + frameInset, width: back.size - frameInset * 2, height: back.size - frameInset * 2, borderWidth: 1.2 * s, borderColor: gold }} />
        <View style={{ position: "absolute", left: back.x, top: back.y + back.size * 0.3, width: back.size, alignItems: "center" }}>
          <PdfSeal size={96 * s} />
          <Text style={{ fontFamily: italicFont, fontSize: 14 * s, color: brown, marginTop: 20 * s, textAlign: "center" }}>For every chapter of a Golden&apos;s life</Text>
          {cover.dedication ? (
            <Text style={{ fontFamily: italicFont, fontSize: 11 * s, lineHeight: 1.45, color: brown, marginTop: 14 * s, textAlign: "center", maxWidth: back.size * 0.6 }}>{cover.dedication}</Text>
          ) : null}
        </View>
        <Text style={{ position: "absolute", left: back.x, top: back.y + back.size - frameInset - 30 * s, width: back.size, textAlign: "center", fontFamily: sansFont, fontSize: 8 * s, letterSpacing: 2.4 * s, color: "#8A6A2A" }}>
          GOLDENCHRONICLE.COM
        </Text>
      </Page>
    </Document>
  );
}

export async function renderPrintCover(cover: CoverInput, spec: RpiBookSpec, printPages: number) {
  return renderToBuffer(<PrintCover cover={cover} spec={spec} printPages={printPages} />);
}
