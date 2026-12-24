import { BuyingGuidePage } from "@/components/buying-guide";
import { buyingGuides } from "@/data/buying-guides";
import { pageMetadata } from "@/lib/metadata";

const guide = buyingGuides.find((item) => item.slug === "best-dog-beds")!;

export const metadata = pageMetadata({ title: "Best Dog Beds for Golden Retrievers · Golden Chronicle", absoluteTitle: true, description: guide.description, path: guide.path, heroImage: guide.heroImage });

export default function Page() {
  return <BuyingGuidePage guide={guide} />;
}
