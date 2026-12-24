import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import { crateGuide, crateGuideDescription, crateGuidePath, crateGuideResearched } from "@/data/owner-consensus-crates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Dog Crates for Golden Retrievers · Golden Chronicle",
  absoluteTitle: true,
  description: crateGuideDescription,
  path: crateGuidePath,
  modifiedTime: crateGuideResearched,
  heroImage: crateGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={crateGuide} />;
}
