import { BuyingGuidePage } from "@/components/buying-guide";
import { buyingGuides } from "@/data/buying-guides";
import { pageMetadata } from "@/lib/metadata";

const guide = buyingGuides.find((item) => item.slug === "best-crates")!;

export const metadata = pageMetadata({ title: "Best Crate for a Golden Retriever Puppy · Golden Chronicle", absoluteTitle: true, description:
    "Best crate for a Golden Retriever puppy or adult: 42-inch crates, dividers that shrink the space for a puppy, and tall gates for doors and stairs.", path: guide.path, heroImage: guide.heroImage });

export default function Page() {
  return <BuyingGuidePage guide={guide} />;
}
