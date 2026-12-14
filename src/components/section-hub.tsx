import type { ReactNode } from "react";
import Link from "next/link";
import { Breadcrumbs, EntryCards, PageIntro } from "@/components/article-parts";
import { BackToTopLink } from "@/components/back-to-top";
import { guides, guidesIn, primaryCount, type Guide } from "@/content/guides";
import { SPLIT_AT, sectionById, startHereHrefs, subgroupById, type SectionId } from "@/content/taxonomy";

/** Guides a section hub previews for a group that has its own page. */
const HOME_PREVIEW = 3;

export function guideCard(guide: Guide) {
  const group = subgroupById(guide.section, guide.subgroup);
  const section = sectionById(guide.section);
  return {
    href: guide.href,
    title: guide.title,
    summary: guide.summary,
    meta: [section?.label, group?.label].filter(Boolean).join(" · "),
  };
}

function questionChips() {
  return guides
    .filter((guide) => guide.inHub && guide.section === "get-a-golden" && (guide.subgroup === "faqs" || guide.title.includes("?")))
    .sort((a, b) => a.title.localeCompare(b.title, "en"))
    .slice(0, 12);
}

/** "lead" renders right after the Start here block, before the guide groups. */
export function SectionHub({ sectionId, lead, children }: { sectionId: SectionId; lead?: ReactNode; children?: ReactNode }) {
  const section = sectionById(sectionId);
  if (!section) return null;
  const startGuides = startHereHrefs[sectionId].flatMap((href) => guides.find((guide) => guide.href === href) ?? []);
  const questions = sectionId === "get-a-golden" ? questionChips() : [];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
      <Breadcrumbs currentPath={section.href} items={[{ label: "Home", href: "/" }, { label: section.label }]} />
      <div className="mt-6">
        <PageIntro kicker={section.kicker} title={section.label}>
          <p>{section.description}</p>
        </PageIntro>
      </div>

      {startGuides.length > 0 ? (
        <section
          aria-labelledby="start-here-heading"
          className="mt-10 rounded-2xl border-2 border-[rgba(217,164,65,0.3)] bg-white/70 p-5 sm:p-8"
        >
          <h2 id="start-here-heading" className="text-3xl text-[var(--gc-brown-deep)]">
            Start here
          </h2>
          <ol className="mt-5 grid gap-3">
            {startGuides.map((guide, index) => (
              <li key={guide.href}>
                <Link
                  href={guide.href}
                  className="flex min-h-11 gap-4 rounded-2xl border border-[var(--gc-line)] bg-[var(--gc-surface)] p-4 text-inherit no-underline hover:border-[var(--gc-gold)]"
                >
                  <span aria-hidden="true" className="w-8 shrink-0 font-serif text-3xl leading-none text-[var(--gc-gold)]">
                    {index + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-serif text-xl text-[var(--gc-brown-deep)]">{guide.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{guide.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {lead}

      {questions.length > 0 ? (
        <nav aria-label="Quick answers" className="mt-10">
          <h2 className="text-2xl">Quick answers</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {questions.map((guide) => (
              <li key={guide.href}>
                <Link
                  href={guide.href}
                  className="inline-flex min-h-11 items-center rounded-full border border-[var(--gc-line)] bg-white/70 px-4 text-sm font-semibold text-[var(--gc-accent)] no-underline hover:border-[var(--gc-gold)]"
                >
                  {guide.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      {section.subgroups.map((group) => {
        const items = guidesIn(section.id, group.id);
        // A group with its own page (a life stage) shows a short preview here, so the stage
        // page is not a near-copy of this hub. Other groups split once they pass SPLIT_AT.
        const preview = Boolean(group.home) && items.length > HOME_PREVIEW;
        const split = preview || (!group.home && primaryCount(section.id, group.id) > SPLIT_AT);
        const shown = preview ? items.slice(0, HOME_PREVIEW) : split ? items.slice(0, 6) : items;
        const allHref = group.home ?? `${section.href}/${group.id}`;
        return (
          <section key={group.id} id={group.id} aria-labelledby={`${section.id}-${group.id}-heading`} className="mt-14 scroll-mt-24">
            <h2 id={`${section.id}-${group.id}-heading`} className="text-3xl">
              {group.label}
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">{group.description}</p>
            {shown.length > 0 ? (
              <EntryCards items={shown.map(guideCard)} />
            ) : (
              <p className="mt-4 text-sm text-[var(--gc-brown-soft)]">Guides in this group appear here as they are published.</p>
            )}
            {split ? (
              <p className="mt-4">
                <Link href={allHref} className="inline-flex min-h-11 items-center font-semibold text-[var(--gc-accent)] underline underline-offset-4">
                  All {items.length} {group.label} guides
                </Link>
              </p>
            ) : null}
          </section>
        );
      })}

      {children}

      <div className="mt-10">
        <BackToTopLink />
      </div>

      <p className="mt-14 text-sm leading-7 text-[var(--gc-brown-soft)]">
        Every guide on the site, A to Z, is in the{" "}
        <Link href="/library" className="inline-flex min-h-11 items-center font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          library index
        </Link>
        .
      </p>
    </div>
  );
}

export function SubgroupIndex({ sectionId, groupId }: { sectionId: SectionId; groupId: string }) {
  const section = sectionById(sectionId);
  const group = subgroupById(sectionId, groupId);
  if (!section || !group) return null;
  const items = guidesIn(sectionId, groupId);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
      <Breadcrumbs
        currentPath={`${section.href}/${group.id}`}
        items={[{ label: "Home", href: "/" }, { label: section.label, href: section.href }, { label: group.label }]}
      />
      <div className="mt-6">
        <PageIntro kicker={section.label} title={group.label}>
          <p>{group.description}</p>
        </PageIntro>
      </div>
      <EntryCards items={items.map(guideCard)} />
      <p className="mt-10 text-sm leading-7 text-[var(--gc-brown-soft)]">
        <Link href={section.href} className="inline-flex min-h-11 items-center font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          Back to {section.label}
        </Link>
        <span aria-hidden="true"> · </span>
        <Link href="/library" className="inline-flex min-h-11 items-center font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          All guides A–Z
        </Link>
      </p>
    </div>
  );
}
