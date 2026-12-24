import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import {
  pawCleanerGuide,
  pawCleanerGuideDescription,
  pawCleanerGuidePath,
  pawCleanerGuideResearched,
} from "@/data/owner-consensus-paw-cleaners";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Dog Paw Cleaners for Golden Retrievers · Golden Chronicle",
  absoluteTitle: true,
  description: pawCleanerGuideDescription,
  path: pawCleanerGuidePath,
  modifiedTime: pawCleanerGuideResearched,
  heroImage: pawCleanerGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={pawCleanerGuide} />;
}
