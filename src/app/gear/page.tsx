import Link from "next/link";
import { ComingSoon } from "@/components/coming-soon";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Golden Gear",
  description:
    "Coming soon: a short, honest list of products we actually use with Golden Retrievers, with clear disclosure of any affiliate links.",
  path: "/gear",
});

export default function GearPage() {
  return (
    <ComingSoon
      kicker="Coming soon"
      title="Golden Gear"
      lede="Golden Gear will be a short, honest list of products we actually use, from brushes to beds, each with a plain note on why it earned its place. If a link ever earns us a commission, it will be clearly labelled, and that will never decide what makes the list. Nothing is listed yet."
      secondaryLink={{ href: "/knowledge", label: "Browse the Library" }}
    >
      <p>
        Read our{" "}
        <Link
          href="/affiliate-disclosure"
          className="font-semibold text-[var(--gc-accent)] underline decoration-[var(--gc-gold)] underline-offset-4"
        >
          affiliate disclosure
        </Link>{" "}
        to see how product links will be handled.
      </p>
    </ComingSoon>
  );
}
