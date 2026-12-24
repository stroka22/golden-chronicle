import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import {
  lifeJacketGuide,
  lifeJacketGuideDescription,
  lifeJacketGuidePath,
  lifeJacketGuideResearched,
} from "@/data/owner-consensus-life-jackets";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Dog Life Jackets for Golden Retrievers · Golden Chronicle",
  absoluteTitle: true,
  description: lifeJacketGuideDescription,
  path: lifeJacketGuidePath,
  modifiedTime: lifeJacketGuideResearched,
  heroImage: lifeJacketGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={lifeJacketGuide} />;
}
