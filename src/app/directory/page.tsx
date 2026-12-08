import Link from "next/link";
import { PageIntro } from "@/components/article-parts";
import { breedersPath } from "@/content/grca-clubs";
import { rescuesPath } from "@/content/rescues";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Breeders and rescues",
  description:
    "Two link-out guides: Golden Retriever rescues from the GRCA CARE list, and how to look for a responsible breeder through GRCA member clubs. Not endorsements.",
  path: "/directory",
});

const linkClass =
  "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

const cards = [
  {
    href: rescuesPath,
    title: "Golden Retriever rescues",
    text: "A state-by-state list of rescue groups from GRCA’s CARE committee, each checked against the group’s own website.",
  },
  {
    href: breedersPath,
    title: "Finding a responsible breeder",
    text: "GRCA’s Code of Ethics, the health clearances to ask for, and member clubs with their breeder-referral pages. No individual breeders.",
  },
];

export default function DirectoryPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <PageIntro kicker="Directories" title="Breeders and rescues">
        <p>
          These two pages send you to the organizations themselves. They are drawn from public Golden Retriever Club of
          America lists and from the groups’ own sites. They are not paid placements, and they are not endorsements.
        </p>
      </PageIntro>
      <ul className="mt-10 grid gap-4">
        {cards.map((card) => (
          <li key={card.href}>
            <Link
              href={card.href}
              className="block rounded-2xl border border-[var(--gc-line)] bg-white/70 p-6 text-inherit no-underline hover:border-[var(--gc-gold)]"
            >
              <span className="font-serif text-2xl text-[var(--gc-brown-deep)]">{card.title}</span>
              <span className="mt-2 block leading-7 text-[var(--gc-brown-soft)]">{card.text}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-8 leading-7 text-[var(--gc-brown-soft)]">
        The puppy-guide chapter{" "}
        <Link href="/puppies/breeder-or-rescue" className={linkClass}>
          Breeder or rescue?
        </Link>{" "}
        is the short version of the choice. GRCA’s own Find a Golden and CARE pages are linked from the directories.
      </p>
    </div>
  );
}
