import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import {
  mobilityGuide,
  mobilityGuideDescription,
  mobilityGuidePath,
  mobilityGuideResearched,
} from "@/data/owner-consensus-mobility";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Dog Lift Harnesses and Slings for Golden Retrievers · Golden Chronicle",
  absoluteTitle: true,
  description: mobilityGuideDescription,
  path: mobilityGuidePath,
  modifiedTime: mobilityGuideResearched,
  heroImage: mobilityGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={mobilityGuide} />;
}
