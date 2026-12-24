import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import {
  cameraGuide,
  cameraGuideDescription,
  cameraGuidePath,
  cameraGuideResearched,
} from "@/data/owner-consensus-cameras";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Pet Cameras for Golden Retrievers · Golden Chronicle",
  absoluteTitle: true,
  description: cameraGuideDescription,
  path: cameraGuidePath,
  modifiedTime: cameraGuideResearched,
  heroImage: cameraGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={cameraGuide} />;
}
