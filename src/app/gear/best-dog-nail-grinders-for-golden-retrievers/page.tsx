import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import {
  nailGrinderGuide,
  nailGrinderGuideDescription,
  nailGrinderGuidePath,
  nailGrinderGuideResearched,
} from "@/data/owner-consensus-nail-grinders";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Dog Nail Grinders & Clippers for Golden Retrievers · Golden Chronicle",
  absoluteTitle: true,
  description: nailGrinderGuideDescription,
  path: nailGrinderGuidePath,
  modifiedTime: nailGrinderGuideResearched,
  heroImage: nailGrinderGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={nailGrinderGuide} />;
}
