import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import { carGuide, carGuideDescription, carGuidePath } from "@/data/owner-consensus-car";
import { researchedIso } from "@/data/owner-consensus-shared";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Car Seat Covers for Golden Retrievers · Golden Chronicle",
  absoluteTitle: true,
  description: carGuideDescription,
  path: carGuidePath,
  modifiedTime: researchedIso,
  heroImage: carGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={carGuide} />;
}
