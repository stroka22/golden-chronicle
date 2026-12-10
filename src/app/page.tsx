import Link from "next/link";
import { HollySprig } from "@/components/christmas-art";
import { BrandSeal } from "@/components/brand-seal";
import { buttonClass, kickerClass, quietButtonClass } from "@/components/ui";
import { stagePath, stages } from "@/content/library";
import { socialAccountsCheckedLabel, socialAccountsPath } from "@/content/social-accounts";
import { leo } from "@/content/leo";
import { CHRISTMAS_GIFTS_PATH, CHRISTMAS_GIFTS_TITLE } from "@/lib/amazon";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Golden Chronicle: Everything Golden Retriever",
  absoluteTitle: true,
  description: "Guides, tools, stories and gear for Golden Retriever lovers.",
  path: "/",
});

const chronicleKinds = [
  {
    title: "Living",
    text: "For the Golden at your feet. Their Chronicle grows with them: Gotcha Day, the first swim, the birthdays, and the long, happy middle of the story.",
  },
  {
    title: "In Loving Memory",
    text: "For the Golden who has gone ahead. A quiet, lasting place for their story, kept for the family or shared with the registry.",
  },
];

const comingSoon = [
  {
    href: "/events",
    title: "Events",
    text: "GRCA National and Regional Specialties and local club events, each linking to its organizer.",
  },
];

const explore = [
  {
    href: "/golden-retriever-rescues",
    title: "Golden rescues",
    eyebrow: "Adoption",
    text: "Golden rescues by state, from the GRCA CARE list and from groups checked on their own sites. Informational, not an endorsement.",
  },
  {
    href: "/golden-retriever-breeders",
    title: "Finding a breeder",
    eyebrow: "A puppy search",
    text: "What GRCA asks you to check, then member clubs and their referral pages. No individual breeders.",
  },
  {
    href: "/tools",
    title: "Tools",
    eyebrow: "Care and planning",
    text: "A growth and weight tracker, feeding and age calculators, a first-year cost planner, a pet insurance research guide, a planning quiz, and a name finder.",
  },
  {
    href: "/games",
    title: "Games",
    eyebrow: "A short break",
    text: "Daily Golden trivia, memory match, and a round of fetch. Scores stay in this browser.",
  },
  {
    href: "/tools/leo-videos",
    title: "Leo’s videos",
    eyebrow: "Watch",
    text: "Leo’s YouTube Shorts from Leo Says No, collected in one place.",
  },
  {
    href: "/gear",
    title: "Golden Gear",
    eyebrow: "Shop",
    text: "Most popular Amazon products for Golden Retrievers, checked for size and safety, plus labelled eBay searches for used gear.",
  },
  {
    href: socialAccountsPath,
    title: "Most-followed Goldens",
    eyebrow: "Social accounts",
    text: `Ranked Golden Retriever accounts on YouTube, TikTok, Instagram, Facebook, and X, plus breed clubs and rescues. Counts were checked on ${socialAccountsCheckedLabel}.`,
  },
];

const lifeStages = stages.filter((stage) => stage.id !== "all");

const cardClass =
  "flex h-full flex-col rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6 text-inherit no-underline transition-colors hover:border-[var(--gc-gold)]";

