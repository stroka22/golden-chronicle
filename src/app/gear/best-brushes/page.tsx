import { BuyingGuidePage } from "@/components/buying-guide";
import { buyingGuides } from "@/data/buying-guides";
import { pageMetadata } from "@/lib/metadata";

const guide = buyingGuides.find((item) => item.slug === "best-brushes")!;

export const metadata = pageMetadata({ title: "Best Brushes for Golden Retrievers · Golden Chronicle", absoluteTitle: true, description:
    "Best brushes for Golden Retrievers: slickers, undercoat rakes, and a deshedding tool for shedding season, plus nail, bath, and ear care. Checked Amazon picks.", path: guide.path, heroImage: guide.heroImage });

export default function Page() {
  return <BuyingGuidePage guide={guide} />;
}
