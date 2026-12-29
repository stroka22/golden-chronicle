import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import {
  ballLauncherGuide,
  ballLauncherGuideDescription,
  ballLauncherGuidePath,
  ballLauncherGuideResearched,
} from "@/data/owner-consensus-ball-launchers";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Automatic Ball Launchers for Golden Retrievers · Golden Chronicle",
  absoluteTitle: true,
  description: ballLauncherGuideDescription,
  path: ballLauncherGuidePath,
  modifiedTime: ballLauncherGuideResearched,
  heroImage: ballLauncherGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={ballLauncherGuide} />;
}
