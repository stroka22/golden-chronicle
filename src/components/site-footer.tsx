import Link from "next/link";
import { connection } from "next/server";

type FooterColumn = {
  heading: string;
  links: { href: string; label: string }[];
};

export async function SiteFooter({ signedIn }: { signedIn: boolean }) {
  await connection();
  const year = new Date().getFullYear();

  const columns: FooterColumn[] = [
    {
      heading: "Read",
      links: [
        { href: "/", label: "Home" },
        { href: "/library", label: "Library" },
        { href: "/training", label: "Training" },
        { href: "/puppy-guide", label: "Puppy Guide" },
        { href: "/leo", label: "Leo’s Corner" },
        { href: "/history", label: "History" },
        { href: "/golden-retriever-rescues", label: "Golden rescues" },
        { href: "/golden-retriever-breeders", label: "Finding a breeder" },
        { href: "/most-followed-golden-retrievers", label: "Most-followed Goldens" },
      ],
    },
    {
      heading: "Chronicles",
      links: [
        { href: "/registry", label: "The Registry" },
        { href: signedIn ? "/dashboard/chronicles/new" : "/signup", label: "Start a Chronicle" },
        { href: "/memory-book", label: "Memory Book" },
        { href: "/pricing", label: "Pricing" },
      ],
    },
    {
      heading: "Around the house",
      links: [
        { href: "/tools", label: "Tools" },
        { href: "/games", label: "Games" },
        { href: "/directory", label: "Rescues and breeders" },
        { href: "/gear", label: "Golden Gear" },
        { href: "/events", label: "Events" },
        { href: "/editorial-standards", label: "Editorial standards" },
      ],
    },
    {
      heading: "About",
      links: [
        { href: "/about", label: "About" },
        { href: "/privacy", label: "Privacy Policy" },
        { href: "/affiliate-disclosure", label: "Affiliate Disclosure" },
        { href: "/contact", label: "Contact" },
      ],
    },
  ];

  return (
    <footer className="mt-16 border-t border-[var(--gc-line)] print:hidden">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-8">
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
          {columns.map((column) => (
            <div key={column.heading}>
              <h2 className="text-lg text-[var(--gc-brown-deep)]">{column.heading}</h2>
              <ul className="mt-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-11 items-center text-sm text-[var(--gc-accent)] underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="mt-10 border-t border-[var(--gc-line)] pt-6 text-center">
          <p className="mx-auto max-w-2xl text-sm leading-6 text-[var(--gc-brown-soft)]">
            Golden Chronicle may earn a commission from links on this site, including through the eBay Partner Network; as
            an Amazon Associate we earn from qualifying purchases.
          </p>
          <p className="mt-4 text-sm text-[var(--gc-brown-soft)]">© {year} Golden Chronicle. For extraordinary companions.</p>
          <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">
            <Link href="/llms.txt" className="underline-offset-4 hover:underline">
              Site summary for AI assistants
            </Link>
            <span aria-hidden="true"> · </span>
            <Link href="/llms-full.txt" className="underline-offset-4 hover:underline">
              Full guide text
            </Link>
          </p>
          <p className="mt-2 text-sm text-[var(--gc-brown-soft)]">
            Everything Golden Retriever. Guides, stories, and the Chronicle registry. Not a social feed.
          </p>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-[var(--gc-brown-soft)]">
            Golden Chronicle is not affiliated with the GRCA, AKC, OFA, or Morris Animal Foundation. Nothing here is
            veterinary advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
