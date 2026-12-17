import path from "node:path";
import * as ReactPDF from "@react-pdf/renderer";
import { PdfSeal } from "@/lib/digital/pdf-seal";
import { milestoneLabel } from "@/lib/keepsake/milestones";
import type { KeepsakeLayout, TrimSize } from "@/lib/keepsake/types";
import { italicFont, sansFont, serifFont } from "@/lib/keepsake/pdf-fonts";

const { Document, Page, Text, View, Image, StyleSheet, Font } = ReactPDF;

// Fraunces, the site's serif, for the cover name. Falls back to Times if the file cannot be read.
let coverSerif = serifFont;
try {
  Font.register({ family: "Fraunces", src: path.join(process.cwd(), "src/assets/fonts/Fraunces-SemiBold.ttf") });
  Font.registerHyphenationCallback((word) => [word]);
  coverSerif = "Fraunces";
} catch {
  coverSerif = serifFont;
}

const cream = "#F8F2E7";
const navy = "#143047";
const gold = "#C4922A";
const ink = "#3B2A1A";
const inset = 40;

export const trimBoxes: Record<TrimSize, { width: number; height: number }> = {
  square_8: { width: 594, height: 594 },
  letter: { width: 630, height: 810 },
};

export type PdfPhoto = {
  src: string | null;
  caption: string | null;
  milestone: string | null;
};

export type PdfSheet =
  | { kind: "title"; title: string; years: string | null; dedication: string | null; coverSrc?: string | null }
  | { kind: "chapter"; kicker: string; title: string; line: string }
  | { kind: "closing"; title: string; line: string; note: string }
  | { kind: "photos"; layout: KeepsakeLayout; photos: PdfPhoto[] };

function fixedPage(box: { width: number; height: number }) {
  return [styles.page, { width: box.width, height: box.height, minHeight: box.height, maxHeight: box.height }];
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: cream,
    fontFamily: serifFont,
    color: ink,
  },
  titleWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 64,
    paddingVertical: 72,
  },
  kicker: {
    fontFamily: serifFont,
    fontSize: 9,
    letterSpacing: 3.2,
    color: gold,
    textTransform: "uppercase",
    marginBottom: 18,
  },
  rule: {
    width: 72,
    height: 1,
    backgroundColor: gold,
    marginBottom: 22,
  },
  title: {
    fontFamily: serifFont,
    fontSize: 36,
    textAlign: "center",
    color: navy,
    lineHeight: 1.15,
  },
  years: {
    marginTop: 14,
    fontSize: 13,
    letterSpacing: 1.4,
    color: ink,
    textAlign: "center",
  },
  dedication: {
    marginTop: 28,
    fontFamily: italicFont,
    fontSize: 13,
    lineHeight: 1.45,
    textAlign: "center",
    color: ink,
    maxWidth: 360,
  },
  colophon: {
    position: "absolute",
    bottom: 36,
    left: 48,
    right: 48,
    fontSize: 8,
    letterSpacing: 1.1,
    textAlign: "center",
    color: gold,
    textTransform: "uppercase",
  },
  fullImage: {
    position: "absolute",
    top: 0,
    left: 0,
    objectFit: "cover",
  },
  scrim: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 28,
    paddingBottom: 36,
    paddingHorizontal: 36,
    backgroundColor: "rgba(20, 48, 71, 0.5)",
  },
  scrimKicker: {
    fontSize: 8,
    letterSpacing: 2.4,
    color: "#F0C977",
    textTransform: "uppercase",
    marginBottom: 6,
  },
  scrimCaption: {
    fontFamily: italicFont,
    fontSize: 13,
    color: cream,
    lineHeight: 1.35,
  },
  framed: {
    flex: 1,
    padding: inset,
  },
  pair: {
    flex: 1,
    flexDirection: "row",
    gap: 14,
  },
  frame: {
    flex: 1,
    backgroundColor: "#EFE4D2",
    overflow: "hidden",
  },
  captionBlock: {
    marginTop: 16,
  },
  pageNumber: {
    position: "absolute",
    bottom: 22,
    left: 0,
    right: 0,
    textAlign: "center",
    fontSize: 8,
    letterSpacing: 1.2,
    color: gold,
  },
  missing: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EFE4D2",
  },
  missingText: {
    fontSize: 10,
    color: navy,
  },
});

