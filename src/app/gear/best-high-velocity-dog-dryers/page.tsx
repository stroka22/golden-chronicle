import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import { dryerGuide, dryerGuideDescription, dryerGuidePath, dryerGuideTitle } from "@/data/owner-consensus-dryers";
import { researchedIso } from "@/data/owner-consensus-shared";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: dryerGuideTitle,
  description: dryerGuideDescription,
  path: dryerGuidePath,
  modifiedTime: researchedIso,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={dryerGuide} />;
}
