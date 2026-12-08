import Link from "next/link";
import { EntryCards, PageIntro } from "@/components/article-parts";
import { kickerClass } from "@/components/ui";
import { articleCard, articlesByStage, stagePath, stages } from "@/content/library";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Life-stage guides",
  description:
    "Plain-English guidance arranged by age, from the puppy months to the senior years. Every article names its sources and shows when it was last reviewed. Topic guides live in the Library.",
  path: "/knowledge",
});

const panelLinkClass =
  "block h-full rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6 text-inherit no-underline transition-colors hover:border-[var(--gc-gold)]";

export default function KnowledgePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <PageIntro kicker="By age" title="Life-stage guides">
        <p>
          Plain-English guidance for every stage of a Golden’s life, from the first weeks home to the senior years. Every
          article names its sources and shows when it was last reviewed. It is general information, never a substitute for
          your veterinarian.
        </p>
        <p>
          Topic guides on coat, feeding, health, training, and insurance are in the{" "}
          <Link href="/library" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
            Library
          </Link>
          . Training and behavior guides from this set and the Library are gathered in the{" "}
          <Link href="/training" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
            Training hub
          </Link>
          .
        </p>
      </PageIntro>

      <nav aria-labelledby="stage-nav-heading" className="mt-10">
        <h2 id="stage-nav-heading" className="text-xl">
          Browse by life stage
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {stages.map((stage) => (
            <li key={stage.id}>
              <Link
                href={stagePath(stage.id)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--gc-line)] bg-white/70 px-4 text-sm font-semibold text-[var(--gc-accent)] no-underline hover:border-[var(--gc-gold)]"
              >
                {stage.label}
                <span className="font-normal text-[var(--gc-brown-soft)]">{stage.ages}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {stages.map((stage) => (
        <section key={stage.id} aria-labelledby={`stage-${stage.id}`} className="mt-14">
          <p className={kickerClass}>
            {stage.label} · {stage.ages}
          </p>
          <h2 id={`stage-${stage.id}`} className="mt-2 text-3xl">
            <Link href={stagePath(stage.id)} className="text-[var(--gc-brown-deep)] underline-offset-4 hover:underline">
              {stage.title}
            </Link>
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">{stage.description}</p>
          <EntryCards items={articlesByStage(stage.id).map(articleCard)} />
        </section>
      ))}

      <section aria-labelledby="more-heading" className="mt-16">
        <h2 id="more-heading" className="sr-only">
          More from Golden Chronicle
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          <li>
            <Link href="/puppies" className={panelLinkClass}>
              <span className={`block ${kickerClass}`}>Bringing a puppy home?</span>
              <span className="mt-2 block font-serif text-2xl text-[var(--gc-brown-deep)]">The Puppy Guide</span>
              <span className="mt-2 block text-sm leading-6 text-[var(--gc-brown-soft)]">
                Ten chapters, from deciding whether a Golden is right for you to Gotcha Day, with a printable checklist.
              </span>
            </Link>
          </li>
          <li>
            <Link href="/editorial-standards" className={panelLinkClass}>
              <span className={`block ${kickerClass}`}>How we write</span>
              <span className="mt-2 block font-serif text-2xl text-[var(--gc-brown-deep)]">Editorial standards</span>
              <span className="mt-2 block text-sm leading-6 text-[var(--gc-brown-soft)]">
                Where our information comes from, how often it is reviewed, and why we always defer to your vet.
              </span>
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
