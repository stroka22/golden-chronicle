import { BuyingGuidePage } from "@/components/buying-guide";
import { buyingGuides } from "@/data/buying-guides";
import { pageMetadata } from "@/lib/metadata";

const guide = buyingGuides.find((item) => item.slug === "best-brushes")!;

export const metadata = pageMetadata({ title: "Best Brush for Golden Retriever Shedding · Golden Chronicle", absoluteTitle: true, description:
    "Best brush for a Golden Retriever: slickers for feathering, undercoat rakes, and a deshedding tool for the seasonal blow, plus nail, bath, and ear care.", path: guide.path, heroImage: guide.heroImage });

export default function Page() {
  return <BuyingGuidePage guide={guide} />;
}
