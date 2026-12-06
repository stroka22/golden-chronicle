import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Care Plan Studio" };

export default function CarePlanPage() {
  return (
    <ComingSoon
      title="Care Plan Studio"
      lede="Feeding, exercise, grooming, and preventative screening guidance will be composed here, one Golden at a time."
    />
  );
}
