import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, EntryCards, PageIntro } from "@/components/article-parts";
import { kickerClass } from "@/components/ui";
import {
  trainingProblems,
  trainingStages,
  trainingStartHere,
  type TrainingGuide,
  type TrainingLink,
} from "@/content/training-hub";

const textLinkClass = "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

const chipClass =
  "inline-flex min-h-11 max-w-full items-center rounded-full border border-[var(--gc-line)] bg-white/70 px-4 text-sm font-semibold text-[var(--gc-accent)] no-underline hover:border-[var(--gc-gold)]";

const filterLabelClass =
  "flex min-h-12 w-full cursor-pointer items-center justify-center rounded-full px-3 text-center text-base font-semibold text-[var(--gc-accent)]";

function guideCard(guide: TrainingGuide) {
  return {
    href: guide.href,
    title: guide.title,
    summary: guide.summary,
    meta: `${guide.collection} · ${guide.minutes} min read`,
  };
}

function RelatedLinks({ links }: { links: TrainingLink[] }) {
  return (
    <ul className="mt-4 grid gap-3">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="block rounded-2xl border border-[var(--gc-line)] bg-white/70 p-5 text-inherit no-underline hover:border-[var(--gc-gold)]"
          >
            <span className="block font-serif text-xl text-[var(--gc-accent)]">{link.label}</span>
            <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{link.note}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function TrainingHubLink() {
  return (
    <p className="mt-10 text-sm leading-6 text-[var(--gc-brown-soft)]">
      This guide is part of the{" "}
      <Link href="/training" className={textLinkClass}>
        Training hub
      </Link>
      , with the other training and behavior articles, sorted by age and by problem.
    </p>
  );
}

export function TrainingHub({ embedded = false }: { embedded?: boolean }) {
  const adultStart = trainingStages.find((stage) => stage.id === "rescue")?.guides[0];

  return (
    <div className={`mx-auto max-w-6xl px-4 sm:px-8 ${embedded ? "pb-12" : "py-12"}`}>
      {embedded ? null : <Breadcrumbs currentPath="/training" items={[{ label: "Home", href: "/" }, { label: "Training" }]} />}
      {embedded ? (
        <h2 className="mt-12 text-3xl text-[var(--gc-brown-deep)]">Browse training by age or problem</h2>
      ) : (
      <div className="mt-6">
        <PageIntro kicker="Training" title="Training a Golden Retriever" />
        <figure className="mt-2">
          <div className="relative h-48 overflow-hidden rounded-2xl border border-[var(--gc-line)] bg-white/70 sm:h-64 lg:h-72">
            <Image
              src="/sample/keepsake/19.jpg"
              alt="A Golden Retriever looking up toward the camera, outdoors."
              fill
              priority
              sizes="(min-width: 1024px) 960px, 100vw"
              className="object-cover object-[center_42%]"
            />
          </div>
          <figcaption className="mt-3 text-sm leading-6 text-[var(--gc-brown-soft)]">
            <span className="block text-[var(--gc-brown-deep)]">Photograph by Svetozar Milashevich</span>
            <span className="block">
              Source:{" "}
              <a href="https://www.pexels.com/photo/1490908/" rel="noopener" className={textLinkClass}>
                Pexels
              </a>
              . Pexels License.
            </span>
          </figcaption>
        </figure>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">
          Goldens are eager, food-motivated, and famously friendly, and they are a joy to train. Start with the basics,
          then browse by age or by the problem in front of you.
        </p>
      </div>
      )}

      {embedded ? null : (
      <section
        aria-labelledby="start-here-heading"
        className="mt-10 rounded-2xl border-2 border-[rgba(217,164,65,0.3)] bg-white/70 p-5 sm:p-8"
      >
        <p className={kickerClass}>Start here</p>
        <h2 id="start-here-heading" className="mt-2 text-3xl text-[var(--gc-brown-deep)]">
          A new puppy at home
        </h2>
        <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">
          Three guides, in the order most households need them first.
        </p>
        <ol className="mt-5 grid gap-3">
          {trainingStartHere.map((guide, index) => (
            <li key={guide.href}>
              <Link
                href={guide.href}
                className="flex min-h-11 gap-4 rounded-2xl border border-[var(--gc-line)] bg-[var(--gc-surface)] p-4 text-inherit no-underline hover:border-[var(--gc-gold)] sm:p-5"
              >
                <span aria-hidden="true" className="w-8 shrink-0 font-serif text-3xl leading-none text-[var(--gc-gold)]">
                  {index + 1}
                </span>
                <span className="min-w-0">
                  <span className="block font-serif text-xl text-[var(--gc-brown-deep)]">{guide.title}</span>
                  <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">{guide.summary}</span>
                  <span className="mt-2 block text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
                    {guide.collection} · {guide.minutes} min read
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
        {adultStart ? (
          <p className="mt-5 text-sm leading-6 text-[var(--gc-brown-soft)]">
            Adopted a grown dog? Start with{" "}
            <Link href={adultStart.href} className={textLinkClass}>
              {adultStart.title}
            </Link>
            .
          </p>
        ) : null}
      </section>
      )}

      <div className={`training-browse ${embedded ? "mt-6" : "mt-12"}`}>
        <p id="training-browse-label" className={kickerClass}>
          Browse
        </p>
        <div className="sticky top-16 z-20 -mx-4 mt-3 border-y border-[var(--gc-line)] bg-[rgba(252,247,238,0.96)] px-4 py-3 sm:-mx-8 sm:px-8">
          <fieldset>
            <legend className="sr-only">Browse by age or by problem</legend>
            <div className="grid grid-cols-2 gap-1 rounded-full border border-[var(--gc-line)] bg-white/80 p-1">
              <div>
                <input
                  id="browse-age"
                  className="sr-only"
                  type="radio"
                  name="training-browse"
                  defaultChecked
                />
                <label htmlFor="browse-age" className={filterLabelClass}>
                  By age
                </label>
              </div>
              <div>
                <input id="browse-problem" className="sr-only" type="radio" name="training-browse" />
                <label htmlFor="browse-problem" className={filterLabelClass}>
                  By problem
                </label>
              </div>
            </div>
          </fieldset>
        </div>

        <div data-training-view="age">
          <nav aria-label="Ages" className="mt-6">
            <ul className="flex flex-wrap gap-2">
              {trainingStages.map((stage) => (
                <li key={stage.id}>
                  <a href={`#stage-${stage.id}`} className={chipClass}>
                    {stage.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {trainingStages.map((stage) => (
            <section key={stage.id} aria-labelledby={`stage-${stage.id}`} className="mt-12 scroll-mt-24">
              <p className={kickerClass}>{stage.ages}</p>
              <h2 id={`stage-${stage.id}`} className="mt-2 text-3xl text-[var(--gc-brown-deep)]">
                {stage.title}
              </h2>
              <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">{stage.description}</p>
              {stage.guides.length > 0 ? <EntryCards items={stage.guides.map(guideCard)} /> : null}
              {stage.links?.length ? <RelatedLinks links={stage.links} /> : null}
            </section>
          ))}
        </div>

        <div data-training-view="problem">
          <nav aria-label="Problems" className="mt-6">
            <ul className="flex flex-wrap gap-2">
              {trainingProblems.map((problem) => (
                <li key={problem.id}>
                  <a href={`#problem-${problem.id}`} className={chipClass}>
                    {problem.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {trainingProblems.map((problem) => (
            <section key={problem.id} aria-labelledby={`problem-${problem.id}`} className="mt-12 scroll-mt-24">
              <h2 id={`problem-${problem.id}`} className="text-3xl text-[var(--gc-brown-deep)]">
                {problem.title}
              </h2>
              {problem.description ? (
                <p className="mt-3 max-w-2xl leading-7 text-[var(--gc-brown-soft)]">{problem.description}</p>
              ) : null}
              <EntryCards items={problem.guides.map(guideCard)} />
            </section>
          ))}
        </div>
      </div>

      <p className="mt-14 text-sm leading-7 text-[var(--gc-brown-soft)]">
        The same articles live in their home collections: the{" "}
        <Link href="/library" className={textLinkClass}>
          Library
        </Link>
        , the{" "}
        <Link href="/knowledge" className={textLinkClass}>
          Life Stages
        </Link>
        ,{" "}
        <Link href="/puppy-guide" className={textLinkClass}>
          Puppy Guide Part 2
        </Link>
        , and{" "}
        <Link href="/puppies" className={textLinkClass}>
          Puppy Guide Part 1
        </Link>
        .
      </p>
    </div>
  );
}
