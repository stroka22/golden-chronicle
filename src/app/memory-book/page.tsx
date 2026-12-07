import { ComingSoon } from "@/components/coming-soon";
import { EbaySearches } from "@/components/ebay-searches";
import { memoryEbaySearches } from "@/content/ebay-searches";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Memory Book Press",
  description:
    "Coming soon: highlights from a Chronicle gathered into an elegant digital or print-ready book. The page also links to eBay searches for frames, albums, and keepsakes.",
  path: "/memory-book",
});

export default function MemoryBookPage() {
  return (
    <ComingSoon
      title="Memory Book Press"
      lede="Highlights from a Chronicle will one day be gathered into an elegant digital or print-ready book."
      below={
        <EbaySearches
          headingId="keepsakes-heading"
          heading="Frames, albums, and keepsakes"
          intro="Memory Book Press cannot print a Chronicle yet. If you want a frame, an album, or a small keepsake in the meantime, these open eBay searches. Take your time. A purchase is not part of saying goodbye."
          searches={memoryEbaySearches}
        />
      }
    />
  );
}
