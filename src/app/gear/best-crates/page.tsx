import { BuyingGuidePage } from "@/components/buying-guide";
import { buyingGuides } from "@/data/buying-guides";
import { pageMetadata } from "@/lib/metadata";

const guide = buyingGuides.find((item) => item.slug === "best-crates")!;

export const metadata = pageMetadata({ title: "Best Crates & Gates for Goldens · Golden Chronicle", absoluteTitle: true, description:
    "Best crates for Golden Retrievers and puppies: 42-inch crates, puppy dividers, and tall gates for doorways and stairs. Checked Amazon picks, no prices.", path: guide.path, heroImage: guide.heroImage });

export default function Page() {
  return <BuyingGuidePage guide={guide} />;
}
