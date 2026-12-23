import Link from "next/link";
import { Breadcrumbs, PageIntro } from "@/components/article-parts";
import { pageMetadata } from "@/lib/metadata";
import { canadianRescueCount, grcaRescueCount, independentRescueCount, rescues } from "@/content/rescues";

export const metadata = pageMetadata({
  title: "Rescues and breeders",
  description:
    "Two directories: Golden Retriever rescues by state, including the GRCA CARE list and groups checked on their own sites, and guidance on finding a responsible breeder through GRCA member clubs. Informational, not endorsements.",
  path: "/directory",
});

const linkClass = "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

const cards = [
  {
    href: "/golden-retriever-rescues",
    title: "Golden Retriever rescues",
    text: `${rescues.length} groups: ${grcaRescueCount} from the GRCA CARE list and ${independentRescueCount} checked on their own sites, including ${canadianRescueCount} in Canada. Pick a state, or browse the list. No phone numbers.`,
  },
  {
    href: "/golden-retriever-breeders",
    title: "Finding a responsible breeder",
    text: "Health clearances, questions, and GRCA member clubs with their referral pages. No individual breeders.",
  },
];

export default function DirectoryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <Breadcrumbs currentPath="/directory" items={[{ label: "Home", href: "/" }, { label: "Rescues and breeders" }]} />
      <div className="mt-6">
        <PageIntro kicker="Directories" title="Rescues and breeders">
          <p>
            These pages link out to organizations. They are not endorsements, and they are not a placement service. The
            rescue list starts with the Golden Retriever Club of America’s CARE table and adds groups whose own sites were
            checked in December 2026, including Canada. The breeder page follows GRCA’s member clubs and does not name
            individual breeders.
          </p>
        </PageIntro>
      </div>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <li key={card.href}>
            <Link
              href={card.href}
              className="flex h-full flex-col rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6 text-inherit no-underline hover:border-[var(--gc-gold)]"
            >
              <span className="font-serif text-2xl text-[var(--gc-brown-deep)]">{card.title}</span>
              <span className="mt-2 text-sm leading-6 text-[var(--gc-brown-soft)]">{card.text}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-2xl text-base leading-7 text-[var(--gc-brown-soft)]">
        The shorter version of the same choice is the Puppy Guide chapter{" "}
        <Link href="/puppies/breeder-or-rescue" className={linkClass}>
          Breeder or rescue?
        </Link>
        .
      </p>
    </div>
  );
}
