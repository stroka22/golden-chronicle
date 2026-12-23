import { SectionHub } from "@/components/section-hub";
import { sectionById } from "@/content/taxonomy";
import { pageMetadata } from "@/lib/metadata";

const section = sectionById("golden-world");

export const metadata = pageMetadata({
  title: "Golden World",
  description: section?.description ?? "Leo’s Corner, breed history, tools, and games.",
  path: "/explore",
});

export default function ExplorePage() {
  return <SectionHub sectionId="golden-world" />;
}
