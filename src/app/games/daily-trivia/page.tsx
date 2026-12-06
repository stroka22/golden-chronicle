import { DailyTrivia } from "@/components/games/daily-trivia";
import { GamePage, panelClass, textLinkClass } from "@/components/games/game-page";
import { triviaBank, triviaSources } from "@/data/trivia";
import { toolMetadata } from "@/lib/tools/metadata";

const description = "Five Golden Retriever trivia questions a day, chosen from a sourced fact bank by your local date. Every answer comes with a plain-language explanation and its source.";
export const metadata = toolMetadata("Daily Golden trivia", description, "/games/daily-trivia");

const faqs = [
  {
    question: "How is the daily set chosen?",
    answer:
      "Five questions are picked from the bank by a seeded shuffle: your local date string (YYYY-MM-DD) is hashed with a small integer hash, the hash seeds a mulberry32 random generator, and that generator drives the shuffle. The same date always produces the same five questions, and the whole calculation runs in your browser — no server, no network calls.",
  },
  {
    question: "Why might a friend see a different set?",
    answer:
      "The set depends only on the calendar date, never on who is playing. Around midnight, people in different time zones can briefly be on different local dates, so their sets differ until everyone shares the same date. Refresh after your local midnight for the new set.",
  },
  {
    question: "Where are my scores kept?",
    answer:
      "In this browser's local storage, under the key gc:games:trivia. Nothing is uploaded. Use the Reset my scores button on this page to clear them; clearing this site's browser data removes them too.",
  },
  {
    question: "Can I replay today's set for a better score?",
    answer:
      "No. Once a day's set is finished, that result stands until tomorrow's set. Resetting your scores clears the saved record, after which today's questions can be played again — but the questions themselves never change for the date.",
  },
];

export default function DailyTriviaPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <GamePage title="Daily Golden trivia" description={description} path="/games/daily-trivia">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replaceAll("<", "\\u003c") }} />
      <p className="rounded-xl border-l-4 border-[#9a6b22] bg-[#f6e8c9] p-4 text-sm leading-6">
        <strong>A game, not guidance.</strong> Some questions touch on research about health and aging, but this is a trivia quiz about Golden Retriever history and published figures — not veterinary advice or a care recommendation.
      </p>
      <DailyTrivia />
      <section className={panelClass} aria-labelledby="daily-how-heading">
        <h2 id="daily-how-heading" className="text-2xl">How today’s set is chosen</h2>
        <p className="mt-3 leading-7">
          The bank holds {triviaBank.length} questions. Each day, five of them are selected deterministically: your device’s local date is written as YYYY-MM-DD, hashed with a small integer hash (FNV-1a), and the hash seeds a mulberry32 generator that shuffles the bank. The first five questions after the shuffle become today’s set.
        </p>
        <p className="mt-3 leading-7">
          Because the seed is the date itself, the same date always yields the same five questions, in the same order, with no repeats within a day. The set is computed client-side from your local date — so it changes at your local midnight, and no server or network call is involved at any point.
        </p>
      </section>
      <section className={panelClass} aria-labelledby="daily-sources-heading">
        <h2 id="daily-sources-heading" className="text-2xl">All sources used</h2>
        <p className="mt-3 text-sm leading-7">Every question in the bank draws on one of these sources, and the source is shown with each answer. The AKC breed page’s size and life-expectancy figures are listed as shown on that page when accessed (December 2026).</p>
        <ul className="mt-4 space-y-3 text-sm">
          {triviaSources.map((source) => (
            <li key={source.url}>
              <a href={source.url} className={textLinkClass}>{source.title}</a>
              <p className="text-[var(--gc-brown-soft)]">{source.publisher}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className={panelClass} aria-labelledby="daily-faq-heading">
        <h2 id="daily-faq-heading" className="text-2xl">Frequently asked questions</h2>
        <dl className="mt-4 space-y-5">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <dt className="font-serif text-xl text-[#143047]">{faq.question}</dt>
              <dd className="mt-2 leading-7">{faq.answer}</dd>
            </div>
          ))}
        </dl>
      </section>
    </GamePage>
  );
}
