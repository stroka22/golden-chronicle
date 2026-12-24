import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import { fenceGuide, fenceGuideDescription, fenceGuidePath, fenceGuideResearched } from "@/data/owner-consensus-fences";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Wireless & GPS Dog Fences for Goldens · Golden Chronicle",
  absoluteTitle: true,
  description: fenceGuideDescription,
  path: fenceGuidePath,
  modifiedTime: fenceGuideResearched,
  heroImage: fenceGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={fenceGuide} />;
}
