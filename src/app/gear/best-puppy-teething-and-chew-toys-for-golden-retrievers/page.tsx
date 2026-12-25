import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import {
  chewToyGuide,
  chewToyGuideDescription,
  chewToyGuidePath,
  chewToyGuideResearched,
} from "@/data/owner-consensus-chew-toys";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Puppy Teething & Chew Toys for Golden Retrievers · Golden Chronicle",
  absoluteTitle: true,
  description: chewToyGuideDescription,
  path: chewToyGuidePath,
  modifiedTime: chewToyGuideResearched,
  heroImage: chewToyGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={chewToyGuide} />;
}
