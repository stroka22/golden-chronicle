import { ComingSoon } from "@/components/coming-soon";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Memory Book Press",
  description: "Coming soon: highlights from a Chronicle gathered into an elegant digital or print-ready book.",
  path: "/memory-book",
});

export default function MemoryBookPage() {
  return (
    <ComingSoon
      title="Memory Book Press"
      lede="Highlights from a Chronicle will one day be gathered into an elegant digital or print-ready book."
    />
  );
}
