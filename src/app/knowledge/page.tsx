import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Golden Knowledge Library" };

export default function KnowledgePage() {
  return (
    <ComingSoon
      title="Golden Knowledge Library"
      lede="A curated archive of breed foundations, health, training, senior care, and end-of-life guidance is being edited for the house."
    />
  );
}
