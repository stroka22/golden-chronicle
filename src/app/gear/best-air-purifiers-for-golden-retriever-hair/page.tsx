import { OwnerConsensusGuidePage } from "@/components/owner-consensus-guide";
import { purifierGuide, purifierGuideDescription, purifierGuidePath, purifierGuideResearched } from "@/data/owner-consensus-purifiers";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Best Air Purifiers for Golden Hair & Dander · Golden Chronicle",
  absoluteTitle: true,
  description: purifierGuideDescription,
  path: purifierGuidePath,
  modifiedTime: purifierGuideResearched,
  heroImage: purifierGuide.heroImage,
});

export default function Page() {
  return <OwnerConsensusGuidePage guide={purifierGuide} />;
}
