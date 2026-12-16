import * as ReactPDF from "@react-pdf/renderer";
import { editionFormats, type EditionFormat, type EditionPage, type PhotoEntry } from "@/lib/digital/edition-plan";
import { palette, sealLines } from "@/lib/digital/palette";
import { PdfSeal } from "@/lib/digital/pdf-seal";
import { formatEditionDate } from "@/lib/digital/stages";

const { Document, Page, Text, View, Image, Link, renderToBuffer } = ReactPDF;
import { filmLength } from "@/lib/digital/films";

export type EditionPhotoSource = { src: string | null; width: number | null; height: number | null };

export type EditionDocumentInput = {
  format: EditionFormat;
  name: string;
  years: string | null;
  memorial: boolean;
  coverPhoto: EditionPhotoSource | null;
  pages: EditionPage[];
  photo: (id: string) => EditionPhotoSource | null;
  sample?: boolean;
};

function Photo({ source, width, height }: { source: EditionPhotoSource | null; width: number; height: number }) {
  if (!source?.src) {
    return <View style={{ width, height, backgroundColor: palette.frame }} />;
  }
  return (
    // eslint-disable-next-line jsx-a11y/alt-text -- react-pdf Image is not an HTML img
    <Image src={source.src} style={{ width, height, objectFit: "cover" }} />
  );
}

function fitHeight(source: EditionPhotoSource | null, width: number, maxHeight: number, minHeight: number) {
  if (!source?.width || !source.height) return maxHeight;
  return Math.max(minHeight, Math.min(maxHeight, (width * source.height) / source.width));
}

