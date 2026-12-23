import { NextResponse } from "next/server";
import { createRateLimiter } from "@/lib/newsletter";

export const dynamic = "force-dynamic";

const allow = createRateLimiter(8, 10 * 60 * 1000);
const noStore = { "Cache-Control": "no-store" };
const MAX_BYTES = 4 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"]);

function clientIp(request: Request) {
  return (request.headers.get("x-forwarded-for") ?? "").split(",")[0]!.trim() || request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  if (!allow(clientIp(request))) {
    return NextResponse.json({ ok: false, error: "Too many photo reads. Please wait a few minutes." }, { status: 429, headers: noStore });
  }

  const apiKey = process.env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json({ ok: false, fallback: "client", error: "Server OCR is not configured." }, { status: 501, headers: noStore });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Upload a photo of the ingredient label." }, { status: 400, headers: noStore });
  }

  const file = form.get("image");
  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: "Upload a photo of the ingredient label." }, { status: 400, headers: noStore });
  }
  if (file.size <= 0 || file.size > MAX_BYTES) {
    return NextResponse.json({ ok: false, error: "Use a photo smaller than 4 MB." }, { status: 413, headers: noStore });
  }
  if (file.type && !ALLOWED.has(file.type)) {
    return NextResponse.json({ ok: false, error: "Use a JPEG, PNG, WebP, or GIF photo." }, { status: 415, headers: noStore });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const mime = file.type || "image/jpeg";
  const dataUrl = `data:${mime};base64,${buffer.toString("base64")}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0,
        max_tokens: 1200,
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Extract only the pet food or treat ingredient list from this label photo. Return plain text of the ingredients, comma-separated, with no commentary. If an AAFCO nutritional adequacy statement is visible, add it on a new line starting with AAFCO:.",
              },
              { type: "image_url", image_url: { url: dataUrl } },
            ],
          },
        ],
      }),
    });
    if (!response.ok) {
      return NextResponse.json({ ok: false, fallback: "client", error: "Server OCR could not read that photo." }, { status: 502, headers: noStore });
    }
    const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    const text = data.choices?.[0]?.message?.content?.trim() ?? "";
    if (!text) {
      return NextResponse.json({ ok: false, fallback: "client", error: "No ingredient text was found in that photo." }, { status: 422, headers: noStore });
    }
    return NextResponse.json({ ok: true, text, source: "openai" }, { headers: noStore });
  } catch {
    return NextResponse.json({ ok: false, fallback: "client", error: "Server OCR timed out." }, { status: 504, headers: noStore });
  } finally {
    clearTimeout(timer);
  }
}
