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
  searchParams: Promise<{ memorial?: string; grooming?: string }>;
}) {
  if (process.env.NODE_ENV === "production") notFound();
  const params = await searchParams;
  const model = sampleChronicle(params.memorial === "1");
  // ?grooming=details shows sample groomer and location on the Grooming card.
  if (params.grooming === "details" && model.profile) {
    model.profile = {
      ...model.profile,
      groomingGroomer: "Sample salon: Paws & Polish",
      groomingLocation: "Sample town, at the groomer's studio",
      groomingNotes: "Full bath and brush-out, nail trim, ears cleaned, feathering trimmed. Sample entry.",
    };
  }
  return <ChronicleView model={model} />;
}
