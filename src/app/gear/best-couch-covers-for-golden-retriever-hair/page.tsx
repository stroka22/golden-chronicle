import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import {
  couchCoverGuide,
  couchCoverGuideDescription,
  couchCoverGuidePath,
  couchCoverGuideResearched,
} from "@/data/owner-consensus-couch-covers";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Couch Covers for Golden Retriever Hair · Golden Chronicle",
  absoluteTitle: true,
  description: couchCoverGuideDescription,
  path: couchCoverGuidePath,
  modifiedTime: couchCoverGuideResearched,
  heroImage: couchCoverGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={couchCoverGuide} />;
}
