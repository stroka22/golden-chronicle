import * as ReactPDF from "@react-pdf/renderer";
import { palette, sealLines } from "@/lib/digital/palette";
import { sansFont, serifFont } from "@/lib/keepsake/pdf-fonts";

const { View, Text } = ReactPDF;

/** The Golden Chronicle seal, drawn in type so it stays sharp at any print size. */
export function PdfSeal({ size, onDark = false }: { size: number; onDark?: boolean }) {
  const ring = onDark ? palette.goldSoft : palette.gold;
  const text = onDark ? palette.cream : palette.pine;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: Math.max(1, size * 0.03),
        borderColor: ring,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <View
        style={{
          width: size * 0.86,
          height: size * 0.86,
          borderRadius: (size * 0.86) / 2,
          borderWidth: Math.max(0.5, size * 0.008),
          borderColor: ring,
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: size * 0.03,
        }}
      >
        <Text style={{ fontFamily: serifFont, fontSize: size * 0.098, letterSpacing: size * 0.004, color: text, textAlign: "center" }}>
          {sealLines.top.split(" ")[0]}
        </Text>
        <Text style={{ fontFamily: serifFont, fontSize: size * 0.098, letterSpacing: size * 0.004, color: text, textAlign: "center" }}>
          {sealLines.top.split(" ")[1]}
        </Text>
        <View style={{ width: size * 0.3, height: Math.max(0.5, size * 0.008), backgroundColor: ring, marginVertical: size * 0.045 }} />
        {/* Two Text lines, not a newline: react-pdf draws a newline with unembedded Helvetica, which printers reject. */}
        {["EVERY CHAPTER ·", "EVERY GOLDEN"].map((line) => (
          <Text key={line} style={{ fontFamily: sansFont, fontSize: size * 0.052, letterSpacing: size * 0.006, color: onDark ? palette.goldSoft : palette.cranberry, textAlign: "center", lineHeight: 1.3 }}>
            {line}
          </Text>
        ))}
      </View>
    </View>
  );
}
