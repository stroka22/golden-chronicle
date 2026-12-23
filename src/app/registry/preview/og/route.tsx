import { readFile } from "node:fs/promises";
import path from "node:path";
import { notFound } from "next/navigation";
import type { NextRequest } from "next/server";
import { chronicleCard } from "@/lib/chronicle-card";
import { sealDataUrl } from "@/lib/seal";

// Development only: the link preview card with a sample photo (?photo=0 for the text card).
export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV === "production") notFound();
  const withPhoto = request.nextUrl.searchParams.get("photo") !== "0";
  const photo = withPhoto
    ? "data:image/jpeg;base64," + (await readFile(path.join(process.cwd(), "public/sample/keepsake/01.jpg"))).toString("base64")
    : null;
  return await chronicleCard(
    { name: "Barley", status: "living", dateKind: "birth", birthDate: "2016-06-12", passingDate: null },
    await sealDataUrl(),
    photo,
  );
}
