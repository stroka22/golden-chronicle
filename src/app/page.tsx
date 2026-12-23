import Image from "next/image";
import Link from "next/link";
import { HollySprig } from "@/components/christmas-art";
import { buttonClass, kickerClass, quietButtonClass } from "@/components/ui";
import { libraryArticles } from "@/content/site-library";
import { amazonPicks } from "@/data/amazon-picks";
import { stagePath, stages } from "@/content/library";
import { socialAccountsCheckedLabel, socialAccountsPath } from "@/content/social-accounts";
import { leo } from "@/content/leo";
import { CHRISTMAS_GIFTS_PATH, CHRISTMAS_GIFTS_TITLE } from "@/lib/amazon";
import { getSession } from "@/lib/data";
import { visibleGiftProducts } from "@/lib/gifts/zazzle";
import { pageMetadata } from "@/lib/metadata";
import { NewsletterSignup } from "@/components/newsletter-signup";

export const metadata = pageMetadata({
  title: "Golden Chronicle: Everything Golden Retriever",
  absoluteTitle: true,
  description: "Guides, tools, stories and gear for Golden Retriever lovers.",
  path: "/",
});

// Holiday Leo (Santa hat) from his Instagram profile picture, used through Christmas.
// After Christmas, switch back to the red-bandana Leo: const LEO_AVATAR = "/leo-pixar-avatar.webp";
const LEO_AVATAR = "/leo-pixar-avatar-holiday.webp";