function PhotoFill({
  photo,
  width,
  height,
}: {
  photo: PdfPhoto | undefined;
  width: number | string;
  height: number | string;
}) {
  if (!photo?.src) {
    return (
      <View style={[styles.missing, { width, height }]}>
        <Text style={styles.missingText}>Photograph</Text>
      </View>
    );
  }
  return (
    // eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image is not an HTML img
    <Image src={photo.src} style={{ width, height, objectFit: "cover" }} />
  );
}

function Caption({ photo }: { photo: PdfPhoto | undefined }) {
  if (!photo) return null;
  const label = milestoneLabel(photo.milestone);
  if (!label && !photo.caption) return null;
  return (
    <View style={styles.captionBlock}>
      {label ? <Text style={styles.kicker}>{label}</Text> : null}
      {photo.caption ? <Text style={styles.dedication}>{photo.caption}</Text> : null}
    </View>
  );
}

export function KeepsakeDocument({
  trim,
  sheets,
  box: pageBox,
  blankPages = 0,
  subject = "Free digital keepsake",
}: {
  trim: TrimSize;
  sheets: PdfSheet[];
  /** Page size override in points. The printed book passes its trim plus bleed (rpi-spec.ts). */
  box?: { width: number; height: number };
  /** Blank cream pages added at the end, so a printed interior reaches the printer's minimum and an even count. */
  blankPages?: number;
  subject?: string;
}) {
  const box = pageBox ?? trimBoxes[trim];
  return (
    <Document title="Golden Chronicle keepsake" author="Golden Chronicle" subject={subject} creator="Golden Chronicle">
      {sheets.map((sheet, index) => {
        const number = index + 1;
        if (sheet.kind === "title") {
          const letter = trim === "letter";
          const nameSize = sheet.title.length > 18 ? 34 : sheet.title.length > 10 ? 42 : 50;
          const photoW = box.width * (letter ? 0.66 : 0.56);
          const photoH = box.height * (letter ? 0.46 : 0.42);
          return (
            <Page key={"title-" + number} size={[box.width, box.height]} style={[...fixedPage(box), { backgroundColor: "#F8F2E7" }]} wrap={false}>
              <View style={{ position: "absolute", top: 20, left: 20, right: 20, bottom: 20, borderWidth: 1.2, borderColor: "#C4922A" }} />
              <View style={{ position: "absolute", top: 27, left: 27, right: 27, bottom: 27, borderWidth: 0.5, borderColor: "#D9AE55" }} />
              <View style={{ flex: 1, alignItems: "center", paddingTop: letter ? 58 : 44, paddingBottom: 62, paddingHorizontal: 56 }}>
                {sheet.coverSrc ? (
                  <PdfSeal size={letter ? 84 : 74} />
                ) : (
                  // No photograph: the large seal stands in for it, so the small seal is not repeated.
                  <View style={{ width: letter ? 84 : 74, height: letter ? 84 : 74 }} />
                )}
                <Text style={{ fontFamily: sansFont, fontSize: 9, letterSpacing: 3.2, color: "#8E2C3F", marginTop: 16 }}>A GOLDEN&apos;S CHRONICLE</Text>
                <View
                  style={{
                    marginTop: letter ? 26 : 20,
                    width: photoW,
                    height: photoH,
                    borderWidth: sheet.coverSrc ? 3 : 0,
                    borderColor: "#C4922A",
                    padding: sheet.coverSrc ? 3 : 0,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {sheet.coverSrc ? (
                    // eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image is not an HTML img
                    <Image src={sheet.coverSrc} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  ) : (
                    <PdfSeal size={Math.min(photoW, photoH) * 0.8} />
                  )}
                </View>
                <Text style={{ fontFamily: coverSerif, fontSize: nameSize, color: "#1F3D2E", marginTop: letter ? 28 : 22, textAlign: "center" }}>{sheet.title}</Text>
                {sheet.years ? (
                  <Text style={{ fontFamily: sansFont, fontSize: 10, letterSpacing: 2.6, color: "#6A4B2A", marginTop: 10 }}>{sheet.years.toUpperCase()}</Text>
                ) : null}
                {sheet.dedication ? (
                  <Text style={{ fontFamily: italicFont, fontSize: 12, lineHeight: 1.45, color: "#6A4B2A", marginTop: 12, textAlign: "center", maxWidth: 380 }}>
                    {sheet.dedication}
                  </Text>
                ) : null}
              </View>
              <Text style={{ position: "absolute", bottom: 36, left: 48, right: 48, textAlign: "center", fontFamily: sansFont, fontSize: 7.5, letterSpacing: 2.4, color: "#8A6A2A" }}>
                GOLDEN CHRONICLE
              </Text>
            </Page>
          );
        }
        if (sheet.kind === "chapter") {
          return (
            <Page key={`chapter-${number}`} size={[box.width, box.height]} style={fixedPage(box)} wrap={false}>
              <View style={styles.titleWrap}>
                <Text style={styles.kicker}>{sheet.kicker}</Text>
                <View style={styles.rule} />
                <Text style={styles.title}>{sheet.title}</Text>
                <Text style={styles.dedication}>{sheet.line}</Text>
              </View>
              <Text style={styles.pageNumber}>{String(number)}</Text>
            </Page>
          );
        }
        if (sheet.kind === "closing") {
          return (
            <Page key={`closing-${number}`} size={[box.width, box.height]} style={fixedPage(box)} wrap={false}>
              <View style={styles.titleWrap}>
                <View style={styles.rule} />
                <Text style={styles.title}>{sheet.title}</Text>
                <Text style={styles.dedication}>{sheet.line}</Text>
                <Text style={styles.years}>{sheet.note}</Text>
              </View>
            </Page>
          );
        }
        if (sheet.layout === "full_bleed") {
          const photo = sheet.photos[0];
          const label = milestoneLabel(photo?.milestone);
          return (
            <Page key={`bleed-${number}`} size={[box.width, box.height]} style={fixedPage(box)} wrap={false}>
              <PhotoFill photo={photo} width={box.width} height={box.height} />
              {label || photo?.caption ? (
                <View style={styles.scrim}>
                  {label ? <Text style={styles.scrimKicker}>{label}</Text> : null}
                  {photo?.caption ? <Text style={styles.scrimCaption}>{photo.caption}</Text> : null}
                </View>
              ) : null}
            </Page>
          );
        }
        if (sheet.layout === "two_up") {
          const frame = (box.width - inset * 2 - 14) / 2;
          const frameHeight = box.height - inset * 2;
          return (
            <Page key={`pair-${number}`} size={[box.width, box.height]} style={fixedPage(box)} wrap={false}>
              <View style={styles.framed}>
                <View style={styles.pair}>
                  <View style={[styles.frame, { width: frame, height: frameHeight }]}>
                    <PhotoFill photo={sheet.photos[0]} width={frame} height={frameHeight} />
                  </View>
                  <View style={[styles.frame, { width: frame, height: frameHeight }]}>
                    <PhotoFill photo={sheet.photos[1]} width={frame} height={frameHeight} />
                  </View>
                </View>
              </View>
              <Text style={styles.pageNumber}>{String(number)}</Text>
            </Page>
          );
        }
        const photo = sheet.photos[0];
        const imageHeight = Math.round((box.height - inset * 2) * 0.68);
        const imageWidth = box.width - inset * 2;
        return (
          <Page key={`line-${number}`} size={[box.width, box.height]} style={fixedPage(box)} wrap={false}>
            <View style={styles.framed}>
              <View style={[styles.frame, { width: imageWidth, height: imageHeight }]}>
                <PhotoFill photo={photo} width={imageWidth} height={imageHeight} />
              </View>
              <Caption photo={photo} />
            </View>
            <Text style={styles.pageNumber}>{String(number)}</Text>
          </Page>
        );
      })}
      {Array.from({ length: blankPages }, (_, index) => (
        <Page key={"blank-" + index} size={[box.width, box.height]} style={fixedPage(box)} wrap={false} />
      ))}
    </Document>
  );
}
