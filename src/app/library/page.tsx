import Link from "next/link";
import { EntryCards, PageIntro } from "@/components/article-parts";
import { articlesInTopic, libraryCard, topicOrder } from "@/content/site-library";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Golden Knowledge Library",
  description:
    "Original guides for Golden Retriever owners, organized by topic and life stage: health conditions, coat care, feeding, training, safety, and the senior years.",
  path: "/library",
});

export default function LibraryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <PageIntro kicker="The Library" title="Golden Knowledge Library">
        <p>
          Practical guides for living with a Golden Retriever, from choosing a dog through the senior years, including
          longer articles on the health conditions owners ask about most. Each article is general information, names its
          sources, and asks you to talk with your veterinarian about your own dog.
        </p>
      </PageIntro>

      <nav aria-label="Topics" className="mt-8">
        <ul className="flex flex-wrap gap-2">
          {topicOrder.map((topic) => (
            <li key={topic}>
              <a
                href={`#${topic.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                className="inline-flex min-h-11 items-center rounded-full border border-[var(--gc-line)] bg-white/70 px-4 text-sm font-semibold text-[var(--gc-accent)] no-underline hover:border-[var(--gc-gold)]"
              >
                {topic}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {topicOrder.map((topic) => {
        const articles = articlesInTopic(topic);
        if (articles.length === 0) return null;
        const id = topic.toLowerCase().replace(/[^a-z]+/g, "-");
        return (
          <section key={topic} aria-labelledby={id} className="mt-14 scroll-mt-6">
            <h2 id={id} className="text-3xl">
              {topic}
            </h2>
            {topic === "Training" ? (
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--gc-brown-soft)]">
                These articles, plus the life-stage and puppy-guide training chapters, are gathered in the{" "}
                <Link href="/training" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
                  Training hub
                </Link>
                .
              </p>
            ) : null}
            <EntryCards items={articles.map(libraryCard)} />
          </section>
        );
      })}

      <p className="mt-14 text-sm leading-7 text-[var(--gc-brown-soft)]">
        Training and behavior guides from every collection are in the{" "}
        <Link href="/training" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          Training hub
        </Link>
        . The same life in age order is in the{" "}
        <Link href="/knowledge" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          life-stage guides
        </Link>
        . Bringing a puppy home? Start with the{" "}
        <Link href="/puppy-guide" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          Puppy Guide
        </Link>
        . Shopping for the holidays? See the{" "}
        <Link href="/gear/christmas-gifts" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          best Christmas gifts for Golden Retrievers
        </Link>{" "}
        or the{" "}
        <Link href="/gear/amazon-picks" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          best Amazon products for Golden Retrievers
        </Link>
        . How these articles are written is on the{" "}
        <Link href="/editorial-standards" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
          editorial standards
        </Link>{" "}
        page.
      </p>
    </div>
  );
}
