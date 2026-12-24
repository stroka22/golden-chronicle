import { BuyingGuidePage } from "@/components/buying-guide";
import { buyingGuides } from "@/data/buying-guides";
import { pageMetadata } from "@/lib/metadata";

const guide = buyingGuides.find((item) => item.slug === "best-vacuums")!;

export const metadata = pageMetadata({ title: "Hair Cleanup Picks for Golden Retrievers · Golden Chronicle", absoluteTitle: true, description: guide.description, path: guide.path, heroImage: guide.heroImage });

export default function Page() {
  return <BuyingGuidePage guide={guide} />;
}
