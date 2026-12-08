import Link from "next/link";
import { ComingSoon } from "@/components/coming-soon";
import { sources } from "@/content/sources";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Breeders & Rescues",
  description:
    "Coming soon: a curated, link-out directory of Golden Retriever rescues and guidance on finding a responsible breeder, drawn from official sources.",
  path: "/directory",
});

const linkClass = "font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4";

export default function DirectoryPage() {
  return (
    <ComingSoon
      kicker="Coming soon"
      title="Breeders & Rescues"
      lede="We are preparing a curated directory of Golden Retriever rescues, with plain guidance on how to find a responsible breeder. Every entry will come from official pages, such as those of the Golden Retriever Club of America, and will link out to the organization itself. There will be no paid placements, and no listing we cannot source."
      secondaryLink={{ href: "/library", label: "Browse the Library" }}
    >
      <p>
        Until then, the Golden Retriever Club of America’s{" "}
        <a href={sources.grcaFindAGolden.url} rel="noopener" className={linkClass}>
          Find a Golden
        </a>{" "}
        page points to local club puppy referrals, and its{" "}
        <a href={sources.grcaCare.url} rel="noopener" className={linkClass}>
          CARE committee
        </a>{" "}
        lists affiliated rescues. Our Puppy Guide chapter{" "}
        <Link href="/puppies/breeder-or-rescue" className={linkClass}>
          Breeder or rescue?
        </Link>{" "}
        explains both paths. Public Facebook follower counts for the Golden Retriever Club of America and several Golden
        rescues are listed with other large Golden accounts on{" "}
        <Link href="/most-followed-golden-retrievers" className={linkClass}>
          Most-followed Golden Retrievers
        </Link>
        .
      </p>
    </ComingSoon>
  );
}
