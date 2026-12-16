import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChronicleView } from "@/components/chronicle-view";
import { sampleChronicle } from "@/lib/keepsake/sample";

export const metadata: Metadata = {
  title: "Specimen Chronicle",
  robots: { index: false, follow: false },
};

export default async function PreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ memorial?: string }>;
}) {
  if (process.env.NODE_ENV === "production") notFound();
  const params = await searchParams;
  return <ChronicleView model={sampleChronicle(params.memorial === "1")} />;
}
