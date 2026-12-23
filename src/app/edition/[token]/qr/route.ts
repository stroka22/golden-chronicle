import QRCode from "qrcode";
import { chronicleIdForEditionToken } from "@/lib/digital/access";
import { editionUrl, isEditionToken } from "@/lib/digital/edition-link";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** QR code PNG for a private edition link, generated on our server (no third-party QR service). */
export async function GET(request: Request, context: { params: Promise<{ token: string }> }) {
  const { token } = await context.params;
  if (!isEditionToken(token) || !(await chronicleIdForEditionToken(token))) return new Response("Not found.", { status: 404 });
  const download = new URL(request.url).searchParams.get("download") === "1";
  const png = await QRCode.toBuffer(editionUrl(token), {
    type: "png",
    width: 1024,
    margin: 2,
    errorCorrectionLevel: "M",
    color: { dark: "#1F3D2E", light: "#F8F2E7" },
  });
  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
      "Referrer-Policy": "no-referrer",
      ...(download ? { "Content-Disposition": 'attachment; filename="golden-chronicle-edition-qr.png"' } : {}),
    },
  });
}
