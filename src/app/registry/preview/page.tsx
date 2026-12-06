import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChronicleView } from "@/components/chronicle-view";
import type { ChronicleViewModel } from "@/lib/view-model";

export const metadata: Metadata = {
  title: "Specimen Chronicle",
  robots: { index: false, follow: false },
};

const specimen: ChronicleViewModel = {
  specimen: true,
  name: "Barley",
  status: "living",
  dateKind: "birth",
  birthDate: "2016-06-12",
  passingDate: null,
  location: "The specimen garden",
  dedication: "This page shows the press. Barley is a design specimen, not a registered Golden.",
  portraitUrl: null,
  sections: [
    {
      id: "chapter-1",
      title: "A first chapter",
      body: "The narrative is set in a serif face, with room around it. A Chronicle is edited. It is not a feed.",
    },
  ],
  events: [
    {
      id: "event-1",
      title: "Came home",
      body: "A milestone sits on a quiet line, dated and brief.",
      eventDate: "2016-08-01",
      media: [],
    },
  ],
  gallery: [],
};

const memorial: ChronicleViewModel = {
  ...specimen,
  status: "in_loving_memory",
  passingDate: "2024-03-03",
  dedication: "The memorial setting uses the same page, with a quieter rule and an In Loving Memory line.",
};

export default async function PreviewPage({
  searchParams,
}: {
  searchParams: Promise<{ memorial?: string }>;
}) {
  if (process.env.NODE_ENV === "production") notFound();
  const params = await searchParams;
  return <ChronicleView model={params.memorial === "1" ? memorial : specimen} />;
}
