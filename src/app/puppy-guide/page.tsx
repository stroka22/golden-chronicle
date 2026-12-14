import Link from "next/link";
import { HubBreadcrumbJsonLd } from "@/components/json-ld";
import { PageIntro } from "@/components/article-parts";
import { buttonClass } from "@/components/ui";
import { puppyChapterPath, puppyChapters, puppyReadingMinutes } from "@/content/puppy-chapters";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Puppy Guide, Part 2: the first year at home",
  description:
    "Ten chapters on the first year with a Golden Retriever puppy: the house, the first two days, feeding, crate and potty training, socialization, vaccines, teething, commands, grooming, and the first year.",
  path: "/puppy-guide",
});

export default function PuppyGuidePage() {
  const first = puppyChapters[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <HubBreadcrumbJsonLd name="Puppy guide" path="/puppy-guide" />
      <PageIntro kicker="Puppy Guide, Part 2" title="The first year at home">
        <p>
          Ten chapters, in the order most families need them. Read straight through or open the one that matches this week.
          The guidance is general. Your veterinarian, and the breeder or rescue who knows your puppy, can tailor it.
        </p>
        <p>
          This is Part 2. Deciding, choosing a breeder or rescue, and a first-week checklist are in{" "}
          <Link href="/puppies" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
            Part 1, choosing and the first weeks
          </Link>
          . Training chapters from this guide, and the behavior articles for later ages, are in the{" "}
          <Link href="/training" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
            Training hub
          </Link>
          .
        </p>
      </PageIntro>
      {first ? (
        <p className="mt-8">
          <Link href={puppyChapterPath(first.slug)} className={`${buttonClass} no-underline`}>
            Start with chapter 1
          </Link>
        </p>
      ) : null}

      <ol className="mt-12 grid gap-4">
        {puppyChapters.map((chapter) => (
          <li key={chapter.slug}>
            <Link
              href={puppyChapterPath(chapter.slug)}
              className="flex gap-5 rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6 text-inherit no-underline transition-colors hover:border-[var(--gc-gold)]"
            >
              <span aria-hidden="true" className="w-8 shrink-0 font-serif text-3xl leading-none text-[var(--gc-gold)]">
                {chapter.chapter}
              </span>
              <span>
                <span className="block text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
                  Chapter {chapter.chapter} · {puppyReadingMinutes(chapter)} min read
                </span>
                <span className="mt-1 block font-serif text-2xl text-[var(--gc-brown-deep)]">{chapter.title}</span>
                <span className="mt-2 block text-sm leading-6 text-[var(--gc-brown-soft)]">{chapter.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