const chronicleKinds = [
  {
    title: "Memories",
    text: "Photos, short films, milestones, and the stories you want to keep, from Gotcha Day and the first swim to the birthdays and ordinary days.",
  },
  {
    title: "Records",
    text: "Dates, notes, and a private health history, kept with the Chronicle so the details stay in one place.",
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
    text: "A growth and weight tracker, feeding and age calculators, a label check for food and treats, a first-year cost planner, a pet insurance research guide, a planning quiz, and a name finder.",
  },
  {
    href: "/label-check",
    title: "Label check",
    eyebrow: "Food and treats",
    text: "Scan a barcode, snap a label, or paste ingredients. See red flags, sensitivity matches, and questions to ask your vet.",
  },
  {
    href: "/games",
    title: "Games",
    eyebrow: "A short break",
    text: "Daily Golden trivia, memory match, and a round of fetch. Scores stay in this browser.",
  },
  {
    href: "/leo",
    title: "Leo’s Corner",
    eyebrow: "Watch",
    text: "All of Leo’s videos from Leo Says No, filterable by topic, with matching guides and gear. New videos post on Instagram.",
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

// Counts come from live content, never hard-coded, except tools (the /tools hub lists 10 free tools).
const trustStats = [
  { value: `${Math.floor(libraryArticles.length / 50) * 50}+`, label: "Breed guides" },
  { value: String(amazonPicks.length), label: "Amazon picks" },
  { value: "10", label: "Free tools" },
];

const lifeStages = stages.filter((stage) => stage.id !== "all");

const cardClass =
  "flex h-full flex-col rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6 text-inherit no-underline transition-colors hover:border-[var(--gc-gold)]";

export default async function Home() {
  const signedIn = Boolean((await getSession()).userId);
  return (
    <div>
      <section aria-labelledby="home-hero-heading" className="relative overflow-hidden border-b border-[var(--gc-line)] bg-[radial-gradient(ellipse_at_top_right,rgba(217,164,65,0.16),transparent_60%)]">
        <div className="mx-auto max-w-6xl px-4 pt-4 pb-8 sm:px-8 sm:pt-6 lg:pt-8 lg:pb-12">
          <Link
            href={CHRISTMAS_GIFTS_PATH}
            aria-label={`Holiday 2026: ${CHRISTMAS_GIFTS_TITLE}. See the Christmas gift guide`}
            className="group inline-flex min-h-11 max-w-full items-center gap-2 rounded-full border border-[var(--gc-gold)] bg-[var(--gc-accent)] py-1.5 pr-4 pl-3 text-[#FCF7EE] no-underline transition-colors hover:bg-[#1c405c]"
          >
            <HollySprig onDark className="h-6 w-8 shrink-0" />
            <span aria-hidden="true" className="min-w-0 text-[0.8rem] leading-tight sm:text-sm">
              <span className="font-semibold tracking-[0.12em] text-[var(--gc-gold-soft)] uppercase">Holiday 2026</span>
              <span className="mx-1.5 text-[var(--gc-gold)]">·</span>
              <span className="font-serif">
                Christmas gifts<span className="hidden sm:inline"> for Goldens</span>
              </span>
            </span>
            <span aria-hidden="true" className="text-[var(--gc-gold-soft)] transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </Link>

          <div className="mt-6 grid items-center gap-8 lg:mt-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
            <div>
              <p className={kickerClass}>Golden Chronicle</p>
              <h1
                id="home-hero-heading"
                className="mt-3 text-[2.35rem] leading-[1.08] text-balance text-[var(--gc-brown-deep)] sm:text-5xl lg:text-[3.6rem]"
              >
                The definitive Golden Retriever guide
              </h1>
              <div className="my-5 h-[3px] w-16 bg-gradient-to-r from-[var(--gc-gold)] to-transparent" />
              <p className="max-w-xl text-[1.05rem] leading-7 text-[var(--gc-brown-soft)] sm:text-lg sm:leading-8">
                Plain-English care guides, curated gear picks, and the Heritage Registry for every Golden’s story.
              </p>
              <p className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                <Link href="/library" className={`${buttonClass} px-3 whitespace-nowrap no-underline sm:px-6`}>
                  Explore the Library
                </Link>
                <Link href="/gear" className={`${quietButtonClass} bg-white/60 px-3 whitespace-nowrap no-underline sm:px-6`}>
                  Shop Best Golden Gear
                </Link>
              </p>
              <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1">
                <Link
                  href={signedIn ? "/dashboard" : "/signup"}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#8c1c3a] px-4 text-center text-sm font-semibold text-[#fcf7ee] no-underline shadow-[0_6px_18px_rgba(140,28,58,0.25)] transition-colors hover:bg-[#721530] sm:w-auto sm:px-6 sm:text-base"
                >
                  {signedIn ? "Your Chronicles" : "Create your Chronicle"}
                </Link>
                <Link
                  href="/chronicles"
                  className="inline-flex min-h-11 items-center text-sm font-semibold text-[var(--gc-accent)] underline underline-offset-4"
                >
                  What is a Chronicle?
                </Link>
                <span className="w-full text-sm font-semibold text-[var(--gc-brown-deep)] sm:w-auto">A free Chronicle to keep all your Golden&apos;s records and memories in one safe place.</span>
              </p>
              <Link
                href="/leo"
                aria-label="Watch Leo Says No: meet Leo, our resident Golden, and find his new videos on Instagram"
                className="group mt-5 inline-flex max-w-full items-center gap-3 rounded-full border border-[var(--gc-line)] bg-white/70 py-1.5 pr-4 pl-1.5 text-inherit no-underline shadow-[0_2px_10px_rgba(59,42,26,0.06)] transition-colors hover:border-[var(--gc-gold)] hover:bg-white sm:pr-5"
              >
                <span className="relative block h-14 w-14 shrink-0 sm:h-16 sm:w-16">
                  <Image
                    src={LEO_AVATAR}
                    alt=""
                    width={400}
                    height={400}
                    sizes="64px"
                    className="h-full w-full rounded-full border-2 border-[var(--gc-gold)] object-cover shadow-[0_2px_8px_rgba(59,42,26,0.18)]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-0.5 -bottom-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--gc-surface)] bg-[var(--gc-accent)] text-[var(--gc-gold-soft)]"
                  >
                    <svg viewBox="0 0 24 24" className="ml-0.5 h-3 w-3" fill="currentColor">
                      <path d="M8 5.5v13a1 1 0 0 0 1.52.86l10.5-6.5a1 1 0 0 0 0-1.72L9.52 4.64A1 1 0 0 0 8 5.5Z" />
                    </svg>
                  </span>
                </span>
                <span className="flex min-w-0 flex-col leading-tight">
                  <span className="font-serif text-lg text-[var(--gc-brown-deep)] sm:text-xl">
                    Watch Leo Says No
                    <span aria-hidden="true" className="ml-1.5 inline-block text-[var(--gc-gold)] transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </span>
                  <span className="mt-0.5 text-xs text-[var(--gc-brown-soft)] sm:text-sm">
                    New videos on Instagram
                  </span>
                </span>
              </Link>
              <dl className="mt-7 grid max-w-xl grid-cols-3 gap-2 border-t border-[var(--gc-line)] pt-5 sm:gap-6">
                {trustStats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="font-serif text-2xl leading-none text-[var(--gc-accent)] sm:text-3xl">{stat.value}</dd>
                    <dd aria-hidden="true" className="mt-1.5 text-[0.7rem] leading-4 font-semibold tracking-[0.1em] text-[var(--gc-brown-soft)] uppercase sm:text-xs">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-t-[999px] rounded-b-2xl border-2 border-[var(--gc-gold)] bg-white p-1.5 shadow-[0_18px_40px_rgba(59,42,26,0.16)]">
                <Image
                  src="/home-hero-golden.jpg"
                  alt="A smiling Golden Retriever sitting in a sunlit meadow of yellow wildflowers at golden hour"
                  width={864}
                  height={1152}
                  priority
                  sizes="(min-width: 1024px) 420px, (min-width: 448px) 448px, 90vw"
                  className="aspect-[4/3] w-full rounded-t-[999px] rounded-b-xl object-cover object-[50%_28%] lg:aspect-[4/5]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="new-at-golden-chronicle-heading" className="mx-auto max-w-5xl px-4 pt-8 pb-2 sm:px-8">
        <p className={kickerClass}>New at Golden Chronicle</p>
        <h2 id="new-at-golden-chronicle-heading" className="mt-3 text-3xl sm:text-4xl">
          Care ideas and gifts with your Golden
        </h2>
        <ul className="mt-6 grid list-none gap-4 p-0 md:grid-cols-2">
          <li className="min-w-0">
            <Link
              href="/care-guide"
              className="group flex h-full flex-col rounded-2xl border border-[var(--gc-gold)] bg-[#fbf3e1] p-5 text-inherit no-underline transition-colors hover:bg-[#f7ebcf] sm:p-6"
            >
              <span className="flex items-center gap-4">
                <span className="relative block size-20 shrink-0 overflow-hidden rounded-full border-[3px] border-[var(--gc-gold)] sm:size-24">
                  <Image src="/images/golden-care-guide-avatar.jpg" alt="" fill sizes="96px" className="object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.7rem] font-semibold tracking-[0.14em] text-[#8e2c3f] uppercase">
                    Care Guide · Not a vet
                  </span>
                  <span className="mt-1 block font-serif text-2xl leading-7 text-[#1f3d2e]">The Golden Care Guide</span>
                </span>
              </span>
              <span className="mt-4 block flex-1 text-sm leading-6 text-[var(--gc-brown-soft)] sm:text-base sm:leading-7">
                Natural care options and everyday wellness ideas for your Golden, from food and grooming to daily walks and
                the senior years, to talk over with your vet.
              </span>
              <span className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#1f3d2e] underline underline-offset-4">
                Meet the Golden Care Guide
                <span aria-hidden="true" className="ml-1.5 transition-transform group-hover:translate-x-0.5">→</span>
              </span>
            </Link>
          </li>
          <li className="min-w-0">
            <Link
              href="/make-gifts"
              className="group flex h-full flex-col rounded-2xl border border-[var(--gc-gold)] bg-white/75 p-5 text-inherit no-underline transition-colors hover:bg-white sm:p-6"
            >
              <span className="flex items-center gap-4">
                <span className="grid shrink-0 grid-cols-2 gap-1 rounded-xl border border-[var(--gc-line)] bg-[#F8F2E7] p-1">
                  {["mug", "blanket", "calendar", "ornament"].map((id) => (
                    <span key={id} className="relative block size-9 overflow-hidden rounded-md bg-white sm:size-11">
                      <Image src={`/images/make-gifts/${id}.webp`} alt="" fill sizes="44px" className="object-cover" />
                    </span>
                  ))}
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.7rem] font-semibold tracking-[0.14em] text-[#8e2c3f] uppercase">
                    {visibleGiftProducts.length} custom photo gifts
                  </span>
                  <span className="mt-1 block font-serif text-2xl leading-7 text-[#1f3d2e]">Make gifts</span>
                </span>
              </span>
              <span className="mt-4 block flex-1 text-sm leading-6 text-[var(--gc-brown-soft)] sm:text-base sm:leading-7">
                Turn your Golden&apos;s photos into {visibleGiftProducts.length} custom gifts made by Zazzle: mugs, blankets,
                canvases, ornaments, calendars, apparel and more.
              </span>
              <span className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#1f3d2e] underline underline-offset-4">
                See all {visibleGiftProducts.length} gifts
                <span aria-hidden="true" className="ml-1.5 transition-transform group-hover:translate-x-0.5">→</span>
              </span>
            </Link>
          </li>
        </ul>
      </section>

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
            <Link href={signedIn ? "/dashboard" : "/signup"} className={`${buttonClass} no-underline`}>
              {signedIn ? "Your Chronicles" : "Create your Chronicle"}
            </Link>
            <Link href="/chronicles" className={`${quietButtonClass} no-underline`}>
              What a Chronicle includes
            </Link>
            <Link href="/registry" className={`${quietButtonClass} no-underline`}>
              Enter the registry
            </Link>
          </p>
          <p className="mt-3 text-sm font-semibold text-[var(--gc-brown-deep)]">A free Chronicle to keep all your Golden&apos;s records and memories in one safe place.</p>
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
          Six sections, written in plain English from named public sources, with a review date on every article. The
          library index lists every guide, A to Z.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {[
            ["/get-a-golden", "Get a Golden"],
            ["/knowledge", "Life Stages"],
            ["/health", "Health & Care"],
            ["/training", "Training & Activities"],
            ["/explore", "Golden World"],
            ["/registry", "Chronicles"],
            ["/library", "All guides"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link
                href={href}
                className="inline-flex min-h-11 items-center rounded-full border border-[var(--gc-line)] bg-white/70 px-4 text-sm font-semibold text-[var(--gc-accent)] no-underline hover:border-[var(--gc-gold)]"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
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
              Puppy Guide, Part 2
            </span>
            <span className="mt-2 font-serif text-2xl text-[var(--gc-brown-deep)]">The first year at home</span>
            <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
              Ten chapters from preparing the house through feeding, crate training, socialization, and the first year.
            </span>
          </Link>
          <Link href="/puppies" className={cardClass}>
            <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
              Puppy Guide, Part 1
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
            <span className="mt-2 font-serif text-2xl text-[var(--gc-brown-deep)]">History & Heritage</span>
            <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">
              From Guisachan in the Scottish Highlands to the AKC, the GRCA, and a Golden in the White House — every fact
              sourced.
            </span>
          </Link>
          <Link href="/knowledge" className={cardClass}>
            <span className="text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
              Every stage
            </span>
            <span className="mt-2 font-serif text-2xl text-[var(--gc-brown-deep)]">Life Stages</span>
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
        <div className="grid items-center gap-6 rounded-2xl bg-[var(--gc-accent)] p-6 text-[var(--gc-surface)] sm:p-10 md:grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)_auto]">
          <Link
            href="/leo"
            aria-label="Visit Leo’s Corner to watch Leo Says No"
            className="group mx-auto block w-36 shrink-0 rounded-full no-underline sm:w-40 md:mx-0 md:w-44"
          >
            <Image
              src={LEO_AVATAR}
              alt="Pixar-style illustration of Leo, the Golden Retriever from Leo Says No, wearing a Santa hat and red bandana"
              width={400}
              height={400}
              sizes="(min-width: 768px) 176px, 160px"
              className="aspect-square w-full rounded-full border-4 border-[var(--gc-gold)] object-cover shadow-[0_10px_28px_rgba(0,0,0,0.28)] transition-transform group-hover:scale-[1.03]"
            />
          </Link>
          <div>
            <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-gold-soft)] uppercase">Leo’s Corner</p>
            <h2 id="leo-heading" className="mt-3 text-3xl sm:text-4xl">
              Meet the real Leo
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-[rgba(252,247,238,0.85)]">
              Leo is a real Golden Retriever who has traveled across America with his family, and the star of Leo Says No, an
              animated series with new videos on Instagram.
            </p>
            <p className="mt-3 font-serif text-lg italic">{leo.tagline}</p>
          </div>
          <p className="flex flex-wrap gap-3 md:col-start-2 lg:col-start-3">
            <Link
              href="/leo"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--gc-gold)] px-5 text-sm font-semibold text-[var(--gc-brown-deep)] no-underline"
            >
              Visit Leo’s Corner
            </Link>
            <a
              href={leo.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[rgba(252,247,238,0.4)] px-5 text-sm font-semibold text-[var(--gc-surface)] no-underline"
            >
              Follow on Instagram
              <span className="sr-only"> ({leo.instagramHandle}, opens in a new tab)</span>
            </a>
            <Link
              href="/tools/leo-photos"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[rgba(252,247,238,0.4)] px-5 text-sm font-semibold text-[var(--gc-surface)] no-underline"
            >
              See Leo’s photos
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

      <section aria-label="Golden Owner's Weekly Note" className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
        <NewsletterSignup variant="band" />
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
