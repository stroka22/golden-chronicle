import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import { carGuide, carGuideDescription, carGuidePath, carGuideTitle } from "@/data/owner-consensus-car";
import { researchedIso } from "@/data/owner-consensus-shared";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: carGuideTitle,
  description: carGuideDescription,
  path: carGuidePath,
  modifiedTime: researchedIso,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={carGuide} />;
}
