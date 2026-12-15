import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditionWeb } from "@/components/digital/edition-web";
import { sampleDigitalSource } from "@/lib/digital/sample";

export const metadata: Metadata = { title: "Sample Digital Edition", robots: { index: false, follow: false } };

export default async function SampleEditionWebPage({ searchParams }: { searchParams: Promise<{ memorial?: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const query = await searchParams;
  return <EditionWeb source={sampleDigitalSource(query.memorial === "1")} sample />;
}
