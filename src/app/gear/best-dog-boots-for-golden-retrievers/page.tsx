import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import {
  dogBootGuide,
  dogBootGuideDescription,
  dogBootGuidePath,
  dogBootGuideResearched,
} from "@/data/owner-consensus-dog-boots";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Dog Boots for Golden Retrievers · Golden Chronicle",
  absoluteTitle: true,
  description: dogBootGuideDescription,
  path: dogBootGuidePath,
  modifiedTime: dogBootGuideResearched,
  heroImage: dogBootGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={dogBootGuide} />;
}
