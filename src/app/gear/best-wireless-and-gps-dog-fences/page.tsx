import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import { fenceGuide, fenceGuideDescription, fenceGuidePath, fenceGuideResearched, fenceGuideTitle } from "@/data/owner-consensus-fences";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: fenceGuideTitle,
  description: fenceGuideDescription,
  path: fenceGuidePath,
  modifiedTime: fenceGuideResearched,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={fenceGuide} />;
}
