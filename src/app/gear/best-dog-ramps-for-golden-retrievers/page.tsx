import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import { rampGuide, rampGuideDescription, rampGuidePath, rampGuideResearched } from "@/data/owner-consensus-ramps";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Dog Ramps for Goldens: Cars & SUVs · Golden Chronicle",
  absoluteTitle: true,
  description: rampGuideDescription,
  path: rampGuidePath,
  modifiedTime: rampGuideResearched,
  heroImage: rampGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={rampGuide} />;
}
