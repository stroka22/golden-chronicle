import { HubBreadcrumbJsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/article-parts";
import { LibraryIndex, type IndexGuide } from "@/components/library-index";
import { indexGuides } from "@/content/guides";
import { sectionById, subgroupById } from "@/content/taxonomy";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "All guides",
  description:
    "Every Golden Chronicle guide, A to Z and grouped by section: Get a Golden, Life Stages, Health & Care, Training & Activities, History & Heritage, and Golden World.",
  path: "/library",
});

export default function LibraryPage() {
  const guides: IndexGuide[] = indexGuides().map((guide) => ({
    href: guide.href,
    title: guide.title,
    summary: guide.summary,
    section: guide.section,
    sectionLabel: sectionById(guide.section)?.label ?? guide.section,
    subgroupLabel: subgroupById(guide.section, guide.subgroup)?.label ?? guide.subgroup,
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
      <HubBreadcrumbJsonLd name="Library" path="/library" />
      <PageIntro kicker="The Library" title="All guides">
        <p>
          Every published guide, grouped by section and listed A to Z inside it. Type to narrow the list, or pick a
          section. Each article names its sources and asks you to talk with your veterinarian about your own dog.
        </p>
      </PageIntro>
      <LibraryIndex guides={guides} />
    </div>
  );
}
