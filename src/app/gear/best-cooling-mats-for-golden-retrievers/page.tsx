import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import {
  coolingMatGuide,
  coolingMatGuideDescription,
  coolingMatGuidePath,
  coolingMatGuideResearched,
} from "@/data/owner-consensus-cooling-mats";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Cooling Mats for Golden Retrievers · Golden Chronicle",
  absoluteTitle: true,
  description: coolingMatGuideDescription,
  path: coolingMatGuidePath,
  modifiedTime: coolingMatGuideResearched,
  heroImage: coolingMatGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={coolingMatGuide} />;
}
