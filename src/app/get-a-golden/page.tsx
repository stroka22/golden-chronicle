import { SectionHub } from "@/components/section-hub";
import { pageMetadata } from "@/lib/metadata";
import { sectionById } from "@/content/taxonomy";

const section = sectionById("get-a-golden");

export const metadata = pageMetadata({
  title: "Get a Golden",
  description: section?.description ?? "Compare, choose, and plan for a Golden Retriever.",
  path: "/get-a-golden",
});

export default function GetAGoldenPage() {
  return <SectionHub sectionId="get-a-golden" />;
}
