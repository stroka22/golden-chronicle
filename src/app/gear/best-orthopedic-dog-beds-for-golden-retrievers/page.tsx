import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import { bedGuide, bedGuideDescription, bedGuidePath } from "@/data/owner-consensus-beds";
import { researchedIso } from "@/data/owner-consensus-shared";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Orthopedic Beds for Golden Retrievers · Golden Chronicle",
  absoluteTitle: true,
  description: bedGuideDescription,
  path: bedGuidePath,
  modifiedTime: researchedIso,
  heroImage: bedGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={bedGuide} />;
}
