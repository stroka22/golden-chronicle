import { Breadcrumbs, type Crumb } from "@/components/article-parts";
import { expectedGroupHref, guides, type Guide } from "@/content/guides";
import { sectionById, subgroupById, type SectionId } from "@/content/taxonomy";

function trailFor(guide: Guide, title: string): Crumb[] {
  const items: Crumb[] = [{ label: "Home", href: "/" }];
  const section = sectionById(guide.section);
  if (section) items.push({ label: section.label, href: section.href });
  const group = subgroupById(guide.section, guide.subgroup);
  if (group && section) {
    const groupHref = expectedGroupHref(guide.section as SectionId, guide.subgroup);
    if (groupHref !== section.href) items.push({ label: group.label, href: groupHref });
  }
  items.push({ label: title, visible: false });
  return items;
}

export function GuideBreadcrumbs({ href, title }: { href: string; title: string }) {
  const guide = guides.find((item) => item.href === href);
  const items = guide ? trailFor(guide, title) : [{ label: "Home", href: "/" }, { label: title }];
  return <Breadcrumbs currentPath={href} items={items} />;
}
