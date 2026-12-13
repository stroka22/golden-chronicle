import { AmazonShopBox } from "@/components/amazon-shop";
import { ComingSoon } from "@/components/coming-soon";
import { EbaySearches } from "@/components/ebay-searches";
import { amazonFootSearches } from "@/content/amazon-searches";
import { memoryEbaySearches } from "@/content/ebay-searches";
import { getSession } from "@/lib/data";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Memory Book Press",
  description:
    "Compose a free digital keepsake from a Chronicle. A hardcover edition is still ahead. The page also links to eBay and Amazon searches for frames, albums, and keepsakes.",
  path: "/memory-book",
});

export default async function MemoryBookPage() {
  const session = await getSession();
  return (
    <ComingSoon
      title="Memory Book Press"
      lede="A free digital keepsake can be composed from a Chronicle you keep. The pages are sized for a hardcover later."
      note="The hardcover edition is still being set. Nothing is charged for the digital book."
      secondaryLink={{
        href: session.userId ? "/dashboard" : "/signup",
        label: "Compose a digital keepsake",
      }}
      below={
        <>
          <EbaySearches
            headingId="keepsakes-heading"
            heading="Frames, albums, and keepsakes"
            intro="Memory Book Press cannot print a Chronicle yet. If you want a frame, an album, or a small keepsake in the meantime, these open eBay searches. Take your time. A purchase is not part of saying goodbye."
            searches={memoryEbaySearches}
          />
          <AmazonShopBox searches={amazonFootSearches("/memory-book")} showPicksLink headingLevel={2} />
        </>
      }
    />
  );
}
