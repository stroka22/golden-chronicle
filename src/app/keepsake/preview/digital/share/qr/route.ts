import QRCode from "qrcode";
import { notFound } from "next/navigation";

/** Development only: sample QR code for the share tools. */
export async function GET() {
  if (process.env.NODE_ENV === "production") notFound();
  const png = await QRCode.toBuffer("https://www.goldenchronicle.com/keepsake/preview/digital/web", {
    type: "png",
    width: 1024,
    margin: 2,
    errorCorrectionLevel: "M",
    color: { dark: "#1F3D2E", light: "#F8F2E7" },
  });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
