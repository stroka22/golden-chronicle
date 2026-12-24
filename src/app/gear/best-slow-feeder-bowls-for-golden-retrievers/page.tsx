import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import { feederGuide, feederGuideDescription, feederGuidePath, feederGuideResearched } from "@/data/owner-consensus-feeders";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Slow Feeder Bowls for Goldens Who Gulp · Golden Chronicle",
  absoluteTitle: true,
  description: feederGuideDescription,
  path: feederGuidePath,
  modifiedTime: feederGuideResearched,
  heroImage: feederGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={feederGuide} />;
}
