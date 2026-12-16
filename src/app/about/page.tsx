import Link from "next/link";
import { PageIntro, SiteLinks } from "@/components/article-parts";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Golden Chronicle is an editorial home for Golden Retriever guides and the Chronicle registry. It is not a social feed.",
  path: "/about",
});

const links = [
  {
    href: "/library",
    label: "Golden Knowledge Library",
    description: "Long guides on care, health, training, and the senior years.",
  },
  {
    href: "/puppy-guide",
    label: "Puppy Guide",
    description: "Ten chapters for the first year at home.",
  },
  {
    href: "/editorial-standards",
    label: "Editorial standards",
    description: "How articles are sourced, and why they are not veterinary advice.",
  },
  {
    href: "/affiliate-disclosure",
    label: "Affiliate disclosure",
    description: "How commissions work, including eBay Partner Network search links and the Amazon Associates notice.",
  },
  {
    href: "/contact",
    label: "Contact",
    description: "A labeled placeholder for reaching Golden Chronicle.",
  },
];

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-8">
      <PageIntro kicker="Golden Chronicle" title="About">
        <p>Everything Golden Retriever: guides, a registry of life stories, and a quiet corner for Leo.</p>
      </PageIntro>
      <div className="mt-10 space-y-4 text-lg leading-8 text-[var(--gc-brown-deep)]">
        <p>
          Golden Chronicle is an editorial site for people who live with Golden Retrievers. The library and the puppy
          guide are written as practical references. They name public sources, avoid invented statistics, and send health
          questions to your veterinarian.
        </p>
        <p>
          The signature of the site is the Chronicle: a structured life story for one dog, a place to keep the photos, stories, milestones, and records. It is not a profile, and the site is not a social feed. There are no comments, reactions, or follower
          counts.
        </p>
        <p>
          Leo’s Corner introduces Leo, Brian’s Golden Retriever, who stars on the Leo Says No YouTube Shorts channel. The
          page links to that channel. It does not invent a biography beyond that.
        </p>
        <p>
          Golden Chronicle is not affiliated with the Golden Retriever Club of America, the American Kennel Club, the
          Orthopedic Foundation for Animals, or Morris Animal Foundation. Citing those organizations does not mean they
          endorse this site.
        </p>
        <p>
          The{" "}
          <Link href="/tools/pet-insurance" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
            pet insurance guide
          </Link>{" "}
          is research, not a product recommendation. It links to insurers’ own quote pages, and those are not affiliate
          tracking links today. Golden Chronicle may earn a commission from links on this site, including through the
          eBay Partner Network; as an Amazon Associate we earn from qualifying purchases. eBay links are labelled
          searches, not endorsements of a particular listing. The details are on the{" "}
          <Link href="/affiliate-disclosure" className="font-semibold text-[var(--gc-accent)] underline underline-offset-4">
            affiliate disclosure
          </Link>{" "}
          page and in the footer.
        </p>
      </div>
      <SiteLinks links={links} />
    </article>
  );
}
