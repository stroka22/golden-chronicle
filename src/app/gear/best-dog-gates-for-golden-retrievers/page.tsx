import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import {
  dogGateGuide,
  dogGateGuideDescription,
  dogGateGuidePath,
  dogGateGuideResearched,
} from "@/data/owner-consensus-dog-gates";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Dog Gates for Golden Retrievers · Golden Chronicle",
  absoluteTitle: true,
  description: dogGateGuideDescription,
  path: dogGateGuidePath,
  modifiedTime: dogGateGuideResearched,
  heroImage: dogGateGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={dogGateGuide} />;
}
