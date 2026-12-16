import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditionBook } from "@/components/digital/edition-book";
import { sampleDigitalSource } from "@/lib/digital/sample";

export const metadata: Metadata = { title: "Sample Digital Edition", robots: { index: false, follow: false } };

export default async function SampleEditionWebPage({ searchParams }: { searchParams: Promise<{ memorial?: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const query = await searchParams;
  const source = sampleDigitalSource(query.memorial === "1");
  return (
    <EditionBook
      source={{
        ...source,
        films: [
          { id: "sample-film-1", url: "/videos/training/settle-v1.mp4", title: "Settling by the fire", date: "2019-12-24", durationSeconds: null },
          { id: "sample-film-2", url: "/videos/training/jumping-v1.mp4", title: "A very happy greeting", date: "2020-05-02", durationSeconds: null },
        ],
      }}
      downloadHref="/keepsake/preview/digital/edition?format=print"
      share={{ url: "https://www.goldenchronicle.com/keepsake/preview/digital/web", qrSrc: "/keepsake/preview/digital/share/qr", cardHref: "/keepsake/preview/digital/share/card" }}
      sample
    />
  );
}
