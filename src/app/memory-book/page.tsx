import type { Metadata } from "next";
import { ComingSoon } from "@/components/coming-soon";

export const metadata: Metadata = { title: "Memory Book Press" };

export default function MemoryBookPage() {
  return (
    <ComingSoon
      title="Memory Book Press"
      lede="Highlights from a Chronicle will one day be gathered into an elegant digital or print-ready book."
    />
  );
}
