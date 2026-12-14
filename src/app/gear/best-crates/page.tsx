import { BuyingGuidePage } from "@/components/buying-guide";
import { buyingGuides } from "@/data/buying-guides";
import { pageMetadata } from "@/lib/metadata";

const guide = buyingGuides.find((item) => item.slug === "best-crates")!;

export const metadata = pageMetadata({ title: "Best Crates & Gates for Goldens · Golden Chronicle", absoluteTitle: true, description: guide.description, path: guide.path });

export default function Page() {
  return <BuyingGuidePage guide={guide} />;
}
