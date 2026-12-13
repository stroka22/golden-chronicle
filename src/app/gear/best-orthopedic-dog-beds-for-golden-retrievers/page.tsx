import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import { bedGuide, bedGuideDescription, bedGuidePath, bedGuideTitle } from "@/data/owner-consensus-beds";
import { researchedIso } from "@/data/owner-consensus-shared";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: bedGuideTitle,
  description: bedGuideDescription,
  path: bedGuidePath,
  modifiedTime: researchedIso,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={bedGuide} />;
}
