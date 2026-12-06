import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = {
  title: "A later chapter",
  robots: { index: false, follow: false },
};

export default function PricingPage() {
  return (
    <ComingSoon
      title="A later chapter"
      lede="This page is not part of the registry. There is nothing to choose here yet."
    />
  );
}
