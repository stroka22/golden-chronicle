import * as ReactPDF from "@react-pdf/renderer";
import { milestoneLabel } from "@/lib/keepsake/milestones";
import type { KeepsakeLayout, TrimSize } from "@/lib/keepsake/types";

const { Document, Page, Text, View, Image, StyleSheet } = ReactPDF;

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
  | { kind: "title"; title: string; years: string | null; dedication: string | null }
  | { kind: "chapter"; kicker: string; title: string; line: string }
  | { kind: "closing"; title: string; line: string; note: string }
  | { kind: "photos"; layout: KeepsakeLayout; photos: PdfPhoto[] };

function fixedPage(box: { width: number; height: number }) {
  return [styles.page, { width: box.width, height: box.height, minHeight: box.height, maxHeight: box.height }];
}

const styles = StyleSheet.create({
  page: {
    backgroundColor: cream,
    fontFamily: "Times-Roman",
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
    fontFamily: "Times-Roman",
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
    fontFamily: "Times-Roman",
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
    fontFamily: "Times-Italic",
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
    fontFamily: "Times-Italic",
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

export function KeepsakeDocument({ trim, sheets }: { trim: TrimSize; sheets: PdfSheet[] }) {
  const box = trimBoxes[trim];
  return (
    <Document
      title="Golden Chronicle keepsake"
      author="Golden Chronicle"
      subject="Free digital keepsake"
      creator="Golden Chronicle"
    >
      {sheets.map((sheet, index) => {
        const number = index + 1;
        if (sheet.kind === "title") {
          return (
            <Page key={`title-${number}`} size={[box.width, box.height]} style={fixedPage(box)} wrap={false}>
              <View style={styles.titleWrap}>
                <Text style={styles.kicker}>Golden Chronicle</Text>
                <View style={styles.rule} />
                <Text style={styles.title}>{sheet.title}</Text>
                {sheet.years ? <Text style={styles.years}>{sheet.years}</Text> : null}
                {sheet.dedication ? <Text style={styles.dedication}>{sheet.dedication}</Text> : null}
              </View>
              <Text style={styles.colophon}>A free digital keepsake</Text>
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
    </Document>
  );
}