export default function Home() {
  return (
    <div>
      <Link
        href={CHRISTMAS_GIFTS_PATH}
        aria-label={`Holiday 2026: ${CHRISTMAS_GIFTS_TITLE}. See the Christmas gift guide`}
        className="group block border-b-2 border-[#D9A441] bg-[#1B3B2B] text-[#FCF7EE] no-underline"
      >
        <span className="mx-auto flex min-h-14 max-w-5xl items-center gap-3 px-4 py-2.5 sm:gap-4 sm:px-8">
          <HollySprig onDark className="h-8 w-11 shrink-0 sm:h-10 sm:w-14" />
          <span aria-hidden="true" className="min-w-0 flex-1">
            <span className="block text-[0.68rem] font-semibold tracking-[0.2em] text-[#F0C977] uppercase">Holiday 2026</span>
            <span className="mt-0.5 block font-serif text-base leading-snug text-balance sm:text-xl">
              {CHRISTMAS_GIFTS_TITLE}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="hidden min-h-11 shrink-0 items-center rounded-full border border-[#F0C977] bg-[#7A1F2B] px-4 text-sm font-semibold whitespace-nowrap text-[#FCF7EE] transition-colors group-hover:bg-[#8E2635] sm:inline-flex"
          >
            See the Christmas Gift Guide →
          </span>
          <span
            aria-hidden="true"
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-[#F0C977] bg-[#7A1F2B] text-lg text-[#F0C977] sm:hidden"
          >
            →
          </span>
        </span>
      </Link>

      <header className="mx-auto max-w-3xl px-4 pt-8 pb-10 text-center sm:px-8 sm:pt-12">
        <div className="mb-6 flex justify-center">
          <BrandSeal size="hero" priority />
        </div>
        <p className={kickerClass}>Everything Golden Retriever</p>
        <h1 className="mt-3 text-4xl text-balance text-[var(--gc-brown-deep)] sm:text-5xl">
          The home of everything Golden Retriever
        </h1>
        <div className="mx-auto my-6 h-[3px] w-20 bg-gradient-to-r from-transparent via-[var(--gc-gold)] to-transparent" />
        <p className="mx-auto max-w-xl text-lg leading-8 text-[var(--gc-brown-soft)]">
          Golden Chronicle is a home for the library, the puppy guide, breed history, care tools, games, Leo’s videos, and
          gear. The signature of the house is the Chronicle: an edited life story, preserved with warmth, dignity, and
          timeless care.
        </p>
        <p className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/signup" className={`${buttonClass} no-underline`}>
            Start a Chronicle
          </Link>
          <Link href="/registry" className={`${quietButtonClass} no-underline`}>
            Explore the Registry
          </Link>
        </p>
      </header>

      <section aria-labelledby="registry-heading" className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
        <div className="rounded-2xl border-2 border-[rgba(217,164,65,0.25)] bg-white/70 p-6 shadow-[0_4px_20px_rgba(59,42,26,0.08)] sm:p-10">
          <p className={kickerClass}>The signature</p>
          <h2 id="registry-heading" className="mt-3 text-3xl sm:text-4xl">
            Chronicles
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">
            Publish a dignified Chronicle for your Golden: not a profile, a permanent record. Each Chronicle is an edited life
            story, with a title page and portrait, chapters for the longer stories, dated milestones with photographs and short
            films, and a private health history that is never published.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {chronicleKinds.map((kind) => (
              <li key={kind.title} className="rounded-2xl border border-[var(--gc-line)] bg-[var(--gc-surface)] p-6">
                <h3 className="text-2xl text-[var(--gc-brown-deep)]">{kind.title}</h3>
                <p className="mt-2 text-sm leading-7 text-[var(--gc-brown-soft)]">{kind.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-[var(--gc-brown-soft)]">
            Every Chronicle is yours to keep private, share by secret link, or list in the public registry.
          </p>
          <p className="mt-6 flex flex-wrap gap-3">
            <Link href="/signup" className={`${buttonClass} no-underline`}>
              Start a Chronicle
            </Link>
            <Link href="/registry" className={`${quietButtonClass} no-underline`}>
              Enter the registry
            </Link>
          </p>
          <div className="mt-8 border-t border-[rgba(217,164,65,0.2)] pt-6">
            <Link
              href="/memory-book"
              className="group block max-w-2xl text-inherit no-underline"
            >
              <span className="block text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
                In preparation
              </span>
              <span className="mt-1 block font-serif text-xl text-[var(--gc-accent)] group-hover:underline">
                Memory Book Press
              </span>
              <span className="mt-1 block text-sm leading-6 text-[var(--gc-brown-soft)]">
                Select highlights from a Chronicle and export an elegant digital or print-ready book.
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="learn-heading" className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
        <p className={kickerClass}>Learn</p>
        <h2 id="learn-heading" className="mt-3 text-3xl sm:text-4xl">
          Guides for every Golden
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">
          Life-stage guides for health, training, and senior care, plus topic articles in the Library. Written in plain
          English from named public sources, with a review date on every article.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {lifeStages.map((stage) => (
            <li key={stage.id}>
              <Link href={stagePath(stage.id)} className={cardClass}>
                <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
                  {stage.ages}
                </span>
                <span className="mt-2 font-serif text-2xl text-[var(--gc-brown-deep)]">{stage.label}</span>
                <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">{stage.description}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <Link href="/training" className={cardClass}>
            <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
              Training
            </span>
            <span className="mt-2 font-serif text-2xl text-[var(--gc-brown-deep)]">Training hub</span>
            <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
              Every training and behavior guide, by age and by the problem in front of you.
            </span>
          </Link>
          <Link href="/library" className={cardClass}>
            <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
              Topic guides
            </span>
            <span className="mt-2 font-serif text-2xl text-[var(--gc-brown-deep)]">The Library</span>
            <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
              Coat, feeding, health conditions, training, safety, senior care, and how pet insurance generally works.
            </span>
          </Link>
          <Link href="/puppy-guide" className={cardClass}>
            <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
              The first year
            </span>
            <span className="mt-2 font-serif text-2xl text-[var(--gc-brown-deep)]">Puppy Guide</span>
            <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
              Ten chapters from preparing the house through feeding, crate training, socialization, and the first year.
            </span>
          </Link>
          <Link href="/puppies" className={cardClass}>
            <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
              Bringing a puppy home
            </span>
            <span className="mt-2 font-serif text-2xl text-[var(--gc-brown-deep)]">Choosing and the first weeks</span>
            <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
              Ten chapters, from deciding whether a Golden is right for you to Gotcha Day, with a printable checklist for the
              first week.
            </span>
          </Link>
          <Link href="/history" className={cardClass}>
            <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
              Where the breed began
            </span>
            <span className="mt-2 font-serif text-2xl text-[var(--gc-brown-deep)]">The History of the Golden</span>
            <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
              From Guisachan in the Scottish Highlands to the AKC, the GRCA, and a Golden in the White House — every fact
              sourced.
            </span>
          </Link>
          <Link href="/knowledge" className={cardClass}>
            <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
              Every stage
            </span>
            <span className="mt-2 font-serif text-2xl text-[var(--gc-brown-deep)]">Life-stage guides</span>
            <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
              Every age-based article, including how to read a health clearance.
            </span>
          </Link>
        </div>
      </section>

      <section aria-labelledby="explore-heading" className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
        <p className={kickerClass}>Explore</p>
        <h2 id="explore-heading" className="mt-3 text-3xl sm:text-4xl">
          Tools, games, videos, and gear
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-[var(--gc-brown-soft)]">
          Calculators and planners for everyday care, a small games room, Leo’s videos, best-selling gear, and a
          ranking of large Golden accounts.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {explore.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={cardClass}>
                <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
                  {item.eyebrow}
                </span>
                <span className="mt-2 font-serif text-2xl text-[var(--gc-brown-deep)]">{item.title}</span>
                <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">{item.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="leo-heading" className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
        <div className="grid items-center gap-6 rounded-2xl bg-[var(--gc-accent)] p-6 text-[var(--gc-surface)] sm:p-10 md:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-gold-soft)] uppercase">Leo’s Corner</p>
            <h2 id="leo-heading" className="mt-3 text-3xl sm:text-4xl">
              Meet the real Leo
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-[rgba(252,247,238,0.85)]">
              Leo is a real Golden Retriever who has traveled across America with his family, and the star of Leo Says No, an
              animated series of YouTube Shorts.
            </p>
            <p className="mt-3 font-serif text-lg italic">{leo.tagline}</p>
          </div>
          <p className="flex flex-wrap gap-3">
            <Link
              href="/leo"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--gc-gold)] px-5 text-sm font-semibold text-[var(--gc-brown-deep)] no-underline"
            >
              Visit Leo’s Corner
            </Link>
            <Link
              href="/tools/leo-videos"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[rgba(252,247,238,0.4)] px-5 text-sm font-semibold text-[var(--gc-surface)] no-underline"
            >
              Watch Leo’s videos
            </Link>
          </p>
        </div>
      </section>

      <section aria-labelledby="coming-soon-heading" className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
        <p className={kickerClass}>In preparation</p>
        <h2 id="coming-soon-heading" className="mt-3 text-3xl">
          Coming soon
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {comingSoon.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex h-full flex-col rounded-2xl border border-dashed border-[var(--gc-gold)] bg-white/50 p-6 text-inherit no-underline transition-colors hover:bg-white/80"
              >
                <span className="font-serif text-xl text-[var(--gc-brown-deep)]">{item.title}</span>
                <span className="mt-2 flex-1 text-sm leading-6 text-[var(--gc-brown-soft)]">{item.text}</span>
                <span className="mt-4 text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
                  Coming soon
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Our promise" className="mx-auto max-w-3xl px-4 pt-8 pb-4 sm:px-8">
        <blockquote className="rounded-2xl border border-[rgba(217,164,65,0.2)] bg-gradient-to-br from-[rgba(217,164,65,0.1)] to-[rgba(252,247,238,0.5)] px-6 py-10 text-center font-serif text-xl leading-8 text-[var(--gc-brown-deep)] italic">
          Golden Chronicle is not a social feed. There are no comments, reactions, or follower counts. Each Chronicle is edited,
          structured, and preserved as a published biography—a dignified record of an extraordinary companion.
        </blockquote>
      </section>
    </div>
  );
}