export function EditionDocument(input: EditionDocumentInput) {
  const box = editionFormats[input.format];
  const s = box.width / 612; // type scale relative to letter
  const phone = input.format === "phone";
  const k = phone ? 0.92 : 1;
  const margin = phone ? 24 : 54;
  const inner = box.width - margin * 2;
  const pageStyle = { width: box.width, height: box.height, minHeight: box.height, maxHeight: box.height, backgroundColor: palette.cream, color: palette.ink, fontFamily: "Times-Roman" } as const;
  const kicker = { fontFamily: "Helvetica", fontSize: (phone ? 6.5 : 8) , letterSpacing: phone ? 1.6 : 2.4, color: palette.cranberry, textTransform: "uppercase" as const };
  const footer = (number: number) => (
    <Text
      style={{ position: "absolute", bottom: phone ? 14 : 26, left: margin, right: margin, textAlign: "center", fontFamily: "Helvetica", fontSize: phone ? 6 : 7.5, letterSpacing: 1.4, color: palette.gold }}
      fixed
    >
      {input.name.toUpperCase() + "  ·  " + number}
    </Text>
  );
  const caption = (entry: PhotoEntry, size: number) => {
    const date = formatEditionDate(entry.date);
    return (
      <View style={{ marginTop: phone ? 10 : 16 }}>
        {entry.label ? <Text style={{ ...kicker, marginBottom: 4 }}>{entry.label}</Text> : null}
        {date ? <Text style={{ fontFamily: "Helvetica", fontSize: size * 0.62, letterSpacing: 0.8, color: palette.gold, marginBottom: 4 }}>{date}</Text> : null}
        {entry.caption ? <Text style={{ fontFamily: "Times-Italic", fontSize: size, lineHeight: 1.4, color: palette.ink }}>{entry.caption}</Text> : null}
      </View>
    );
  };

  return (
    <Document title={input.name + " · Golden Chronicle Digital Edition"} author="Golden Chronicle" subject="Golden Chronicle Digital Edition" creator="Golden Chronicle">
      {input.pages.map((page, index) => {
        const number = index + 1;
        const key = page.kind + "-" + number;
        if (page.kind === "cover") {
          const photoW = phone ? inner - 24 : 360;
          const photoH = phone ? 300 : 330;
          return (
            <Page key={key} size={[box.width, box.height]} style={{ ...pageStyle, backgroundColor: palette.pine }} wrap={false}>
              <View style={{ position: "absolute", top: phone ? 12 : 22, left: phone ? 12 : 22, right: phone ? 12 : 22, bottom: phone ? 12 : 22, borderWidth: 1.2, borderColor: palette.goldSoft }} />
              <View style={{ position: "absolute", top: phone ? 16 : 28, left: phone ? 16 : 28, right: phone ? 16 : 28, bottom: phone ? 16 : 28, borderWidth: 0.5, borderColor: palette.gold }} />
              <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: margin }}>
                <PdfSeal size={phone ? 70 : 92} onDark />
                <Text style={{ ...kicker, color: palette.goldSoft, marginTop: phone ? 16 : 22 }}>The Digital Edition</Text>
                <View style={{ marginTop: phone ? 14 : 20, borderWidth: 3, borderColor: palette.goldSoft }}>
                  <Photo source={input.coverPhoto} width={photoW} height={photoH} />
                </View>
                <Text style={{ fontFamily: "Times-Roman", fontSize: (phone ? 34 : 46) * k, color: palette.cream, marginTop: phone ? 18 : 26, textAlign: "center" }}>{input.name}</Text>
                {input.years ? (
                  <Text style={{ fontFamily: "Helvetica", fontSize: phone ? 9 : 11, letterSpacing: 2.6, color: palette.goldSoft, marginTop: 8 }}>{input.years}</Text>
                ) : null}
              </View>
              <Text style={{ position: "absolute", bottom: phone ? 26 : 44, left: 0, right: 0, textAlign: "center", fontFamily: "Helvetica", fontSize: phone ? 6 : 7.5, letterSpacing: 2, color: palette.goldSoft }}>
                {sealLines.top + "  ·  " + sealLines.bottom}
              </Text>
              {input.sample ? <Text style={{ position: "absolute", top: phone ? 22 : 40, left: 0, right: 0, textAlign: "center", fontFamily: "Helvetica", fontSize: 7, letterSpacing: 1.6, color: palette.goldSoft }}>SAMPLE · NOT A REGISTERED DOG</Text> : null}
            </Page>
          );
        }
        if (page.kind === "dedication") {
          return (
            <Page key={key} size={[box.width, box.height]} style={pageStyle} wrap={false}>
              <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: margin * 1.4 }}>
                <View style={{ width: 56 * s + 20, height: 1, backgroundColor: palette.gold, marginBottom: 24 }} />
                <Text style={{ fontFamily: "Times-Italic", fontSize: phone ? 15 : 20, lineHeight: 1.5, textAlign: "center", color: palette.pine }}>{page.text}</Text>
                <View style={{ width: 56 * s + 20, height: 1, backgroundColor: palette.gold, marginTop: 24 }} />
              </View>
            </Page>
          );
        }
        if (page.kind === "contents") {
          return (
            <Page key={key} size={[box.width, box.height]} style={pageStyle} wrap={false}>
              <View style={{ paddingHorizontal: margin, paddingTop: phone ? 64 : 120 }}>
                <Text style={kicker}>Contents</Text>
                <Text style={{ fontFamily: "Times-Roman", fontSize: phone ? 26 : 34, color: palette.pine, marginTop: 8, marginBottom: phone ? 18 : 30 }}>{input.name}</Text>
                {page.items.map((item, itemIndex) => (
                  <View key={item.title + itemIndex} style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "flex-end", borderBottomWidth: 0.5, borderBottomColor: palette.goldSoft, paddingVertical: phone ? 8 : 11 }}>
                    <Text style={{ fontFamily: "Times-Roman", fontSize: phone ? 13 : 16, color: palette.ink }}>
                      {String(itemIndex + 1) + ".  " + item.title}
                    </Text>
                    <Text style={{ fontFamily: "Helvetica", fontSize: phone ? 8 : 10, color: palette.gold }}>{String(item.page)}</Text>
                  </View>
                ))}
              </View>
              {footer(number)}
            </Page>
          );
        }
        if (page.kind === "chapter") {
          return (
            <Page key={key} size={[box.width, box.height]} style={pageStyle} wrap={false}>
              <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: margin }}>
                <Text style={kicker}>{"Chapter " + page.number}</Text>
                <View style={{ width: 64, height: 1, backgroundColor: palette.gold, marginVertical: phone ? 14 : 20 }} />
                <Text style={{ fontFamily: "Times-Roman", fontSize: phone ? 30 : 42, color: palette.pine, textAlign: "center" }}>{page.title}</Text>
                <Text style={{ fontFamily: "Times-Italic", fontSize: phone ? 13 : 16, color: palette.ink, marginTop: 12, textAlign: "center" }}>{page.line}</Text>
                {page.range ? (
                  <Text style={{ fontFamily: "Helvetica", fontSize: phone ? 7 : 8.5, letterSpacing: 1.2, color: palette.gold, marginTop: 14, textAlign: "center" }}>{page.range}</Text>
                ) : null}
                {page.moments.length > 0 ? (
                  <View style={{ marginTop: phone ? 28 : 44, width: "100%", maxWidth: phone ? 300 : 400, borderTopWidth: 0.5, borderTopColor: palette.goldSoft, paddingTop: phone ? 14 : 22 }}>
                    {page.moments.map((entry) => (
                      <View key={entry.id} style={{ flexDirection: "row", marginBottom: phone ? 12 : 16 }}>
                        <View style={{ width: phone ? 6 : 7, height: phone ? 6 : 7, borderRadius: 4, backgroundColor: palette.cranberry, marginTop: phone ? 4 : 5, marginRight: phone ? 10 : 14 }} />
                        <View style={{ flex: 1 }}>
                          <Text style={{ fontFamily: "Helvetica", fontSize: phone ? 6.5 : 8, letterSpacing: 0.8, color: palette.gold }}>{formatEditionDate(entry.date) ?? ""}</Text>
                          <Text style={{ fontFamily: "Times-Roman", fontSize: phone ? 13 : 16, color: palette.pine, marginTop: 2 }}>{entry.title}</Text>
                          {entry.body ? <Text style={{ fontFamily: "Times-Roman", fontSize: phone ? 10 : 12, lineHeight: 1.4, color: palette.ink, marginTop: 2 }}>{entry.body}</Text> : null}
                        </View>
                      </View>
                    ))}
                  </View>
                ) : null}
              </View>
              {footer(number)}
            </Page>
          );
        }
        if (page.kind === "feature") {
          const source = input.photo(page.entry.photoId);
          const maxH = box.height - (phone ? 210 : 300);
          const height = fitHeight(source, inner, maxH, maxH * 0.55);
          return (
            <Page key={key} size={[box.width, box.height]} style={pageStyle} wrap={false}>
              <View style={{ paddingHorizontal: margin, paddingTop: phone ? 40 : 64 }}>
                <View style={{ borderWidth: phone ? 2 : 3, borderColor: palette.paper, backgroundColor: palette.paper }}>
                  <Photo source={source} width={inner - (phone ? 4 : 6)} height={height} />
                </View>
                {caption(page.entry, phone ? 12 : 15)}
              </View>
              {footer(number)}
            </Page>
          );
        }
        if (page.kind === "pair") {
          const each = (box.height - 64 - 110) / 2 - 46;
          return (
            <Page key={key} size={[box.width, box.height]} style={pageStyle} wrap={false}>
              <View style={{ paddingHorizontal: margin, paddingTop: 52, gap: 18 }}>
                {page.entries.map((entry) => (
                  <View key={entry.id}>
                    <Photo source={input.photo(entry.photoId)} width={inner} height={each} />
                    {formatEditionDate(entry.date) ? (
                      <Text style={{ fontFamily: "Helvetica", fontSize: 8.5, letterSpacing: 0.8, color: palette.gold, marginTop: 8 }}>{formatEditionDate(entry.date)}</Text>
                    ) : null}
                  </View>
                ))}
              </View>
              {footer(number)}
            </Page>
          );
        }
        if (page.kind === "moments") {
          return (
            <Page key={key} size={[box.width, box.height]} style={pageStyle} wrap={false}>
              <View style={{ paddingHorizontal: margin, paddingTop: phone ? 48 : 90 }}>
                <Text style={kicker}>{page.chapter + " · Moments"}</Text>
                <View style={{ width: 48, height: 1, backgroundColor: palette.gold, marginTop: 12, marginBottom: phone ? 16 : 26 }} />
                {page.entries.map((entry) => (
                  <View key={entry.id} style={{ flexDirection: "row", marginBottom: phone ? 16 : 24 }}>
                    <View style={{ width: phone ? 8 : 10, alignItems: "center", marginRight: phone ? 12 : 18 }}>
                      <View style={{ width: phone ? 7 : 9, height: phone ? 7 : 9, borderRadius: 5, backgroundColor: palette.cranberry, marginTop: 3 }} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontFamily: "Helvetica", fontSize: phone ? 7.5 : 9, letterSpacing: 0.8, color: palette.gold }}>{formatEditionDate(entry.date) ?? ""}</Text>
                      <Text style={{ fontFamily: "Times-Roman", fontSize: phone ? 15 : 19, color: palette.pine, marginTop: 3 }}>{entry.title}</Text>
                      {entry.body ? <Text style={{ fontFamily: "Times-Roman", fontSize: phone ? 11 : 13, lineHeight: 1.45, color: palette.ink, marginTop: 4 }}>{entry.body}</Text> : null}
                    </View>
                  </View>
                ))}
              </View>
              {footer(number)}
            </Page>
          );
        }
        if (page.kind === "films") {
          return (
            <Page key={key} size={[box.width, box.height]} style={pageStyle} wrap={false}>
              <View style={{ paddingHorizontal: margin, paddingTop: phone ? 30 : 60 }}>
                <Text style={kicker}>Films</Text>
                <Text style={{ fontFamily: "Times-Roman", fontSize: phone ? 24 : 32, color: palette.pine, marginTop: 6 }}>{input.name} in motion</Text>
                <View style={{ width: 48, height: 1.5, backgroundColor: palette.gold, marginTop: 10, marginBottom: 16 }} />
                {page.films.map((film) => {
                  const length = filmLength(film.durationSeconds);
                  return (
                    <View key={film.id} style={{ flexDirection: "row", justifyContent: "space-between", borderBottomWidth: 0.5, borderBottomColor: palette.gold, paddingVertical: phone ? 6 : 8 }}>
                      <Text style={{ fontFamily: "Times-Roman", fontSize: phone ? 12 : 14, color: palette.ink, flex: 1 }}>{film.title}</Text>
                      <Text style={{ fontFamily: "Helvetica", fontSize: phone ? 7.5 : 9, color: palette.gold, marginLeft: 10 }}>
                        {[formatEditionDate(film.date), length].filter(Boolean).join("  ·  ")}
                      </Text>
                    </View>
                  );
                })}
                <Text style={{ fontFamily: "Times-Italic", fontSize: phone ? 11 : 13, color: palette.ink, marginTop: 18 }}>
                  {page.watchUrl
                    ? "Films play on the private web page of this edition:"
                    : "Films play on the private web page of this edition, opened from the link in your Chronicle."}
                </Text>
                {page.watchUrl ? (
                  <Link src={page.watchUrl} style={{ fontFamily: "Helvetica", fontSize: phone ? 8 : 10, color: palette.cranberry, marginTop: 6 }}>
                    {page.watchUrl}
                  </Link>
                ) : null}
              </View>
              {footer(number)}
            </Page>
          );
        }
        return (
          <Page key={key} size={[box.width, box.height]} style={{ ...pageStyle, backgroundColor: palette.pine }} wrap={false}>
            <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: margin }}>
              <PdfSeal size={phone ? 84 : 120} onDark />
              <Text style={{ fontFamily: "Times-Italic", fontSize: phone ? 17 : 22, color: palette.cream, marginTop: phone ? 22 : 32, textAlign: "center" }}>
                {"And the story goes on."}
              </Text>
              <Text style={{ fontFamily: "Helvetica", fontSize: phone ? 6.5 : 8, letterSpacing: 1.8, color: palette.goldSoft, marginTop: 18, textAlign: "center" }}>
                MADE WITH GOLDEN CHRONICLE · GOLDENCHRONICLE.COM
              </Text>
            </View>
          </Page>
        );
      })}
    </Document>
  );
}

export function renderEditionPdf(input: EditionDocumentInput) {
  return renderToBuffer(<EditionDocument {...input} />);
}
