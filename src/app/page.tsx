import Image from "next/image";
import Link from "next/link";

const sections = [
  {
    title: "Golden Knowledge Library",
    subtitle: "A curated archive of breed foundations, health, training, senior care, and end-of-life guidance.",
    href: "/knowledge",
    action: "Coming soon",
    icon: "📚",
  },
  {
    title: "The Golden Registry",
    subtitle: "Publish a dignified Chronicle for your Golden—not a profile, a permanent record.",
    href: "/registry",
    action: "Enter the registry",
    icon: "✨",
  },
  {
    title: "Care Plan Studio",
    subtitle: "Create a personalized care plan with feeding, exercise, grooming, and preventative screening guidance.",
    href: "/care-plan",
    action: "Coming soon",
    icon: "💛",
  },
  {
    title: "Memory Book Press",
    subtitle: "Select highlights from a Chronicle and export an elegant digital or print-ready book.",
    href: "/memory-book",
    action: "Coming soon",
    icon: "📖",
  },
];

export default function Home() {
  return (
    <div>
      <header className="mx-auto max-w-3xl px-4 pt-12 pb-10 text-center sm:px-8">
        <div className="mx-auto mb-6 grid size-36 place-items-center overflow-hidden rounded-full border-[3px] border-[var(--gc-gold)] bg-[var(--gc-surface)] shadow-[0_8px_32px_rgba(217,164,65,0.3)]">
          <Image
            src="/Golden-Chronicle-logo.png"
            alt=""
            width={120}
            height={120}
            priority
            className="object-contain"
          />
        </div>
        <p className="text-xs font-semibold tracking-[0.28em] text-[var(--gc-brown-soft)] uppercase">
          A Heritage Registry for Golden Retrievers
        </p>
        <h1 className="mt-3 text-5xl text-[var(--gc-brown-deep)] sm:text-6xl">Golden Chronicle</h1>
        <div className="mx-auto my-6 h-[3px] w-20 bg-gradient-to-r from-transparent via-[var(--gc-gold)] to-transparent" />
        <p className="mx-auto max-w-xl text-lg leading-8 text-[var(--gc-brown-soft)]">
          A modern publishing house and registry devoted exclusively to Golden Retrievers—preserving full life stories with warmth, dignity, and timeless care.
        </p>
      </header>

      <section className="mx-auto grid max-w-5xl gap-6 px-4 pb-8 sm:grid-cols-2 sm:px-8" aria-label="The house">
        {sections.map((section) => (
          <Link
            key={section.title}
            href={section.href}
            className="flex flex-col rounded-2xl border-2 border-[rgba(217,164,65,0.25)] bg-white/70 p-8 text-inherit no-underline shadow-[0_4px_20px_rgba(59,42,26,0.08)]"
          >
            <span aria-hidden="true" className="text-3xl">
              {section.icon}
            </span>
            <h2 className="mt-4 text-2xl">{section.title}</h2>
            <p className="mt-3 flex-1 text-sm leading-7 text-[var(--gc-brown-soft)]">{section.subtitle}</p>
            <span className="mt-6 border-t border-[rgba(217,164,65,0.2)] pt-4 text-xs font-semibold tracking-[0.14em] text-[var(--gc-brown-soft)] uppercase">
              {section.action}
            </span>
          </Link>
        ))}
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-4 sm:px-8">
        <blockquote className="rounded-2xl border border-[rgba(217,164,65,0.2)] bg-gradient-to-br from-[rgba(217,164,65,0.1)] to-[rgba(252,247,238,0.5)] px-6 py-10 text-center font-serif text-xl leading-8 text-[var(--gc-brown-deep)] italic">
          Golden Chronicle is not a social feed. There are no comments, reactions, or follower counts. Each Chronicle is edited, structured, and preserved as a published biography—a dignified record of an extraordinary companion.
        </blockquote>
      </section>
    </div>
  );
}
