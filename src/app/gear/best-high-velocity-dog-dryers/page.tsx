import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import { dryerGuide, dryerGuideDescription, dryerGuidePath } from "@/data/owner-consensus-dryers";
import { researchedIso } from "@/data/owner-consensus-shared";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best High-Velocity Dryers for Goldens · Golden Chronicle",
  absoluteTitle: true,
  description: dryerGuideDescription,
  path: dryerGuidePath,
  modifiedTime: researchedIso,
  heroImage: dryerGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={dryerGuide} />;
}
